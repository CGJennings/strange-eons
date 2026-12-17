package ca.cgjennings.apps.arkham.plugins.typescript;

import ca.cgjennings.apps.arkham.StrangeEons;
import ca.cgjennings.apps.arkham.project.ProjectUtilities;
import java.io.File;
import java.io.IOException;
import java.lang.reflect.Constructor;
import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.lang.reflect.Modifier;
import java.net.URI;
import java.net.URL;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.DirectoryStream;
import java.nio.file.FileSystem;
import java.nio.file.FileSystems;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Enumeration;
import java.util.LinkedHashSet;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.Timer;
import java.util.TimerTask;
import java.util.TreeSet;
import java.util.regex.Pattern;
import java.util.jar.JarEntry;
import java.util.jar.JarFile;
import java.util.logging.Level;
import org.fife.rsta.ac.java.JarManager;
import org.fife.rsta.ac.java.buildpath.DirLibraryInfo;
import org.fife.rsta.ac.java.buildpath.JarLibraryInfo;
import org.fife.rsta.ac.java.classreader.AccessFlags;
import org.fife.rsta.ac.java.classreader.ClassFile;
import org.fife.rsta.ac.java.classreader.FieldInfo;
import org.fife.rsta.ac.java.classreader.MethodInfo;

/**
 * Given a Java import, returns a {@code .d.ts} type definition file.
 */
public class JavaTypes {
    private JavaTypes() {
    }
    
    private static long FLUSH_CHECK_PERIOD = 60*1000L;
    private static long FLUSH_AFTER = 5*60*1000L;

    private static class CacheEntry {
        long time;
        String value;
    }
    
    private static Map<String,CacheEntry> cache = new HashMap<>();
    private static Timer cacheFlushTimer;
    
    private static void scheduleCacheFlush() {
        synchronized (JavaTypes.class) {
            if (cacheFlushTimer == null) {
                cacheFlushTimer = new Timer("TS type cache cleanup", true);
                cacheFlushTimer.scheduleAtFixedRate(new TimerTask() {
                    @Override
                    public void run() {
                        flushCache();
                    }
                }, Math.max(FLUSH_AFTER, FLUSH_CHECK_PERIOD), FLUSH_CHECK_PERIOD);
            }
        }
    }
    
    private static void flushCache() {
        synchronized (JavaTypes.class) {
            final long ageLimit = System.currentTimeMillis() - FLUSH_AFTER;
            var it = cache.entrySet().iterator();
            while(it.hasNext()) {
                var e = it.next();
                if (e.getValue().time < ageLimit) {
                    it.remove();
                }
            }
            if (cache.isEmpty()) {
                cacheFlushTimer.cancel();
                cacheFlushTimer = null;
                cache = null;
            }
        }
    }
    
    /**
     * Given a Java import like "java.io.File", returns a {@code .d.ts} type
     * definition file for the class.
     * 
     * @param importName the class name to import
     * @return a TypeScript type definition for the class
     */
    public static String getTypeScriptTypeInfo(String importName) {
        synchronized (JavaTypes.class) {
            importName = normalizeScriptClassName(importName);
            if (cache == null) {
                cache = new HashMap<>();
            }
            final long now = System.currentTimeMillis();
            final var cached = cache.get(importName);
            if (cached != null) {
                cached.time = now;
                return cached.value;
            }

            String generated = getGeneratedClassTypes(importName);
            if (generated != null) {
                CacheEntry entry = new CacheEntry();
                entry.time = now;
                entry.value = generated;
                cache.put(importName, entry);
                scheduleCacheFlush();
                return generated;
            }

            try {
                String typeInfo = defineClassType(importName);
                if (typeInfo == null || typeInfo.isBlank()) {
                    // do not cache: might be added to classpath later
                    return null;
                }
                var entry = new CacheEntry();
                entry.time = now;
                entry.value = typeInfo;
                cache.put(importName, entry);
                scheduleCacheFlush();
                return entry.value;
            } catch (Throwable t) {
                StrangeEons.log.log(Level.SEVERE, "exception while typing " + importName, t);
            }
            return null;
        }
    }

    /**
     * Returns a declaration for a qualified script reference such as
     * {@code java.io.File} or {@code arkham.StrangeEons}. The declaration
     * preserves the namespace chain so Rhino's package-object syntax can be
     * used directly.
     */
    public static String getTypeScriptNamespaceInfo(String className) {
        synchronized (JavaTypes.class) {
            String scriptName = className.trim();
            String normalized = normalizeScriptClassName(scriptName);
            String cacheKey = "namespace:" + scriptName;
            if (cache == null) {
                cache = new HashMap<>();
            }
            CacheEntry cached = cache.get(cacheKey);
            if (cached != null) {
                cached.time = System.currentTimeMillis();
                return cached.value;
            }

            try {
                String[] parts = scriptName.split("\\.");
                if (parts.length < 2) {
                    return null;
                }

                String declaration = getGeneratedClassDeclaration(normalized);
                if (declaration == null) {
                    declaration = defineClassType(normalized);
                    if (declaration != null) {
                        declaration = declaration.replaceFirst("^declare\\s+class", "class");
                    }
                }
                if (declaration == null || declaration.isBlank()) {
                    return null;
                }
                StringBuilder out = new StringBuilder(declaration.length() + 64);
                for (int i = 0; i < parts.length - 1; ++i) {
                    out.append("declare namespace ").append(parts[i]).append(" {\n");
                }
                out.append(declaration);
                for (int i = 0; i < parts.length - 1; ++i) {
                    out.append("}\n");
                }

                CacheEntry entry = new CacheEntry();
                entry.time = System.currentTimeMillis();
                entry.value = out.toString();
                cache.put(cacheKey, entry);
                scheduleCacheFlush();
                return entry.value;
            } catch (Throwable ex) {
                return null;
            }
        }
    }

