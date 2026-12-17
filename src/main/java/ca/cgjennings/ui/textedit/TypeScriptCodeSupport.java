package ca.cgjennings.ui.textedit;

import ca.cgjennings.algo.StaggeredDelay;
import ca.cgjennings.apps.arkham.StrangeEons;
import ca.cgjennings.apps.arkham.plugins.ScriptMonkey;
import ca.cgjennings.apps.arkham.plugins.PluginRoot;
import ca.cgjennings.apps.arkham.plugins.typescript.CompilationFactory;
import ca.cgjennings.apps.arkham.plugins.typescript.CompilationRoot;
import ca.cgjennings.apps.arkham.plugins.typescript.CompletionInfo;
import ca.cgjennings.apps.arkham.plugins.typescript.CodeAction;
import ca.cgjennings.apps.arkham.plugins.typescript.Diagnostic;
import ca.cgjennings.apps.arkham.plugins.typescript.EditableSourceUnit;
import ca.cgjennings.apps.arkham.plugins.typescript.JavaTypes;
import ca.cgjennings.apps.arkham.plugins.typescript.NavigationTree;
import ca.cgjennings.apps.arkham.plugins.typescript.Overview;
import ca.cgjennings.apps.arkham.plugins.typescript.SignatureHelp;
import ca.cgjennings.apps.arkham.plugins.typescript.SourceUnit;
import ca.cgjennings.apps.arkham.plugins.typescript.TSLanguageServices;
import ca.cgjennings.apps.arkham.project.ProjectUtilities;
import ca.cgjennings.apps.arkham.project.Member;
import ca.cgjennings.apps.arkham.project.Project;
import ca.cgjennings.apps.arkham.project.Task;
import ca.cgjennings.text.EscapeUtil;
import ca.cgjennings.text.MarkdownTransformer;
import ca.cgjennings.ui.IconProvider;
import static ca.cgjennings.ui.textedit.NavigationPoint.*;
import ca.cgjennings.ui.theme.Palette;
import java.awt.EventQueue;
import java.awt.Font;
import java.awt.Point;
import java.awt.event.MouseEvent;
import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.logging.Level;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import javax.swing.Icon;
import javax.swing.SwingWorker;
import javax.swing.event.HyperlinkEvent;
import javax.swing.text.BadLocationException;
import javax.swing.text.Document;
import javax.swing.text.Element;
import javax.swing.text.JTextComponent;
import javax.swing.text.Segment;
import org.fife.ui.autocomplete.AutoCompletion;
import org.fife.ui.autocomplete.Completion;
import org.fife.ui.autocomplete.DescWindowCallback;
import org.fife.ui.autocomplete.DescWindowVisibility;
import org.fife.ui.autocomplete.ExternalURLHandler;
import org.fife.ui.autocomplete.CompletionProvider;
import org.fife.ui.autocomplete.CompletionProviderBase;
import org.fife.ui.autocomplete.ParameterizedCompletion;
import org.fife.ui.autocomplete.ParameterizedCompletionInsertionInfo;
import org.fife.ui.autocomplete.ParameterChoicesProvider;
import org.fife.ui.rsyntaxtextarea.RSyntaxDocument;
import org.fife.ui.rsyntaxtextarea.Token;
import org.fife.ui.rsyntaxtextarea.TokenTypes;
import org.fife.ui.rsyntaxtextarea.parser.AbstractParser;
import org.fife.ui.rsyntaxtextarea.parser.DefaultParseResult;
import org.fife.ui.rsyntaxtextarea.parser.DefaultParserNotice;
import org.fife.ui.rsyntaxtextarea.parser.ParseResult;
import org.fife.ui.rsyntaxtextarea.parser.ParserNotice;
import org.fife.ui.rtextarea.Gutter;
import org.fife.ui.rtextarea.RTextArea;
import org.fife.ui.rtextarea.ToolTipSupplier;

/**
 * Code support for the TypeScript language.
 *
 * @author Chris Jennings <https://cgjennings.ca/contact>
 * @since 3.4
 */
public class TypeScriptCodeSupport extends DefaultCodeSupport {
    private String createStyleTag(Font codeFont) {
        String family = "font-family: \"" + codeFont.getFamily().replace("\"", "\\\"") + "\";";
        String size = "font-size: " + codeFont.getSize2D() + "pt;";
        String bold = "font-weight: bold;";
        String blue = "color: #" + Palette.get.foreground.opaque.blue + ';';
        String green = "color: #" + Palette.get.foreground.opaque.green + ';';
        String margin0 = "margin: 0;";
        
        String style =  "<html><style>" +
                "pre, code {" + family + size + '}' +
                ".head {" + margin0 + bold + blue + '}' +
                ".param {" + bold + green + '}' +
                "</style>";
        return style;
    }
    
    @Override
    public void install(CodeEditorBase editor) {
        super.install(editor);
        this.editor = editor;

        // if the TS engine is not already running, start it up now
        // in a background thread since it is likely to be used soon
        TSLanguageServices services = TSLanguageServices.getShared();
        services.whenLoaded(ignored -> warmUpCurrentSource());
        
        markdown = new MarkdownTransformer();
        markdown.setDefaultCodeBlockLanguage("ts");
        
        styleTag = createStyleTag(editor.getTextArea().getFont());
        
        ac = new AutoCompletion(new TSCompletionProvider());
        ac.setListCellRenderer(new CompletionRenderer(editor));
        ac.setDescWindowVisibility(DescWindowVisibility.ALWAYS);
        ac.setAutoCompleteEnabled(true);
        ac.setAutoActivationEnabled(true);
        ac.setAutoActivationDelay(800);
        ac.setAutoCompleteSingleChoices(true);
        ac.setParameterAssistanceEnabled(true);
        ac.setExternalURLHandler(new ExternalURLHandler() {
            @Override
            public void urlClicked(HyperlinkEvent event, Completion completion, DescWindowCallback callback) {
                if (event.getEventType() != HyperlinkEvent.EventType.ACTIVATED
                        || !(completion instanceof TSCompletion)) {
                    return;
                }
                TSCompletion tsCompletion = (TSCompletion) completion;
                tsCompletion.applyCodeAction(event.getDescription());
            }
        });
        ac.install(editor.getTextArea());
        
        editor.getTextArea().setToolTipSupplier(new TSToolTips());
        
        EventQueue.invokeLater(() -> {
            // don't immediately create a root, delay a moment in case a file
            // is set just after; this prevents superfluous creation of
            // a potentially expensive compilation root
            if (root == null) {
                fileChanged(file);
            }
        });
        if (isDiagnosticsParserEnabled()) {
            editor.getTextArea().addParser(new TSParser(editor));
        }
    }

    @Override
    public void uninstall(CodeEditorBase editor) {
        super.uninstall(editor);
        if (ac != null) {
            ac.uninstall();
            ac = null;
        }
        clearAuxiliaryUnits();
        lastAnalyzedSource = null;
        
        editor.getTextArea().setToolTipSupplier(null);
    }

    @Override
    public Formatter createFormatter() {
        return new ScriptedFormatter("beautify-js.js", "js_beautify");
    }

    @Override
    public void fileChanged(File file) {
        CompilationRoot previousRoot = root;
        this.file = file;
        root = CompilationFactory.forFile(file);
        fileName = root.getSuggestedIdentifier(file);
        completionDetails.clear();
        hoverCache.clear();
        signatureHelpCache.clear();
        pointCompletionKey = null;
        pointCompletionRequestKey = null;
        pointCachedCompletionInfo = null;
        clearAuxiliaryUnits(previousRoot);
        lastAnalyzedSource = null;
        if (root != null && root.get(fileName) == null) {
            if (file != null) {
                root.add(new EditableSourceUnit(fileName, file));
            } else {
                root.add(new SourceUnit(fileName, editor == null ? "" : editor.getTextArea().getText()));
            }
        }
        if (TSLanguageServices.getShared().isLoaded()) {
            warmUpCurrentSource();
        }
    }

    protected boolean isDiagnosticsParserEnabled() {
        return true;
    }

