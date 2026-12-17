// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * The abbreviation table manager facilitates access to the user's preferred
 * abbreviations for the various code types supported by `CodeEditor`s and
 * for markup targets contained in game component editors. The table returned
 * for a given code type or game code is fixed for the life of the application
 * and shared with all callers requesting that table.
 */
declare class AbbreviationTableManager {
  /**
   * Returns the shared abbreviation table for the given code type. If the
   * user has created a custom table, this will be returned. Otherwise, a
   * default table is returned if one exists (they are defined in
   * `resources/abbrv`). If no default table exists, an empty table is
   * returned.
   * 
   * <p>
   * <b>Note:</b> Tables returned from this method are shared and should
   * generally be considered immutable (read-only). If you wish to change the
   * contents of the table, use `#saveUserTable`.
   */
  static getTable(p0: JavaObject<"ca.cgjennings.ui.textedit.CodeType">): JavaObject<"ca.cgjennings.apps.arkham.editors.AbbreviationTableManager.LanguageAwareAbbreviationTable">;
  /**
   * Returns the shared abbreviation table for the game with the specified
   * code. If the user has created a custom table, this will be returned.
   * Otherwise, a default table is returned if one exists (they are defined in
   * `resources/abbrv`). If no default table exists, an empty table is
   * returned.
   * 
   * <p>
   * <b>Note:</b> Tables returned from this method are shared and should
   * generally be considered immutable (read-only). If you wish to change the
   * contents of the table, use `#saveUserTable`.
   */
  static getTable(p0: string): JavaObject<"ca.cgjennings.apps.arkham.editors.AbbreviationTableManager.LanguageAwareAbbreviationTable">;
  /**
   * Saves the specified table as the user table for the given code type.
   * After this returns, the table returned by
   * `#getTable(ca.cgjennings.apps.arkham.editors.CodeEditor.CodeType)`
   * will be identical to the saved table.
   */
  static saveUserTable(p0: JavaObject<"ca.cgjennings.ui.textedit.CodeType">, p1: JavaObject<"ca.cgjennings.ui.textedit.AbbreviationTable">): void;
  /**
   * Saves the specified table as the user table for the given game code.
   * After this returns, the table returned by
   * `#getTable(java.lang.String)` will be identical to the saved table.
   */
  static saveUserTable(p0: string, p1: JavaObject<"ca.cgjennings.ui.textedit.AbbreviationTable">): void;
  /**
   * Returns `true` if the specified code type is mapped to another type
   * for the purposes of loading an abbreviation table. For example, the code
   * type for automation scripts is mapped to the code type for regular script
   * files, so they share a common set of definitions.
   */
  static isCodeTypeMapped(p0: JavaObject<"ca.cgjennings.ui.textedit.CodeType">): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_editors_AbbreviationTableManager = AbbreviationTableManager;

/**
 * A support editor for the construction of cards as an ordered list of layers.
 * The layer arrangement can be exported to code suitable for use with a DIY
 * component. The editor creates lightweight save files that can be included
 * with a plug-in without significantly affecting size.
 */
declare class CardLayoutEditor {
  /**
   * Creates a new card layout editor for the specified layout file. As they
   * are part of a project, a card layout is always tied to a file (i.e., it
   * never has a `null` file value).
   */
  constructor(p0: JavaObject<"java.io.File">);
  setFile(p0: JavaObject<"java.io.File">): void;
  /**
   * Rename listener implementation. Checks for renaming of images files that
   * are in use by a layer and updates the layer resource field automatically.
   */
  fileRenamed(p0: JavaObject<"ca.cgjennings.apps.arkham.project.Project">, p1: JavaObject<"ca.cgjennings.apps.arkham.project.Member">, p2: JavaObject<"java.io.File">, p3: JavaObject<"java.io.File">): void;
  ["export"](): void;
  createExportText(p0: JavaObject<"ca.cgjennings.apps.arkham.editors.CardLayoutEditor.ExportType">, p1: boolean, p2: boolean): string;
  exportPaintImpl(p0: JavaObject<"java.lang.StringBuilder">, p1: boolean): void;
  getFileNameExtension(): string;
  getFileTypeDescription(): string;
  regionChanged(p0: JavaObject<"java.lang.Object">, p1: JavaObject<"java.awt.Rectangle">): void;
  /**
   * Returns the index of the layer that will represent the card template.
   * This is the index of the lowest visible layer with type `IMAGE`
   * located at (0,0). If there is no suitable layer, returns -1.
   */
  getTemplateLayer(): number;
  canPerformCommand(p0: JavaObject<"ca.cgjennings.apps.arkham.commands.AbstractCommand">): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_editors_CardLayoutEditor = CardLayoutEditor;

/**
 * Support editors are used to edit content other than game components.
 */
declare class CodeEditor {
  /**
   * Creates a new code editor for the requested file and file type. The
   * default encoding for the file type will be used to read and write the
   * file.
   */
  constructor(p0: JavaObject<"java.io.File">, p1: JavaObject<"ca.cgjennings.ui.textedit.CodeType">);
  /**
   * Creates a new code editor for the requested file, encoding, and file
   * type.
   */
  constructor(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.nio.charset.Charset">, p2: JavaObject<"ca.cgjennings.ui.textedit.CodeType">);
  /**
   * Creates a new code editor for the requested file, encoding, and file
   * type.
   */
  constructor(p0: JavaObject<"java.io.File">, p1: string, p2: JavaObject<"ca.cgjennings.ui.textedit.CodeType">);
  /**
   * Creates a new code editor that displays text but does not allow it to be
   * edited unless the user creates a copy using Save As. The default encoding
   * for the content type will be used to read and write the file.
   */
  constructor(p0: string, p1: JavaObject<"ca.cgjennings.ui.textedit.CodeType">);
  /**
   * Creates a new code editor that displays text but does not allow it to be
   * edited unless the user creates a copy using Save As.
   */
  constructor(p0: string, p1: string, p2: JavaObject<"ca.cgjennings.ui.textedit.CodeType">);
  setReadOnly(p0: boolean): void;
  isReadOnly(): boolean;
  /**
   * Detects a UTF-8/UTF-16/UTF-32 BOM sequence at the start of a text file.
   * If one exists, returns the `Charset` indicated by the sequence.
   * Otherwise, returns `null`.
   */
  static checkFileForBOM(p0: JavaObject<"java.io.File">): JavaObject<"java.nio.charset.Charset">;
  /**
   * Reload the file, replacing the edited text.
   */
  refresh(): void;
  setFileDropListener(p0: JavaObject<"ca.cgjennings.ui.dnd.FileDrop.Listener">): void;
  getFileDropListener(): JavaObject<"ca.cgjennings.ui.dnd.FileDrop.Listener">;
  find(): void;
  canPerformCommand(p0: JavaObject<"ca.cgjennings.apps.arkham.commands.AbstractCommand">): boolean;
  isCommandApplicable(p0: JavaObject<"ca.cgjennings.apps.arkham.commands.AbstractCommand">): boolean;
  performCommand(p0: JavaObject<"ca.cgjennings.apps.arkham.commands.AbstractCommand">): void;
  setFile(p0: JavaObject<"java.io.File">): void;
  static readonly KEY_SHOW_NAVIGATOR: string;
  static readonly KEY_NAV_SIZE: string;
  getEditor(): JavaObject<"ca.cgjennings.ui.textedit.CodeEditorBase">;
  getEncoding(): string;
  getCodeType(): JavaObject<"ca.cgjennings.ui.textedit.CodeType">;
  getFileNameExtension(): string;
  getFileTypeDescription(): string;
  clear(): void;
  getExportExtensions(): string[];
  getExportDescriptions(): string[];
  /**
   * Returns `true` if character escaping is enabled on read and write
   * of the document. When enabled, the default behaviour of `#escape`
   * and `#unescape` is to automatically convert Java-style Unicode
   * escapeUnicode sequences in the file into their character equivalents when
   * displayed in the editor.
   */
  isCharacterEscapingEnabled(): boolean;
  /**
   * Sets whether character escaping is enabled on read and write of the
   * document.
   */
  setCharacterEscapingEnabled(p0: boolean): void;
  /**
   * Format the code in the code editor, if a suitable formatter is available.
   * Otherwise, do nothing.
   */
  format(): void;
  /**
   * Sets the navigator that will be used to populate the navigation panel for
   * this editor. Setting the navigator to `null` will disable the
   * navigator panel.
   */
  setNavigator(p0: JavaObject<"ca.cgjennings.ui.textedit.Navigator">): void;
  /**
   * Returns the current navigator for this editor, or `null` if none is
   * set.
   */
  getNavigator(): JavaObject<"ca.cgjennings.ui.textedit.Navigator">;
  /**
   * Returns the navigation point selected in the navigation panel, or
   * `null` if none is selected.
   */
  getSelectedNavigationPoint(): JavaObject<"ca.cgjennings.ui.textedit.NavigationPoint">;
  /**
   * Updates the navigation panel to reflect the current state of the text.
   */
  refreshNavigator(): void;
  /**
   * Returns `true` if code editors will display a source navigator when
   * one has been set. This setting applies to all code editors.
   */
  static isNavigatorVisible(): boolean;
  /**
   * Sets whether source navigators are hidden. This affects all code editors.
   * To remove the navigator of a specific editor, set is navigator to
   * `null`.
   */
  static setNavigatorVisible(p0: boolean): void;
  /**
   * Returns the document text.
   */
  getText(): string;
  /**
   * Sets the document text.
   */
  setText(p0: string): void;
  /**
   * Returns the selected text. Returns an empty string if the selection is
   * empty.
   */
  getSelectedText(): string;
  /**
   * Replaces the selection with the specified text. If the selection is
   * empty, then the specified text is inserted.
   */
  setSelectedText(p0: string): void;
  /**
   * Selects from the start offset to the end offset.
   */
  select(p0: number, p1: number): void;
  /**
   * Selects the entire document.
   */
  selectAll(): void;
  /**
   * Returns the length of the document, in characters.
   */
  getDocumentLength(): number;
  /**
   * Run the current script.
   */
  run(p0: boolean): void;
  /**
   * Displays a dialog that allows the user to sort the selected lines.
   */
  sortSelectedLines(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_editors_CodeEditor = CodeEditor;

/**
 * An editor for string resource bundles (<tt>.properties</tt> files).
 */
declare class PropertyBundleEditor {
  static loadDictionaryWithFeedback(p0: JavaObject<"java.util.Locale">): JavaObject<"ca.cgjennings.spelling.SpellingChecker">;
  constructor(p0: JavaObject<"java.io.File">);
  getFileNameExtension(): string;
  getFileTypeDescription(): string;
  canPerformCommand(p0: JavaObject<"ca.cgjennings.apps.arkham.commands.AbstractCommand">): boolean;
  performCommand(p0: JavaObject<"ca.cgjennings.apps.arkham.commands.AbstractCommand">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_editors_PropertyBundleEditor = PropertyBundleEditor;