    /**
     * Returns a declaration for a Java package reference such as
     * {@code arkham.component}. The terminal segment is exposed as a package
     * object so partially qualified references are not inferred as {@code any}.
     */
    public static String getTypeScriptPackageNamespaceInfo(String packageName) {
        synchronized (JavaTypes.class) {
            String scriptName = packageName.trim();
            String normalized = normalizeScriptPackageName(scriptName);
            int lastDot = scriptName.lastIndexOf('.');
            if (lastDot < 0 || !isKnownPackage(normalized)) {
                return null;
            }
            String cacheKey = "package-namespace:" + scriptName;
            if (cache == null) {
                cache = new HashMap<>();
            }
            CacheEntry cached = cache.get(cacheKey);
            if (cached != null) {
                cached.time = System.currentTimeMillis();
                return cached.value;
            }

            String[] parents = scriptName.substring(0, lastDot).split("\\.");
            String terminal = scriptName.substring(lastDot + 1);
            StringBuilder declaration = new StringBuilder(160);
            for (String parent : parents) {
                declaration.append("declare namespace ").append(parent).append(" {\n");
            }
            declaration.append("const ").append(terminal)
                    .append(": JavaPackage<\"").append(normalized).append("\">;\n");
            for (int i = 0; i < parents.length; ++i) {
                declaration.append("}\n");
            }

            CacheEntry entry = new CacheEntry();
            entry.time = System.currentTimeMillis();
            entry.value = declaration.toString();
            cache.put(cacheKey, entry);
            scheduleCacheFlush();
            return entry.value;
        }
    }

    private static boolean isKnownPackage(String packageName) {
        if (packageName == null || packageName.isEmpty()) {
            return false;
        }
        if (!findTopLevelClassNames(packageName).isEmpty()) {
            return true;
        }
        String childPrefix = packageName + '.';
        for (String child : findJrtOrGeneratedSubpackages(packageName)) {
            if (child.startsWith(childPrefix) || child.equals(packageName)) {
                return true;
            }
        }
        return getRstaJarManager().getClassEntry(packageName) != null;
    }

    /**
     * Given a package import like "java.io" or "arkham.project", returns a
     * {@code .d.ts} definition file for top-level public classes in that package.
     * 
     * @param importName the package name
     * @return a TypeScript definition for the package, or null
     */
    public static String getTypeScriptTypeInfoForPackage(String importName) {
        synchronized (JavaTypes.class) {
            importName = normalizeScriptPackageName(importName);
            String cacheKey = "pkg:" + importName;
            if (cache == null) {
                cache = new HashMap<>();
            }
            final long now = System.currentTimeMillis();
            final var cached = cache.get(cacheKey);
            if (cached != null) {
                cached.time = now;
                return cached.value;
            }

            String generated = getGeneratedPackageTypes(importName);
            if (generated != null) {
                CacheEntry entry = new CacheEntry();
                entry.time = now;
                entry.value = generated;
                cache.put(cacheKey, entry);
                scheduleCacheFlush();
                return generated;
            }

            try {
                Set<String> classNames = findTopLevelClassNames(importName);
                if (classNames.isEmpty()) {
                    return null;
                }

                StringBuilder out = new StringBuilder(2048);
                Set<String> simpleNames = new HashSet<>();
                for (String className : classNames) {
                    String declaration = defineClassType(className);
                    if (declaration == null || declaration.isBlank()) {
                        continue;
                    }
                    String simple = className.substring(className.lastIndexOf('.') + 1);
                    if (simple == null || simple.isEmpty() || !simpleNames.add(simple)) {
                        continue;
                    }
                    out.append(declaration).append('\n');
                }

                if (out.length() == 0) {
                    return null;
                }

                CacheEntry entry = new CacheEntry();
                entry.time = now;
                entry.value = out.toString();
                cache.put(cacheKey, entry);
                scheduleCacheFlush();
                return entry.value;
            } catch (Throwable t) {
                StrangeEons.log.log(Level.SEVERE, "exception while typing package " + importName, t);
                return null;
            }
        }
    }

    private static String getGeneratedClassTypes(String className) {
        int slash = className.lastIndexOf('.');
        String packageName = slash < 0 ? "" : className.substring(0, slash);
        return getGeneratedPackageTypes(packageName);
    }