    private CodeEditorBase editor;
    private File file;
    private String fileName;
    private CompilationRoot root;
    private AutoCompletion ac;
    private long hoverRequestKey = -1L;
    private long currentHoverKey = -1L;
    private final Map<Long, Overview> hoverCache = new HashMap<>();
    private String completionKey;
    private String completionRequestKey;
    private CompletionInfo cachedCompletionInfo;
    private String pointCompletionKey;
    private String pointCompletionRequestKey;
    private CompletionInfo pointCachedCompletionInfo;
    private final Map<String, SignatureHelp> signatureHelpCache = new HashMap<>();
    private volatile boolean warmUpInProgress;
    private String lastAnalyzedSource;
    private final Map<String, SourceUnit> auxiliaryUnits = new HashMap<>();
    private final Map<String, CompletionInfo.EntryDetails> completionDetails = new HashMap<>();
    private static final String AUX_PREFIX = "__se_ts_support/";
    private static final Pattern USE_LIBRARY_PATTERN = Pattern.compile("\\buse[Ll]ibrary\\s*\\(\\s*(['\"])([^'\"\\r\\n]+)\\1\\s*\\)");
    private static final Pattern IMPORT_CLASS_PATTERN = Pattern.compile("\\bimportClass\\s*\\(\\s*(?:(['\"])([^'\"\\r\\n]+)\\1|([A-Za-z_$][\\w$]*(?:\\.[A-Za-z_$][\\w$]*)+))\\s*\\)");
    private static final Pattern IMPORT_PACKAGE_PATTERN = Pattern.compile("\\bimportPackage\\s*\\(\\s*(?:(['\"])([^'\"\\r\\n]+)\\1|([A-Za-z_$][\\w$]*(?:\\.[A-Za-z_$][\\w$]*)+))\\s*\\)");
    private static final Pattern LIBRARY_MODULE_PATTERN = Pattern.compile("\\bdeclare\\s+module\\s+[A-Za-z_$][\\w$]*\\s*\\{");
    private static final Pattern TOP_LEVEL_CLOSE_PATTERN = Pattern.compile("(?m)^}\\s*$");
    private static final Pattern JAVA_OBJECT_ALIAS_PATTERN = Pattern.compile("(?m)^\\s*type\\s+([A-Za-z_$][\\w$]*)\\s*=\\s*JavaObject<\"([^\"]+)\">;\\s*");
    private static final Pattern JAVA_CLASS_REFERENCE_PATTERN = Pattern.compile("\\b(?:java|javax|arkham|resources|gamedata|ca)(?:\\.[A-Za-z_$][\\w$]*){1,}");
    private static final Pattern LIBRARY_CALL_ARGUMENT_PATTERN = Pattern.compile("\\b(?:useLibrary|require)\\s*\\(\\s*(['\"])([^'\"\\r\\n]*)$");
    private static final Pattern USE_LIBRARY_PARAMETER_PATTERN = Pattern.compile("\\buseLibrary\\s*\\(\\s*(['\"]?)[^'\"\\r\\n]*$");
    private static final Pattern JAVA_COMPLETION_PREFIX_PATTERN =
            Pattern.compile("([A-Za-z_$][A-Za-z0-9_$]*(?:\\.[A-Za-z_$][A-Za-z0-9_$]*)*\\.?$)");
    private static final Pattern JAVA_TYPED_REFERENCE_PATTERN =
            Pattern.compile("Java(?:Object|Class|Package)<\"([^\"]+)\">");

    private synchronized void updateSourceContext(String sourceText) {
        if (root == null || fileName == null) {
            return;
        }

        SourceUnit source = root.get(fileName);
        if (source != null) {
            source.update(sourceText);
        }

        if (sourceText == null || sourceText.equals(lastAnalyzedSource)) {
            return;
        }
        lastAnalyzedSource = sourceText;

        final Map<String, String> generatedUnits = new HashMap<>();
        final Set<String> importedLibraries = new HashSet<>();
        final Set<String> importedClasses = new HashSet<>();
        final Set<String> importedPackages = new HashSet<>();
        addSharedDocumentationTypes(generatedUnits);
        importedClasses.add("arkham.StrangeEons");
        importedClasses.add("arkham.StrangeEonsEditor");
        importedClasses.add("arkham.component.GameComponent");
        importedClasses.add("arkham.plugins.PluginContext");
        importedClasses.add("resources.ResourceKit");
        importedClasses.add("resources.Language");
        importedClasses.add("resources.Settings");
        importedClasses.add("java.awt.Font");
        importedClasses.add("java.net.URL");
        for (String importedClass : importedClasses) {
            String declaration = JavaTypes.getTypeScriptNamespaceInfo(importedClass);
            if (declaration != null) {
                generatedUnits.put(auxiliaryUnitPath("java-namespace", importedClass, ".d.ts"), declaration);
            }
            String normalized = JavaTypes.normalizeScriptClassName(importedClass);
            if (!normalized.equals(importedClass)) {
                declaration = JavaTypes.getTypeScriptNamespaceInfo(normalized);
                if (declaration != null) {
                    generatedUnits.put(auxiliaryUnitPath("java-namespace", normalized, ".d.ts"), declaration);
                }
            }
        }
        importedLibraries.add("common");
        addLibraryTypeInfo("common", generatedUnits);
        try {
            String commonSource = ScriptMonkey.getLibrary("common");
            collectDependencies(commonSource, generatedUnits, importedLibraries, importedClasses, importedPackages, 1);
        } catch (IOException ex) {
            StrangeEons.log.log(Level.FINE, "could not load common library type context", ex);
        }
        collectDependencies(sourceText, generatedUnits, importedLibraries, importedClasses, importedPackages, 0);
        if (importedLibraries.contains("extension") || isPluginScript()) {
            addTypeResource("libraries/typescript/plugin-script.d.ts",
                    "types/contracts/plugin-script", generatedUnits, false);
        }
        addQualifiedJavaReferences(sourceText, generatedUnits);

        for (String packageName : importedPackages) {
            String declaration = JavaTypes.getTypeScriptTypeInfoForPackage(packageName);
            if (declaration != null && !declaration.isBlank()) {
                generatedUnits.put(auxiliaryUnitPath("java-package", packageName, ".d.ts"), declaration);
            }
        }

        for (String className : importedClasses) {
            if (isCoveredByImportedPackage(className, importedPackages)) {
                continue;
            }
            String declaration = JavaTypes.getTypeScriptTypeInfo(className);
            if (declaration != null && !declaration.isBlank()) {
                generatedUnits.put(auxiliaryUnitPath("java", className, ".d.ts"), declaration);
            }
        }

        removeRedundantJavaAliases(generatedUnits, importedClasses);
        reconcileAuxiliaryUnits(generatedUnits);
    }

    private void addQualifiedJavaReferences(String sourceText, Map<String, String> generatedUnits) {
        Matcher references = JAVA_CLASS_REFERENCE_PATTERN.matcher(sourceText);
        Set<String> resolved = new HashSet<>();
        while (references.find()) {
            String reference = references.group();
            String packageDeclaration = JavaTypes.getTypeScriptPackageNamespaceInfo(reference);
            if (packageDeclaration != null) {
                generatedUnits.put(auxiliaryUnitPath("java-package-namespace", reference, ".d.ts"),
                        packageDeclaration);
            }
            String candidate = reference;
            while (candidate.indexOf('.') >= 0 && resolved.add(candidate)) {
                String declaration = JavaTypes.getTypeScriptNamespaceInfo(candidate);
                if (declaration != null) {
                    generatedUnits.put(auxiliaryUnitPath("java-namespace", candidate, ".d.ts"), declaration);
                    break;
                }
                candidate = candidate.substring(0, candidate.lastIndexOf('.'));
            }
        }
    }

    private void removeRedundantJavaAliases(Map<String, String> generatedUnits, Set<String> importedClasses) {
        Set<String> simpleNames = new HashSet<>();
        for (String importedClass : importedClasses) {
            String normalized = JavaTypes.normalizeScriptClassName(importedClass);
            int dot = normalized.lastIndexOf('.');
            simpleNames.add(dot < 0 ? normalized : normalized.substring(dot + 1));
        }

        for (Map.Entry<String, String> entry : generatedUnits.entrySet()) {
            if (!entry.getKey().contains("/types/doc-")) {
                continue;
            }
            Matcher aliases = JAVA_OBJECT_ALIAS_PATTERN.matcher(entry.getValue());
            StringBuffer cleaned = new StringBuffer();
            while (aliases.find()) {
                if (simpleNames.contains(aliases.group(1))) {
                    aliases.appendReplacement(cleaned, "");
                } else {
                    aliases.appendReplacement(cleaned, Matcher.quoteReplacement(aliases.group()));
                }
            }
            aliases.appendTail(cleaned);
            entry.setValue(cleaned.toString());
        }
    }

