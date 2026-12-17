// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * An abbreviation table stores a set of abbreviations. Abbreviations can be
 * matched against a context string, which typically consists of the last
 * several characters that were typed.
 */
declare class AbbreviationTable {
  /**
   * Creates a new, empty abbreviation table.
   */
  constructor();
  /**
   * Creates a new abbreviation table whose entries match the specified source
   * table.
   */
  constructor(p0: AbbreviationTable);
  /**
   * Adds a new abbreviation to the table.
   */
  put(p0: string, p1: string): void;
  /**
   * Returns the expansion of the abbreviation. If an abbreviation is not
   * defined by this table, then <code>null</code> is returned unless this
   * table has a parent. If it has a parent, then the parent's expansion for
   * the abbreviation is returned as if by calling
   * <code>getParent().get( abbrev )</code>.
   */
  ["get"](p0: string): string;
  /**
   * Sets the parent table for this table. If there is no expansion defined
   * for an abbreviation in this table, and the parent table is
   * non-<code>null</code>, then the expansion from the parent table (if any)
   * will be returned instead. The only methods whose return value is affected
   * by the parent are `#get` and `#getMaximumAbbreviationLength`.
   * (For example, `#keySet` returns only the keys immediately defined
   * in this table. It does not include the keys defined in the parent table.)
   */
  setParent(p0: AbbreviationTable): void;
  /**
   * Returns the parent table of this table, or <code>null</code> if this
   * table has no parent defined.
   */
  getParent(): AbbreviationTable;
  /**
   * Returns a set of all of the currently defined abbreviations.
   */
  keySet(): JavaObject<"java.util.Set">;
  /**
   * Removes an abbreviation from the table.
   */
  remove(p0: string): void;
  /**
   * Removes all abbreviations from the table.
   */
  clear(): void;
  /**
   * Returns the number of abbreviations in the table.
   */
  size(): number;
  /**
   * Returns the length of the longest abbreviation in the table, or 0 if the
   * table is empty. If the table has a parent, then the larger of this
   * table's maximum abbreviation and the parent table's is returned.
   */
  getMaximumAbbreviationLength(): number;
  /**
   * Returns the expansion for the longest abbreviation that is a suffix of
   * the context string. Ideally, the context string has length
   * `#getMaximumAbbreviationLength()`, but any length string can be
   * provided.
   */
  expandAbbreviation(p0: string): JavaObject<"ca.cgjennings.ui.textedit.AbbreviationTable.Expansion">;
  /**
   * Expands an abbreviation inline in the specified editor. The context for
   * the expansion will be taken from the text immediately prior to the
   * current caret position. If the context matches an abbreviation, then the
   * abbreviation will be replaced by the expansion
   * and the method will return <code>true</code>. Otherwise, the method
   * returns <code>false</code>. If the editor has a non-empty selection, this
   * method will always return false.
   */
  expandAbbreviation(p0: CodeEditorBase): boolean;
  /**
   * Expands an abbreviation inline in a Swing text component. The context for
   * the expansion will be taken from the text immediately prior to the
   * current caret position. If the context matches an abbreviation, then the
   * abbreviation will be replaced by the expansion and the method will return
   * <code>true</code>. Otherwise, the method returns <code>false</code>. If
   * the editor has a non-empty selection, this method will have no effect.
   */
  expandAbbreviation(p0: JavaObject<"javax.swing.text.JTextComponent">, p1: number): boolean;
  /**
   * Loads an abbreviation table from an input stream.
   */
  load(p0: JavaObject<"java.io.InputStream">): void;
  /**
   * Loads an abbreviation table from a reader.
   */
  load(p0: JavaObject<"java.io.Reader">): void;
  /**
   * Loads an abbreviation table from a URL.
   */
  load(p0: JavaObject<"java.net.URL">): void;
  /**
   * Loads an abbreviation table from a file.
   */
  load(p0: JavaObject<"java.io.File">): void;
  /**
   * Writes an abbreviation table to an output stream.
   */
  store(p0: JavaObject<"java.io.OutputStream">): void;
  /**
   * Writes an abbreviation table to a stream writer.
   */
  store(p0: JavaObject<"java.io.Writer">): void;
  /**
   * Writes an abbreviation table to a file.
   */
  store(p0: JavaObject<"java.io.File">): void;
}
declare type JavaType_ca_cgjennings_ui_textedit_AbbreviationTable = AbbreviationTable;

/**
 * This is the base class for all code editing controls.
 */