    private static String getGeneratedPackageTypes(String packageName) {
        String resource = "libraries/typescript/java/"
                + packageName.replace('.', '/') + ".d.ts";
        try {
            String generated = ProjectUtilities.getResourceText(resource);
            return generated == null || generated.isBlank() ? null : generated;
        } catch (IOException ex) {
            return null;
        }
    }

    private static String getGeneratedClassDeclaration(String className) {
        int slash = className.lastIndexOf('.');
        String packageName = slash < 0 ? "" : className.substring(0, slash);
        String simpleName = slash < 0 ? className : className.substring(slash + 1);
        String packageTypes = getGeneratedPackageTypes(packageName);
        if (packageTypes == null) {
            return null;
        }

        int declaration = findDeclarationStart(packageTypes, simpleName);
        if (declaration < 0) {
            return null;
        }
        int segmentStart = declaration;
        int lineStart = packageTypes.lastIndexOf('\n', declaration - 1) + 1;
        int commentStart = packageTypes.lastIndexOf("/**", declaration);
        if (commentStart >= 0 && commentStart >= lineStart - 1) {
            segmentStart = commentStart;
        } else {
            int previousDeclare = Math.max(
                    packageTypes.lastIndexOf("\ndeclare class ", declaration),
                    packageTypes.lastIndexOf("\ndeclare interface ", declaration));
            int previousComment = packageTypes.lastIndexOf("/**", declaration);
            if (previousComment > previousDeclare) {
                segmentStart = previousComment;
            }
        }

        int brace = packageTypes.indexOf('{', declaration);
        if (brace < 0) {
            return null;
        }
        int depth = 0;
        boolean inLineComment = false;
        boolean inBlockComment = false;
        boolean inString = false;
        char stringQuote = 0;
        int end = -1;
        for (int i = brace; i < packageTypes.length(); ++i) {
            char c = packageTypes.charAt(i);
            char n = i + 1 < packageTypes.length() ? packageTypes.charAt(i + 1) : 0;
            if (inLineComment) {
                if (c == '\n') inLineComment = false;
                continue;
            }
            if (inBlockComment) {
                if (c == '*' && n == '/') {
                    inBlockComment = false;
                    ++i;
                }
                continue;
            }
            if (inString) {
                if (c == '\\') {
                    ++i;
                } else if (c == stringQuote) {
                    inString = false;
                }
                continue;
            }
            if (c == '/' && n == '/') {
                inLineComment = true;
                ++i;
            } else if (c == '/' && n == '*') {
                inBlockComment = true;
                ++i;
            } else if (c == '"' || c == '\'') {
                inString = true;
                stringQuote = c;
            } else if (c == '{') {
                ++depth;
            } else if (c == '}') {
                --depth;
                if (depth == 0) {
                    end = i + 1;
                    break;
                }
            }
        }
        if (end < 0) {
            return null;
        }

        String declarationText = packageTypes.substring(segmentStart, end);
        declarationText = declarationText.replaceFirst(
                "(?m)^declare\\s+(class|interface)\\s+" + Pattern.quote(simpleName) + "\\b",
                "$1 " + simpleName);
        return declarationText.trim();
    }

    private static int findDeclarationStart(String packageTypes, String simpleName) {
        String[] prefixes = {
            "declare class " + simpleName,
            "declare interface " + simpleName
        };
        int first = -1;
        for (String prefix : prefixes) {
            int index = packageTypes.indexOf(prefix);
            if (index >= 0 && (first < 0 || index < first)) {
                int afterIndex = index + prefix.length();
                if (afterIndex >= packageTypes.length()) {
                    first = index;
                } else {
                    char after = packageTypes.charAt(afterIndex);
                    if (after == ' ' || after == '{' || after == '<') {
                        first = index;
                    }
                }
            }
        }
        return first;
    }

    public static String normalizeScriptClassName(String importName) {
        String normalized = importName.trim();
        if (normalized.startsWith("Packages.")) {
            normalized = normalized.substring("Packages.".length());
        }
        if (normalized.startsWith("arkham")) {
            normalized = "ca.cgjennings.apps." + normalized;
        }
        return normalized;
    }

    public static String normalizeScriptPackageName(String importName) {
        return normalizeScriptClassName(importName);
    }

    /**
     * Returns package names matching a partially typed qualified Java name.
     * Results use script aliases such as {@code arkham.project} when possible.
     */
    public static List<String> getJavaPackageSuggestions(String prefix) {
        if (prefix == null) {
            return List.of();
        }
        String scriptPrefix = prefix.trim();
        String normalized = normalizeScriptPackageName(scriptPrefix);
        Set<String> matches = new TreeSet<>(String.CASE_INSENSITIVE_ORDER);
        boolean arkhamAlias = scriptPrefix.startsWith("arkham");
        for (String packageName : findJrtOrGeneratedSubpackages(normalized)) {
            if (packageName.toLowerCase().startsWith(normalized.toLowerCase())) {
                if (arkhamAlias && packageName.startsWith("ca.cgjennings.apps.")) {
                    matches.add("arkham." + packageName.substring("ca.cgjennings.apps.".length()));
                } else {
                    matches.add(packageName);
                }
            }
        }
        return new ArrayList<>(matches);
    }