    private void collectDependencies(String sourceText, Map<String, String> generatedUnits, Set<String> importedLibraries, Set<String> importedClasses, Set<String> importedPackages, int depth) {
        if (sourceText == null || sourceText.isBlank() || depth > 16) {
            return;
        }

        Matcher m = IMPORT_CLASS_PATTERN.matcher(sourceText);
        while (m.find()) {
            String className = m.group(2);
            if (className == null) {
                className = m.group(3);
            }
            if (className != null && !className.isBlank()) {
                importedClasses.add(className.trim());
            }
        }

        m = IMPORT_PACKAGE_PATTERN.matcher(sourceText);
        while (m.find()) {
            String packageName = m.group(2);
            if (packageName == null) {
                packageName = m.group(3);
            }
            if (packageName != null && !packageName.isBlank()) {
                importedPackages.add(packageName.trim());
            }
        }

        m = USE_LIBRARY_PATTERN.matcher(sourceText);
        while (m.find()) {
            String libName = m.group(2);
            if (libName == null || libName.isBlank()) {
                continue;
            }
            libName = libName.trim();
            if (!importedLibraries.add(libName)) {
                continue;
            }

            boolean hasAuthoredTypes = addLibraryTypeInfo(libName, generatedUnits);

            String librarySource;
            try {
                librarySource = ScriptMonkey.getLibrary(libName);
            } catch (IOException ex) {
                StrangeEons.log.log(Level.FINE, "could not load library type context: " + libName, ex);
                continue;
            }
            addQualifiedJavaReferences(librarySource, generatedUnits);
            if (!hasAuthoredTypes) {
                generatedUnits.put(auxiliaryUnitPath("lib", libName, ".js"), librarySource);
            }
            collectDependencies(librarySource, generatedUnits, importedLibraries, importedClasses, importedPackages, depth + 1);
        }
    }

    private boolean addLibraryTypeInfo(String libName, Map<String, String> generatedUnits) {
        if (ScriptMonkey.isLibraryNameAURL(libName)) {
            return addResourceLibraryTypeInfo(libName, generatedUnits);
        }
        boolean current = addTypeResource("libraries/" + libName + ".d.ts", "types/" + libName, generatedUnits, false);
        boolean documented = addTypeResource("libraries/typescript/" + libName + ".d.ts", "types/doc-" + libName, generatedUnits, true);
        return current || documented;
    }

    private boolean isPluginScript() {
        if (file == null || !file.isFile()) {
            return false;
        }
        Project project = StrangeEons.getOpenProject();
        if (project == null) {
            return false;
        }
        Member member = project.findMember(file);
        if (member == null) {
            return false;
        }
        Task task = member.getTask();
        if (task == null) {
            return false;
        }
        File rootFile = new File(task.getFile(), PluginRoot.ROOT_FILE);
        if (!rootFile.isFile()) {
            return false;
        }
        try {
            PluginRoot root = new PluginRoot(rootFile);
            String taskRelative = normalizeProjectPath(
                    ProjectUtilities.makeFileRelativeTo(task.getFile(), file).getPath());
            String resourceRelative = taskRelative.startsWith("resources/")
                    ? taskRelative.substring("resources/".length()) : taskRelative;
            for (String identifier : root.getPluginIdentifiers()) {
                if (identifier == null || !identifier.startsWith(PluginRoot.SCRIPT_PREFIX)) {
                    continue;
                }
                String resource = identifier.substring(PluginRoot.SCRIPT_PREFIX.length());
                if (resource.startsWith("res://")) {
                    resource = resource.substring("res://".length());
                }
                resource = normalizeProjectPath(resource);
                while (resource.startsWith("/")) {
                    resource = resource.substring(1);
                }
                if (resource.equals(taskRelative) || resource.equals(resourceRelative)) {
                    return true;
                }
            }
        } catch (IOException | RuntimeException ex) {
            StrangeEons.log.log(Level.FINE, "could not inspect plug-in root for script contract", ex);
        }
        return false;
    }

    private static String normalizeProjectPath(String path) {
        return path == null ? "" : path.replace('\\', '/');
    }

    private boolean addResourceLibraryTypeInfo(String libName, Map<String, String> generatedUnits) {
        int slash = libName.lastIndexOf('/');
        int dot = libName.lastIndexOf('.');
        String typeName;
        if (dot > slash) {
            typeName = libName.substring(0, dot) + ".d.ts";
        } else {
            typeName = libName + ".d.ts";
        }
        try {
            String dts = ScriptMonkey.getLibrary(typeName);
            if (dts != null && !dts.isBlank()) {
                generatedUnits.put(auxiliaryUnitPath("types", typeName, ".d.ts"), dts);
                return true;
            }
        } catch (IOException ex) {
            // resource libraries are not required to have a type sidecar
        }
        return false;
    }

    private void addSharedDocumentationTypes(Map<String, String> generatedUnits) {
        addTypeResource("libraries/typescript/Packages.d.ts", "types/shared/Packages", generatedUnits, false);
        addTypeResource("libraries/typescript/common-docs.d.ts", "types/shared/common-docs", generatedUnits, false);
    }

    private boolean addTypeResource(String resourcePath, String outputName, Map<String, String> generatedUnits, boolean exposeModuleGlobals) {
        try {
            String dts = ProjectUtilities.getResourceText(resourcePath);
            if (dts == null || dts.isBlank()) {
                return false;
            }
            if (exposeModuleGlobals) {
                dts = exposeAmbientModuleBody(dts);
            }
            generatedUnits.put(auxiliaryUnitPath(outputName, "", ".d.ts"), dts);
            return true;
        } catch (IOException ex) {
            // optional typing resource
        }
        return false;
    }

    private String exposeAmbientModuleBody(String dts) {
        Matcher m = LIBRARY_MODULE_PATTERN.matcher(dts);
        if (!m.find()) {
            return dts;
        }
        Matcher closeMatcher = TOP_LEVEL_CLOSE_PATTERN.matcher(dts);
        if (!closeMatcher.region(m.end(), dts.length()).find()) {
            return dts;
        }
        return dts.substring(0, m.start())
                + dts.substring(m.end(), closeMatcher.start());
    }

    private String auxiliaryUnitPath(String category, String label, String extension) {
        String normalized = label.replace('\\', '/').replaceAll("[^A-Za-z0-9._/-]", "_");
        if (normalized.isEmpty()) {
            return AUX_PREFIX + category + extension;
        }
        return AUX_PREFIX + category + '/' + normalized + extension;
    }

    private boolean isCoveredByImportedPackage(String className, Set<String> importedPackages) {
        String normalizedClass = JavaTypes.normalizeScriptClassName(className);
        int dot = normalizedClass.lastIndexOf('.');
        if (dot <= 0) {
            return false;
        }
        String classPackage = normalizedClass.substring(0, dot);
        for (String packageName : importedPackages) {
            if (classPackage.equals(JavaTypes.normalizeScriptPackageName(packageName))) {
                return true;
            }
        }
        return false;
    }

    private void reconcileAuxiliaryUnits(Map<String, String> generatedUnits) {
        List<String> toRemove = new ArrayList<>();
        for (String id : auxiliaryUnits.keySet()) {
            if (!generatedUnits.containsKey(id)) {
                toRemove.add(id);
            }
        }
        for (String id : toRemove) {
            SourceUnit unit = auxiliaryUnits.remove(id);
            if (unit != null) {
                root.remove(unit);
            }
        }
        for (Map.Entry<String, String> e : generatedUnits.entrySet()) {
            SourceUnit unit = auxiliaryUnits.get(e.getKey());
            if (unit == null) {
                unit = new SourceUnit(e.getKey(), e.getValue());
                auxiliaryUnits.put(e.getKey(), unit);
                root.add(unit);
            } else {
                unit.update(e.getValue());
            }
        }
    }

    private void clearAuxiliaryUnits() {
        clearAuxiliaryUnits(root);
    }

    private void clearAuxiliaryUnits(CompilationRoot owner) {
        if (owner != null) {
            for (SourceUnit unit : auxiliaryUnits.values()) {
                owner.remove(unit);
            }
        }
        auxiliaryUnits.clear();
    }