declare class CodeEditorBase {
  /**
   * Creates a new code editor control.
   */
  constructor();
  requestFocus(): void;
  requestFocus(p0: JavaObject<"java.awt.event.FocusEvent.Cause">): void;
  requestFocus(p0: boolean): boolean;
  requestFocusInWindow(): boolean;
  requestFocusInWindow(p0: JavaObject<"java.awt.event.FocusEvent.Cause">): boolean;
  addDocumentListener(p0: JavaObject<"javax.swing.event.DocumentListener">): void;
  removeDocumentListener(p0: JavaObject<"javax.swing.event.DocumentListener">): void;
  addCaretListener(p0: JavaObject<"javax.swing.event.CaretListener">): void;
  removeCaretListener(p0: JavaObject<"javax.swing.event.CaretListener">): void;
  addFocusListener(p0: JavaObject<"java.awt.event.FocusListener">): void;
  removeFocusListener(p0: JavaObject<"java.awt.event.FocusListener">): void;
  getFont(): JavaObject<"java.awt.Font">;
  setFont(p0: JavaObject<"java.awt.Font">): void;
  /**
   * Returns a named editor action.
   */
  getAction(p0: string): JavaObject<"javax.swing.Action">;
  getActions(): JavaObject<"javax.swing.Action">[];
  canPerformAction(p0: string): boolean;
  performAction(p0: string): boolean;
  /**
   * Sets the abbreviation table for this editor, replacing any default
   * table determined by the code type.
   */
  setAbbreviationTable(p0: AbbreviationTable): void;
  /**
   * Returns the current abbreviation table for this editor.
   */
  getAbbreviationTable(): AbbreviationTable;
  /**
   * Returns the edited document.
   */
  getDocument(): JavaObject<"javax.swing.text.Document">;
  /**
   * Add a key binding using a string description of the key.
   */
  addKeyBinding(p0: string, p1: JavaObject<"java.lang.Runnable">): void;
  /**
   * Add a key binding to trigger an editor action.
   */
  addKeyBinding(p0: JavaObject<"javax.swing.KeyStroke">, p1: JavaObject<"java.lang.Runnable">): void;
  /**
   * Add a key binding to trigger an editor action.
   */
  addKeyBinding(p0: string, p1: JavaObject<"java.awt.event.ActionListener">): void;
  /**
   * Add a key binding to trigger an editor action.
   */
  addKeyBinding(p0: JavaObject<"javax.swing.KeyStroke">, p1: JavaObject<"java.awt.event.ActionListener">): void;
  /**
   * Add a key binding to trigger an editor action.
   */
  addKeyBinding(p0: string, p1: JavaObject<"javax.swing.Action">): void;
  /**
   * Add a key binding to trigger an editor action.
   */
  addKeyBinding(p0: JavaObject<"javax.swing.KeyStroke">, p1: JavaObject<"javax.swing.Action">): void;
  /**
   * Add a key binding to trigger an editor action.
   */
  addKeyBinding(p0: string, p1: string): void;
  /**
   * Add a key binding to trigger an editor action.
   */
  addKeyBinding(p0: JavaObject<"javax.swing.KeyStroke">, p1: string): void;
  /**
   * Changes the code type used for syntax highlighting and enables any
   * additional support features that are available for the language.
   */
  setCodeType(p0: CodeType): void;
  /**
   * Changes the code type used for syntax highlighting.
   * If advanced editing features are requested, the editor may also install
   * additional features such as code completion and syntax checking, where
   * supported. Otherwise, only basic syntax highlighting is provided.
   */
  setCodeType(p0: CodeType, p1: boolean): void;
  /**
   * Returns the code type used for syntax highlighting and related features.
   */
  getCodeType(): CodeType;
  /**
   * Installs code editing support. A default support package is installed
   * by setting the code type, but this can be used to install custom support.
   */
  setCodeSupport(p0: CodeSupport): void;
  /**
   * Returns the currently installed code support.
   */
  getCodeSupport(): CodeSupport;
  /**
   * Associates the contents of the editor with a file.
   * The editor itself does not use this information, but an attached
   * code support may use this information to offer advanced editing
   * support.
   */
  setFile(p0: JavaObject<"java.io.File">): void;
  /**
   * Returns the file associated with this editor, if any.
   */
  getFile(): JavaObject<"java.io.File">;
  /**
   * Sets whether this editor should be editable. If false, the editor is
   * read-only.
   */
  setEditable(p0: boolean): void;
  /**
   * Returns whether this editor is editable. If false, the editor is
   * read-only.
   */
  isEditable(): boolean;
  /**
   * Sets the initial contents of the editor. This treats the text as if it
   * were the initial content of a new editor (for example, as if editing a
   * newly opened file). It is similar to calling
   * `#setText(java.lang.String)` except that the caret is moved to the
   * start of the document and the undo history is cleared.
   */
  setInitialText(p0: string): void;
  /**
   * Sets the contents of the editor.
   */
  setText(p0: string): void;
  /**
   * Returns the contents of the editor.
   */
  getText(): string;
  /**
   * Returns the text of the specified document region.
   */
  getText(p0: number, p1: number): string;
  /**
   * Returns the text of the document region specified by two offsets.
   */
  getTextRange(p0: number, p1: number): string;
  /**
   * Returns the text of the specified line.
   */
  getLineText(p0: number): string;
  /**
   * Returns the text of the current line, that is, the line containing
   * the caret.
   */
  getLineText(): string;
  /**
   * Returns the length of the specified line.
   */
  getLineLength(p0: number): number;
  /**
   * Returns the currently selected text.
   */
  getSelectedText(): string;
  /**
   * Replaces the selection with the specified text, selecting the new text.
   */
  setSelectedText(p0: string): void;
  /**
   * Returns the selected lines as an array of strings.
   */
  getSelectedLineText(p0: boolean): string[];
  /**
   * Replaces the selection with the lines in the provided array.
   */
  setSelectedLineText(p0: string[]): void;
  /**
   * Inserts the specified text at the given offset.
   */
  insert(p0: string, p1: number): void;
  /**
   * Replaces the selection with new text. If there is no
   * selection, inserts text at the caret position.
   */
  replaceSelection(p0: string): void;
  /**
   * Replaces the specified text range with new text.
   */
  replaceRange(p0: string, p1: number, p2: number): void;
  /**
   * Returns the document length, in characters.
   */
  getLength(): number;
  /**
   * Returns the selected text's start position. Returns 0 for an empty
   * document, or the value of dot if no selection.
   */
  getSelectionStart(): number;
  /**
   * Returns the selected text's end position. Returns 0 if the document is
   * empty, or the value of dot if there is no selection.
   */
  getSelectionEnd(): number;
  /**
   * Returns the line of the selection start.
   */
  getSelectionStartLine(): number;
  /**
   * Returns the line of the selection end.
   */
  getSelectionEndLine(): number;
  /**
   * Sets the current selection range. If the start and end are the same, any
   * current selection will be cleared.
   */
  select(p0: number, p1: number): void;
  /**
   * Selects the entire document.
   */
  selectAll(): void;
  /**
   * Returns true if the editor currently has a selection.
   */
  hasSelection(): boolean;
  /**
   * Begins a sequence of zero or more document edits that will be treated as
   * a single action when undoing and redoing. This should always be used in a
   * `try-finally` block with the `finally` clause calling
   * `#endCompoundEdit()`.
   */
  beginCompoundEdit(): void;
  /**
   * Ends a previously started compound edit operation.
   */
  endCompoundEdit(): void;
  /**
   * Returns whether there are edits that can be undone.
   */
  canUndo(): boolean;
  /**
   * Undoes the most recent edit.
   */
  undo(): void;
  /**
   * Returns whether there is an undone edit can currently be redone.
   */
  canRedo(): boolean;
  /**
   * Redoes the most recently undone edit.
   */
  redo(): void;
  /**
   * Clears the undo history, making undo impossible until another edit
   * occurs.
   */
  clearUndoHistory(): void;
  /**
   * Returns the number of lines in the document.
   */
  getLineCount(): number;
  /**
   * Returns the zero-based line number of the specified document offset.
   */
  getLineOfOffset(p0: number): number;
  /**
   * Returns the document offset at which the specified line begins.
   */
  getLineStartOffset(p0: number): number;
  /**
   * Returns the document offset at which the specified line ends.
   */
  getLineEndOffset(p0: number): number;
  /**
   * Returns the position of the text insertion caret for the text component.
   */
  getCaretPosition(): number;
  /**
   * Sets the position of the text insertion caret for the text component.
   */
  setCaretPosition(p0: number): void;
  /**
   * Returns the position of the mark for the text component. This is the end
   * of the selection that is opposite the caret.
   */
  getMarkPosition(): number;
  /**
   * Sets the position of the mark for the text component.
   */
  setMarkPosition(p0: number): void;
  /**
   * Returns the line number of the text insertion caret.
   */
  getCaretLine(): number;
  /**
   * Moves the caret to the start of the specified line.
   */
  setCaretLine(p0: number): void;
  /**
   * Returns the offset of the text insertion caret from the start of its
   * line.
   */
  getCaretOffsetFromLineStart(): number;
  /**
   * Returns the line number of the line at the top of the view.
   */
  getFirstDisplayedLine(): number;
  /**
   * Scroll the editor view to display the specified line.
   */
  scrollToLine(p0: number): void;
  /**
   * Scroll the editor view to display the specified offset.
   */
  scrollToOffset(p0: number): void;
  /**
   * Sets whether white space should be visible.
   */
  setWhitespaceVisible(p0: boolean): void;
  /**
   * Returns whether white space should be visible.
   */
  isWhitespaceVisible(): boolean;
  /**
   * Sets whether line numbers are shown.
   */
  setNumberLineVisible(p0: boolean): void;
  /**
   * Returns whether line numbers are shown.
   */
  isNumberLineVisible(): boolean;
  /**
   * Sets whether feedback on the document content, such as icons
   * marking rows with errors, is visible.
   */
  setContentFeedbackVisible(p0: boolean): void;
  /**
   * Sets whether feedback on the document content is visible.
   */
  isContentFeedbackVisible(): boolean;
  /**
   * Sets whether or not code folding is enabled for supported code types.
   */
  setCodeFoldingEnabled(p0: boolean): void;
  /**
   * Returns whether or not code folding is enabled for supported code types.
   */
  isCodeFoldingEnabled(): boolean;
  /**
   * Sets a popup menu builder, which can customize the popup menu before it
   * is displayed.
   */
  setPopupMenuBuilder(p0: JavaObject<"ca.cgjennings.ui.textedit.CodeEditorBase.PopupMenuBuilder">): void;
  /**
   * Returns the popup menu builder, which can customize the popup menu before
   * it is displayed.
   */
  getPopupMenuBuilder(): JavaObject<"ca.cgjennings.ui.textedit.CodeEditorBase.PopupMenuBuilder">;
  /**
   * Simulates pressing the specified key in the editor.
   */
  ["type"](p0: JavaObject<"javax.swing.KeyStroke">): void;
  /**
   * Begins a search of the document. When a new search is started or the
   * parameters of an ongoing search are changed, this will restart searching
   * from the current position, selecting the initial match if any.
   * In this case, the method will return a `Result` that describes the
   * initial match (or no match if none occurs). If this is called with the
   * same parameters as an ongoing search, null is returned and no initial
   * search is performed. (A return value of null does not, therefore, mean
   * that there are no matches.)
   */
  beginSearch(p0: string, p1: boolean, p2: boolean, p3: boolean, p4: boolean): JavaObject<"ca.cgjennings.ui.textedit.CodeEditorBase.Result">;
  /**
   * Searches for the next match of the current search.
   */
  findNext(p0: boolean): JavaObject<"ca.cgjennings.ui.textedit.CodeEditorBase.Result">;
  /**
   * Replaces the next match of the current search.
   */
  replaceNext(p0: boolean, p1: string): JavaObject<"ca.cgjennings.ui.textedit.CodeEditorBase.Result">;
  /**
   * Replaces all occurrences of the current search.
   */
  replaceAll(p0: string): JavaObject<"ca.cgjennings.ui.textedit.CodeEditorBase.Result">;
  /**
   * Ends the current search, if any.
   */
  endSearch(): void;
  /**
   * Converts a string to a single key stroke. The string may use one of two
   * formats: the verbose format use by the `KeyStroke` class, or a
   * compact format that requires less typing. The compact format uses the
   * form <code>[modifiers*+]key</code>. Here,<code>modifiers</code>
   * represents a sequence of one or more modifier keys. Each modifier is
   * represented by a single letter:</p>
   * 
   * <table border=0>
   * <tr valign=top><th><code>P</code> <td>Platform-specific menu accelerator
   * key (Control on most platforms; Command on OS X)
   * <tr valign=top><th><code>M</code> <td>Meta (Command)
   * <tr valign=top><th><code>C</code> <td>Control
   * <tr valign=top><th><code>A</code> <td>Alt
   * <tr valign=top><th><code>S</code> <td>Shift
   * <tr valign=top><th><code>G</code> <td>AltGr (not recommended for shortcut
   * keys)
   * </table>
   * 
   * <p>
   * <b>Examples:</b><br>
   * <code>HOME</code><br>
   * <code>ctrl X</code><br>
   * <code>ctrl alt DELETE</code><br>
   * <code>C+X</code><br>
   * <code>CA+DELETE</code>
   */
  static parseKeyStroke(p0: string): JavaObject<"javax.swing.KeyStroke">;
}
declare type JavaType_ca_cgjennings_ui_textedit_CodeEditorBase = CodeEditorBase;

