package ca.cgjennings.ui.textedit;

import ca.cgjennings.algo.StaggeredDelay;
import ca.cgjennings.apps.arkham.StrangeEons;
import ca.cgjennings.apps.arkham.plugins.ScriptMonkey;
import ca.cgjennings.apps.arkham.plugins.typescript.CompilationFactory;
import ca.cgjennings.apps.arkham.plugins.typescript.CompilationRoot;
import ca.cgjennings.apps.arkham.plugins.typescript.CompletionInfo;
import ca.cgjennings.apps.arkham.plugins.typescript.Diagnostic;
import ca.cgjennings.apps.arkham.plugins.typescript.EditableSourceUnit;
import ca.cgjennings.apps.arkham.plugins.typescript.JavaTypes;
import ca.cgjennings.apps.arkham.plugins.typescript.NavigationTree;
import ca.cgjennings.apps.arkham.plugins.typescript.Overview;
import ca.cgjennings.apps.arkham.plugins.typescript.SourceUnit;
import ca.cgjennings.apps.arkham.plugins.typescript.TSLanguageServices;
import ca.cgjennings.apps.arkham.project.ProjectUtilities;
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
import javax.swing.text.BadLocationException;
import javax.swing.text.Document;
import javax.swing.text.Element;
import javax.swing.text.JTextComponent;
import javax.swing.text.Segment;
import org.fife.ui.autocomplete.AutoCompletion;
import org.fife.ui.autocomplete.Completion;
import org.fife.ui.autocomplete.DescWindowVisibility;
import org.fife.ui.autocomplete.CompletionProvider;
import org.fife.ui.autocomplete.CompletionProviderBase;
import org.fife.ui.autocomplete.ParameterizedCompletion;
import org.fife.ui.rsyntaxtextarea.RSyntaxDocument;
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
    private long overviewKey = -1L;
    private long overviewRequestKey = -1L;
    private Overview cachedOverview;
    private String completionKey;
    private String completionRequestKey;
    private CompletionInfo cachedCompletionInfo;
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
            generatedUnits.put(auxiliaryUnitPath("lib", "common", ".js"), commonSource);
            collectDependencies(commonSource, generatedUnits, importedLibraries, importedClasses, importedPackages, 1);
        } catch (IOException ex) {
            StrangeEons.log.log(Level.FINE, "could not load common library type context", ex);
        }
        collectDependencies(sourceText, generatedUnits, importedLibraries, importedClasses, importedPackages, 0);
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
            if (key == overviewKey) {
                return cachedOverview == null ? null : cachedOverview.toMarkup(markdown, styleTag);
            }
            if (key != overviewRequestKey) {
                overviewRequestKey = key;
                updateSourceContext(text);
                root.getOverview(fileName, offset, overview -> {
                    overviewKey = key;
                    cachedOverview = overview;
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
            setAutoActivationRules(true, ".");
        }

        @Override
        public List<Completion> getCompletions(JTextComponent comp) {
            return getCompletionsImpl(comp);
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
            
            String requestKey = prefix + '\0' + caret + '\0' + text.hashCode();
            CompletionInfo info = null;
            if (requestKey.equals(completionKey)) {
                info = cachedCompletionInfo;
            } else if (!requestKey.equals(completionRequestKey)) {
                completionRequestKey = requestKey;
                root.getCodeCompletions(fileName, caret, result -> {
                    if (!requestKey.equals(completionRequestKey)) {
                        return;
                    }
                    completionKey = requestKey;
                    cachedCompletionInfo = result;
                    completionRequestKey = null;
                    if (result != null) {
                        ac.doCompletion();
                    }
                });
            }
            if (info == null) {
                return Collections.emptyList();
            }
            List<Completion> results = new ArrayList<>(info.entries.size());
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

        private boolean isValidChar(char ch) {
            return Character.isJavaIdentifierPart(ch) || ch == '@';
        }

        @Override
        public List<Completion> getCompletionsAt(JTextComponent jtc, Point point) {
            return Collections.emptyList();
        }

        @Override
        public List<ParameterizedCompletion> getParameterizedCompletions(JTextComponent jtc) {
            return Collections.emptyList();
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
    private class TSCompletion implements Completion, IconProvider, SecondaryTextProvider {

        private CompletionProvider provider;
        private CompletionInfo.Entry source;
        private String fileName;
        private int position;
        private String prefix;
        private CompletionInfo.EntryDetails details;
        private boolean detailsRequested;

        public TSCompletion() {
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
        public String getSummary() {
            if (!TSLanguageServices.getShared().isLoaded()) {
                return null;
            }
            String detailsKey = fileName + '\0' + position + '\0' + source.name;
            if (details == null) {
                details = completionDetails.get(detailsKey);
            }
            if (details != null) {
                return details.toMarkup(markdown, styleTag);
            }
            if (root != null && !detailsRequested) {
                detailsRequested = true;
                root.getCodeCompletionDetails(fileName, position, source, result -> {
                    details = result;
                    if (result != null) {
                        completionDetails.put(detailsKey, result);
                    }
                    if (ac != null) {
                        ac.doCompletion();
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
}