    private void warmUpCurrentSource() {
        if (root == null || fileName == null || editor == null) {
            return;
        }
        String text = editor.getTextArea().getText();
        warmUpInProgress = true;
        new SwingWorker<Void, Void>() {
            @Override
            protected Void doInBackground() {
                updateSourceContext(text);
                return null;
            }

            @Override
            protected void done() {
                warmUpInProgress = false;
                if (root != null && fileName != null) {
                    root.warmUp(fileName, ignored -> editor.getTextArea().forceReparsing(0));
                }
            }
        }.execute();
    }

    private class TSToolTips implements ToolTipSupplier {
        @Override
        public String getToolTipText(RTextArea textArea, MouseEvent mouseEvent) {
            int offset = textArea.viewToModel2D(mouseEvent.getPoint());
            String text = textArea.getText();
            if (root == null || !TSLanguageServices.getShared().isLoaded()) {
                return null;
            }
            long key = (((long) text.hashCode()) << 32) | (offset & 0xffffffffL);
            currentHoverKey = key;
            Overview cached = hoverCache.get(key);
            if (cached != null && !cached.isEmpty()) {
                return cached.toMarkup(markdown, styleTag);
            }
            if (key != hoverRequestKey) {
                hoverRequestKey = key;
                textArea.setToolTipText(null);
                updateSourceContext(text);
                root.getOverview(fileName, offset, overview -> {
                    if (key != currentHoverKey) {
                        return;
                    }
                    if (overview != null && !overview.isEmpty()) {
                        prettifyOverviewDisplay(overview);
                        if (hoverCache.size() >= 64) {
                            hoverCache.clear();
                        }
                        hoverCache.put(key, overview);
                        String markup = overview.toMarkup(markdown, styleTag);
                        textArea.setToolTipText(markup);
                        textArea.repaint();
                    } else {
                        textArea.setToolTipText(null);
                    }
                });
            }
            return null;
        }
    };
    
    private class TSParser extends AbstractParser {

        private final CodeEditorBase editor;
        private final DefaultParseResult result = new DefaultParseResult(this);
        
        public TSParser(CodeEditorBase editor) {
            this.editor = editor;
        }

        @Override
        public ParseResult parse(RSyntaxDocument rsd, String string) {
            if (root == null || !TSLanguageServices.getShared().isLoaded()) {
                // services not loaded or root not available yet;
                // retry parsing later rather than blocking UI
                StaggeredDelay.then(4000, ()->editor.getTextArea().forceReparsing(this));
                return result;
            }

            // there are results available, update the editor
            try {
                final long start = System.currentTimeMillis();
                result.setError(null);
                result.clearNotices();

                updateSourceContext(rsd.getText(0, rsd.getLength()));

                Gutter gutter = editor.getScrollPane().getGutter();
                gutter.removeAllTrackingIcons();

                List<Diagnostic> diagnostics = root.getDiagnostics(fileName, true, true);
                for (Diagnostic d : diagnostics) {
                    if (d.hasLocation()) {
                        DefaultParserNotice notice = new DefaultParserNotice(
                                this, d.message, d.line, d.offset, d.length
                        );
                        notice.setLevel(d.isWarning ? ParserNotice.Level.WARNING : ParserNotice.Level.ERROR);
                        gutter.addLineTrackingIcon(d.line, d.isWarning ? CodeEditorBase.ICON_WARNING : CodeEditorBase.ICON_ERROR, d.message);
                        result.addNotice(notice);
                    }
                }
                result.setParseTime(System.currentTimeMillis() - start);
            } catch (BadLocationException ble) {
                StrangeEons.log.log(Level.WARNING, ble, null);
                result.setError(ble);
            }
            return result;
        }
    }

    private class TSCompletionProvider extends CompletionProviderBase {

        public TSCompletionProvider() {
            setAutoActivationRules(true, ".@");
            setParameterizedCompletionParams('(', ", ", ')');
            setParameterChoicesProvider((textComponent, parameter) -> {
                if (parameter == null || !"libraryName".equals(parameter.getName())) {
                    return Collections.emptyList();
                }
                String text = textComponent.getText();
                int caret = textComponent.getCaretPosition();
                Matcher libraryCall = LIBRARY_CALL_ARGUMENT_PATTERN.matcher(text.substring(0, caret));
                if (!libraryCall.find()) {
                    return Collections.emptyList();
                }
                String prefix = libraryCall.group(2);
                List<Completion> choices = new ArrayList<>();
                for (String libraryName : ScriptMonkey.getLibraryNames()) {
                    if (!libraryName.equalsIgnoreCase("common")
                            && libraryName.toLowerCase().startsWith(prefix.toLowerCase())) {
                        choices.add(new LibraryCompletion(this, libraryName, prefix, false));
                    }
                }
                for (String scriptIdentifier : ScriptMonkey.getProjectScriptIdentifiers()) {
                    if (scriptIdentifier.toLowerCase().startsWith(prefix.toLowerCase())) {
                        choices.add(new LibraryCompletion(this, scriptIdentifier, prefix, false));
                    }
                }
                return choices;
            });
        }

        @Override
        public List<Completion> getCompletions(JTextComponent comp) {
            return getCompletionsImpl(comp);
        }

        @Override
        public boolean isAutoActivateOkay(JTextComponent textComponent, int typedCharacter) {
            if (textComponent == null || !(textComponent.getDocument() instanceof RSyntaxDocument)) {
                return super.isAutoActivateOkay(textComponent, typedCharacter);
            }
            RSyntaxDocument document = (RSyntaxDocument) textComponent.getDocument();
            int caret = textComponent.getCaretPosition();
            if (caret <= 0) {
                return false;
            }
            int line = document.getDefaultRootElement().getElementIndex(caret);
            int lineStart = document.getDefaultRootElement().getElement(line).getStartOffset();
            Token token = document.getTokenListForLine(line);
            int offset = caret - lineStart;
            while (token != null) {
                if (token.containsPosition(offset)) {
                    int type = token.getType();
                    if (token.isComment()
                            || type == TokenTypes.LITERAL_STRING_DOUBLE_QUOTE
                            || type == TokenTypes.LITERAL_CHAR
                            || type == TokenTypes.LITERAL_BACKQUOTE
                            || type == TokenTypes.ERROR_STRING_DOUBLE
                            || type == TokenTypes.REGEX) {
                        return false;
                    }
                    break;
                }
                token = token.getNextToken();
            }
            return super.isAutoActivateOkay(textComponent, typedCharacter);
        }