/**
 * Classes that provide additional editing support for a code type.
 */
declare interface CodeSupport {
  /**
   * Adds support for a code type to the editor.
   */
  install(p0: CodeEditorBase): void;
  /**
   * Removes the previously added support.
   */
  uninstall(p0: CodeEditorBase): void;
  /**
   * Creates a suitable navigator panel for the specified code editor.
   */
  createNavigator(p0: NavigationHost): Navigator;
  /**
   * Creates a suitable code formatter for the specified code type.
   */
  createFormatter(): Formatter;
  /**
   * Called when the file associated with the editor changes.
   */
  fileChanged(p0: JavaObject<"java.io.File">): void;
}
declare type JavaType_ca_cgjennings_ui_textedit_CodeSupport = CodeSupport;

/**
 * The file types that can be edited by a `CodeEditor`.
 */
declare class CodeType {
  static values(): CodeType[];
  static valueOf(p0: string): CodeType;
  /**
   * Plain text document.
   */
  static readonly PLAIN: CodeType;
  /**
   * Raw UTF-8 text data not meant to be read as prose.
   */
  static readonly PLAIN_UTF8: CodeType;
  /**
   * Script file.
   */
  static readonly JAVASCRIPT: CodeType;
  /**
   * An automation script file; same as `JAVASCRIPT` but with a
   * different extension so it runs instead of edits by default.
   */
  static readonly AUTOMATION_SCRIPT: CodeType;
  /**
   * TypeScript source script file.
   */
  static readonly TYPESCRIPT: CodeType;
  /**
   * Java language source file.
   */
  static readonly JAVA: CodeType;
  /**
   * Java property file; called a string table in projects.
   */
  static readonly PROPERTIES: CodeType;
  /**
   * Settings file; used to store program or plug-in defaults.
   */
  static readonly SETTINGS: CodeType;
  /**
   * Class map file; describes new game component types.
   */
  static readonly CLASS_MAP: CodeType;
  /**
   * Conversion map file; describes what components a component can be
   * converted into.
   */
  static readonly CONVERSION_MAP: CodeType;
  /**
   * Silhouette file; used to add new shapes to token editor.
   */
  static readonly SILHOUETTES: CodeType;
  /**
   * Tile file; used to add graphic tiles to deck editor.
   */
  static readonly TILES: CodeType;
  /**
   * HTML document.
   */
  static readonly HTML: CodeType;
  /**
   * CSS style sheet for an HTML document.
   */
  static readonly CSS: CodeType;
  /**
   * Markdown document.
   */
  static readonly MARKDOWN: CodeType;
  /**
   * Return the type of this file, based on its extension, or null.
   */
  static forFile(p0: JavaObject<"java.io.File">): CodeType;
  /**
   * Returns the primary file extension used to identify the code type.
   */
  getExtension(): string;
  /**
   * Returns a human-friendly description of the code type.
   */
  getDescription(): string;
  /**
   * Returns the name of the standard text encoding for the file type.
   */
  getEncodingName(): string;
  /**
   * Returns the charset for the standard text encoding.
   */
  getEncodingCharset(): JavaObject<"java.nio.charset.Charset">;
  /**
   * Returns an icon for the code type.
   */
  getIcon(): JavaObject<"javax.swing.Icon">;
  /**
   * Returns whether this file type should have characters converted to and
   * from Unicode escapes automatically.
   */
  getAutomaticCharacterEscaping(): boolean;
  /**
   * If this type generates another editable file type, returns the file name
   * that the specified file would generate. For example, for
   * `source.ts` this might return `source.js`.
   */
  getDependentFile(p0: JavaObject<"java.io.File">): JavaObject<"java.io.File">;
  /**
   * Given a file of this type, if that file's contents are controlled by
   * another file that currently exists, returns that file. For example, for
   * `source.js` this might return `source.ts`.
   */
  getDeterminativeFile(p0: JavaObject<"java.io.File">): JavaObject<"java.io.File">;
  /**
   * Returns whether this code type represents runnable script code.
   */
  isRunnable(): boolean;
  /**
   * Normalizes the code type by converting variant types to their common base
   * type. If the type is a more specialized version of an existing type, then
   * this will return a simple common type. This is useful if you are
   * interested in the basic file type and do not rely on information like the
   * file extension, icon, or encoding.
   * 
   * <p>
   * This method performs the following conversions:
   * <ul>
   * <li> All plain text types are converted to `PLAIN`.
   * <li> Automation scripts type is converted to `JAVASCRIPT`.
   * </ul>
   * 
   * <p>
   * Note that this list could change if new code types are added in future
   * versions).
   */
  normalize(): CodeType;
}
declare type JavaType_ca_cgjennings_ui_textedit_CodeType = CodeType;