    /**
     * Returns public classes in the package implied by a partially typed
     * qualified name.
     */
    public static List<String> getJavaClassSuggestions(String prefix) {
        if (prefix == null) {
            return List.of();
        }
        String scriptPrefix = prefix.trim();
        int dot = scriptPrefix.lastIndexOf('.');
        if (dot < 0) {
            return List.of();
        }
        String scriptPackage = scriptPrefix.substring(0, dot);
        String simplePrefix = scriptPrefix.substring(dot + 1);
        String normalizedPackage = normalizeScriptPackageName(scriptPackage);
        Set<String> matches = new LinkedHashSet<>();
        for (String className : findTopLevelClassNames(normalizedPackage)) {
            String simple = className.substring(className.lastIndexOf('.') + 1);
            if (!simple.toLowerCase().startsWith(simplePrefix.toLowerCase())) {
                continue;
            }
            if (scriptPrefix.startsWith("arkham.")) {
                matches.add(scriptPackage + "." + simple);
            } else {
                matches.add(scriptPackage + "." + simple);
            }
        }
        return new ArrayList<>(matches);
    }

    private static Set<String> findJrtOrGeneratedSubpackages(String packagePrefix) {
        Set<String> names = new TreeSet<>();
        if (packagePrefix.startsWith("java.") || packagePrefix.startsWith("javax.") || packagePrefix.isEmpty()) {
            names.addAll(findJrtPackages(packagePrefix));
        }
        collectGeneratedPackages(packagePrefix, names);
        return names;
    }

    private static Set<String> findJrtPackages(String prefix) {
        Set<String> names = new LinkedHashSet<>();
        try {
            FileSystem fs;
            URI jrt = URI.create("jrt:/");
            try {
                fs = FileSystems.getFileSystem(jrt);
            } catch (Exception ex) {
                fs = FileSystems.newFileSystem(jrt, Map.of());
            }
            Path modules = fs.getPath("/modules");
            if (!Files.isDirectory(modules)) {
                return names;
            }
            try (DirectoryStream<Path> moduleDirs = Files.newDirectoryStream(modules)) {
                for (Path modulePath : moduleDirs) {
                    collectJrtPackages(modulePath, modulePath, prefix, names);
                }
            }
        } catch (Throwable t) {
            StrangeEons.log.log(Level.FINE, "unable to enumerate JRT packages", t);
        }
        return names;
    }

    private static void collectJrtPackages(Path moduleRoot, Path dir, String prefix, Set<String> names) throws IOException {
        try (DirectoryStream<Path> entries = Files.newDirectoryStream(dir)) {
            for (Path entry : entries) {
                if (!Files.isDirectory(entry)) continue;
                String rel = moduleRoot.relativize(entry).toString().replace('\\', '/');
                String packageName = rel.replace('/', '.');
                if (packageName.startsWith(prefix)) {
                    names.add(packageName);
                }
                collectJrtPackages(moduleRoot, entry, prefix, names);
            }
        }
    }

    private static void collectGeneratedPackages(String packagePrefix, Set<String> names) {
        ClassLoader[] loaders = {
            Thread.currentThread().getContextClassLoader(),
            JavaTypes.class.getClassLoader(),
            ClassLoader.getSystemClassLoader()
        };
        for (ClassLoader loader : loaders) {
            if (loader == null) continue;
            try {
                Enumeration<URL> urls = loader.getResources("resources/libraries/typescript/java");
                while (urls.hasMoreElements()) {
                    URL url = urls.nextElement();
                    if ("file".equals(url.getProtocol())) {
                        collectGeneratedPackageDirectory(new File(url.toURI()), "ca", packagePrefix, names);
                    } else if ("jar".equals(url.getProtocol())) {
                        collectGeneratedPackageJar(url, packagePrefix, names);
                    }
                }
            } catch (Throwable t) {
                StrangeEons.log.log(Level.FINE, "unable to enumerate generated Java typings", t);
            }
        }
    }

    private static void collectGeneratedPackageDirectory(File dir, String packageName,
                                                         String packagePrefix, Set<String> names) {
        if (!dir.isDirectory()) return;
        if (packageName.startsWith(packagePrefix) && packageName.length() > 2) {
            names.add(packageName);
        }
        File[] files = dir.listFiles();
        if (files == null) return;
        for (File file : files) {
            if (file.isDirectory()) {
                collectGeneratedPackageDirectory(file, packageName + "." + file.getName(),
                        packagePrefix, names);
            }
        }
    }

    private static void collectGeneratedPackageJar(URL url, String packagePrefix, Set<String> names) {
        try {
            String spec = url.toExternalForm();
            int bang = spec.indexOf("!/");
            if (bang < 0) return;
            String jarPath = spec.substring(4, bang);
            jarPath = URLDecoder.decode(jarPath, StandardCharsets.UTF_8);
            try (JarFile jar = new JarFile(jarPath)) {
                Enumeration<JarEntry> entries = jar.entries();
                Set<String> packages = new LinkedHashSet<>();
                while (entries.hasMoreElements()) {
                    JarEntry entry = entries.nextElement();
                    String name = entry.getName();
                    String prefix = "resources/libraries/typescript/java/";
                    if (!entry.isDirectory() && name.startsWith(prefix) && name.endsWith(".d.ts")) {
                        String path = name.substring(prefix.length());
                        int slash = path.lastIndexOf('/');
                        if (slash > 0) {
                            packages.add(path.substring(0, slash).replace('/', '.'));
                        }
                    }
                }
                for (String packageName : packages) {
                    if (packageName.startsWith(packagePrefix) && packageName.length() > 2) {
                        names.add(packageName);
                    }
                }
            }
        } catch (Throwable t) {
            StrangeEons.log.log(Level.FINE, "unable to enumerate packaged Java typings", t);
        }
    }