        @Override
        protected List<Completion> getCompletionsImpl(JTextComponent jtc) {
            if (root == null || fileName == null || !TSLanguageServices.getShared().isLoaded()) {
                return Collections.emptyList();
            }
            if (warmUpInProgress) {
                return Collections.emptyList();
            }

            String text = jtc.getText();
            updateSourceContext(text);
            
            final String prefix = getAlreadyEnteredText(jtc);
            final int caret = jtc.getCaretPosition();

            Matcher libraryCall = LIBRARY_CALL_ARGUMENT_PATTERN.matcher(text.substring(0, caret));
            if (libraryCall.find()) {
                String libraryPrefix = libraryCall.group(2);
                List<Completion> libraryResults = new ArrayList<>();
                for (String libraryName : ScriptMonkey.getLibraryNames()) {
                    if (!libraryName.equalsIgnoreCase("common")
                            && libraryName.startsWith(libraryPrefix)) {
                        libraryResults.add(new LibraryCompletion(this, libraryName, libraryPrefix, false));
                    }
                }
                for (String scriptIdentifier : ScriptMonkey.getProjectScriptIdentifiers()) {
                    if (scriptIdentifier.startsWith(libraryPrefix)) {
                        libraryResults.add(new LibraryCompletion(this, scriptIdentifier, libraryPrefix, false));
                    }
                }
                if (libraryPrefix.isEmpty() || "res://".startsWith(libraryPrefix)) {
                    libraryResults.add(new LibraryCompletion(this, "res://", libraryPrefix, false));
                }
                if (libraryPrefix.isEmpty() || "project://".startsWith(libraryPrefix)) {
                    libraryResults.add(new LibraryCompletion(this, "project://", libraryPrefix, false));
                }
                if (!libraryResults.isEmpty()) {
                    return libraryResults;
                }
            }

            Matcher javaPrefix = JAVA_COMPLETION_PREFIX_PATTERN.matcher(text.substring(0, caret));
            if (javaPrefix.find()) {
                String qualifiedPrefix = javaPrefix.group(1);
                if (qualifiedPrefix.startsWith("java.")
                        || qualifiedPrefix.startsWith("javax.")
                        || qualifiedPrefix.startsWith("arkham.")
                        || qualifiedPrefix.startsWith("ca.")
                        || qualifiedPrefix.startsWith("resources.")
                        || qualifiedPrefix.startsWith("gamedata.")) {
                    List<Completion> javaResults = new ArrayList<>();
                    javaResults.addAll(getJavaPackageCompletions(qualifiedPrefix));
                    javaResults.addAll(getJavaClassCompletions(qualifiedPrefix));
                    if (!javaResults.isEmpty()) {
                        return javaResults;
                    }
                }
            }

            String requestKey = completionRequestKey(prefix, caret, text);
            CompletionInfo info = null;
            if (requestKey.equals(completionKey) && cachedCompletionInfo != null) {
                info = cachedCompletionInfo;
            } else if (!requestKey.equals(completionRequestKey)) {
                completionRequestKey = requestKey;
                final int requestedCaret = caret;
                final String requestedPrefix = prefix;
                root.getCodeCompletions(fileName, caret, result -> {
                    if (!requestKey.equals(completionRequestKey)) {
                        return;
                    }
                    if (result != null) {
                        completionKey = requestKey;
                        cachedCompletionInfo = result;
                    } else if (requestKey.equals(completionKey)) {
                        completionKey = null;
                        cachedCompletionInfo = null;
                    }
                    completionRequestKey = null;
                    if (result != null && shouldAutoRefreshPopup(requestedCaret, requestedPrefix)) {
                        ac.doCompletion();
                    }
                });
            }
            List<Completion> results = new ArrayList<>();
            if (!prefix.isEmpty() && prefix.indexOf('.') < 0) {
                for (String libraryName : ScriptMonkey.getLibraryNames()) {
                    if (!libraryName.equalsIgnoreCase("common")
                            && libraryName.toLowerCase().startsWith(prefix.toLowerCase())) {
                        results.add(new LibraryCompletion(this, libraryName, prefix, true));
                    }
                }
            }
            if (info == null) {
                return results;
            }
            for (CompletionInfo.Entry entry : info.entries) {
                if (entry.getTextToInsert().startsWith(prefix)) {
                    TSCompletion tc = createTSCompletion(entry, this, fileName, caret, prefix);
                    if (tc != null) {
                        results.add(tc);
                    }
                }
            }
            return results;
        }

        private List<Completion> getJavaPackageCompletions(String qualifiedPrefix) {
            List<Completion> javaResults = new ArrayList<>();
            for (String packageName : JavaTypes.getJavaPackageSuggestions(qualifiedPrefix)) {
                if (packageName.toLowerCase().startsWith(qualifiedPrefix.toLowerCase())) {
                    javaResults.add(new JavaCompletion(this, packageName, qualifiedPrefix));
                }
            }
            return javaResults;
        }

        private List<Completion> getJavaClassCompletions(String qualifiedPrefix) {
            List<Completion> javaResults = new ArrayList<>();
            for (String className : JavaTypes.getJavaClassSuggestions(qualifiedPrefix)) {
                if (className.toLowerCase().startsWith(qualifiedPrefix.toLowerCase())) {
                    javaResults.add(new JavaCompletion(this, className, qualifiedPrefix));
                }
            }
            return javaResults;
        }

        private boolean isJavaQualifiedPrefix(String qualifiedPrefix) {
            return qualifiedPrefix.startsWith("java.")
                    || qualifiedPrefix.startsWith("javax.")
                    || qualifiedPrefix.startsWith("arkham.")
                    || qualifiedPrefix.startsWith("ca.")
                    || qualifiedPrefix.startsWith("resources.")
                    || qualifiedPrefix.startsWith("gamedata.");
        }

        @Override
        public String getAlreadyEnteredText(JTextComponent comp) {
            Document doc = comp.getDocument();

            int dot = comp.getCaretPosition();
            Element root = doc.getDefaultRootElement();
            int index = root.getElementIndex(dot);
            Element elem = root.getElement(index);
            int start = elem.getStartOffset();
            int len = dot - start;
            try {
                doc.getText(start, len, seg);
            } catch (BadLocationException ble) {
                ble.printStackTrace();
                return EMPTY_STRING;
            }

            int segEnd = seg.offset + len;
            start = segEnd - 1;
            while (start >= seg.offset && isValidChar(seg.array[start])) {
                start--;
            }
            start++;

            len = segEnd - start;
            return len == 0 ? EMPTY_STRING : new String(seg.array, start, len);

        }
        private Segment seg = new Segment();

        private String getAlreadyEnteredText(String text, int offset) {
            if (text == null || offset < 0) {
                return EMPTY_STRING;
            }
            int end = Math.min(offset, text.length());
            int start = end - 1;
            while (start >= 0 && isValidChar(text.charAt(start))) {
                --start;
            }
            ++start;
            return start == end ? EMPTY_STRING : text.substring(start, end);
        }

        private boolean isValidChar(char ch) {
            return Character.isJavaIdentifierPart(ch) || ch == '@';
        }

        @Override
        public List<Completion> getCompletionsAt(JTextComponent jtc, Point point) {
            if (!(jtc instanceof RTextArea) || root == null || fileName == null
                    || !TSLanguageServices.getShared().isLoaded()
                    || warmUpInProgress) {
                return Collections.emptyList();
            }
            RTextArea textArea = (RTextArea) jtc;
            int offset = textArea.viewToModel2D(point);
            if (offset < 0 || offset > textArea.getDocument().getLength()) {
                return Collections.emptyList();
            }

            String text = jtc.getText();
            updateSourceContext(text);
            String prefix = getAlreadyEnteredText(text, offset);
            String requestKey = completionRequestKey(prefix, offset, text);
            CompletionInfo info = null;
            if (requestKey.equals(pointCompletionKey) && pointCachedCompletionInfo != null) {
                info = pointCachedCompletionInfo;
            } else if (!requestKey.equals(pointCompletionRequestKey)) {
                pointCompletionRequestKey = requestKey;
                root.getCodeCompletions(fileName, offset, result -> {
                    if (!requestKey.equals(pointCompletionRequestKey)) {
                        return;
                    }
                    if (result != null) {
                        pointCompletionKey = requestKey;
                        pointCachedCompletionInfo = result;
                    } else if (requestKey.equals(pointCompletionKey)) {
                        pointCompletionKey = null;
                        pointCachedCompletionInfo = null;
                    }
                    pointCompletionRequestKey = null;
                });
            }

            List<Completion> results = new ArrayList<>();
            String beforeOffset = text.substring(0, offset);
            Matcher libraryCall = LIBRARY_CALL_ARGUMENT_PATTERN.matcher(beforeOffset);
            if (libraryCall.find()) {
                String libraryPrefix = libraryCall.group(2);
                for (String libraryName : ScriptMonkey.getLibraryNames()) {
                    if (!libraryName.equalsIgnoreCase("common")
                            && libraryName.startsWith(libraryPrefix)) {
                        results.add(new LibraryCompletion(this, libraryName, libraryPrefix, false));
                    }
                }
                for (String scriptIdentifier : ScriptMonkey.getProjectScriptIdentifiers()) {
                    if (scriptIdentifier.startsWith(libraryPrefix)) {
                        results.add(new LibraryCompletion(this, scriptIdentifier, libraryPrefix, false));
                    }
                }
                if (libraryPrefix.isEmpty() || "res://".startsWith(libraryPrefix)) {
                    results.add(new LibraryCompletion(this, "res://", libraryPrefix, false));
                }
                if (libraryPrefix.isEmpty() || "project://".startsWith(libraryPrefix)) {
                    results.add(new LibraryCompletion(this, "project://", libraryPrefix, false));
                }
            }

            Matcher javaPrefix = JAVA_COMPLETION_PREFIX_PATTERN.matcher(beforeOffset);
            if (javaPrefix.find()) {
                String qualifiedPrefix = javaPrefix.group(1);
                if (isJavaQualifiedPrefix(qualifiedPrefix)) {
                    results.addAll(getJavaPackageCompletions(qualifiedPrefix));
                    results.addAll(getJavaClassCompletions(qualifiedPrefix));
                }
            }

            if (info != null) {
                for (CompletionInfo.Entry entry : info.entries) {
                    if (entry.getTextToInsert().startsWith(prefix)) {
                        TSCompletion completion =
                                createTSCompletion(entry, this, fileName, offset, prefix);
                        if (completion != null) {
                            results.add(completion);
                        }
                    }
                }
            }
            return results;
        }