/**
 * A default renderer for code completions.
 */
declare class CompletionRenderer {
  constructor(p0: CodeEditorBase);
  getListCellRendererComponent(p0: JavaObject<"javax.swing.JList">, p1: JavaObject<"java.lang.Object">, p2: number, p3: boolean, p4: boolean): JavaObject<"java.awt.Component">;
  paint(p0: JavaObject<"java.awt.Graphics">): void;
  getPreferredSize(): JavaObject<"java.awt.Dimension">;
}
declare type JavaType_ca_cgjennings_ui_textedit_CompletionRenderer = CompletionRenderer;

/**
 * Code support for CSS markup.
 */
declare class CssCodeSupport {
  constructor();
  install(p0: CodeEditorBase): void;
  uninstall(p0: CodeEditorBase): void;
  createFormatter(): Formatter;
}
declare type JavaType_ca_cgjennings_ui_textedit_CssCodeSupport = CssCodeSupport;

/**
 * Default code support; adds basic syntax highlighting based on the editor's
 * code type.
 */
declare class DefaultCodeSupport {
  constructor();
  install(p0: CodeEditorBase): void;
  uninstall(p0: CodeEditorBase): void;
  createNavigator(p0: NavigationHost): Navigator;
  createFormatter(): Formatter;
  fileChanged(p0: JavaObject<"java.io.File">): void;
}
declare type JavaType_ca_cgjennings_ui_textedit_DefaultCodeSupport = DefaultCodeSupport;

