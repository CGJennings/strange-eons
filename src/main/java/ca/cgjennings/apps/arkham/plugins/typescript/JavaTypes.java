package ca.cgjennings.apps.arkham.plugins.typescript;

import ca.cgjennings.apps.arkham.StrangeEons;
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
import java.util.Map;
import java.util.Set;
import java.util.Timer;
import java.util.TimerTask;
import java.util.TreeSet;
import java.util.jar.JarEntry;
import java.util.jar.JarFile;
import java.util.logging.Level;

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

            Class<?> klass;
            try {
                klass = resolveClass(importName);
            } catch (ClassNotFoundException cnf) {
                // do not cache: might be added to classpath later
                return null;
            }
            
            try {
                var entry = new CacheEntry();
                entry.time = now;
                entry.value = define(klass);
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

            try {
                Set<String> classNames = findTopLevelClassNames(importName);
                if (classNames.isEmpty()) {
                    return null;
                }

                StringBuilder out = new StringBuilder(2048);
                Set<String> simpleNames = new HashSet<>();
                for (String className : classNames) {
                    Class<?> klass;
                    try {
                        klass = Class.forName(className);
                    } catch (Throwable t) {
                        continue;
                    }
                    if (!Modifier.isPublic(klass.getModifiers())) {
                        continue;
                    }
                    String simple = klass.getSimpleName();
                    if (simple == null || simple.isEmpty() || !simpleNames.add(simple)) {
                        continue;
                    }
                    out.append(define(klass)).append('\n');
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

        Set<String> out = new LinkedHashSet<>();
        for (String name : names) {
            if (!name.startsWith(packagePrefix)) continue;
            String tail = name.substring(packagePrefix.length());
            if (tail.indexOf('.') >= 0 || tail.indexOf('$') >= 0) continue;
            out.add(name);
        }
        return out;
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
        }

        b.append("}\n");
        return b.toString();
    }

    private static String parameterList(Class<?>[] types) {
        StringBuilder b = new StringBuilder(64);
        for (int i = 0; i < types.length; ++i) {
            if (i > 0) b.append(", ");
            b.append("p").append(i).append(": ").append(mapType(types[i]));
        }
        return b.toString();
    }

    private static String mapType(Class<?> type) {
        if (type == Void.TYPE) return "void";
        if (type == Boolean.TYPE || type == Boolean.class) return "boolean";
        if (type == String.class || type == Character.TYPE || type == Character.class) return "string";
        if (type.isPrimitive() || Number.class.isAssignableFrom(type)) return "number";
        if (type.isArray()) return "any[]";
        return "any";
    }

    private static String memberName(String name) {
        if (name.matches("[A-Za-z_$][A-Za-z0-9_$]*")) {
            return name;
        }
        return "[\"" + name.replace("\\", "\\\\").replace("\"", "\\\"") + "\"]";
    }
}