        @Override
        public List<ParameterizedCompletion> getParameterizedCompletions(JTextComponent jtc) {
            String beforeCaret = jtc.getText().substring(0, jtc.getCaretPosition());
            if (USE_LIBRARY_PARAMETER_PATTERN.matcher(beforeCaret).find()) {
                List<ParameterizedCompletion> useLibrary = new ArrayList<>(1);
                useLibrary.add(new UseLibraryParameterCompletion(this));
                return useLibrary;
            }
            if (root == null || fileName == null || !TSLanguageServices.getShared().isLoaded()) {
                return Collections.emptyList();
            }
            int caret = jtc.getCaretPosition();
            String text = jtc.getText();
            updateSourceContext(text);
            putSignatureHelp(signatureHelpKey(caret, text), root.getSignatureHelp(fileName, caret));
            root.getSignatureHelp(fileName, caret, help -> putSignatureHelp(signatureHelpKey(caret, text), help));
            CompletionInfo info = cachedCompletionInfo;
            if (info == null) {
                return Collections.emptyList();
            }
            List<ParameterizedCompletion> results = new ArrayList<>();
            for (CompletionInfo.Entry entry : info.entries) {
                if ("method".equals(entry.kind) || "function".equals(entry.kind) || "constructor".equals(entry.kind)) {
                    TSCompletion completion = createTSCompletion(entry, this, fileName, jtc.getCaretPosition(), "");
                    if (completion != null) {
                        results.add(completion);
                    }
                }
            }
            return results;
        }
    }

    private class JavaCompletion implements Completion, IconProvider {
        private final CompletionProvider provider;
        private final String name;
        private final String prefix;

        JavaCompletion(CompletionProvider provider, String name, String prefix) {
            this.provider = provider;
            this.name = name;
            this.prefix = prefix;
        }

        @Override
        public int compareTo(Completion rhs) {
            return 0;
        }

        @Override
        public String getAlreadyEntered(JTextComponent jtc) {
            return prefix;
        }

        @Override
        public Icon getIcon() {
            return ICON_CLASS;
        }

        @Override
        public String getInputText() {
            return name;
        }

        @Override
        public CompletionProvider getProvider() {
            return provider;
        }

        @Override
        public int getRelevance() {
            return 2;
        }

        @Override
        public String getReplacementText() {
            return name;
        }

        @Override
        public String getSummary() {
            return "Java package or class: <code>" + EscapeUtil.escapeHtml(name) + "</code>";
        }

        @Override
        public String getToolTipText() {
            return getSummary();
        }
    }

    private class LibraryCompletion implements Completion, IconProvider {
        private final CompletionProvider provider;
        private final String libraryName;
        private final String prefix;
        private final boolean insertUseLibraryStatement;

        LibraryCompletion(CompletionProvider provider, String libraryName, String prefix, boolean insertUseLibraryStatement) {
            this.provider = provider;
            this.libraryName = libraryName;
            this.prefix = prefix;
            this.insertUseLibraryStatement = insertUseLibraryStatement;
        }

        @Override
        public int compareTo(Completion rhs) {
            return 0;
        }

        @Override
        public String getAlreadyEntered(JTextComponent jtc) {
            return prefix;
        }

        @Override
        public Icon getIcon() {
            return ICON_MODULE;
        }

        @Override
        public String getInputText() {
            return libraryName;
        }

        @Override
        public CompletionProvider getProvider() {
            return provider;
        }

        @Override
        public int getRelevance() {
            return 1;
        }

        @Override
        public String getReplacementText() {
            return insertUseLibraryStatement
                    ? "useLibrary(\"" + libraryName + "\");"
                    : libraryName;
        }

        @Override
        public String getSummary() {
            if (insertUseLibraryStatement) {
                return "Load the <code>" + EscapeUtil.escapeHtml(libraryName)
                        + "</code> script library with <code>useLibrary</code>.";
            }
            if (libraryName.startsWith("res://")) {
                return "Load a plugin resource script with <code>useLibrary(\""
                        + EscapeUtil.escapeHtml(libraryName) + "\")</code>.";
            }
            if (libraryName.startsWith("project://")) {
                return "Load a script from the open project with <code>useLibrary(\""
                        + EscapeUtil.escapeHtml(libraryName) + "\")</code>.";
            }
            return "Standard script library <code>"
                    + EscapeUtil.escapeHtml(libraryName)
                    + "</code>. Loaded with <code>useLibrary</code>.";
        }

        @Override
        public String getToolTipText() {
            return getSummary();
        }

        @Override
        public String toString() {
            return libraryName;
        }
    }

    private class UseLibraryParameterCompletion implements Completion, ParameterizedCompletion {
        private final CompletionProvider provider;

        UseLibraryParameterCompletion(CompletionProvider provider) {
            this.provider = provider;
        }

        @Override
        public int compareTo(Completion rhs) {
            return 0;
        }

        @Override
        public String getAlreadyEntered(JTextComponent jtc) {
            return "";
        }

        @Override
        public Icon getIcon() {
            return ICON_MODULE;
        }

        @Override
        public String getInputText() {
            return "useLibrary";
        }

        @Override
        public CompletionProvider getProvider() {
            return provider;
        }

        @Override
        public int getRelevance() {
            return 1;
        }

        @Override
        public String getReplacementText() {
            return "useLibrary";
        }

        @Override
        public String getSummary() {
            return "Loads a standard script library or a script resource.";
        }

        @Override
        public String getToolTipText() {
            return getSummary();
        }

        @Override
        public String getDefinitionString() {
            return "useLibrary(libraryName: string): void";
        }

        @Override
        public ParameterizedCompletion.Parameter getParam(int index) {
            if (index != 0) {
                return null;
            }
            ParameterizedCompletion.Parameter parameter =
                    new ParameterizedCompletion.Parameter("string", "libraryName");
            parameter.setDescription(
                    "Standard library name, res:// plugin resource, or project:// script URL.");
            return parameter;
        }

        @Override
        public int getParamCount() {
            return 1;
        }

        @Override
        public boolean getShowParameterToolTip() {
            return true;
        }

        @Override
        public ParameterizedCompletionInsertionInfo getInsertionInfo(JTextComponent jtc, boolean replaceTabs) {
            return new ParameterizedCompletionInsertionInfo();
        }
    }

    private TSCompletion createTSCompletion(CompletionInfo.Entry source, CompletionProvider provider, String fileName, int position, String prefix) {
        TSCompletion comp = null;

        if (source.insertText == null) {
            if (source.name != null && source.name.startsWith(prefix)) {
                comp = new TSCompletion();
            }
        } else if (source.name != null && source.name.startsWith(prefix)) {
            comp = new TSCompletion();
        }

        // fill in common basic values --- avoids need for long constructor
        if (comp != null) {
            comp.provider = provider;
            comp.source = source;
            comp.fileName = fileName;
            comp.position = position;
            comp.prefix = prefix;
        }

        return comp;
    }

    /**
     * Base class for TypeScript completions.
     */
    private class TSCompletion implements Completion, IconProvider, SecondaryTextProvider, ParameterizedCompletion {

        private CompletionProvider provider;
        private CompletionInfo.Entry source;
        private String fileName;
        private int position;
        private String prefix;
        private CompletionInfo.EntryDetails details;
        private boolean detailsRequested;

        public TSCompletion() {
        }

        private void applyCodeAction(String description) {
            if (description == null || !description.startsWith("se-action:")
                    || details == null || details.actions == null) {
                return;
            }
            try {
                int index = Integer.parseInt(description.substring("se-action:".length()));
                if (index < 0 || index >= details.actions.size()) {
                    return;
                }
                CodeAction action = details.actions.get(index);
                if (action != null && action.hasApplicableChanges(fileName, editor)) {
                    action.apply(editor, fileName);
                }
            } catch (NumberFormatException ex) {
                StrangeEons.log.log(Level.WARNING, "invalid code action link", ex);
            }
        }