/**
 * Common editor action identifiers.
 */
declare class EditorAction {
  static readonly completeCode: string;
  static readonly moveUp: string;
  static readonly moveDown: string;
  static readonly toggleFold: string;
  static readonly expandFold: string;
  static readonly expandAllFolds: string;
  static readonly collapseFold: string;
  static readonly collapseAllFolds: string;
  static readonly collapseCommentFolds: string;
  static readonly goToMatchingBracket: string;
  static readonly goToNextOccurrence: string;
  static readonly goToPrevOccurrence: string;
  static readonly toggleComment: string;
  static readonly joinLines: string;
  static readonly invertCase: string;
  static readonly lowerCase: string;
  static readonly upperCase: string;
  static readonly timeAndDate: string;
}
declare type JavaType_ca_cgjennings_ui_textedit_EditorAction = EditorAction;

/**
 * Interface implemented by objects that can format source code.
 */
declare interface Formatter {
  /**
   * Format and return the given source code string.
   */
  format(p0: string): string;
}
declare type JavaType_ca_cgjennings_ui_textedit_Formatter = Formatter;

/**
 * Code support for HTML markup.
 */
declare class HtmlCodeSupport {
  constructor();
  install(p0: CodeEditorBase): void;
  uninstall(p0: CodeEditorBase): void;
  createNavigator(p0: NavigationHost): Navigator;
  createFormatter(): Formatter;
}
declare type JavaType_ca_cgjennings_ui_textedit_HtmlCodeSupport = HtmlCodeSupport;

/**
 * Converts plain text into syntax highlighted HTML.
 */
declare class HtmlStyler {
  /**
   * Creates a new styler for the specified code type. It will initially
   * contain the empty string.
   */
  constructor(p0: CodeType);
  /**
   * Creates a new styler for the specified code type. It will initially
   * contain the empty string.
   */
  constructor(p0: CodeType, p1: boolean, p2: boolean, p3: boolean);
  /**
   * Sets the text to be styled.
   */
  setText(p0: string): void;
  /**
   * Returns the current text.
   */
  getText(): string;
  /**
   * Returns the entire text as highlighted HTML.
   */
  styleAll(): string;
  /**
   * Returns highlighted HTML for the specified character range.
   */
  style(p0: number, p1: number): string;
  /**
   * Returns highlighted HTML for the specified line.
   */
  styleLine(p0: number): string;
  /**
   * Returns the length of the text.
   * 
   * return the text length in characters
   */
  getLength(): number;
  /**
   * Returns the number of lines in the document.
   */
  getLineCount(): number;
  /**
   * Returns an iterator that returns each line in sequence as styled HTML. If
   * the text is modified before the iterator completes, the result is
   * undefined.
   */
  iterator(): JavaObject<"java.util.Iterator">;
}
declare type JavaType_ca_cgjennings_ui_textedit_HtmlStyler = HtmlStyler;

/**
 * Code support for the Java language.
 */
declare class JavaCodeSupport {
  constructor();
}
declare type JavaType_ca_cgjennings_ui_textedit_JavaCodeSupport = JavaCodeSupport;

/**
 * A `Navigator` for JavaScript source files.
 */
declare class JavaScriptNavigator {
  /**
   * Create a new script navigator.
   */
  constructor();
  getNavigationPoints(p0: string): JavaObject<"java.util.List">;
}
declare type JavaType_ca_cgjennings_ui_textedit_JavaScriptNavigator = JavaScriptNavigator;

/**
 * Code support for Markdown.
 */
declare class MarkdownSupport {
  constructor();
  install(p0: CodeEditorBase): void;
  uninstall(p0: CodeEditorBase): void;
  createNavigator(p0: NavigationHost): Navigator;
}
declare type JavaType_ca_cgjennings_ui_textedit_MarkdownSupport = MarkdownSupport;

/**
 * Implemented by classes that may request a code support navigator.
 */
