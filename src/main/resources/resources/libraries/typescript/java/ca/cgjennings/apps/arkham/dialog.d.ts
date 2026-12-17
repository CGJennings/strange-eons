// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * An editor for `AbbreviationTable`s.
 */
declare class AbbreviationEditor {
  /**
   * Creates a new abbreviation editor.
   */
  constructor(p0: JavaObject<"java.awt.Frame">, p1: boolean);
  handleOKAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  handleCancelAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_AbbreviationEditor = AbbreviationEditor;

/**
 * Basic testing and editing of spelling dictionaries.
 */
declare class DictionaryEditor {
  /**
   * While the dialog is displayed, a named object with this name ("WordList")
   * will be available in the named object database. You can use this named
   * object to modify the word list from a script (for example, using the
   * Quickscript window). For example, the following snippet explicitly sets
   * the word frequency rank of the word "monkey" in a ranked list (.3tree):
   */
  static readonly WORD_LIST_NAMED_OBJECT: string;
  /**
   * Creates new form DictionaryEditor
   */
  constructor(p0: JavaObject<"java.awt.Frame">, p1: JavaObject<"java.io.File">);
  handleOKAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  handleCancelAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  setVisible(p0: boolean): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_DictionaryEditor = DictionaryEditor;

/**
 * Guides the user through the process of creating and registering a custom
 * expansion. A plug-in can be generated and the expansion will be added
 * dynamically to those available.
 */
declare class EndUserExpansion {
  /**
   * Creates new form EndUserExpansion
   */
  constructor(p0: JavaObject<"java.awt.Frame">);
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_EndUserExpansion = EndUserExpansion;

/**
 * Displays error messages to the user. Error dialogs are not instantiated
 * directly, but are instead created and shown by calling one of the following
 * static methods:<br>
 * `#displayError(java.lang.String, java.lang.Throwable)`<br>
 * `#displayErrorOnce(java.lang.String, java.lang.String, java.lang.Throwable)`<br>
 * `#displayFatalError(java.lang.String, java.lang.Throwable)`<br>
 * `#nyi()`<br> `#outOfMemory()`<br>
 */
declare class ErrorDialog {
  /**
   * Displays the "not yet implemented" message. This is displayed by
   * development versions as a warning that a feature is not yet complete.
   */
  static nyi(): void;
  /**
   * Displays an error message. If a non-`null` exception is passed, the
   * error message will include additional details about the error taken from
   * the exception, including the localized message (if any), and the class
   * name of the exception.
   */
  static displayError(p0: string, p1: JavaObject<"java.lang.Throwable">): void;
  /**
   * Displays an error message for a class of error identified by a key, but
   * only if no error message has been previously displayed for that key. For
   * example, if a resource file is missing, you might call this method to
   * report the error using the resource identifier as the key in order to
   * prevent the error dialog from popping up over and over each time the
   * resource is requested.
   */
  static displayErrorOnce(p0: string, p1: string, p2: JavaObject<"java.lang.Throwable">): void;
  /**
   * Displays a dialog to describe a serious error that prevents the
   * application from continuing. This method is not for general use; it is
   * normally only called during startup when a critical error occurs that
   * Strange Eons cannot recover from. The displayed error dialog will include
   * a stack trace for the provided `cause`, and include an option to
   * fill out a bug report. If the `cause` is null, then a stack trace
   * will be generated for the point at which the method was called.
   */
  static displayFatalError(p0: string, p1: JavaObject<"java.lang.Throwable">): void;
  /**
   * Called when an out of memory condition is detected to display a standard
   * error message.
   */
  static outOfMemory(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_ErrorDialog = ErrorDialog;

/**
 * A dialog that provides an alternative method for selecting expansions for a
 * game component.
 */
declare class ExpansionSelectionDialog {
  /**
   * Creates a new expansion selection dialog.
   */
  constructor(p0: JavaObject<"ca.cgjennings.apps.arkham.AbstractGameComponentEditor">);
  dispose(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_ExpansionSelectionDialog = ExpansionSelectionDialog;

/**
 * A browser interface for selecting an image from the program's (and plug-ins')
 * image resources.
 */
declare class ImageResourceBrowser {
  constructor();
  /**
   * Creates new form ImageResourceBrowser
   */
  constructor(p0: JavaObject<"java.awt.Frame">, p1: boolean);
  setVisible(p0: boolean): void;
  getSelectedResource(): string;
  handleOKAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  handleCancelAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  showDialog(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_ImageResourceBrowser = ImageResourceBrowser;

/**
 * A simple image viewer dialog used by the project system and the
 * <a href='scriptdoc:imageutils'>imageutils</a> script library.
 */
declare class ImageViewer {
  /**
   * Creates a new image viewer for the specified image.
   */
  constructor(p0: JavaObject<"java.awt.Frame">, p1: JavaObject<"java.awt.image.BufferedImage">, p2: boolean);
  /**
   * Creates a new image viewer for the specified image.
   */
  constructor(p0: JavaObject<"java.awt.Window">, p1: JavaObject<"java.awt.image.BufferedImage">, p2: boolean);
  /**
   * Creates a new image viewer for the specified image.
   */
  constructor(p0: JavaObject<"java.awt.Window">, p1: JavaObject<"java.awt.image.BufferedImage">, p2: JavaObject<"java.io.File">, p3: boolean);
  setImage(p0: JavaObject<"java.awt.image.BufferedImage">): void;
  /**
   * Returns a file chooser suited to saving a copy of an image file.
   */
  static getFileChooser(): JavaObject<"javax.swing.JFileChooser">;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_ImageViewer = ImageViewer;

/**
 * Dialog for inserting Unicode symbols.
 */
declare class InsertCharsDialog {
  constructor(p0: JavaObject<"java.awt.Dialog">, p1: boolean);
  /**
   * Creates new form InsertCharsDialog
   */
  constructor(p0: JavaObject<"java.awt.Frame">, p1: boolean);
  getCodePointForLocation(p0: number, p1: number): number;
  getRowForCodePoint(p0: number): number;
  static codePointToString(p0: number): string;
  getUnicodeName(p0: number): string;
  static addFallbackFont(p0: JavaObject<"java.awt.Font">): void;
  static createFontViewer(p0: JavaObject<"java.awt.Dialog">, p1: JavaObject<"java.awt.Font">): InsertCharsDialog;
  static createFontViewer(p0: JavaObject<"java.awt.Font">): InsertCharsDialog;
  setLimitedToBMP(p0: boolean): void;
  isLimitedToBMP(): boolean;
  setVisible(p0: boolean): void;
  getSelectedText(): string;
  setTableFont(p0: JavaObject<"java.awt.Font">): void;
  getTableFont(): JavaObject<"java.awt.Font">;
  handleOKAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  handleCancelAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  dispose(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_InsertCharsDialog = InsertCharsDialog;

/**
 * Dialog to choose an image to insert via markup.
 */
declare class InsertImageDialog {
  constructor(p0: JavaObject<"java.awt.Frame">, p1: boolean);
  /**
   * Creates new form InsertImageDialog
   */
  constructor(p0: JavaObject<"java.awt.Frame">, p1: boolean, p2: boolean);
  setTile(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.CustomTile">): void;
  actionPerformed(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  focusGained(p0: JavaObject<"java.awt.event.FocusEvent">): void;
  focusLost(p0: JavaObject<"java.awt.event.FocusEvent">): void;
  setVisible(p0: boolean): void;
  /**
   * Returns the markup that will insert the selected image, or `null`
   * if the operation was cancelled.
   */
  getMarkupString(): string;
  showDialog(): boolean;
  handleOKAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  handleCancelAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_InsertImageDialog = InsertImageDialog;

/**
 * Prompts the user to select a locale. To use, call `#showDialog()`.
 */
declare class LocaleSelectionDialog {
  constructor(p0: JavaObject<"javax.swing.JDialog">);
  constructor(p0: JavaObject<"javax.swing.JFrame">);
  /**
   * Displays the dialog and waits for the user to choose a locale.
   */
  showDialog(): JavaObject<"java.util.Locale">;
  handleCancelAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  handleOKAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  getSelectedLocale(): JavaObject<"java.util.Locale">;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_LocaleSelectionDialog = LocaleSelectionDialog;

/**
 * The `Messenger` manages the display of information and error messages
 * for top-level windows. A queue of messages is maintained for each window. If
 * a message is already displayed and a new message is posted, it will be added
 * to a queue and shown after the current message and all queued messages have
 * been displayed.
 * 
 * <p>
 * Messages that do not explicitly return a result will return immediately,
 * without waiting for the message to be displayed or dismissed.
 */
declare class Messenger {
  /**
   * Displays a warning message to the user. An warning message is used to
   * warn that the user that an action they are about to take may have
   * unexpected or irreversible consequences. (Compare this to
   * `#displayErrorMessage(java.awt.Component, java.lang.String)`.)
   */
  static displayWarningMessage(p0: JavaObject<"java.awt.Component">, p1: string): void;
  /**
   * Displays an error message to the user. An error message is used to report
   * that a problem has occurred. (Compare this to
   * `#displayWarningMessage(java.awt.Component, java.lang.String)`.)
   */
  static displayErrorMessage(p0: JavaObject<"java.awt.Component">, p1: string): void;
  /**
   * Displays a message to the user.
   */
  static displayMessage(p0: JavaObject<"java.awt.Component">, p1: string, p2: string): void;
  /**
   * Displays a message to the user.
   */
  static displayMessage(p0: JavaObject<"java.awt.Component">, p1: string): void;
  /**
   * Displays a message to the user.
   */
  static displayMessage(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"javax.swing.Icon">, p2: string): void;
  /**
   * Displays a message to the user.
   */
  static displayMessage(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"javax.swing.Icon">, p2: string, p3: JavaObject<"javax.swing.JComponent">[]): void;
  /**
   * Enables or disables message queue processing. While queue processing is
   * disabled, messages will continue to be queued but will not be displayed.
   * When queue processing is reenabled, the display of messages in the queue
   * will resume.
   */
  static setQueueProcessingEnabled(p0: boolean): void;
  /**
   * Returns `true` if the messages in message queues are actively being
   * displayed.
   */
  static isQueueProcessingEnabled(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_Messenger = Messenger;

/**
 * A panel for adding a set of utility buttons to a corner of a dialog window.
 */
declare class OverlayPanel {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_OverlayPanel = OverlayPanel;

/**
 * This dialog window allows the user to manage the installed plug-ins by
 * uninstalling bundles, enabling or disabling individual plug-ins.
 */
declare class PluginManager {
  /**
   * Creates a new PluginManager dialog whose parent is the main application
   * window.
   */
  constructor();
  /**
   * Creates a new PluginManager dialog.
   */
  constructor(p0: JavaObject<"java.awt.Window">);
  dispose(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_PluginManager = PluginManager;

/**
 * A viewer for `TextIndex` files to aid in debugging.
 */
declare class TextIndexViewer {
  /**
   * Creates new form TextIndexViewer
   */
  constructor(p0: JavaObject<"java.awt.Frame">, p1: JavaObject<"java.io.File">);
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_TextIndexViewer = TextIndexViewer;

/**
 * A simple image viewer dialog for vector images modelled on the
 * {@linkplain ImageViewer bitmap image viewer}.
 */
declare class VectorImageViewer {
  /**
   * Creates a new vector image viewer for the specified image.
   */
  constructor(p0: JavaObject<"java.awt.Frame">, p1: JavaObject<"ca.cgjennings.graphics.shapes.VectorImage">, p2: boolean);
  /**
   * Creates a new vector image viewer for the specified image.
   */
  constructor(p0: JavaObject<"java.awt.Window">, p1: JavaObject<"ca.cgjennings.graphics.shapes.VectorImage">, p2: boolean);
  /**
   * Creates a new vector image viewer for the specified image.
   */
  constructor(p0: JavaObject<"java.awt.Window">, p1: JavaObject<"ca.cgjennings.graphics.shapes.VectorImage">, p2: JavaObject<"java.io.File">, p3: boolean);
  /**
   * Sets the vector image to display.
   */
  setImage(p0: JavaObject<"ca.cgjennings.graphics.shapes.VectorImage">): void;
  /**
   * Returns the vector image being displayed.
   */
  getImage(): JavaObject<"ca.cgjennings.graphics.shapes.VectorImage">;
}
declare type JavaType_ca_cgjennings_apps_arkham_dialog_VectorImageViewer = VectorImageViewer;