        @Override
        public int compareTo(Completion rhs) {
            // completions are already sorted
            return 0;
        }

        @Override
        public String getAlreadyEntered(JTextComponent jtc) {
            return prefix;
        }

        @Override
        public Icon getIcon() {
            return TypeScriptCodeSupport.iconForKind(source.kind, source.kindModifiers);
        }

        @Override
        public String getInputText() {
            return source.name;
        }

        @Override
        public CompletionProvider getProvider() {
            return provider;
        }

        @Override
        public int getRelevance() {
            return 0;
        }

        @Override
        public String getReplacementText() {
            return source.getTextToInsert();
        }

        @Override
        public String getDefinitionString() {
            if (details != null && details.display != null) {
                return prettifyJavaTypeDisplay(details.display);
            }
            String detailsKey = fileName + '\0' + position + '\0'
                    + editor.getText().hashCode() + '\0' + source.name;
            CompletionInfo.EntryDetails cached = completionDetails.get(detailsKey);
            return cached == null ? source.name
                    : cached.display == null ? source.name : prettifyJavaTypeDisplay(cached.display);
        }

        @Override
        public ParameterizedCompletion.Parameter getParam(int index) {
            List<ParameterizedCompletion.Parameter> params = getParameters();
            return index >= 0 && index < params.size() ? params.get(index) : null;
        }

        @Override
        public int getParamCount() {
            return getParameters().size();
        }

        @Override
        public boolean getShowParameterToolTip() {
            return "method".equals(source.kind) || "function".equals(source.kind)
                    || "constructor".equals(source.kind);
        }

        @Override
        public ParameterizedCompletionInsertionInfo getInsertionInfo(JTextComponent jtc, boolean replaceTabs) {
            ParameterizedCompletionInsertionInfo info = new ParameterizedCompletionInsertionInfo();
            info.setTextToInsert(getReplacementText());
            return info;
        }

        private List<ParameterizedCompletion.Parameter> getParameters() {
            SignatureHelp signatureHelp = null;
            if (editor != null && root != null && fileName != null) {
                String text = editor.getText();
                int caret = editor.getCaretPosition();
                String signatureKey = signatureHelpKey(caret, text);
                signatureHelp = signatureHelpCache.get(signatureKey);
                if (signatureHelp == null && !warmUpInProgress && TSLanguageServices.getShared().isLoaded()) {
                    updateSourceContext(text);
                    signatureHelp = root.getSignatureHelp(fileName, caret);
                    putSignatureHelp(signatureKey, signatureHelp);
                }
            }
            if (signatureHelp == null) {
                signatureHelp = signatureHelpCache.get(signatureHelpKey(position, editor == null ? null : editor.getText()));
            }
            if (signatureHelp != null && signatureHelp.items != null
                    && signatureHelp.selectedItem >= 0
                    && signatureHelp.selectedItem < signatureHelp.items.size()) {
                SignatureHelp.Signature signature = signatureHelp.items.get(signatureHelp.selectedItem);
                if (signature != null && signature.parameters != null) {
                    List<ParameterizedCompletion.Parameter> result =
                            new ArrayList<>(signature.parameters.size());
                    for (SignatureHelp.Parameter parameter : signature.parameters) {
                        if (parameter == null) continue;
                        String name = parameter.name == null ? "" : parameter.name.trim();
                        String type = parameter.display == null
                                ? "" : prettifyJavaTypeDisplay(parameter.display).trim();
                        ParameterizedCompletion.Parameter p =
                                new ParameterizedCompletion.Parameter(type, name);
                        if (parameter.documentation != null && !parameter.documentation.isBlank()) {
                            p.setDescription(parameter.documentation);
                        }
                        result.add(p);
                    }
                    if (!result.isEmpty()) {
                        return result;
                    }
                }
            }
            String definition = getDefinitionString();
            int open = definition.indexOf('(');
            int close = open < 0 ? -1 : findClosingParen(definition, open);
            if (open < 0 || close < 0) {
                return Collections.emptyList();
            }
            List<String> parts = splitParameters(definition.substring(open + 1, close));
            if (parts.isEmpty()) {
                return Collections.emptyList();
            }
            List<ParameterizedCompletion.Parameter> result = new ArrayList<>(parts.size());
            for (String part : parts) {
                part = part.trim();
                if (part.isEmpty()) continue;
                int colon = part.indexOf(':');
                String name = colon >= 0 ? part.substring(0, colon).trim() : part.trim();
                String type = colon >= 0 ? part.substring(colon + 1).trim() : "";
                if (name.startsWith("...")) name = name.substring(3);
                result.add(new ParameterizedCompletion.Parameter(type, name));
            }
            return result;
        }

        private int findClosingParen(String text, int open) {
            int depth = 0;
            for (int i = open; i < text.length(); ++i) {
                char c = text.charAt(i);
                if (c == '(') {
                    ++depth;
                } else if (c == ')') {
                    --depth;
                    if (depth == 0) return i;
                }
            }
            return -1;
        }

        private List<String> splitParameters(String text) {
            List<String> parts = new ArrayList<>();
            int start = 0;
            int parentheses = 0;
            int brackets = 0;
            int braces = 0;
            int angles = 0;
            for (int i = 0; i < text.length(); ++i) {
                char c = text.charAt(i);
                switch (c) {
                    case '(':
                        ++parentheses;
                        break;
                    case ')':
                        --parentheses;
                        break;
                    case '[':
                        ++brackets;
                        break;
                    case ']':
                        --brackets;
                        break;
                    case '{':
                        ++braces;
                        break;
                    case '}':
                        --braces;
                        break;
                    case '<':
                        ++angles;
                        break;
                    case '>':
                        --angles;
                        break;
                    case ',':
                        if (parentheses == 0 && brackets == 0 && braces == 0 && angles == 0) {
                            String part = text.substring(start, i).trim();
                            if (!part.isEmpty()) parts.add(part);
                            start = i + 1;
                        }
                        break;
                }
            }
            String tail = text.substring(start).trim();
            if (!tail.isEmpty()) parts.add(tail);
            return parts;
        }

        @Override
        public String getSummary() {
            if (!TSLanguageServices.getShared().isLoaded()) {
                return null;
            }
            String detailsKey = fileName + '\0' + position + '\0'
                    + editor.getText().hashCode() + '\0' + source.name;
            if (details == null) {
                details = completionDetails.get(detailsKey);
            }
            if (details != null) {
                String markup = details.toMarkup(markdown, styleTag);
                if (details.actions != null && !details.actions.isEmpty()) {
                    StringBuilder actions = new StringBuilder(128);
                    actions.append("<p class='head'>Quick fixes:</p>");
                    for (int i = 0; i < details.actions.size(); ++i) {
                        CodeAction action = details.actions.get(i);
                        if (action == null || action.description == null
                                || !action.hasApplicableChanges(fileName, editor)) {
                            continue;
                        }
                        String label = action.description;
                        if (action.hasExternalChanges(fileName, editor)) {
                            label += " (current file only)";
                        }
                        actions.append("<p><a href='se-action:")
                                .append(i)
                                .append("'>")
                                .append(EscapeUtil.escapeHtml(label))
                                .append("</a></p>");
                    }
                    markup += actions;
                }
                return markup;
            }
            if (root != null && !detailsRequested) {
                detailsRequested = true;
                root.getCodeCompletionDetails(fileName, position, source, result -> {
                    details = prettifyEntryDetailsDisplay(result);
                    if (result != null) {
                        completionDetails.put(detailsKey, result);
                    }
                });
            }
            return null;
        }

        @Override
        public String getToolTipText() {
            return null;
        }

        @Override
        public String getText() {
            return source.name;
        }

        @Override
        public String getSecondaryText() {
            if (source.sourceDisplay != null && !source.sourceDisplay.isBlank()) {
                return source.sourceDisplay;
            }
            return source.kind;
        }

        @Override
        public String toString() {
            String s = source.name + " — ";
            if (source.kindModifiers != null && !source.kindModifiers.isEmpty()) {
                s += source.kindModifiers + ' ' + source.kind;
            } else {
                s += source.kind;
            }
            return s;
        }
    }