    private static Class<?> resolveClass(String importName) throws ClassNotFoundException {
        String normalized = normalizeScriptClassName(importName);

        String[] candidates = new String[] {
            normalized,
            "ca.cgjennings.apps." + normalized
        };
        for (String candidate : candidates) {
            try {
                return Class.forName(candidate);
            } catch (ClassNotFoundException ex) {
                // try next candidate
            }
        }
        throw new ClassNotFoundException(importName);
    }

    private static Set<String> findTopLevelClassNames(String packageName) {
        Set<String> names = new TreeSet<>();
        final String packagePrefix = packageName + '.';

        if (packageName.startsWith("java.") || packageName.startsWith("javax.")) {
            names.addAll(findJrtClasses(packageName));
        }
        names.addAll(findClasspathClasses(packageName));
        names.addAll(findRstaClasses(packageName));

        Set<String> out = new LinkedHashSet<>();
        for (String name : names) {
            if (!name.startsWith(packagePrefix)) continue;
            String tail = name.substring(packagePrefix.length());
            if (tail.indexOf('.') >= 0 || tail.indexOf('$') >= 0) continue;
            out.add(name);
        }
        return out;
    }

    private static volatile JarManager rstaJarManager;
    private static final Map<String, Set<String>> rstaClassesByPackage = new HashMap<>();

    private static Set<String> findRstaClasses(String packageName) {
        synchronized (rstaClassesByPackage) {
            Set<String> cached = rstaClassesByPackage.get(packageName);
            if (cached != null) {
                return cached;
            }
        }

        Set<String> out = new LinkedHashSet<>();
        try {
            JarManager jm = getRstaJarManager();
            if (jm != null) {
                List<ClassFile> classes = jm.getClassesInPackage(packageName, false);
                if (classes != null) {
                    for (ClassFile cf : classes) {
                        if (cf == null) continue;
                        String name = cf.getClassName(true);
                        if (name == null || name.isEmpty() || name.indexOf('$') >= 0) continue;
                        out.add(name);
                    }
                }
            }
        } catch (Throwable t) {
            StrangeEons.log.log(Level.FINE, "unable to list RSTA classes for " + packageName, t);
        }

        Set<String> immutable = Set.copyOf(out);
        synchronized (rstaClassesByPackage) {
            rstaClassesByPackage.put(packageName, immutable);
        }
        return immutable;
    }

    private static JarManager getRstaJarManager() {
        JarManager jm = rstaJarManager;
        if (jm != null) {
            return jm;
        }
        synchronized (JavaTypes.class) {
            if (rstaJarManager != null) {
                return rstaJarManager;
            }
            jm = new JarManager();
            try {
                jm.addCurrentJreClassFileSource();
            } catch (Throwable t) {
                StrangeEons.log.log(Level.FINE, "unable to add current JRE to RSTA class path", t);
            }

            String classPath = System.getProperty("java.class.path", "");
            if (!classPath.isEmpty()) {
                String[] entries = classPath.split(Pattern.quote(File.pathSeparator));
                for (String entry : entries) {
                    if (entry == null || entry.isBlank()) continue;
                    File file = new File(entry);
                    if (!file.exists()) continue;
                    try {
                        if (file.isDirectory()) {
                            jm.addClassFileSource(new DirLibraryInfo(file));
                        } else if (file.isFile() && file.getName().endsWith(".jar")) {
                            jm.addClassFileSource(new JarLibraryInfo(file));
                        }
                    } catch (Throwable t) {
                        StrangeEons.log.log(Level.FINER, "unable to add classpath entry to RSTA index: " + file, t);
                    }
                }
            }
            rstaJarManager = jm;
            return jm;
        }
    }

    private static Set<String> findJrtClasses(String packageName) {
        Set<String> out = new LinkedHashSet<>();
        try {
            FileSystem fs;
            URI jrt = URI.create("jrt:/");
            try {
                fs = FileSystems.getFileSystem(jrt);
            } catch (Exception ex) {
                fs = FileSystems.newFileSystem(jrt, Map.of());
            }

            String packagePath = packageName.replace('.', '/');
            Path modules = fs.getPath("/modules");
            if (!Files.isDirectory(modules)) {
                return out;
            }
            try (DirectoryStream<Path> modDirs = Files.newDirectoryStream(modules)) {
                for (Path modulePath : modDirs) {
                    Path pkgDir = modulePath.resolve(packagePath);
                    if (!Files.isDirectory(pkgDir)) continue;
                    try (DirectoryStream<Path> entries = Files.newDirectoryStream(pkgDir, "*.class")) {
                        for (Path cls : entries) {
                            String fileName = cls.getFileName().toString();
                            if (fileName.equals("module-info.class") || fileName.equals("package-info.class")) continue;
                            String base = fileName.substring(0, fileName.length() - 6);
                            if (base.indexOf('$') >= 0) continue;
                            out.add(packageName + '.' + base);
                        }
                    }
                }
            }
        } catch (Throwable t) {
            StrangeEons.log.log(Level.FINE, "unable to list JRT classes for " + packageName, t);
        }
        return out;
    }