declare interface NavigationHost {
  /**
   * Returns the currently hosted navigator, or null.
   */
  getNavigator(): Navigator;
  /**
   * Requests that the host update to the latest navigation points.
   */
  refreshNavigator(): void;
}
declare type JavaType_ca_cgjennings_ui_textedit_NavigationHost = NavigationHost;

/**
 * A navigation point describes a semantically significant location within a
 * text file.
 */
declare class NavigationPoint {
  /**
   * Creates a new navigation point.
   */
  constructor(p0: string, p1: number);
  /**
   * Creates a new navigation point.
   */
  constructor(p0: string, p1: number, p2: number);
  /**
   * Creates a new navigation point.
   */
  constructor(p0: string, p1: string, p2: number, p3: number, p4: JavaObject<"javax.swing.Icon">);
  /**
   * Returns the character offset into the file that the navigation point
   * represents.
   */
  getOffset(): number;
  /**
   * Returns the icon for this point, or `null`.
   */
  getIcon(): JavaObject<"javax.swing.Icon">;
  /**
   * Returns the long description of this navigation point. If the point has
   * no long description, returns the short description.
   */
  getLongDescription(): string;
  /**
   * Returns the scope depth of this navigation point.
   */
  getScope(): number;
  /**
   * Returns the description of the navigation point.
   */
  toString(): string;
  /**
   * Visits the point in a code editor. The editor's caret will be moved to
   * the offset specified by this navigation point.
   */
  visit(p0: JavaObject<"ca.cgjennings.apps.arkham.editors.CodeEditor">): void;
  /**
   * Returns `true` if two navigation points are considered equal, based
   * on their string description. Line numbers are NOT be considered when
   * determining equality. This is intentional.
   */
  equals(p0: JavaObject<"java.lang.Object">): boolean;
  /**
   * Returns a hash code for this navigation point.
   */
  hashCode(): number;
  /**
   * Returns the navigation point in a list of points that is the best match
   * for this point. This method attempts to detect the point that best
   * reflects this point even if the points in the list were generated from a
   * version of the same text file that has been edited since the original
   * point was generated by a `Navigator`.
   */
  getClosestPoint(p0: JavaObject<"java.util.List">): NavigationPoint;
  /**
   * Compares two navigation points by their description.
   */
  compareTo(p0: NavigationPoint): number;
  /**
   * Sort a list of navigation points by their description.
   */
  static sortByName(p0: JavaObject<"java.util.List">): void;
  /**
   * Sort a list of navigation points by their offset.
   */
  static sortByOffset(p0: JavaObject<"java.util.List">): void;
  static readonly ICON_KEYWORD: JavaObject<"javax.swing.Icon">;
  static readonly ICON_MODULE: JavaObject<"javax.swing.Icon">;
  static readonly ICON_PACKAGE: JavaObject<"javax.swing.Icon">;
  static readonly ICON_CLASS: JavaObject<"javax.swing.Icon">;
  static readonly ICON_INTERFACE: JavaObject<"javax.swing.Icon">;
  static readonly ICON_ENUM: JavaObject<"javax.swing.Icon">;
  static readonly ICON_ENUM_MEMBER: JavaObject<"javax.swing.Icon">;
  static readonly ICON_VAR: JavaObject<"javax.swing.Icon">;
  static readonly ICON_LET: JavaObject<"javax.swing.Icon">;
  static readonly ICON_CONST: JavaObject<"javax.swing.Icon">;
  static readonly ICON_PROPERTY: JavaObject<"javax.swing.Icon">;
  static readonly ICON_FUNCTION: JavaObject<"javax.swing.Icon">;
  static readonly ICON_METHOD: JavaObject<"javax.swing.Icon">;
  static readonly ICON_GETTER: JavaObject<"javax.swing.Icon">;
  static readonly ICON_SETTER: JavaObject<"javax.swing.Icon">;
  static readonly ICON_TYPE: JavaObject<"javax.swing.Icon">;
  static readonly ICON_ALIAS: JavaObject<"javax.swing.Icon">;
  static readonly ICON_PRIMITIVE: JavaObject<"javax.swing.Icon">;
  static readonly ICON_CALL: JavaObject<"javax.swing.Icon">;
  static readonly ICON_INDEX: JavaObject<"javax.swing.Icon">;
  static readonly ICON_PARAMETER: JavaObject<"javax.swing.Icon">;
  static readonly ICON_TYPE_PARAMETER: JavaObject<"javax.swing.Icon">;
  static readonly ICON_LABEL: JavaObject<"javax.swing.Icon">;
  static readonly ICON_DIRECTORY: JavaObject<"javax.swing.Icon">;
  static readonly ICON_GLOBAL: JavaObject<"javax.swing.Icon">;
  static readonly ICON_H1: JavaObject<"javax.swing.Icon">;
  static readonly ICON_H2: JavaObject<"javax.swing.Icon">;
  static readonly ICON_H3: JavaObject<"javax.swing.Icon">;
  static readonly ICON_H4: JavaObject<"javax.swing.Icon">;
  static readonly ICON_H5: JavaObject<"javax.swing.Icon">;
  static readonly ICON_H6: JavaObject<"javax.swing.Icon">;
  static readonly ICON_TITLE: JavaObject<"javax.swing.Icon">;
  static readonly ICON_DIV: JavaObject<"javax.swing.Icon">;
  static readonly ICON_TABLE: JavaObject<"javax.swing.Icon">;
  static readonly ICON_SETTING: JavaObject<"javax.swing.Icon">;
  /**
   * An error symbol icon sometimes used by navigation points. Typical use is
   * to represent compiler errors.
   */
  static readonly ICON_ERROR: JavaObject<"javax.swing.Icon">;
  /**
   * A warning symbol icon sometimes used by navigation points. Typical use is
   * to represent compiler warnings or other style hints.
   */
  static readonly ICON_WARNING: JavaObject<"javax.swing.Icon">;
  /**
   * An empty icon the same size as the standard navigation point icons.
   */
  static readonly ICON_NONE: JavaObject<"javax.swing.Icon">;
}
declare type JavaType_ca_cgjennings_ui_textedit_NavigationPoint = NavigationPoint;