    @Override
    public Navigator createNavigator(NavigationHost host) {
        return new Navigator() {
            private final List<NavigationPoint> points = new ArrayList<>(32);
            private NavigationTree latestRequest;
            private int requestNumber = 0;

            @Override
            public List<NavigationPoint> getNavigationPoints(String sourceText) {
                if (!TSLanguageServices.getShared().isLoaded()) {
                    return ASYNC_RETRY;
                }
                
                if (latestRequest == null || root == null) {
                    if (root != null) {
                        final int expectedRequest = ++requestNumber;
                        root.add(fileName, sourceText);
                            root.getNavigationTree(fileName, (tree) -> {
                            if (expectedRequest == requestNumber) {
                                latestRequest = tree;
                                host.refreshNavigator();
                            }
                            });
                    } else {
                        // compilation root does not exist yet, check again later
                        return ASYNC_RETRY;
                    }
                    return points;
                }

                try {
                    points.clear();
                    addPoints(points, latestRequest, -1);
                    Collections.sort(points);
                } finally {
                    latestRequest = null;
                }
                return points;
            }

            private void addPoints(List<NavigationPoint> points, NavigationTree tree, int level) {
                if (level >= 0 && tree.location != null) {
                    String longDesc = tree.kind + ' ' + tree.name;
                    if (tree.kindModifiers != null) {
                        longDesc = tree.kindModifiers.replace(',', ' ') + ' ' + longDesc;
                    }
                    NavigationPoint nav = new NavigationPoint(tree.name, longDesc, tree.location.start, level, iconForKind(tree.kind, tree.kindModifiers));
                    points.add(nav);
                }
                if (tree.children != null) {
                    ++level;
                    final int len = tree.children.size();
                    for (int i = 0; i < len; ++i) {
                        addPoints(points, tree.children.get(i), level);
                    }
                }
            }
        };
    }

    static Icon iconForKind(String kind, String kindModifiers) {
        Icon icon;
        switch (kind) {
            case "keyword":
                icon = ICON_KEYWORD;
                break;
            case "module":
            case "external module name":
                icon = ICON_MODULE;
                break;
            case "class":
            case "local class":
                icon = ICON_CLASS;
                break;
            case "interface":
                icon = ICON_INTERFACE;
                break;
            case "enum":
                icon = ICON_ENUM;
                break;
            case "enum member":
                icon = ICON_ENUM_MEMBER;
                break;
            case "var":
            case "local var":
                icon = ICON_VAR;
                break;
            case "let":
                icon = ICON_LET;
                break;
            case "const":
                icon = ICON_CONST;
                break;
            case "function":
            case "local function":
                icon = ICON_FUNCTION;
                break;
            case "method":
            case "constructor":
                icon = ICON_METHOD;
                break;
            case "getter":
                icon = ICON_GETTER;
                break;
            case "setter":
                icon = ICON_SETTER;
                break;
            case "property":
                icon = ICON_PROPERTY;
                break;
            case "type":
                icon = ICON_TYPE;
                break;
            case "alias":
                icon = ICON_ALIAS;
                break;
            case "primitive type":
                icon = ICON_PRIMITIVE;
                break;
            case "call":
            case "construct":
                icon = ICON_CALL;
                break;
            case "index":
                icon = ICON_INDEX;
                break;
            case "parameter":
                icon = ICON_PARAMETER;
                break;
            case "type parameter":
                icon = ICON_TYPE_PARAMETER;
                break;
            case "label":
                icon = ICON_LABEL;
                break;
            case "directory":
                icon = ICON_DIRECTORY;
                break;
            // "JSX attribute", "string", "link", "link name", "link text"
            default:
                icon = ICON_NONE;
                break;
        }
        return icon;
    }
    
    private String styleTag;
    private MarkdownTransformer markdown;

    private String completionRequestKey(String prefix, int offset, String text) {
        return prefix + '\0' + offset + '\0' + text.hashCode();
    }

    private boolean shouldAutoRefreshPopup(int requestedCaret, String requestedPrefix) {
        if (ac == null || ac.isPopupVisible() || editor == null) {
            return false;
        }
        JTextComponent textArea = editor.getTextArea();
        if (textArea == null || !textArea.isFocusOwner()) {
            return false;
        }
        int currentCaret = textArea.getCaretPosition();
        if (currentCaret != requestedCaret) {
            return false;
        }
        String text = textArea.getText();
        String currentPrefix = alreadyEnteredText(text, currentCaret);
        if (completionKey == null) {
            return false;
        }
        return requestedPrefix.equals(currentPrefix)
                && completionKey.equals(completionRequestKey(currentPrefix, currentCaret, text));
    }

    private String alreadyEnteredText(String text, int offset) {
        if (text == null || offset < 0) {
            return "";
        }
        int end = Math.min(offset, text.length());
        int start = end - 1;
        while (start >= 0) {
            char ch = text.charAt(start);
            if (!(Character.isJavaIdentifierPart(ch) || ch == '@')) {
                break;
            }
            --start;
        }
        ++start;
        return start == end ? "" : text.substring(start, end);
    }
    
    private String signatureHelpKey(int position, String text) {
        int hash = text == null ? 0 : text.hashCode();
        return fileName + '\0' + position + '\0' + hash;
    }

    private void putSignatureHelp(String key, SignatureHelp help) {
        if (key == null || help == null) {
            return;
        }
        if (signatureHelpCache.size() >= 128 && !signatureHelpCache.containsKey(key)) {
            signatureHelpCache.clear();
        }
        signatureHelpCache.put(key, help);
    }

    private static <T extends Overview> T prettifyOverviewDisplay(T overview) {
        if (overview != null && overview.display != null) {
            overview.display = prettifyJavaTypeDisplay(overview.display);
        }
        return overview;
    }

    private static <T extends CompletionInfo.EntryDetails> T prettifyEntryDetailsDisplay(T details) {
        if (details != null && details.display != null) {
            details.display = prettifyJavaTypeDisplay(details.display);
        }
        return details;
    }

    private static String prettifyJavaTypeDisplay(String display) {
        if (display == null || display.isEmpty()) {
            return display;
        }
        Map<String, Integer> shortNameCounts = new HashMap<>();
        Matcher countMatcher = JAVA_TYPED_REFERENCE_PATTERN.matcher(display);
        while (countMatcher.find()) {
            ParsedJavaType parsed = parseJavaTypeName(countMatcher.group(1));
            shortNameCounts.merge(parsed.simpleName, 1, Integer::sum);
        }
        Matcher m = JAVA_TYPED_REFERENCE_PATTERN.matcher(display);
        StringBuffer out = new StringBuffer(display.length());
        while (m.find()) {
            String fqcn = m.group(1);
            ParsedJavaType parsed = parseJavaTypeName(fqcn);
            boolean ambiguous = shortNameCounts.getOrDefault(parsed.simpleName, 0) > 1
                    && !parsed.packageName.isEmpty();
            String replacement = ambiguous
                    ? parsed.simpleName + " (" + parsed.packageName + ")" + parsed.arraySuffix
                    : parsed.simpleName + parsed.arraySuffix;
            m.appendReplacement(out, Matcher.quoteReplacement(replacement));
        }
        m.appendTail(out);
        return out.toString();
    }

    private static ParsedJavaType parseJavaTypeName(String fqcn) {
        if (fqcn == null || fqcn.isEmpty()) {
            return new ParsedJavaType("", "", "");
        }
        int arrayDepth = 0;
        while (fqcn.endsWith("[]")) {
            fqcn = fqcn.substring(0, fqcn.length() - 2);
            ++arrayDepth;
        }
        int dot = fqcn.lastIndexOf('.');
        String packageName = dot >= 0 ? fqcn.substring(0, dot) : "";
        String simpleName = dot >= 0 ? fqcn.substring(dot + 1) : fqcn;
        StringBuilder arraySuffix = new StringBuilder(arrayDepth * 2);
        for (int i = 0; i < arrayDepth; ++i) {
            arraySuffix.append("[]");
        }
        return new ParsedJavaType(simpleName, packageName, arraySuffix.toString());
    }

    private static final class ParsedJavaType {
        final String simpleName;
        final String packageName;
        final String arraySuffix;

        ParsedJavaType(String simpleName, String packageName, String arraySuffix) {
            this.simpleName = simpleName;
            this.packageName = packageName;
            this.arraySuffix = arraySuffix;
        }
    }
}