    private static Set<String> findClasspathClasses(String packageName) {
        Set<String> out = new LinkedHashSet<>();
        String path = packageName.replace('.', '/');

        ClassLoader[] loaders = new ClassLoader[] {
            Thread.currentThread().getContextClassLoader(),
            JavaTypes.class.getClassLoader(),
            ClassLoader.getSystemClassLoader()
        };

        for (ClassLoader loader : loaders) {
            if (loader == null) continue;
            try {
                Enumeration<URL> urls = loader.getResources(path);
                while (urls.hasMoreElements()) {
                    URL url = urls.nextElement();
                    String protocol = url.getProtocol();
                    if ("file".equals(protocol)) {
                        addFileClasses(out, packageName, url);
                    } else if ("jar".equals(protocol)) {
                        addJarClasses(out, packageName, url);
                    }
                }
            } catch (IOException ex) {
                StrangeEons.log.log(Level.FINE, "unable to list classpath classes for " + packageName, ex);
            }
        }
        return out;
    }

    private static void addFileClasses(Set<String> out, String packageName, URL url) {
        try {
            File dir = new File(url.toURI());
            if (!dir.isDirectory()) return;
            File[] files = dir.listFiles((d, n) -> n.endsWith(".class"));
            if (files == null) return;
            for (File file : files) {
                String name = file.getName();
                if (name.equals("module-info.class") || name.equals("package-info.class")) continue;
                String base = name.substring(0, name.length() - 6);
                if (base.indexOf('$') >= 0) continue;
                out.add(packageName + '.' + base);
            }
        } catch (Throwable t) {
            StrangeEons.log.log(Level.FINE, "unable to read class directory " + url, t);
        }
    }

    private static void addJarClasses(Set<String> out, String packageName, URL url) {
        try {
            String spec = url.getFile();
            int bang = spec.indexOf('!');
            if (bang < 0) return;
            String jarPath = spec.substring(0, bang);
            if (jarPath.startsWith("file:")) {
                jarPath = jarPath.substring("file:".length());
            }
            jarPath = URLDecoder.decode(jarPath, StandardCharsets.UTF_8);
            try (JarFile jar = new JarFile(jarPath)) {
                String prefix = packageName.replace('.', '/') + '/';
                Enumeration<JarEntry> entries = jar.entries();
                while (entries.hasMoreElements()) {
                    JarEntry e = entries.nextElement();
                    String name = e.getName();
                    if (!name.startsWith(prefix) || !name.endsWith(".class")) continue;
                    String tail = name.substring(prefix.length());
                    if (tail.indexOf('/') >= 0 || tail.indexOf('$') >= 0) continue;
                    if (tail.equals("module-info.class") || tail.equals("package-info.class")) continue;
                    out.add(packageName + '.' + tail.substring(0, tail.length() - 6));
                }
            }
        } catch (Throwable t) {
            StrangeEons.log.log(Level.FINE, "unable to read classes from jar " + url, t);
        }
    }

    private static String defineClassType(String className) {
        String normalized = normalizeScriptClassName(className);
        Class<?> klass = null;
        try {
            klass = resolveClass(normalized);
        } catch (ClassNotFoundException ex) {
            // fall through to RSTA class metadata
        }
        if (klass != null) {
            return define(klass);
        }
        return defineWithRsta(normalized);
    }