/**
 * Navigators build a list of `NavigationPoint`s that allow quick
 * navigation between semantically significant sections of edited source code.
 * The generated list can be displayed to the user in a special pane, allowing
 * the user to quickly jump between these significant locations.
 */
declare interface Navigator {
  /**
   * Parses the specified source text and returns a list of navigation points.
   */
  getNavigationPoints(p0: string): JavaObject<"java.util.List">;
  /**
   * A navigator can return this constant to indicate that the generation of
   * navigation points is in progress. The caller should request the list
   * again later using the same source text.
   */
  readonly ASYNC_RETRY: JavaObject<"java.util.List">;
}
declare type JavaType_ca_cgjennings_ui_textedit_Navigator = Navigator;

/**
 * Code support for plain text.
 */
declare class PlainTextSupport {
  constructor();
  install(p0: CodeEditorBase): void;
  uninstall(p0: CodeEditorBase): void;
  createFormatter(): Formatter;
}
declare type JavaType_ca_cgjennings_ui_textedit_PlainTextSupport = PlainTextSupport;

/**
 * Code support for the Java language.
 */
declare class PropertyFileCodeSupport {
  constructor();
  createNavigator(p0: NavigationHost): Navigator;
}
declare type JavaType_ca_cgjennings_ui_textedit_PropertyFileCodeSupport = PropertyFileCodeSupport;

/**
 * A base class for creating a navigator that finds navigation
 * points using a regular expression.
 */
declare class RegexNavigatorBase {
  constructor(p0: JavaObject<"java.util.regex.Pattern">);
  /**
   * Returns a list of navigation points. If the `#pattern` is currently
   * null, an empty list is returned. Otherwise, `#match` is called
   * to create the list of points.
   */
  getNavigationPoints(p0: string): JavaObject<"java.util.List">;
}
declare type JavaType_ca_cgjennings_ui_textedit_RegexNavigatorBase = RegexNavigatorBase;

/**
 * Code support for game resource files such as class maps.
 */
declare class ResourceFileCodeSupport {
  constructor();
  createNavigator(p0: NavigationHost): Navigator;
}
declare type JavaType_ca_cgjennings_ui_textedit_ResourceFileCodeSupport = ResourceFileCodeSupport;

/**
 * This class splits up text into tokens representing a SE resource file, which is similar
 * to a properties file but does not accept ':' as a separator between a key and a value.
 * 
 * <p>
 * <strong>
 * This file is generated automatically.
 * See `build-tools/README.md` for details.
 * </strong>
 */
declare class ResourceFileTokenMaker {
  /**
   * This character denotes the end of file
   */
  static readonly YYEOF: number;
  /**
   * lexical states
   */
  static readonly YYINITIAL: number;
  static readonly VALUE: number;
  /**
   * Constructor.  This must be here because JFlex does not generate a
   * no-parameter constructor.
   */
  constructor();
  /**
   * Adds the token specified to the current linked list of tokens.
   */
  addToken(p0: number[], p1: number, p2: number, p3: number, p4: number): void;
  /**
   * Inherits the contract of the overridden method.
   */
  getLineCommentStartAndEnd(p0: number): string[];
  /**
   * Returns the first token in the linked list of tokens generated
   * from <code>text</code>.  This method must be implemented by
   * subclasses so they can correctly implement syntax highlighting.
   */
  getTokenList(p0: JavaObject<"javax.swing.text.Segment">, p1: number, p2: number): JavaObject<"org.fife.ui.rsyntaxtextarea.Token">;
  /**
   * Resets the scanner to read from a new input stream.
   * Does not close the old reader.
   * 
   * All internal variables are reset, the old input stream
   * <b>cannot</b> be reused (internal buffer is discarded and lost).
   * Lexical state is set to <tt>YY_INITIAL</tt>.
   */
  yyreset(p0: JavaObject<"java.io.Reader">): void;
  /**
   * Creates a new scanner
   * There is also a java.io.InputStream version of this constructor.
   */
  constructor(p0: JavaObject<"java.io.Reader">);
  /**
   * Creates a new scanner.
   * There is also java.io.Reader version of this constructor.
   */
  constructor(p0: JavaObject<"java.io.InputStream">);
  /**
   * Closes the input stream.
   */
  yyclose(): void;
  /**
   * Returns the current lexical state.
   */
  yystate(): number;
  /**
   * Enters a new lexical state
   */
  yybegin(p0: number): void;
  /**
   * Returns the text matched by the current regular expression.
   */
  yytext(): string;
  /**
   * Returns the character at position <tt>pos</tt> from the
   * matched text.
   * 
   * It is equivalent to yytext().charAt(pos), but faster
   */
  yycharat(p0: number): number;
  /**
   * Returns the length of the matched text region.
   */
  yylength(): number;
  /**
   * Pushes the specified amount of characters back into the input stream.
   * 
   * They will be read again by then next call of the scanning method
   */
  yypushback(p0: number): void;
  /**
   * Resumes scanning until the next regular expression is matched,
   * the end of input is encountered or an I/O-Error occurs.
   */
  yylex(): JavaObject<"org.fife.ui.rsyntaxtextarea.Token">;
}
declare type JavaType_ca_cgjennings_ui_textedit_ResourceFileTokenMaker = ResourceFileTokenMaker;