    private static String defineWithRsta(String className) {
        try {
            JarManager jm = getRstaJarManager();
            if (jm == null) {
                return null;
            }
            ClassFile cf = jm.getClassEntry(className);
            if (cf == null || (cf.getAccessFlags() & Modifier.PUBLIC) == 0) {
                return null;
            }

            StringBuilder b = new StringBuilder(1024);
            String simpleClassName = className.substring(className.lastIndexOf('.') + 1);
            b.append("declare class ").append(simpleClassName).append(" {\n");

            Map<String, Integer> overloadCounts = new HashMap<>();
            for (int i = 0; i < cf.getMethodCount(); ++i) {
                MethodInfo method = cf.getMethodInfo(i);
                if (method == null || !isPublicMember(method)) {
                    continue;
                }
                if (!method.isConstructor()) {
                    overloadCounts.merge(method.getName(), 1, Integer::sum);
                }
            }

            for (int i = 0; i < cf.getMethodCount(); ++i) {
                MethodInfo method = cf.getMethodInfo(i);
                if (method == null || !isPublicMember(method)) {
                    continue;
                }
                String[] parameterTypes = method.getParameterTypes();
                if (method.isConstructor()) {
                    b.append("  constructor(")
                            .append(parameterList(parameterTypes))
                            .append(");\n");
                    continue;
                }

                b.append("  ");
                if (method.isStatic()) {
                    b.append("static ");
                }
                b.append(memberName(method.getName()))
                        .append('(')
                        .append(parameterList(parameterTypes))
                        .append("): ")
                        .append(mapType(method.getReturnTypeString(true)))
                        .append(";\n");
                if (overloadCounts.getOrDefault(method.getName(), 0) > 1) {
                    b.append("  ");
                    if (method.isStatic()) {
                        b.append("static ");
                    }
                    b.append("[\"")
                            .append(method.getName())
                            .append('(')
                            .append(javaSignatureParameterList(parameterTypes))
                            .append(")\"](")
                            .append(parameterList(parameterTypes))
                            .append("): ")
                            .append(mapType(method.getReturnTypeString(true)))
                            .append(";\n");
                }
            }

            for (int i = 0; i < cf.getFieldCount(); ++i) {
                FieldInfo field = cf.getFieldInfo(i);
                if (field == null || !isPublicMember(field)) {
                    continue;
                }
                b.append("  ");
                if (field.isStatic()) {
                    b.append("static ");
                }
                b.append(memberName(field.getName()))
                        .append(": ")
                        .append(mapType(field.getTypeString(true)))
                        .append(";\n");
            }

            b.append("}\n");
            return b.toString();
        } catch (Throwable t) {
            StrangeEons.log.log(Level.FINE, "unable to build RSTA declaration for " + className, t);
            return null;
        }
    }

    private static boolean isPublicMember(org.fife.rsta.ac.java.classreader.MemberInfo member) {
        if ((member.getAccessFlags() & Modifier.PUBLIC) == 0) {
            return false;
        }
        return (member.getAccessFlags() & AccessFlags.ACC_SYNTHETIC) == 0;
    }
    
    private static String define(Class<?> c) {
        String name = c.getSimpleName();
        StringBuilder b = new StringBuilder(1024);
        b.append("declare class ").append(name).append(" {\n");

        for (Constructor<?> ctor : c.getConstructors()) {
            if (!Modifier.isPublic(ctor.getModifiers()) || ctor.isSynthetic()) continue;
            b.append("  constructor(").append(parameterList(ctor.getParameterTypes())).append(");\n");
        }

        for (Field f : c.getFields()) {
            if (!Modifier.isPublic(f.getModifiers()) || f.isSynthetic()) continue;
            b.append("  ");
            if (Modifier.isStatic(f.getModifiers())) {
                b.append("static ");
            }
            b.append(memberName(f.getName())).append(": ").append(mapType(f.getType())).append(";\n");
        }

        Map<String, Integer> overloadCounts = new HashMap<>();
        for (Method m : c.getMethods()) {
            if (!Modifier.isPublic(m.getModifiers()) || m.isSynthetic() || m.isBridge()) continue;
            if (m.getDeclaringClass() == Object.class) continue;
            overloadCounts.merge(m.getName(), 1, Integer::sum);
        }

        for (Method m : c.getMethods()) {
            if (!Modifier.isPublic(m.getModifiers()) || m.isSynthetic() || m.isBridge()) continue;
            if (m.getDeclaringClass() == Object.class) continue;
            b.append("  ");
            if (Modifier.isStatic(m.getModifiers())) {
                b.append("static ");
            }
            b.append(memberName(m.getName())).append('(')
                    .append(parameterList(m.getParameterTypes()))
                    .append("): ").append(mapType(m.getReturnType())).append(";\n");
            if (overloadCounts.getOrDefault(m.getName(), 0) > 1) {
                b.append("  ");
                if (Modifier.isStatic(m.getModifiers())) {
                    b.append("static ");
                }
                b.append("[\"")
                        .append(m.getName())
                        .append('(')
                        .append(javaSignatureParameterList(m.getParameterTypes()))
                        .append(")\"](")
                        .append(parameterList(m.getParameterTypes()))
                        .append("): ")
                        .append(mapType(m.getReturnType()))
                        .append(";\n");
            }
        }

        b.append("}\n");
        return b.toString();
    }

    private static String parameterList(Class<?>[] types) {
        StringBuilder b = new StringBuilder(64);
        for (int i = 0; i < types.length; ++i) {
            if (i > 0) b.append(", ");
            b.append("p").append(i).append(": ").append(mapParameterType(types[i]));
        }
        return b.toString();
    }

    private static String parameterList(String[] types) {
        if (types == null || types.length == 0) {
            return "";
        }
        StringBuilder b = new StringBuilder(64);
        for (int i = 0; i < types.length; ++i) {
            if (i > 0) b.append(", ");
            b.append("p").append(i).append(": ").append(mapParameterType(types[i]));
        }
        return b.toString();
    }

    private static String javaSignatureParameterList(Class<?>[] types) {
        StringBuilder b = new StringBuilder(64);
        for (int i = 0; i < types.length; ++i) {
            if (i > 0) b.append(", ");
            b.append(javaSignatureTypeName(types[i]));
        }
        return b.toString();
    }

    private static String javaSignatureParameterList(String[] types) {
        if (types == null || types.length == 0) {
            return "";
        }
        StringBuilder b = new StringBuilder(64);
        for (int i = 0; i < types.length; ++i) {
            if (i > 0) b.append(", ");
            b.append(javaSignatureTypeName(types[i]));
        }
        return b.toString();
    }

    private static String javaSignatureTypeName(Class<?> type) {
        if (type.isArray()) {
            return javaSignatureTypeName(type.getComponentType()) + "[]";
        }
        String canonical = type.getCanonicalName();
        return canonical == null ? type.getName() : canonical;
    }

    private static String javaSignatureTypeName(String typeName) {
        String normalized = normalizeTypeName(typeName);
        if (normalized.isEmpty()) {
            return "java.lang.Object";
        }
        return normalized;
    }

    private static String mapParameterType(Class<?> type) {
        String mapped = mapType(type);
        String functional = toFunctionalType(type);
        if (functional == null) {
            return mapped;
        }
        return mapped + " | " + functional;
    }

    private static String mapParameterType(String typeName) {
        String mapped = mapType(typeName);
        Class<?> type = null;
        try {
            type = resolveClass(typeName);
        } catch (Throwable t) {
            // unresolved via reflection; no functional-interface hint available
        }
        if (type == null) {
            return mapped;
        }
        String functional = toFunctionalType(type);
        if (functional == null) {
            return mapped;
        }
        return mapped + " | " + functional;
    }

    private static String toFunctionalType(Class<?> type) {
        if (!type.isInterface()) {
            return null;
        }
        Method sam = findFunctionalMethod(type);
        if (sam == null) {
            return null;
        }
        StringBuilder b = new StringBuilder(64);
        b.append('(');
        Class<?>[] params = sam.getParameterTypes();
        for (int i = 0; i < params.length; ++i) {
            if (i > 0) b.append(", ");
            b.append("p").append(i).append(": ").append(mapType(params[i]));
        }
        b.append(") => ").append(mapType(sam.getReturnType()));
        return b.toString();
    }

    private static Method findFunctionalMethod(Class<?> type) {
        Method candidate = null;
        for (Method method : type.getMethods()) {
            int modifiers = method.getModifiers();
            if (method.isDefault() || Modifier.isStatic(modifiers)) {
                continue;
            }
            if (!Modifier.isAbstract(modifiers)) {
                continue;
            }
            if (method.getDeclaringClass() == Object.class) {
                continue;
            }
            if (candidate != null) {
                return null;
            }
            candidate = method;
        }
        return candidate;
    }

    private static String mapType(Class<?> type) {
        if (type == Void.TYPE) return "void";
        if (type == Boolean.TYPE || type == Boolean.class) return "boolean";
        if (type == String.class || type == Character.TYPE || type == Character.class) return "string";
        if (type.isPrimitive() || Number.class.isAssignableFrom(type)) return "number";
        if (type.isArray()) return "Array<" + mapType(type.getComponentType()) + '>';
        if (type == Object.class) return "any";
        if (type == Class.class) return "JavaClass<any>";
        return "JavaObject<\"" + javaSignatureTypeName(type) + "\">";
    }

    private static String mapType(String typeName) {
        String normalized = normalizeTypeName(typeName);
        if (normalized.isEmpty()) return "any";
        if ("void".equals(normalized) || "java.lang.Void".equals(normalized)) return "void";
        if ("boolean".equals(normalized) || "java.lang.Boolean".equals(normalized)) return "boolean";
        if ("char".equals(normalized) || "java.lang.Character".equals(normalized) || "java.lang.String".equals(normalized)) return "string";
        if (isNumericTypeName(normalized)) return "number";
        if (normalized.endsWith("[]")) {
            return "Array<" + mapType(normalized.substring(0, normalized.length() - 2)) + '>';
        }
        if ("java.lang.Object".equals(normalized)) return "any";
        if ("java.lang.Class".equals(normalized)) return "JavaClass<any>";
        return "JavaObject<\"" + normalized + "\">";
    }

    private static String normalizeTypeName(String typeName) {
        if (typeName == null) {
            return "";
        }
        String normalized = typeName.trim();
        int generic = normalized.indexOf('<');
        if (generic >= 0) {
            normalized = normalized.substring(0, generic);
        }
        return normalized;
    }

    private static boolean isNumericTypeName(String normalized) {
        return "byte".equals(normalized)
                || "short".equals(normalized)
                || "int".equals(normalized)
                || "long".equals(normalized)
                || "float".equals(normalized)
                || "double".equals(normalized)
                || "java.lang.Byte".equals(normalized)
                || "java.lang.Short".equals(normalized)
                || "java.lang.Integer".equals(normalized)
                || "java.lang.Long".equals(normalized)
                || "java.lang.Float".equals(normalized)
                || "java.lang.Double".equals(normalized);
    }

    private static String memberName(String name) {
        if (name.matches("[A-Za-z_$][A-Za-z0-9_$]*")) {
            return name;
        }
        return "[\"" + name.replace("\\", "\\\\").replace("\"", "\\\"") + "\"]";
    }
}