/**
 * Code support for the JavaScript-based Strange Eons scripting language.
 */
declare class ScriptCodeSupport {
  constructor();
  install(p0: CodeEditorBase): void;
  createNavigator(p0: NavigationHost): Navigator;
  createFormatter(): Formatter;
}
declare type JavaType_ca_cgjennings_ui_textedit_ScriptCodeSupport = ScriptCodeSupport;

/**
 * Implemented by items that can provide text and "secondary text".
 * Typically for use by a cell renderer.
 */
declare interface SecondaryTextProvider {
  getText(): string;
  getSecondaryText(): string;
}
declare type JavaType_ca_cgjennings_ui_textedit_SecondaryTextProvider = SecondaryTextProvider;

/**
 * Scanner for SE JavaScript files. Unlike standard JavaScript, this
 * will recognize special string lookup identifiers starting with
 * `@` and `#`.
 * 
 * <p>
 * <strong>
 * This file is generated automatically.
 * See `build-tools/README.md` for details.
 * </strong>
 */
declare class SEJavaScriptTokenMaker {
  /**
   * This character denotes the end of file
   */
  static readonly YYEOF: number;
  /**
   * lexical states
   */
  static readonly JS_TEMPLATE_LITERAL: number;
  static readonly JS_STRING: number;
  static readonly JS_TEMPLATE_LITERAL_EXPR: number;
  static readonly JS_CHAR: number;
  static readonly JS_EOL_COMMENT: number;
  static readonly JS_DOCCOMMENT: number;
  static readonly YYINITIAL: number;
  static readonly JS_MLC: number;
  /**
   * Constructor.  This must be here because JFlex does not generate a
   * no-parameter constructor.
   */
  constructor();
  /**
   * Adds the token specified to the current linked list of tokens.
   */
  addToken(p0: number[], p1: number, p2: number, p3: number, p4: number): void;
  /**
   * Returns the closest `TokenTypes` "standard" token type for a given
   * "internal" token type (e.g. one whose value is <code>< 0</code>).
   */
  getClosestStandardTokenTypeForInternalType(p0: number): number;
  /**
   * Inherits the contract of the overridden method.
   */
  getLineCommentStartAndEnd(p0: number): string[];
  /**
   * Returns the first token in the linked list of tokens generated
   * from <code>text</code>.  This method must be implemented by
   * subclasses so they can correctly implement syntax highlighting.
   */
  getTokenList(p0: JavaObject<"javax.swing.text.Segment">, p1: number, p2: number): JavaObject<"org.fife.ui.rsyntaxtextarea.Token">;
  /**
   * Resets the scanner to read from a new input stream.
   * Does not close the old reader.
   * 
   * All internal variables are reset, the old input stream
   * <b>cannot</b> be reused (internal buffer is discarded and lost).
   * Lexical state is set to <tt>YY_INITIAL</tt>.
   */
  yyreset(p0: JavaObject<"java.io.Reader">): void;
  /**
   * Creates a new scanner
   * There is also a java.io.InputStream version of this constructor.
   */
  constructor(p0: JavaObject<"java.io.Reader">);
  /**
   * Creates a new scanner.
   * There is also java.io.Reader version of this constructor.
   */
  constructor(p0: JavaObject<"java.io.InputStream">);
  /**
   * Closes the input stream.
   */
  yyclose(): void;
  /**
   * Returns the current lexical state.
   */
  yystate(): number;
  /**
   * Enters a new lexical state
   */
  yybegin(p0: number): void;
  /**
   * Returns the text matched by the current regular expression.
   */
  yytext(): string;
  /**
   * Returns the character at position <tt>pos</tt> from the
   * matched text.
   * 
   * It is equivalent to yytext().charAt(pos), but faster
   */
  yycharat(p0: number): number;
  /**
   * Returns the length of the matched text region.
   */
  yylength(): number;
  /**
   * Pushes the specified amount of characters back into the input stream.
   * 
   * They will be read again by then next call of the scanning method
   */
  yypushback(p0: number): void;
  /**
   * Resumes scanning until the next regular expression is matched,
   * the end of input is encountered or an I/O-Error occurs.
   */
  yylex(): JavaObject<"org.fife.ui.rsyntaxtextarea.Token">;
}
declare type JavaType_ca_cgjennings_ui_textedit_SEJavaScriptTokenMaker = SEJavaScriptTokenMaker;

/**
 * A highlighter for source code editors that highlights spelling errors using a
 * `SpellingChecker`.
 */
declare class SpellingHighlighter {
  constructor();
  static ENABLE_SPELLING_HIGHLIGHT: boolean;
}
declare type JavaType_ca_cgjennings_ui_textedit_SpellingHighlighter = SpellingHighlighter;

/**
 * Code support for tile set resource files.
 */
declare class TileSetCodeSupport {
  constructor();
  createNavigator(p0: NavigationHost): Navigator;
}
declare type JavaType_ca_cgjennings_ui_textedit_TileSetCodeSupport = TileSetCodeSupport;

/**
 * Code support for the TypeScript language.
 */
declare class TypeScriptCodeSupport {
  constructor();
  install(p0: CodeEditorBase): void;
  uninstall(p0: CodeEditorBase): void;
  createFormatter(): Formatter;
  fileChanged(p0: JavaObject<"java.io.File">): void;
  createNavigator(p0: NavigationHost): Navigator;
}
declare type JavaType_ca_cgjennings_ui_textedit_TypeScriptCodeSupport = TypeScriptCodeSupport;

