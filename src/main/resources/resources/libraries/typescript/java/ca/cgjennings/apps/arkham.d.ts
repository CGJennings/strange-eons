// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * The abstract base class for `GameComponent` editors. Editors for
 * components based on compiled code will typically be a direct subclass of
 * `AbstractGameComponentEditor`. Editors for components based on DIY
 * scripts use `DIYEditor`s.
 */
declare class AbstractGameComponentEditor {
  /**
   * Creates a new abstract game component editor.
   */
  constructor();
  /**
   * Recursively adjust a tree of components in this editor for the host
   * platform.
   */
  static localizeComponentTree(p0: JavaObject<"javax.swing.JComponent">): void;
  /**
   * Sets the design support for this editor. A design support provides
   * feedback on the state of the design as the user edits it. Design supports
   * provide a view component that is displayed below the standard editing
   * tabs.
   */
  setDesignSupport(p0: JavaObject<"ca.cgjennings.apps.arkham.component.design.DesignSupport">): void;
  /**
   * Replace the currently edited component. This consists of the following
   * steps:
   * <ol>
   * <li> if `newComponent` has an on-install event in its private
   * settings, then the on-install event is called
   * <li> the editor is updated to point to `newComponent` and it
   * creates a new set of sheets from `newComponent` and installs them
   * in the preview window
   * <li> the current state of `newComponent` is copied from the
   * component to the editor controls
   * </ol>
   */
  replaceEditedComponent(p0: JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">): void;
  /**
   * After installing the component, make sure you update the component
   * object.
   */
  handleOpenRequest(p0: JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">, p1: JavaObject<"java.io.File">): void;
  save(): void;
  saveAs(): void;
  /**
   * Returns an array of labels that can be used to describe the component's
   * sheets. The returned array uses the same order as
   * `GameComponent#getSheets()`. The base class implementation is
   * equivalent to calling `getGameComponent().getSheetTitles()`.
   * 
   * <p>
   * Note that the returned array is shared. If you need to modify its
   * contents, clone the array first and modify the clone.
   */
  getSheetLabels(): string[];
  /**
   * Returns the sheet displayed by the currently selected previewer.
   */
  getSelectedSheet(): JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">;
  /**
   * Returns the index of the sheet displayed by the currently selected
   * previewer.
   */
  getSelectedSheetIndex(): number;
  /**
   * Selects the previewer for the sheet with the specified index. The
   * selected previewer will be made visible.
   */
  setSelectedSheetIndex(p0: number): void;
  /**
   * Returns `true` if the commandable wishes to handle the given
   * command. This method defines the set of commands that the commandable
   * responds to. The commandable might not be able to act on the command at
   * the current moment. For example, a commandable that responds to "Cut"
   * could return true from this method, but false from
   * `#isCommandApplicable` if there is currently no selection to cut.
   * 
   * <p>
   * The base class for game component editors returns true for the following
   * standard commands: CLEAR, EXPORT,
   * PRINT, SAVE, SAVE_AS,
   * and SPIN_OFF.
   */
  canPerformCommand(p0: JavaObject<"ca.cgjennings.apps.arkham.commands.AbstractCommand">): boolean;
  /**
   * Exports the editor content as a different file format. The procedure for
   * exporting and the exact format(s) available will vary with the editor.
   * 
   * <p>
   * This method simply checks that the EXPORT command is supported and
   * applicable, and then calls `#exportImpl` to perform the export.
   */
  ["export"](): void;
  /**
   * Updates the editor with the current contents of the game component.
   * Subclasses should call the super implementation last to ensure that field
   * population events are fired to any listeners.
   */
  populateFieldsFromComponent(): void;
  /**
   * Forces the editor to redraw its component preview. Editors normally
   * manage this redrawing automatically. However, if you make an indirect
   * change to a component, such as changing a setting that affects how the
   * card is drawn, the editor will have no way of knowing about this change
   * and the preview will not reflect the change. Calling this method forces
   * all editors to redraw their previews from scratch.
   */
  redrawPreview(): void;
  forceRerender(): void;
  /**
   * Returns the number of `Sheet`s being previewed by this editor (may
   * be 0).
   */
  getSheetCount(): number;
  /**
   * Returns the sheet being displayed by the sheet viewer with the specified
   * index. Note that since the sheet is being displayed, you should not
   * request sheet images from the sheet yourself. If you wish to create an
   * image of one or more sheets, the safest procedure is to clone the game
   * component, request that it create a set of default sheets, and then use
   * those to draw sheet images as desired.
   */
  getSheet(p0: number): JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">;
  /**
   * Adds a new `FieldPopulationListener` to this game component editor.
   * A field population event is fired after the editor's controls are
   * modified to match the edited component. This typically happens as part of
   * setting the game component for the editor.
   */
  addFieldPopulationListener(p0: JavaObject<"ca.cgjennings.apps.arkham.StrangeEonsEditor.FieldPopulationListener">): void;
  /**
   * Removes a `FieldPopulationListener` from this game component
   * editor.
   */
  removeFieldPopulationListener(p0: JavaObject<"ca.cgjennings.apps.arkham.StrangeEonsEditor.FieldPopulationListener">): void;
  dispose(): void;
  /**
   * Iterates over the items in a combo box, replacing any whose
   * `toString()` value begins with the prefix string with a localized
   * string. The value of the string is determined by using the existing
   * item's `toString()` value as a key. This makes it easy to create
   * localized combo boxes with fixed entries in the form editor. If prefix is
   * `null`, all items in the list will be localized.
   */
  static localizeComboBoxLabels(p0: JavaObject<"javax.swing.JComboBox">, p1: string): void;
  /**
   * `toString()` value begins with the prefix string with a localized
   * string. The value of the string is determined by using the existing
   * item's `toString()` value as a key. This makes it easy to create
   * localized combo boxes with fixed entries in the form editor. If prefix is
   * `null`, all items in the list will be localized.
   */
  static localizeComboBoxLabels(p0: JavaObject<"resources.Language">, p1: JavaObject<"javax.swing.JComboBox">, p2: string): void;
  /**
   * Returns `true` if the edited game component has unsaved changes.
   */
  hasUnsavedChanges(): boolean;
  /**
   * Marks whether the game component has unsaved changes. This flag is
   * cleared whenever the file is saved successfully.
   * 
   * <p>
   * <b>Note:</b> The game component is updated to reflect this change so that
   * it stays in synch with the editor. (The values of
   * `#hasUnsavedChanges()` and the game component's
   * `GameComponent#hasUnsavedChanges()` will match.)
   */
  setUnsavedChanges(p0: boolean): void;
  /**
   * Returns the edited game component. If this editor is not editing a game
   * component, returns `null`.
   */
  getGameComponent(): JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">;
  /**
   * Sets the edited game component. If the game component is not appropriate
   * for the editor, the result is undefined.
   */
  setGameComponent(p0: JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">): void;
  spinOff(): StrangeEonsEditor;
  getFileNameExtension(): string;
  getFileTypeDescription(): string;
  isCommandApplicable(p0: JavaObject<"ca.cgjennings.apps.arkham.commands.AbstractCommand">): boolean;
  performCommand(p0: JavaObject<"ca.cgjennings.apps.arkham.commands.AbstractCommand">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_AbstractGameComponentEditor = AbstractGameComponentEditor;

/**
 * The abstract base class from which all editors that can appear in the
 * document tab strip are derived.
 */
declare class AbstractStrangeEonsEditor {
  /**
   * The default icon used by new editors.
   */
  static readonly DEFAULT_EDITOR_ICON: JavaObject<"javax.swing.Icon">;
  /**
   * Creates a new abstract editor.
   */
  constructor();
  select(): void;
  close(): boolean;
  doDefaultCloseAction(): void;
  /**
   * Sets the title of this document. As it shown in the document's tab, the
   * title text should be kept short. The `title` value may be
   * `null`, which is equivalent to an empty title.
   */
  setTitle(p0: string): void;
  /**
   * Returns the title used to describe this editor. The returned value is
   * never `null`; if a `null` title is set with `#setTitle`
   * then this method returns an empty string.
   * 
   * <p>
   * If no title has been explicitly set, then a default title will be
   * returned. The default title will be the game component name for game
   * component editors, and otherwise the file name. If there is no name or
   * file available, then a dummy title consisting of a single space is
   * returned.
   */
  getTitle(): string;
  /**
   * Sets the title of this document. As it shown in the document's tab, the
   * title text should be kept short. The `title` value may be
   * `null`, which is equivalent to an empty title.
   */
  setToolTipText(p0: string): void;
  /**
   * Returns the tool tip text displayed for the editor's tab. If no tool tip
   * has been explicitly set, a default tool tip will be returned. The default
   * tool tip will get the name of the file, if `#getFile()` returns a
   * non-`null` value, or else the localized interface text with key
   * `ae-unsaved` ("Untitled").
   */
  getToolTipText(): string;
  getTabStripPopupMenu(): JavaObject<"javax.swing.JPopupMenu">;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * The `AbstractStrangeEonsEditor` implementation always returns
   * `null`.
   */
  getGameComponent(): JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">;
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * The base class will return `false` for all commands.
   */
  canPerformCommand(p0: JavaObject<"ca.cgjennings.apps.arkham.commands.AbstractCommand">): boolean;
  /**
   * Inherits the contract of the overridden method.
   * 
   * The base class returns the value of `#canPerformCommand`, except
   * that if the command is SAVE, it returns false if the editor does not have
   * unsaved changes.
   */
  isCommandApplicable(p0: JavaObject<"ca.cgjennings.apps.arkham.commands.AbstractCommand">): boolean;
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * The base class provides a framework for handling common document
   * commands. To use the framework, override `#canPerformCommand` to
   * return true for the commands you wish to support. Then this method will
   * call the following methods (as appropriate): null null null     `#clear()`, `#save`, `#saveAs`, `#export`,
   * `#spinOff()`, or `#print()`. These methods handle common
   * details of implementing these commands, then pass control to a matching
   * implementation method which the subclass must override to perform those
   * aspects of the command which are unique to the editor's content.
   * 
   * <p>
   * For example, to implement document saving, a subclass would override
   * `#canPerformCommand` to return true for the SAVE and SAVE_AS
   * commands, then override `#saveImpl` to write the editor content to
   * the provided file.
   */
  performCommand(p0: JavaObject<"ca.cgjennings.apps.arkham.commands.AbstractCommand">): void;
  setFile(p0: JavaObject<"java.io.File">): void;
  getFile(): JavaObject<"java.io.File">;
  /**
   * Returns true if this document has unsaved changes. calling
   * ``#setUnsavedChanges`(&nbsp;true&nbsp;)`.
   */
  hasUnsavedChanges(): boolean;
  /**
   * Marks whether the document has unsaved changes. The application uses this
   * to determine whether it is safe to close an editor without saving and to
   * update the document's visual state. This flag is cleared whenever the
   * file is saved successfully.
   */
  setUnsavedChanges(p0: boolean): void;
  /**
   * Inherits the contract of the overridden method.
   * 
   * This implementation handles the details of determining the file to be
   * written and exception handling. If `#getFile()` returns
   * `null`, this method calls `#saveAs()` to determine the file
   * to save to. Otherwise, it calls `#saveImpl` to write the file. To
   * use it, override `#saveImpl(java.io.File)`.
   */
  save(): void;
  /**
   * Inherits the contract of the overridden method.
   * 
   * This implementation handles the details of determining the file to be
   * written and exception handling. It shows a save dialog and, if the user
   * accepts the dialog, calls `setFile` to set the save file based on
   * the user's selection. It then calls `#save()` to save the file to
   * the new destination. To use it, override `#getFileNameExtension()`
   * and `#getFileTypeDescription()` to describe the file type's
   * standard extension and type, and override `#saveImpl(java.io.File)`
   * to write the file.
   */
  saveAs(): void;
  /**
   * Inherits the contract of the overridden method.
   * 
   * This implementation allows the user to cancel the clear operation if
   * there are unsaved changes, and then calls `clearImpl` to handle the
   * details of clearing the edited content. To use it, override
   * `#clearImpl` to perform the clear operation.
   */
  clear(): void;
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * The base class does not support exports, and will throw an exception if
   * this method is called. Subclasses that support the EXPORT command must
   * override this method to implement appropriate behaviour.
   */
  ["export"](): void;
  /**
   * Inherits the contract of the overridden method.
   * 
   * This implementation creates a default `PrinterJob` and then passes
   * it to `#printImpl(java.awt.print.PrinterJob)`. It also performs
   * exception handling, including the `PrinterAbortException` that is
   * thrown if the user cancels a print. To implement printing, override
   * `printImpl` to print the content using the provided job. Note that
   * this method does not display a print dialog; you can do this from
   * `printImpl` using `job.printDialog()`.
   */
  print(): void;
  /**
   * Inherits the contract of the overridden method.
   * 
   * This implementation calls `#spinOffImpl` to create the new editor,
   * then adds the editor to the application.
   */
  spinOff(): StrangeEonsEditor;
  addEditorListener(p0: JavaObject<"ca.cgjennings.apps.arkham.StrangeEonsEditor.EditorListener">): void;
  removeEditorListener(p0: JavaObject<"ca.cgjennings.apps.arkham.StrangeEonsEditor.EditorListener">): void;
  /**
   * Stops updating the preview pane when the game component is modified.
   */
  stopTimedUpdates(): void;
  /**
   * Resumes stopped preview updates.
   */
  resumeTimedUpdates(): void;
  /**
   * Adds a new `HeartbeatListener` to this editor.
   */
  addHeartbeatListener(p0: JavaObject<"ca.cgjennings.apps.arkham.StrangeEonsEditor.HeartbeatListener">): void;
  /**
   * Removes a `HeartbeatListener` from this editor.
   */
  removeHeartbeatListener(p0: JavaObject<"ca.cgjennings.apps.arkham.StrangeEonsEditor.HeartbeatListener">): void;
  /**
   * Returns a string describing the editor, including the class name, size,
   * edited file, and game component (if any).
   */
  toString(): string;
  /**
   * Releases resources when the editor will no longer be used. Note that
   * although windows can typically be redisplayed after being disposed of by
   * simply making them visible, editors are not designed to be used after
   * this method is called.
   * 
   * <p>
   * <b>Note:</b> This method should not typically be called by plug-in code.
   * If you wish to close an open editor, call its `#close()` method
   * instead.
   */
  dispose(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_AbstractStrangeEonsEditor = AbstractStrangeEonsEditor;

/**
 * Support editors are used to edit content other than game components. To
 * create a new support editor, override `#canPerformCommand`, if
 * necessary, to return `true` for all `DelegatedCommand`s that you
 * wish to support. Standard editor commands null (`#clearImpl() clear`, `#exportImpl export`, `#saveImpl save`,
 * `#printImpl`, and `#spinOffImpl spin off`) can be supported by
 * overriding the related implementation method. Other delegated commands can be
 * supported after overriding
 * `#canPerformCommand`, `#isCommandApplicable`, and
 * `#performCommand` to accept and implement command support. You must
 * also implement `#getFileNameExtension` and
 * `#getFileTypeDescription` to return the primary file name extension for
 * the file type that the editor supports (or the type currently being edited if
 * the editor supports multiple types). To support exporting to other formats,
 * override `#getExportExtensions()` and `#getExportDescriptions()`
 * to describe the supported file formats.
 * 
 * <p>
 * To set the title used for the editor's tab (or window, depending on
 * settings), use `#setTitle`; to set the tab's icon, use
 * `#setFrameIcon`. When the user modifies the document, call
 * `setUnsavedChanges(&nbsp;true&nbsp;)` to update the document's "dirty"
 * state. (Do not set this if editing or saving is not supported.)
 */
declare class AbstractSupportEditor {
  /**
   * Creates new form AbstractSupportEditor
   */
  constructor();
  /**
   * Returns `true` if the commandable wishes to handle the given
   * command. This method defines the set of commands that the commandable
   * responds to. The commandable might not be able to act on the command at
   * the current moment. For example, a commandable that responds to "Cut"
   * could return true from this method, but false from
   * `#isCommandApplicable` if there is currently no selection to cut.
   * 
   * <p>
   * The base class for support editors returns true for the following
   * standard commands: CLEAR, EXPORT, PRINT, SAVE, SAVE_AS.
   */
  canPerformCommand(p0: JavaObject<"ca.cgjennings.apps.arkham.commands.AbstractCommand">): boolean;
  /**
   * Exports the editor content as a different file format. The base class
   * implementation handles the details of determining the file to be written
   * and exception handling. To use it, override `#exportImpl` to write
   * the document, and `#getExportExtensions` and
   * `#getExportDescriptions` to describe the possible formats.
   */
  ["export"](): void;
  /**
   * Returns the standard file extensions supported for export from this
   * editor. This implementation returns an empty array. If your editor
   * supports export, it should override this to return
   */
  getExportExtensions(): string[];
  /**
   * Returns a description of the file types supported for export from this
   * editor. The length and indices of this array match those returned by
   * `#getExportExtensions()`, that is, element 0 of this array is a
   * description of the file type represented by the element 0 of the
   * extensions array.
   */
  getExportDescriptions(): string[];
}
declare type JavaType_ca_cgjennings_apps_arkham_AbstractSupportEditor = AbstractSupportEditor;

/**
 * An abstract base class for zoomable previewers.
 */
declare class AbstractViewer {
  constructor();
  /**
   * Forwards to `#setBackgroundPaint`.
   */
  setBackground(p0: JavaObject<"java.awt.Color">): void;
  /**
   * If current background is a color, returns it; otherwise returns default
   * color. Use `#getBackgroundPaint` instead.
   */
  getBackground(): JavaObject<"java.awt.Color">;
  getBackgroundPaint(): JavaObject<"java.awt.Paint">;
  setBackgroundPaint(p0: JavaObject<"java.awt.Paint">): void;
  setShowZoomLevel(p0: boolean): void;
  getShowZoomLevel(): boolean;
  setTranslation(p0: number, p1: number): void;
  setEnabled(p0: boolean): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_AbstractViewer = AbstractViewer;

/**
 * Displays a pop-up dialog to indicate that the application is busy while
 * performing operations that take a long time to complete. The dialog can
 * display a heading, a smaller status message, the current progress as a
 * progress bar, and may optionally include a Cancel button. The progress bar
 * will initially indicate that the length of the operation is indeterminate;
 * setting a non-negative maximum progress value will change the progress bar to
 * determinate mode.
 * 
 * <p>
 * Note that the dialog will be displayed (and the operation to be performed may
 * start running) immediately, before the constructor returns. There is no need
 * to explicitly "start" the operation.
 * 
 * <p>
 * To use a BusyDialog from script code, use the
 * `Thread.busyWindow( task, title, canCancel )` function in the
 * `threads` library.
 */
declare class BusyDialog {
  /**
   * Creates a new busy dialog with the specified title message that will
   * perform the specified operation in a separate thread. The dialog's parent
   * window will be the main application window.
   */
  constructor(p0: string, p1: JavaObject<"java.lang.Runnable">);
  /**
   * Creates a new busy dialog with the specified title message that will
   * perform the specified operation in a separate thread. The dialog's parent
   * frame will default to the main application window if `null`.
   */
  constructor(p0: JavaObject<"javax.swing.JFrame">, p1: string, p2: JavaObject<"java.lang.Runnable">);
  /**
   * Creates a new busy dialog with the specified title message that will
   * perform the specified operation in a separate thread. The dialog's parent
   * window will be the main application window. The dialog will include a
   * Cancel button that can be clicked by the user. When pressed, the
   * specified listener's `actionPerformed` method will be called from
   * the event dispatch thread.
   */
  constructor(p0: string, p1: JavaObject<"java.lang.Runnable">, p2: JavaObject<"java.awt.event.ActionListener">);
  /**
   * Creates a new busy dialog with the specified title message that will
   * perform the specified operation in a separate thread. The dialog's parent
   * frame will default to the main application window if `null`. The
   * dialog will include a Cancel button that can be clicked by the user. When
   * pressed, the specified listener's `actionPerformed` method will be
   * called from the event dispatch thread.
   */
  constructor(p0: JavaObject<"javax.swing.JFrame">, p1: string, p2: JavaObject<"java.lang.Runnable">, p3: JavaObject<"java.awt.event.ActionListener">);
  /**
   * Sets the title of the <i>current</i> busy dialog. (The initial title is
   * set in the constructor.) If no busy dialog is open, this method has no
   * effect.
   * 
   * <p>
   * This method can be called from any thread.
   */
  static titleText(p0: string): void;
  /**
   * Sets the status text of the <i>current</i> busy dialog. If no busy dialog
   * is open, this method has no effect.
   * 
   * <p>
   * This method can be called from any thread.
   */
  static statusText(p0: string): void;
  /**
   * Sets the status text of the <i>current</i> busy dialog. This version of
   * the method will not actually update the text more often than once per
   * `delay` milliseconds. This prevents status text updates from
   * dominating the time spent doing real work If no busy dialog is open, this
   * method has no effect.
   * 
   * <p>
   * This method can be called from any thread.
   */
  static statusText(p0: string, p1: number): void;
  /**
   * Sets the current progress value of the <i>current</i> busy dialog. If no
   * busy dialog is open, this method has no effect.
   * 
   * <p>
   * This method can be called from any thread.
   */
  static currentProgress(p0: number): void;
  /**
   * Sets the current progress value of the <i>current</i> busy dialog. This
   * version of the method will not actually update the progress more often
   * than once per `delay` milliseconds. This prevents progress updates
   * from dominating the time spent doing real work If no busy dialog is open,
   * this method has no effect.
   * 
   * <p>
   * This method can be called from any thread.
   */
  static currentProgress(p0: number, p1: number): void;
  /**
   * Sets the maximum progress value of the <i>current</i> busy dialog. If no
   * busy dialog is open, this method has no effect.
   * 
   * <p>
   * This method can be called from any thread.
   */
  static maximumProgress(p0: number): void;
  /**
   * Returns the busy dialog most appropriate for the caller. If this is
   * called from the Runnable that was passed to a BusyDialog constructor,
   * then it will return the dialog that is displaying progress for that
   * Runnable. Otherwise, it returns the most recently created BusyDialog that
   * is still open. If no BusyDialog is open, it will return `null`. The
   * static methods
   * `#titleText`, `#statusText`, `#currentProgress`, and
   * `#maximumProgress` all modify the state of the current dialog.
   * 
   * <p>
   * This method can be called from any thread.
   */
  static getCurrentDialog(): BusyDialog;
  /**
   * Sets the title of this busy dialog. (The initial title is set in the
   * constructor.)
   * 
   * <p>
   * This method can be called from any thread.
   */
  setTitleText(p0: string): void;
  /**
   * Sets the status text of this busy dialog.
   * 
   * <p>
   * This method can be called from any thread.
   */
  setStatusText(p0: string): void;
  /**
   * Sets the current progress value of this busy dialog.
   * 
   * <p>
   * This method can be called from any thread.
   */
  setProgressCurrent(p0: number): void;
  /**
   * Returns the current progress value of this busy dialog.
   */
  getProgressCurrent(): number;
  /**
   * Sets the maximum progress value of this busy dialog. This is a value that
   * represents the total number of units of work to be performed. Setting the
   * maximum progress value to -1 will cause the progress to enter
   * <i>indeterminate mode</i>. This mode should be used when the total amount
   * of work is unknown or the length of time required to complete a work unit
   * is so variable that the progress bar is not a meaningful indicator of how
   * long the task will take to complete.
   * 
   * <p>
   * When this method is called and the `maximumValue` is not negative,
   * the current progress value is reset to 0.
   * 
   * <p>
   * This method can be called from any thread.
   */
  setProgressMaximum(p0: number): void;
  /**
   * Returns the current maximum progress value, or -1 if in indeterminate
   * mode.
   */
  getProgressMaximum(): number;
  /**
   * Returns `true` if this dialog has a cancel button and it has been
   * pressed by the user.
   */
  isCancelled(): boolean;
  /**
   * This is a shared action listener that performs no action. It can be
   * passed to the constructor to create a busy dialog with a Cancel button
   * but with no explicit cancel action attached. The Runnable representing
   * the operation being performed can still determine if the Cancel button
   * has been pressed by calling `#isCancelled()`.
   */
  static readonly NO_CANCEL_ACTION: JavaObject<"java.awt.event.ActionListener">;
}
declare type JavaType_ca_cgjennings_apps_arkham_BusyDialog = BusyDialog;

/**
 * A colour selection dialog consistent with the tint selector
 * (`HSBPanel`).
 */
declare class ColourDialog {
  constructor(p0: JavaObject<"java.awt.Frame">);
  /**
   * Creates new form ColourDialog
   */
  constructor(p0: JavaObject<"java.awt.Frame">, p1: boolean);
  static getSharedDialog(): ColourDialog;
  actionPerformed(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  focusGained(p0: JavaObject<"java.awt.event.FocusEvent">): void;
  focusLost(p0: JavaObject<"java.awt.event.FocusEvent">): void;
  windowActivated(p0: JavaObject<"java.awt.event.WindowEvent">): void;
  windowClosed(p0: JavaObject<"java.awt.event.WindowEvent">): void;
  windowClosing(p0: JavaObject<"java.awt.event.WindowEvent">): void;
  windowDeactivated(p0: JavaObject<"java.awt.event.WindowEvent">): void;
  windowDeiconified(p0: JavaObject<"java.awt.event.WindowEvent">): void;
  windowIconified(p0: JavaObject<"java.awt.event.WindowEvent">): void;
  windowOpened(p0: JavaObject<"java.awt.event.WindowEvent">): void;
  stateChanged(p0: JavaObject<"javax.swing.event.ChangeEvent">): void;
  setOpacity(p0: number): void;
  getOpacity(): number;
  handleOKAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  handleCancelAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  setVisible(p0: boolean): void;
  setTint(p0: number, p1: number, p2: number): void;
  getTint(): number[];
  /**
   * Returns the colour selected by the user using the dialog, or
   * `null`.
   */
  getSelectedColor(): JavaObject<"java.awt.Color">;
  /**
   * Sets the currently selected colour in the dialog.
   */
  setSelectedColor(p0: JavaObject<"java.awt.Color">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_ColourDialog = ColourDialog;

/**
 * An instance of this class can be obtained from the application to access the
 * command line options that were passed to the application. The fields of this
 * class map one-to-one with the command line option names, and therefore may
 * change over time, although an effort is made to keep options compatible
 * whenever possible.
 * 
 * <p>
 * Non-standard options start with an 'x'. These may be revoked at any time in
 * future versions.
 */
declare class CommandLineArguments {
  /**
   * When present, this option causes the application to simply print the
   * build number and exit.
   */
  version: boolean;
  /**
   * This option specifies a locale to use for the game language.
   */
  glang: JavaObject<"java.util.Locale">;
  /**
   * This option specifies a locale to use for the user interface language.
   */
  ulang: JavaObject<"java.util.Locale">;
  /**
   * This option defines the minimum level of messages which will be logged
   * via `StrangeEons#log`.
   */
  loglevel: JavaObject<"java.util.logging.Level">;
  /**
   * When present, all user preferences will be reset to their default values
   * as if the application had just been installed for the first time.
   */
  resetprefs: boolean;
  /**
   * This option runs the application in plug-in test mode, testing the
   * specified bundle.
   */
  plugintest: string;
  /**
   * Location of the user resource folder.
   */
  resfolder: JavaObject<"java.io.File">;
  /**
   * Script file to run in script mode; see `ScriptRunnerModeHelper`.
   */
  run: JavaObject<"java.io.File">;
  /**
   * If set, display help for non-standard options and exit.
   */
  x: boolean;
  /**
   * Non-standard quality-tuning option.
   * <p>
   * This option forces the method used to antialias (AA) text. Java attempts
   * to read system-wide AA settings, but this often fails on Linux. So by
   * default Strange Eons uses the default settings on Windows and macOS but
   * will enforce LCD antialiasing otherwise. Setting this option forces a
   * different method:
   * 
   * <dl>
   * <dt>auto</dt> <dd>use the value found in system settings</dd>
   * <dt>off</dt>  <dd>disable antialiasing</dd>
   * <dt>on</dt>   <dd>greyscale antialiasing for all fonts</dd>
   * <dt>gasp</dt> <dd>greyscale antialiasing based on the font's GASP
   * table</dd>
   * <dt>lcd</dt>  <dd>subpixel antialiasing for the most common LCD layout
   * (same as lcd_hrgb)</dd>
   * <dt>lcd_hbgr, lcd_vrgb, lcd_vbgr</dt>
   * <dd>subpixel antialiasing for other LCD layouts</dd>
   * </dl>
   */
  xAAText: string;
  /**
   * Non-standard development option.
   * <p>
   * This option prevents Strange Eons from checking the JRE version at
   * startup. Normally, Strange Eons checks which version of Java it is
   * running against and will refuse to start unless it is a known compatible
   * version.
   */
  xDisableJreCheck: boolean;
  /**
   * Non-standard development option.
   * <p>
   * This option causes an exception to be thrown during startup. It is used
   * to test how `ErrorDialog` handles uncaught startup exceptions.
   */
  xDebugException: boolean;
  /**
   * Non-standard debugging option.
   * <p>
   * This option prevents Strange Eons from attempting to re-open the project
   * that was open the last time the application exited. This may be useful if
   * this is preventing the application from starting normally. This option is
   * set implicitly if the `#plugintest` option is used.
   */
  xDisableProjectRestore: boolean;
  /**
   * Non-standard debugging option.
   * <p>
   * This option prevents Strange Eons from attempting to re-open the same
   * files that were in use the last time the application exited. This may be
   * useful if this is preventing the application from starting normally. This
   * option is set implicitly if the `#plugintest` option is used.
   */
  xDisableFileRestore: boolean;
  /**
   * Non-standard debugging and performance option.
   * <p>
   * This option disables animation effects that may not be played correctly
   * on some platforms.
   */
  xDisableAnimation: boolean;
  /**
   * Non-standard debugging option.
   * <p>
   * If this option is set, certain initialization steps that are normally
   * performed in a separate thread to decrease startup time will instead be
   * performed in the main startup thread. Try setting this option if you
   * encounter unexplained problems while starting the application.
   */
  xDisableStartupThreads: boolean;
  /**
   * Alias of `#xDisableStartupThreads`.
   */
  xDisableBackgroundInit: boolean;
  /**
   * Non-standard debugging option.
   * <p>
   * Disables the use of threads to accelerate image filters in the package
   * `ca.cgjennings.graphics.filters` and use of multiple threads by
   * `ca.cgjennings.algo.SplitJoin`.
   */
  xDisableFilterThreads: boolean;
  /**
   * Non-standard debugging and development option.
   * <p>
   * Prevents plug-ins from being loaded. This can be used to facilitate
   * building an <em>application class-data sharing archive</em>.
   */
  xDisablePluginLoading: boolean;
  /**
   * Non-standard debugging option.
   * <p>
   * This option disables use of the system menu bar on macOS. It has no effect
   * on other platforms.
   */
  xDisableSystemMenu: boolean;
  /**
   * Non-standard debugging and performance option.
   * 
   * <p>
   * Setting this option will disable optional hardware acceleration
   * regardless of platform. This option supersedes all other
   * acceleration-related options.
   */
  xDisableAcceleration: boolean;
  /**
   * Non-standard debugging and performance option.
   * 
   * <p>
   * Since many video card drivers do not fully support hardware acceleration,
   * it is disabled by default on Windows.
   * Setting this option will enable it, which means enabling
   * Direct3D acceleration unless the `#xOpenGL` option is also set.
   */
  xEnableAcceleration: boolean;
  /**
   * Alias of `#xEnableAcceleration`.
   */
  xEnableWindowsAcceleration: boolean;
  /**
   * Non-standard debugging and performance option.
   * <p>
   * This option attempts to enable the OpenGL rendering pipeline for graphics
   * instead of using the default pipeline. It may result in improved
   * performance on some systems, although it may also result in rendering
   * issues if driver support is poor.
   * 
   * <p>
   * On Windows, the `xWinAccel#xEnableWindowsAcceleration` option must also be set. Adding this
   * switch will request OpenGL instead of Direct3D acceleration.
   * 
   * <p>
   * On Linux, the default is to try to use xrender-based acceleration.
   * Adding this switch will attempt to use OpenGL instead. Either option
   * can fail, in which case software rendering is used.
   */
  xOpenGL: boolean;
  /**
   * When present, this option forces an attempt to migrate settings from an
   * older Strange Eons 1 or 2 installation, if one exists on this system.
   * Normally, preference migration is only attempted when the (SE3) user
   * preference file does not exist.
   */
  xMigratePrefs: boolean;
  /**
   * Alias of `#xMigratePrefs`.
   */
  migratePrefs: boolean;
  /**
   * Internal use option.
   * <p>
   * This option is not meant to be set by the user. It is supplied
   * automatically when the application is attempting to restart itself. The
   * supplied file is a temporary file locked by the application instance that
   * initiated the restart; the restarting instance will repeatedly attempt to
   * acquire its own lock in order to detect when the initiating instance has
   * terminated.
   */
  xRestartLock: JavaObject<"java.io.File">;
  /**
   * Internal use options.
   * <p>
   * Allows some Windows launcher applications to enable "console mode"
   * without the option being rejected.
   */
  console: boolean;
  /**
   * Returns an array of the files included on the command line to be opened
   * when the application starts. Note that the returned array is a copy, so
   * callers may modify it freely.
   */
  getFiles(): string[];
  clone(): CommandLineArguments;
}
declare type JavaType_ca_cgjennings_apps_arkham_CommandLineArguments = CommandLineArguments;

/**
 * A small floating tool bar that tracks the focused component and shows buttons
 * relevant to that context. To create new buttons that the user can add to the
 * context bar, implement the `Button` class (typically by subclassing
 * `AbstractButton` or `CommandButton`), and register the new button
 * with `#registerButton`.
 */
declare class ContextBar {
  /**
   * Creates a new context bar.
   */
  constructor();
  /**
   * Sets the buttons included on the context bar.
   */
  setButtons(...p0: JavaObject<"ca.cgjennings.apps.arkham.ContextBar.Button">[]): void;
  /**
   * Returns a copy of the installed buttons.
   */
  getButtons(): JavaObject<"ca.cgjennings.apps.arkham.ContextBar.Button">[];
  /**
   * Creates an array of buttons from a string description. The description
   * consist of button IDs separated by commas. A pipe character may be used
   * instead of an ID to insert a separator.
   */
  static fromButtonDescription(p0: string, p1: boolean): JavaObject<"ca.cgjennings.apps.arkham.ContextBar.Button">[];
  /**
   * Returns a string that describes the button layout defined by the
   * specified buttons.
   */
  static toButtonDescription(p0: JavaObject<"ca.cgjennings.apps.arkham.ContextBar.Button">[]): string;
  /**
   * Returns the context bar's current context information.
   */
  getContext(): JavaObject<"ca.cgjennings.apps.arkham.ContextBar.Context">;
  /**
   * Returns the standard, shared instance.
   */
  static getShared(): ContextBar;
  /**
   * Enables or disabled the tool bar.
   */
  setEnabled(p0: boolean): void;
  /**
   * Returns `true` if the tool bar is currently enabled. When the tool
   * bar is enabled, it will automatically pop up over the current markup
   * target.
   */
  isEnabled(): boolean;
  /**
   * Sets whether the tool bar is collapsed so that only the expand button is
   * visible.
   */
  setCollapsed(p0: boolean): void;
  /**
   * Returns `true` if the tool bar is currently collapsed (only the
   * button that expands the tool bar is visible).
   */
  isCollapsed(): boolean;
  /**
   * Returns `true` if the pointer is currently over the context bar.
   */
  isPointerOverBar(): boolean;
  /**
   * Adds a new kind of button that can be displayed on the tool bar. Whether
   * or not the button is actually shown will depend on whether the user adds
   * it to the tool bar.
   */
  static registerButton(p0: JavaObject<"ca.cgjennings.apps.arkham.ContextBar.Button">): void;
  /**
   * Removes a previously registered button by its ID. Has no effect if no
   * such button is registered.
   */
  static unregisterButton(p0: string): void;
  /**
   * Removes a previously registered button.
   */
  static unregisterButton(p0: JavaObject<"ca.cgjennings.apps.arkham.ContextBar.Button">): void;
  /**
   * Returns the registered button with the given ID, or `null` if there
   * is no such button.
   */
  static getButton(p0: string): JavaObject<"ca.cgjennings.apps.arkham.ContextBar.Button">;
  /**
   * Returns an array of the registered buttons.
   */
  static getRegisteredButtons(): JavaObject<"ca.cgjennings.apps.arkham.ContextBar.Button">[];
  /**
   * Returns the ideal icon size for context bar icons. Icons larger or
   * smaller than this value (in either width or height) will be resized
   * automatically. This preferred icon size is fixed for any given run of the
   * application, but may change between runs. For example, the size may
   * change if a different `Theme` is active.
   */
  static getPreferredContextBarIconSize(): number;
  /**
   * Setting key that controls whether the default bar is enabled.
   */
  static readonly ENABLE_BAR_SETTING: string;
  /**
   * Setting key that lists the buttons to appear on the context bar.
   */
  static readonly BUTTONS_SETTING: string;
  /**
   * The default value used when `#BUTTONS_SETTING` has no value.
   */
  static readonly DEFAULT_BUTTON_LIST: string;
  /**
   * The context bar can be prevented from appearing over a particular control
   * by setting a client property with this name to
   * `java.lang.Boolean.TRUE`.
   */
  static readonly BAR_DISABLE_PROPERTY: string;
  /**
   * By default, the context bar appears above the control that it currently
   * affects. Setting a client property with this name to
   * `java.lang.Boolean.TRUE` will cause the bar to appear below the
   * control instead.
   */
  static readonly BAR_BELOW_PROPERTY: string;
  /**
   * By default, the context bar appears outside of the control that it
   * currently affects. Setting a client property with this name to
   * `java.lang.Boolean.TRUE` will cause the bar to appear inside the
   * control instead.
   */
  static readonly BAR_INSIDE_PROPERTY: string;
  /**
   * By default, the context bar appears on the trailing edge of the the
   * control that it currently affects. Setting a client property with this
   * name to `java.lang.Boolean.TRUE` will cause the bar to appear on
   * the leading side instead.
   */
  static readonly BAR_LEADING_SIDE_PROPERTY: string;
  /**
   * Adjusts the usual location of the context bar. Setting a client property
   * with this name and a `java.awt.Point` value on a component will
   * cause the context bar to shift the usual location of the bar by that many
   * pixels. This allows you to fine tune the location of the bar for specific
   * situations. It should only be used when necessary.
   */
  static readonly BAR_OFFSET_PROPERTY: string;
  /**
   * Allows a component to have complete control over how the context bar is
   * positioned relative to that component. To define a custom location for a
   * component, set a client property on the component with this name and a
   * value that is an instance of the `Locator` class.
   */
  static readonly BAR_CUSTOM_LOCATION_PROPERTY: string;
}
declare type JavaType_ca_cgjennings_apps_arkham_ContextBar = ContextBar;

/**
 * A default command formatter useful for launching user overridden
 * subprocesses. It predefines the following variables:
 * 
 * <dl>
 * <dt>`%j`</dt> <dd>path to the Java executable used to start this
 * app</dd>
 * <dt>`%c`</dt> <dd>class path for this app</dd>
 * <dt>`%v`</dt> <dd>virtual machine arguments for this app</dd>
 * </dl>
 */
declare class DefaultCommandFormatter {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_DefaultCommandFormatter = DefaultCommandFormatter;

/**
 * Provides empty implementations for all methods in
 * `StrangeEonsEditor.EditorListener`.
 */
declare class EditorAdapter {
  constructor();
  editorSelected(p0: StrangeEonsEditor): void;
  editorDeselected(p0: StrangeEonsEditor): void;
  editorClosing(p0: StrangeEonsEditor): void;
  editorDetached(p0: StrangeEonsEditor): void;
  editorAttached(p0: StrangeEonsEditor): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_EditorAdapter = EditorAdapter;

/**
 * An export container represents a file or file system that can contain a
 * collection of exported files. For example, a container might store exported
 * files in a ZIP archive or a folder. One application of export containers is
 * the export command used with game components. This command displays a dialog
 * that allows the user to choose how the component will be exported by
 * selecting any one of the <i>registered</i> containers.
 * 
 * <p>
 * Export containers are registered with the application for use by anyone
 * wanting to export a collection of files. To get the available containers,
 * call
 * `ca.cgjennings.apps.arkham.StrangeEons#getRegisteredExportContainers`.
 * Plug-ins can create new kinds of containers and register them by calling
 * `ca.cgjennings.apps.arkham.StrangeEons#registerExportContainer`.
 * 
 * To use an export container, follow these steps:
 * <ol>
 * <li>Call `#selectLocation` to allow the user to select a destination
 * for the container or perform other configuration steps. If this returns
 * `false`, cancel the export.
 * <li>Call `#createContainer` to start the export process by creating the
 * container.
 * <li>Call `#addEntry` once for each file to be written. For each call,
 * write the file to the provided output stream (closing the stream when done).
 * <li>Call `#closeContainer` once all files have been written.
 * </ol>
 * 
 * <p>
 * Once a container has been created, you must either close it or destroy it
 * before a new container can be created. The following Java code pattern is
 * illustrates the process:
 * 
 * 
 * <p>
 * Note that there is typically only one instance of a given export container
 * that is shared by all users. It is therefore vital that users of a contain
 * surround its use with appropriate `try` ... `catch` blocks.
 * Otherwise, an error may leave the container instance in an invalid state and
 * it will not be usable again until the application is restarted.
 */
declare interface ExportContainer {
  /**
   * Returns an identifier unique to this container type. It is never shown to
   * the user and must not be localized; it is used to identify the user's
   * preferred container in user settings.
   */
  getIdentifier(): string;
  /**
   * Returns a description of the container format, ideally in the user
   * interface locale.
   */
  toString(): string;
  /**
   * Displays a dialog that allows the user to select a destination for the
   * container. The dialog is not necessarily a file dialog; for example, it
   * might prompt the user to enter account credentials for an online service
   * or enter the address of an FTP server. It is not required to show any
   * dialog at all, and may simply return `true` if there is nothing for
   * the user to decide.
   */
  selectLocation(p0: string, p1: JavaObject<"java.awt.Component">): boolean;
  /**
   * This method can be used to set an explicit location for the container
   * instead of asking the user to select a location. It can only work with
   * containers that write to the local file system, such as
   * `FolderExportContainer` and `ZIPExportContainer`. The method
   * is provided for testing and for use with explicitly created containers.
   */
  setLocation(p0: JavaObject<"java.io.File">): void;
  /**
   * Begins an export operation by creating an empty container.
   */
  createContainer(): void;
  /**
   * Creates a new file in the container with the given name and returns an
   * output stream for the caller to write the file to. After writing the
   * file, you are responsible for calling `close()` on the output
   * stream.
   */
  addEntry(p0: string): JavaObject<"java.io.OutputStream">;
  /**
   * Close the current container, allowing a new container to be created.
   */
  closeContainer(p0: boolean): void;
  /**
   * Destroys the current container instead of closing it. This can be called
   * instead of `#closeContainer` if an I/O error occurs while writing
   * the container. Ideally, it should delete the partially-created container.
   */
  destroyContainer(): void;
  /**
   * Returns `true` if the container has user-configurable options.
   */
  isConfigurable(): boolean;
  /**
   * Show a dialog allow the user to configure the container options.
   */
  configure(p0: JavaObject<"java.awt.Component">): void;
  /**
   * Returns a hint as to whether a file format is supported. This method
   * returns `true` if the file type is definitely supported. It returns
   * `false` if the file type is not supported, or if the container
   * cannot determine whether the file type is supported.
   * 
   * <p>
   * A common use of this method is to determine whether a container is
   * compatible with some kind of task being presented to the user. In these
   * cases, implementations that always return `false` will not be
   * included in the list of container choices presented to the user.
   * 
   * <p>
   * Some export containers may not support files in some formats: while a ZIP
   * archive can hold any kind of file, an image hosting service might only
   * accept, say, PNG and JPG images. This method allows an export container
   * to return a hint to exporters as to whether a file format is compatible
   * with the container. To use it, the caller passes in a string representing
   * the typical file name extension for files of the format in question.
   * 
   * <p>
   * Note that the `#addEntry` method is <i>required</i> to accept any
   * content that it is given, but an export container may choose to do
   * anything it wishes with unsupported formats. For example, it may skip the
   * file by returning a dummy output stream. Or it may accept the file but
   * silently convert it into an acceptable format. (The documentation for the
   * container should specify how unsupported files are handled.)
   */
  isFileFormatSupported(p0: string): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_ExportContainer = ExportContainer;

/**
 * An export container that writes files to a folder.
 */
declare class FolderExportContainer {
  constructor();
  getIdentifier(): string;
  selectLocation(p0: string, p1: JavaObject<"java.awt.Component">): boolean;
  setLocation(p0: JavaObject<"java.io.File">): void;
  createContainer(): void;
  addEntry(p0: string): JavaObject<"java.io.OutputStream">;
  closeContainer(p0: boolean): void;
  destroyContainer(): void;
  isConfigurable(): boolean;
  configure(p0: JavaObject<"java.awt.Component">): void;
  isFileFormatSupported(p0: string): boolean;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_FolderExportContainer = FolderExportContainer;

/**
 * A custom UI control for choosing HSB colours.
 */
declare class HSBPanel {
  /**
   * Creates new form HSBPanel
   */
  constructor();
  /**
   * Sets whether a combo box of preset values is shown in the panel.
   */
  setPresetsVisible(p0: boolean): void;
  /**
   * Returns whether the preset list is visible.
   */
  isPresetsVisible(): boolean;
  /**
   * Sets a list of preset values that the user can choose from.Setting an
   * empty array has the same effect as passing null, namely, clearing the
   * list of presets. Otherwise, the preset values are determined using pairs
   * of elements are follows: The string value of the first element in each
   * pair is used as the name to display for the preset value. If the second
   * value in the pair is a float array, then its first three values determine
   * the h, s, and b component of the preset value, respectively. Otherwise,
   * the string value of the object is parsed into such an array using
   * `Settings#tint(java.lang.String)`.
   * 
   * <p>
   * Examples:
   * 
   * 
   * <p>
   * This method will automatically make the preset controls visible when
   * setting a non-empty list, and hide them when setting an empty list.
   */
  setPresets(...p0: JavaObject<"java.lang.Object">[]): void;
  /**
   * Returns the number of presets, or 0 if none are set.
   */
  getPresetCount(): number;
  /**
   * Returns a the name of the specified preset value.
   */
  getPresetName(p0: number): string;
  /**
   * Returns a copy of the HSB components of the specified preset value.
   */
  getPresetValue(p0: number): number[];
  /**
   * Returns the list of preset values, or null if no presets have been set.
   * The list will be an exact copy of the passed-in list, or null if no list
   * was set, or the list was empty or null.
   */
  getPresets(): JavaObject<"java.lang.Object">[];
  /**
   * Selects the specified preset value.
   */
  selectPreset(p0: number): void;
  /**
   * Sets the selected HSB value to match the specified color.
   */
  setHSB(p0: JavaObject<"java.awt.Color">): void;
  /**
   * Sets the selected HSB value.
   */
  setHSB(p0: number, p1: number, p2: number): void;
  /**
   * Sets the selected HSB value using the first three elements of the
   * specified array.
   */
  setHSB(p0: number[]): void;
  /**
   * Returns the selected HSB value.
   */
  getHSB(): number[];
  actionPerformed(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  focusGained(p0: JavaObject<"java.awt.event.FocusEvent">): void;
  focusLost(p0: JavaObject<"java.awt.event.FocusEvent">): void;
  stateChanged(p0: JavaObject<"javax.swing.event.ChangeEvent">): void;
  popupMenuCanceled(p0: JavaObject<"javax.swing.event.PopupMenuEvent">): void;
  popupMenuWillBecomeInvisible(p0: JavaObject<"javax.swing.event.PopupMenuEvent">): void;
  popupMenuWillBecomeVisible(p0: JavaObject<"javax.swing.event.PopupMenuEvent">): void;
  copyTint(): void;
  pasteTint(): void;
  static takeOverSlider(p0: JavaObject<"javax.swing.JLabel">, p1: JavaObject<"javax.swing.JSlider">): void;
  getTintable(): Tintable;
  setTintable(p0: Tintable, p1: boolean): void;
  setEnabled(p0: boolean): void;
  /**
   * Sets the title displayed for the panel.
   */
  setTitle(p0: string): void;
  /**
   * Returns the title displayed for the panel.
   */
  getTitle(): string;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_HSBPanel = HSBPanel;

/**
 * An image exporter assists in exporting a collection of images to an
 * `ExportContainer` such as a ZIP archive. It is most commonly used by
 * the <b>Export</b> command to export images of a game component.
 */
declare class ImageExporter {
  /**
   * Creates a new export manager. An export manager is usually obtained by
   * calling `#getSharedInstance()`. The only time you would need to
   * create an export manager via the constructor is if you need to use more
   * than one simultaneously.
   */
  constructor();
  /**
   * Returns a shared export manager. Note that if you do not retain a
   * reference to the returned instance, it may be garbage collected at any
   * time. (Assign the returned value to a variable and leave it unmodified
   * for the duration of the export session.)
   */
  static getSharedInstance(): ImageExporter;
  /**
   * Begin an export operation. The user will be presented with an opportunity
   * to set options and choose a destination `ExportContainer`. The
   * `basename` will be used to form a suggested file name and as a base
   * name for constructing the names of the exported files. If this method
   * returns `false`, the user has cancelled the operation or an error
   * occurred.
   */
  beginExport(p0: string, p1: string, p2: number, p3: boolean, p4: boolean, p5: boolean, p6: boolean): boolean;
  /**
   * Begin an export operation. The user will be presented with an opportunity
   * to set options and choose a destination `ExportContainer`. The
   * `basename` will be used to form a suggested file name and as a base
   * name for constructing the names of the exported files. If this method
   * returns `false`, the user has cancelled the operation or an error
   * occurred.
   */
  beginExport(p0: string, p1: string, p2: number, p3: JavaObject<"ca.cgjennings.apps.arkham.sheet.PrintDimensions">, p4: boolean, p5: boolean, p6: boolean): boolean;
  /**
   * Exports the next sheet.
   */
  exportSheet(p0: string, p1: JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">): void;
  /**
   * Exports an image. The resolution is assumed to be
   * `getTargetResolution()`.
   */
  exportImage(p0: string, p1: JavaObject<"java.awt.image.BufferedImage">): void;
  /**
   * Returns the target resolution that sheets will be rendered at when
   * exporting.
   */
  getTargetResolution(): number;
  /**
   * Completes the export operation, writing a readme file into the export
   * container, closing it, and optionally opening the container depending on
   * application settings.
   */
  endExport(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_ImageExporter = ImageExporter;

/**
 * A ZUI-style previewer for bitmapped images.
 */
declare class ImageViewer {
  /**
   * Creates a new viewer for bitmapped images.
   */
  constructor();
  /**
   * Returns the vector image displayed by this viewer.
   */
  getImage(): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Sets the image displayed by this viewer.
   */
  setImage(p0: JavaObject<"java.awt.image.BufferedImage">): void;
  /**
   * Returns `true` if the zoom and pan will be reset when the image is
   * changed.
   */
  isScaleResetAutomatically(): boolean;
  /**
   * Sets whether the zoom and pan will be reset when the image is changed.
   * This is enabled by default.
   */
  setScaleResetAutomatically(p0: boolean): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_ImageViewer = ImageViewer;

/**
 * A length measurement that can be represented in centimetres, inches, or
 * points.
 */
declare class Length {
  /**
   * Creates a new length representing a distance of zero.
   */
  constructor();
  /**
   * Creates a new length equivalent to the distance specified by the
   * `measurement` and `unit`.
   */
  constructor(p0: number, p1: number);
  /**
   * Sets this length to the distance specified by the `measurement` and
   * `unit`.
   */
  ["set"](p0: number, p1: number): void;
  /**
   * Returns the value of this length measurement in the requested unit.
   */
  ["get"](p0: number): number;
  /**
   * Sets the value of this length measurement in points.
   */
  setPoints(p0: number): void;
  /**
   * Returns this length in points.
   */
  getPoints(): number;
  /**
   * Centimetres
   */
  static readonly CM: number;
  /**
   * Inches
   */
  static readonly IN: number;
  /**
   * Points
   */
  static readonly PT: number;
  /**
   * Compares this length with the specified length. Returns a negative
   * integer, zero, or a positive integer as this length is less than, equal
   * to, or greater than the specified length.
   */
  compareTo(p0: Length): number;
  /**
   * Returns `true` if and only if the compared object is a length of
   * equal size.
   */
  equals(p0: JavaObject<"java.lang.Object">): boolean;
  hashCode(): number;
  toString(): string;
  /**
   * Returns the a measurement in terms of a different unit.
   */
  static convert(p0: number, p1: number, p2: number): number;
  /**
   * Returns the default unit to use when displaying lengths to the user. If
   * no default unit is set, then the default unit will be `#CM` unless
   * the default locale has a country value of "US", in which case the default
   * unit will be `#IN`.
   */
  static getDefaultUnit(): number;
  /**
   * Sets the default unit to use when displaying lengths to the user.
   */
  static setDefaultUnit(p0: number): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_Length = Length;

/**
 * Editor for game markers and tokens.
 */
declare class MarkerEditor {
  /**
   * Creates a new editor for markers. The editor will initially contain a
   * default marker.
   */
  constructor();
  /**
   * Creates a new editor for the specified marker.
   */
  constructor(p0: JavaObject<"ca.cgjennings.apps.arkham.component.Marker">);
  dispose(): void;
  populateFieldsFromComponent(): void;
  setGameComponent(p0: JavaObject<"ca.cgjennings.apps.arkham.component.Marker">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_MarkerEditor = MarkerEditor;

/**
 * A markup target is an adapter that allows modification of the text in user
 * interface components that can contain markup text for a game component. The
 * markup target presents a common interface for modifying the text in the
 * target component so that the underlying component type is transparent to the
 * user. Typical markup targets are text fields, text areas, and code editors.
 * <p>
 * Although you can create a markup target for any valid component directly, it
 * is more common to use the application markup target. For example, the
 * commands in the <b>Markup</b> menu use the application markup target as the
 * target of their commands.
 */
declare interface MarkupTarget {
  /**
   * If set in a component's client properties, forces whether a component is
   * or is not considered to be a markup target. Set to `Boolean.TRUE`
   * or `Boolean.FALSE`. Otherwise, markup target candidates are
   * evaluated using heuristics. To be valid, the component must still be an
   * acceptable type of control, and (in strict validation mode) showing,
   * enabled, and editable.
   */
  readonly FORCE_MARKUP_TARGET_PROPERTY: string;
  /**
   * Returns the current text of the markup target.
   */
  getText(): string;
  /**
   * Returns the length of the current text of the markup target.
   */
  length(): number;
  /**
   * Returns the selected text of the markup target. If there is no selection,
   * returns the empty string.
   */
  getSelectedText(): string;
  /**
   * Returns the length of the selected text of the markup target. If there is
   * no selection, returns 0.
   */
  selectionLength(): number;
  /**
   * Returns an arbitrary substring of the text of the markup target. The
   * returned text will be empty if the start position is past the end of the
   * document or the length is 0. If there are fewer characters after the
   * start offset than the requested length, then the rest of the document is
   * returned.
   */
  getText(p0: number, p1: number): string;
  /**
   * Changes the selection in the markup target. Invalid selections will be
   * clamped to the valid range of the document. Note that `start` does
   * not need to be less than `end`; the cursor will be located at the
   * `end` offset.
   */
  select(p0: number, p1: number): void;
  /**
   * Selects all text in the document.
   */
  selectAll(): void;
  /**
   * Clears the selection without changing the caret position.
   */
  selectNone(): void;
  /**
   * Returns the start offset of the selection; if there is no selection, this
   * will be the same as `#getSelectionEnd()`.
   */
  getSelectionStart(): number;
  /**
   * Sets the start of the selection. Invalid values will be clamped to the
   * bounds of the document.
   */
  setSelectionStart(p0: number): void;
  /**
   * Returns the end offset of the selection. The end offset is the offset of
   * the cursor position within the document text.
   */
  getSelectionEnd(): number;
  /**
   * Sets the end of the selection. Invalid values will be clamped to the
   * bounds of the document.
   */
  setSelectionEnd(p0: number): void;
  /**
   * Inserts text at the cursor position. If there is an active selection, it
   * will be replaced. The inserted text may be modified before insertion, so
   * the actual number of characters inserted may not be the same as
   * `text.length()`.
   */
  setSelectedText(p0: string): number;
  /**
   * Tags the selected text with a prefix and suffix. If the selected text is
   * already surrounded by the prefix and suffix, then the prefix and suffix
   * will be removed. This is a simple way to add or remove modal markup tags
   * around the selection. For example, to bold the selected text (or unbold
   * if it is surround by a bold tag pair):<br>
   * `tagSelection( "<b>", "</b>" )`
   */
  tagSelectedText(p0: string, p1: string, p2: boolean): void;
  /**
   * Cuts the current selection to the clipboard.
   */
  cut(): void;
  /**
   * Copies the current selection to the clipboard.
   */
  copy(): void;
  /**
   * Replaces the current selection with the clipboard contents.
   */
  paste(): void;
  /**
   * Returns the actual target wrapped by this `MarkupTarget`.
   */
  getTarget(): JavaObject<"java.lang.Object">;
  /**
   * If the target is a component, then it will request input focus.
   */
  requestFocus(): void;
  /**
   * Returns true if the target is a source code editor, or false if the
   * target is another type of text component.
   */
  isCodeEditor(): boolean;
  /**
   * If the markup target is inside of a code editing component, returns
   * the code editor containing the target. Otherwise returns null.
   */
  getCodeEditor(): JavaObject<"ca.cgjennings.ui.textedit.CodeEditorBase">;
}
declare type JavaType_ca_cgjennings_apps_arkham_MarkupTarget = MarkupTarget;

/**
 * Creates `MarkupTarget` instances for valid components.
 */
declare class MarkupTargetFactory {
  /**
   * Returns `true` if a markup target can be created for an object. To
   * be valid, the potential target must be non-`null`, and must be a
   * supported type of UI component. If `strict` is `true`, then
   * the potential target must also be showing, enabled, and editable.
   * Currently supported component types include text fields (any subclass of
   * `JTextComponent`) and code editor controls. Other types might be
   * supported in future versions.
   * 
   * <p>
   * Text fields are normally only accepted as valid targets when they are
   * descendants of the active game component editor. This eliminates a lot of
   * false positives, such as the path field in file dialogs. The default
   * decision as to whether a component is accepted can be overridden by
   * setting the client property
   * `MarkupTarget.FORCE_MARKUP_TARGET_PROPERTY` to either
   * `Boolean.TRUE` (accept if possible) or `Boolean.FALSE`
   * (always reject). To be accepted, the component must still be of a
   * supported type.
   */
  static isValidTarget(p0: JavaObject<"java.lang.Object">, p1: boolean): boolean;
  /**
   * Returns a markup target instance for a component if it is valid;
   * otherwise, returns `null`.
   */
  static createMarkupTarget(p0: JavaObject<"java.lang.Object">, p1: boolean): MarkupTarget;
  /**
   * Explicitly allows or disallows a component to be a markup target. An
   * explicitly allowed component must still be of an appropriate kind and
   * must be showing, enabled, and editable if checked with strict mode. The
   * primary effect of explicitly allowing a component to be a markup target
   * is to allow text fields that are not descendants of the active editor to
   * be targeted, such as fields in a dialog box.
   * <p>
   * This is a convenience method that sets the
   * `FORCE_MARKUP_TARGET_PROPERTY` client property on the target
   * component.
   */
  static enableTargeting(p0: JavaObject<"javax.swing.JComponent">, p1: boolean): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_MarkupTargetFactory = MarkupTargetFactory;

/**
 * This interface defines the Java-side interface to the named object database
 * that can be obtained from
 * `ca.cgjennings.apps.arkham.StrangeEons#getNamedObjects()`. The purpose
 * of the database is to allow plug-in scripts to share objects and communicate
 * with each other. This interface provides a way to access these objects from
 * compiled Java code as well.
 */
declare interface NamedObjectDatabase {
  /**
   * Returns the object associated with the requested name, or `null` if
   * there is no object associated with the name.
   */
  getObject(p0: string): JavaObject<"java.lang.Object">;
  /**
   * Associates an object with the specified name. If an object with this name
   * already exists, a warning will be logged to help diagnose naming
   * conflicts.
   */
  putObject(p0: string, p1: JavaObject<"java.lang.Object">): void;
  /**
   * Removes the object with the requested name, if any.
   */
  removeObject(p0: string): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_NamedObjectDatabase = NamedObjectDatabase;

/**
 * The dialog that allows the user to select a new component type to create.
 */
declare class NewEditorDialog {
  /**
   * Returns the shared new editor dialog. The shared instance is used
   * whenever the <b>File|New</b> menu item is selected.
   */
  static getSharedInstance(): NewEditorDialog;
  /**
   * Creates a new component selection dialog.
   */
  constructor(p0: boolean);
  /**
   * Searches the component lists for the specified entry and selects the
   * first instance of it, if any. Returns `true` if the class was found
   * (and selected). The name must be a fully qualified class or script
   * identifier, such as `ca.cgjennings.apps.arkham.component.Monster`.
   */
  selectClassInComponentList(p0: string): boolean;
  /**
   * Return the class name of the currently selected component type, or
   * `null` if no component is selected.
   */
  getSelectedClassInComponentList(): string;
  /**
   * Returns the document tab icon for a game component. Used by some scripted
   * components to determine the correct icon.
   */
  getIconForComponent(p0: JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">): JavaObject<"javax.swing.Icon">;
  dispose(): void;
  updateProjectStatus(p0: JavaObject<"ca.cgjennings.apps.arkham.project.Project">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_NewEditorDialog = NewEditorDialog;

/**
 * Dialog for choosing block and paragraph alignment.
 */
declare class ParagraphDialog {
  /**
   * Creates new form ParagraphDialog
   */
  constructor(p0: JavaObject<"java.awt.Frame">);
  showDialog(p0: JavaObject<"javax.swing.JComponent">): void;
  static adjustParagraphSettings(p0: JavaObject<"javax.swing.JComponent">, p1: number, p2: number, p3: number): void;
  handleOKAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  handleCancelAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_ParagraphDialog = ParagraphDialog;

/**
 * A control used to adjust a portrait's settings kinesthetically. This control
 * makes up part of a portrait panel; it is not intended to be used separately.
 * <b>This class is public only so that the control can be manipulated by GUI
 * editing tools.</b>
 */
declare class PortraitControl {
  constructor();
  setPortrait(p0: JavaObject<"ca.cgjennings.apps.arkham.component.Portrait">): void;
  /**
   * Synchronize the state of the control with the state of the portrait
   * panel; called by the panel when, for example, the selected image is
   * changed.
   */
  synchronize(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_PortraitControl = PortraitControl;

/**
 * A standard panel for adjusting portraits.
 */
declare class PortraitPanel {
  /**
   * Creates new form PortraitPanel
   */
  constructor();
  /**
   * Change the portrait source as if the user had typed a new file name into
   * the field and pressed Enter.
   */
  setSource(p0: string): void;
  /**
   * Returns the current value of the portrait source field.
   */
  getSource(): string;
  /**
   * Returns `true` if the invoking an editor application is supported.
   */
  static isEditingSupported(): boolean;
  /**
   * Invokes the editing application associated with the given file in the
   * operating system and instructs it to load the file.
   */
  editFile(p0: JavaObject<"java.io.File">): void;
  static getPanelLocale(): JavaObject<"java.util.Locale">;
  static setPanelLocale(p0: JavaObject<"java.util.Locale">): void;
  /**
   * Updates the panel with current numeric settings from the portrait.
   */
  updatePanel(): void;
  /**
   * Sets the title for this panel. By default, portrait panels have a titled
   * border with a default title ("Portrait Adjustment", or a localized
   * variant thereof). Calling this method changes the title; if the border
   * has been replaced with a different kind of border, a new titled border is
   * installed with the title. Otherwise, the existing border's title is
   * updated.
   */
  setPanelTitle(p0: string): void;
  /**
   * Returns the title of the panel's border title. If the border is not
   * longer a titled border, returns the default title.
   */
  getPanelTitle(): string;
  /**
   * Sets the portrait that this panel will adjust.
   */
  setPortrait(p0: JavaObject<"ca.cgjennings.apps.arkham.component.Portrait">): void;
  getPortrait(): JavaObject<"ca.cgjennings.apps.arkham.component.Portrait">;
  /**
   * Link this panel to another panel. The image to use will be determined by
   * the linked parent panel, so image selection is disabled.
   */
  setParentPanel(p0: PortraitPanel): void;
  actionPerformed(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  focusGained(p0: JavaObject<"java.awt.event.FocusEvent">): void;
  focusLost(p0: JavaObject<"java.awt.event.FocusEvent">): void;
  mouseClicked(p0: JavaObject<"java.awt.event.MouseEvent">): void;
  mouseEntered(p0: JavaObject<"java.awt.event.MouseEvent">): void;
  mouseExited(p0: JavaObject<"java.awt.event.MouseEvent">): void;
  mousePressed(p0: JavaObject<"java.awt.event.MouseEvent">): void;
  mouseReleased(p0: JavaObject<"java.awt.event.MouseEvent">): void;
  fileChanged(p0: JavaObject<"java.io.File">, p1: JavaObject<"ca.cgjennings.io.FileChangeMonitor.ChangeType">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_PortraitPanel = PortraitPanel;

/**
 * The shared, global list of recently opened component and project files.
 */
declare class RecentFiles {
  /**
   * The maximum number of recent files that will be tracked.
   */
  static readonly MAXIMUM_LIST_SIZE: number;
  /**
   * Returns an immutable list of recently opened document files.
   */
  static getRecentDocuments(): JavaObject<"java.util.List">;
  /**
   * Returns an immutable list of recently opened project files.
   */
  static getRecentProjects(): JavaObject<"java.util.List">;
  /**
   * Adds an entry to the list of recent projects.
   */
  static addRecentProject(p0: JavaObject<"java.io.File">): void;
  /**
   * Adds an entry to the list of recent documents.
   */
  static addRecentDocument(p0: JavaObject<"java.io.File">): void;
  /**
   * Clear all recent documents and projects.
   */
  static clear(): void;
  /**
   * Returns the maximum number of files that the user wishes to include in
   * the recent file list. This will be a number between 0 and
   * `#MAXIMUM_LIST_SIZE`, inclusive.
   */
  static getNumberOfFilesToDisplay(): number;
}
declare type JavaType_ca_cgjennings_apps_arkham_RecentFiles = RecentFiles;

/**
 * A dialog that allows for the editing of regions on image resources.
 */
declare class RegionPicker {
  /**
   * Creates new form RegionPicker
   */
  constructor(p0: JavaObject<"java.awt.Frame">, p1: boolean);
  getHighlightRegions(): JavaObject<"java.awt.Rectangle">[];
  /**
   * Sets an array of additional regions that are relevant but not the region
   * being edited. These are shown in another colour for reference.
   */
  setHighlightRegions(p0: JavaObject<"java.awt.Rectangle">[]): void;
  static readonly IMAGE_PROPERTY_NAME: string;
  setImage(p0: JavaObject<"java.awt.image.BufferedImage">): void;
  getImage(): JavaObject<"java.awt.image.BufferedImage">;
  addRegionChangeListener(p0: JavaObject<"ca.cgjennings.apps.arkham.RegionPicker.RegionChangeListener">): void;
  removeRegionChangeListener(p0: JavaObject<"ca.cgjennings.apps.arkham.RegionPicker.RegionChangeListener">): void;
  getRegion(): JavaObject<"java.awt.Rectangle">;
  setRegion(p0: JavaObject<"java.awt.Rectangle">): void;
  isCloseMode(): boolean;
  setCloseMode(p0: boolean): void;
  dispose(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_RegionPicker = RegionPicker;

/**
 * Describes the script runner mode state. Script runner mode is activated by
 * passing a command line argument `-run` (or `--run`) and a file
 * path for a script file. When activated, the app will start without making its
 * windows visible, then attempt to run the script file specified on the command
 * line in the event dispatch thread. Once the script returns, the app will exit
 * unless the `#setKeepAlive keep alive` flag is set. If the script cannot
 * be read, or the script throws an uncaught exception, an error message is
 * printed and the app exits (whether the keep alive flag is set or not).
 */
declare interface ScriptRunnerState {
  /**
   * Returns the script file to be run.
   */
  getFile(): JavaObject<"java.io.File">;
  /**
   * Returns whether Strange Eons will continue running after the main script
   * completes.
   */
  getKeepAlive(): boolean;
  /**
   * Returns whether the main script file has finished running. Note that if
   * the script installs event handlers or starts new threads, those parts of
   * the script can continue to run after the script finishes. If you think of
   * the script as a function, then this method returns true as soon as the
   * script has "returned."
   */
  isFinished(): boolean;
  /**
   * Returns whether the process of running the script has started. Once true,
   * it will remain true until the application has terminated. For example,
   * this would return false while an extension plug-in was being initialized
   * because the script is not run until the app is ready to start, that is,
   * after the main app window would normally become visible. If called from
   * the script file itself, it would always return true.
   */
  isStarted(): boolean;
  /**
   * Sets whether Strange Eons will exit after the main script completes. By
   * default, as soon as the specified script runs the app will exit. The
   * script itself can prevent this by calling this method (for example, using
   * `Eons.scriptRunningMode.keepAlive = true`). Scripts might wish to
   * do this if they start other threads or install event handlers.
   */
  setKeepAlive(p0: boolean): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_ScriptRunnerState = ScriptRunnerState;

/**
 * A simple component for displaying a Sheet instance.
 */
declare class SheetViewer {
  constructor();
  setSheet(p0: JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">): void;
  getSheet(): JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">;
}
declare type JavaType_ca_cgjennings_apps_arkham_SheetViewer = SheetViewer;

/**
 * This is the core Strange Eons application. There is only one instance of this
 * class available, which can be obtained by calling `#getApplication()`.
 */
declare class StrangeEons {
  /**
   * The shared logger for application log messages.
   */
  static readonly log: JavaObject<"java.util.logging.Logger">;
  /**
   * Returns a string that describes this release of Strange Eons.
   */
  static getVersionString(): string;
  /**
   * Returns the edition number of this version of the application. For
   * example, releases of Strange Eons 3 would return the value 3. Different
   * editions of Strange Eons typically have extensive differences in their
   * public APIs.
   */
  static getEditionNumber(): number;
  /**
   * Returns the build number of this version of the application. The build
   * number uniquely identifies each release of Strange Eons, and is the most
   * accurate way to determine the version of the application that is running.
   * Higher build numbers represent later releases. The build number can be
   * used to conditionally disable features that rely on a certain version of
   * Strange Eons when the user is running an older version. For example, if a
   * feature used by your plug-in was introduced in build 2942, you can check
   * for it with code like the following:
   */
  static getBuildNumber(): number;
  /**
   * Returns the type of this release of the application.
   */
  static getReleaseType(): JavaObject<"ca.cgjennings.apps.arkham.StrangeEons.ReleaseType">;
  /**
   * Returns `true` if the installed version of Java is equal to or
   * greater than the version specified. For example, to check if the
   * installed version is Java 6 update 10 or newer, call:
   * `isJavaVersion( 1, 6, 0, 10 )`.
   */
  static testJavaVersion(...p0: number[]): boolean;
  /**
   * The recommended <b>minimum</b> value for the maximum memory setting
   * (`-Xmx`) for the virtual machine, in megabytes. Higher values are
   * better if your system can support it.
   */
  static readonly RECOMMENDED_MEMORY_IN_MB: number;
  /**
   * Returns the single instance of `StrangeEons` once the application
   * has been initialized. (The application becomes initialized after
   * libraries and themes have been loaded, but just before extension plug-ins
   * are loaded.) If the application is not yet initialized, this method
   * returns `null`.
   */
  static getApplication(): StrangeEons;
  /**
   * Returns the main application window. If called while the application is
   * starting, the window might not yet exist, in which case `null` is
   * returned. (The window is guaranteed to exists before extension plug-ins
   * begin to load.)
   */
  static getWindow(): StrangeEonsAppWindow;
  /**
   * Returns the active editor, or `null` if no editor is active. This
   * is a convenience method that returns `null` if the application
   * window has not been created yet, or else forwards the call to the
   * application window.
   */
  static getActiveEditor(): StrangeEonsEditor;
  /**
   * Returns the game component edited by the active editor, or `null`
   * if there either is no active editor, or if the active editor is not a
   * game component editor.
   */
  static getActiveGameComponent(): JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">;
  /**
   * Creates a new editor for the component type specified by a key from a
   * class map. The new editor will be added to the main application window
   * and a reference to it will be returned.
   * 
   * <p>
   * <b>Resource Script Entries:</b>
   * If the class map key is associated with a resource script rather than a
   * component class or DIY script, then the script might create any number of
   * editors, including zero. In this case, the new editor will be inferred by
   * observing whether the active editor changes after running the script. If
   * it does change, then it is assumed that the newly active editor was
   * created by the script; otherwise it is assumed that the script did not
   * create an editor and `null` is returned.
   */
  createEditor(p0: string): StrangeEonsEditor;
  /**
   * Adds a new editor, causing it it to become visible and available to the
   * user. The editor will be placed on the main application window tab strip
   * (that is, the editor will start attached). This is a convenience method
   * that forwards the call to the application window.
   */
  static addEditor(p0: StrangeEonsEditor): void;
  /**
   * Returns the current open project, or `null` if no project is open.
   * (At most one project can be open at any given time.) This is a
   * convenience method that returns `null` if the application window
   * has not been created yet, or else forwards the call to the application
   * window.
   */
  static getOpenProject(): JavaObject<"ca.cgjennings.apps.arkham.project.Project">;
  /**
   * Returns whether the app is running in non-interactive mode. When running
   * in non-interactive mode, windows are not shown automatically (including
   * the splash screen). Non-interactive mode is normally used to perform some
   * automated task, such as running a script.
   * 
   * <p>
   * Making the main app window visible will immediately end non-interactive
   * mode if enabled.
   * 
   * <p>
   * Note that performing an action that assumes or relies on the app window
   * may throw an exception when running in non-interactive mode.
   */
  static isNonInteractive(): boolean;
  /**
   * If the app is in "script runner" mode, returns an object that can be
   * queried for additional information and used to manage the mode's
   * behaviour. Returns null if the app is running normally. Script runner
   * mode is activated by passing a command line argument `-run` (or
   * `--run`) and a file path for a script file. When running in run
   * script mode, the app begins in a non-interactive mode without
   * automatically showing the app window.
   */
  static getScriptRunner(): ScriptRunnerState;
  /**
   * Reloaded plug-ins that are of the ACTIVATED or
   * INJECTED types. Currently loaded plug-ins of
   * these types will first be {@linkplain #unloadPlugins() unloaded}, and
   * then all plug-ins found in
   * {@linkplain BundleInstaller#loadPluginBundles() plug-in bundles} that are
   * currently {@linkplain InstalledPlugin#setEnabled(boolean) enabled} will
   * be
   * {@linkplain Plugin#initializePlugin(ca.cgjennings.apps.arkham.plugins.PluginContext) started}.
   * This method has no effect on null null null null null null null null null
   * null null     {@linkplain BundleInstaller#loadLibraryBundles libraries},
   * {@linkplain BundleInstaller#loadThemeBundles themes}, or
   * {@linkplain BundleInstaller#loadExtensionBundles extension plug-ins}.
   */
  loadPlugins(): void;
  /**
   * Causes all currently loaded ACTIVATED and
   * INJECTED plug-ins to be unloaded. This method has
   * no effect on {@linkplain BundleInstaller#loadLibraryBundles libraries},
   * {@linkplain BundleInstaller#loadThemeBundles themes}, or
   * {@linkplain BundleInstaller#loadExtensionBundles extension plug-ins}.
   */
  unloadPlugins(): void;
  /**
   * Adds a new listener to be notified when plug-ins are loaded or unloaded.
   */
  addPluginLoadingListener(p0: JavaObject<"ca.cgjennings.apps.arkham.StrangeEons.PluginLoadingListener">): void;
  /**
   * Removes a previously added listener for plug-in load events.
   */
  removePluginLoadingListener(p0: JavaObject<"ca.cgjennings.apps.arkham.StrangeEons.PluginLoadingListener">): void;
  /**
   * Given the class name of a plug-in, return its Plugin
   * instance if it is currently installed and loaded.If the plug-in class is
   * not installed, is {@linkplain InstalledPlugin#isEnabled() disabled}, or
   * it failed to {@linkplain Plugin#initializePlugin initialize properly},
   * this method returns `null`.
   */
  getLoadedPlugin(p0: string): JavaObject<"ca.cgjennings.apps.arkham.plugins.Plugin">;
  /**
   * Finds a loaded Plugin with the specified name.If there is
   * no matching plug-in, returns `null`. Plug-ins are not required to
   * have unique names: if more than one plug-in matches, this method returns
   * one of them at random. Moreover, some plug-ins are localized and will
   * have a different name depending on the current
   * {@linkplain Language#getInterface() interface language}. To guarantee a
   * specific plug-in class, either use
   * `#getLoadedPlugin(java.lang.String)` or find the plug-in by its
   * {@linkplain BundleInstaller#getBundleFileForUUID(java.util.UUID) UUID}.
   */
  getLoadedPluginByName(p0: string): JavaObject<"ca.cgjennings.apps.arkham.plugins.Plugin">;
  /**
   * Shows an `ACTIVATED` plug-in that is currently loaded. If the
   * plug-in is currently showing then it will be hidden first, then re-shown.
   */
  activatePlugin(p0: JavaObject<"ca.cgjennings.apps.arkham.plugins.Plugin">): void;
  /**
   * Shows or hides an `ACTIVATED` plug-in that is currently loaded. A
   * `PluginContext` will be created for the plug-in and used to
   * activate it as if the user had selected it from the <b>Toolbox</b>
   * menu. The value of `modifiers` is a logical or of modifier key
   * codes (see
   * `ca.cgjennings.apps.arkham.plugins.PluginContext#getModifiers`)
   * that will be marked as pressed. To activate the plug-in without
   * indicating any special modifier keys, pass 0. If `show` is
   * `true`, then the plug-in will be asked to show itself, otherwise to
   * hide itself. The exact behaviours implied by the terms "show" and "hide"
   * depend on the plug-in, but generally a show request executes the plug-in
   * behaviour or makes the plug-in's dialog visible, while a hide request
   * stops the behaviour or makes the dialog invisible. Many plug-ins are
   * implemented as modal dialogs and therefore do not have a hide behaviour,
   * as they stop the main application until the plug-in window is closed.
   * 
   * <p>
   * <b>Note:</b> The general contract for plug-in behaviour states that a
   * plug-in will only be shown if its `isPluginShowing` method returns
   * `false`, and vice-versa. Although most plug-ins do not rely on this
   * guarantee, you should not violate it unless the plug-in's documentation
   * explicitly permits it.
   */
  activatePlugin(p0: JavaObject<"ca.cgjennings.apps.arkham.plugins.Plugin">, p1: number, p2: boolean): void;
  /**
   * Returns a (possibly empty) array of the currently loaded plug-ins.
   */
  getLoadedPlugins(): JavaObject<"ca.cgjennings.apps.arkham.plugins.Plugin">[];
  /**
   * Returns a file that can be used to store user data. For example, a plug-in
   * might use this to create a folder for storing cached data. All of the
   * files returned by this method will be located in a special
   * system-dependent storage folder. If `child` is `null`, then
   * the storage folder itself will be returned. Otherwise, `child` is
   * taken to be a relative path, and the returned file will combine the
   * storage folder with this relative location. For example, on a UNIX
   * system, calling this method with child "test.txt" might return
   * `~/.StrangeEons3/test.txt`.
   * 
   * <p>
   * To locate a subfolder in user storage, specify a relative path using '/'
   * as the directory separator character. (Slashes will be converted to the
   * platform-specific separator character automatically.) For example,
   * `"myplugin/cachefile"` would refer to the file
   * <i>cachefile</i> in the <i>myplugin</i> subfolder of the user storage
   * folder.
   * 
   * <p>An effort will be made to create any needed folders between the
   * storage folder and the requested file, if they do not already exist.
   * If `child` ends with `/`, then the last path entry in
   * `child` is also treated as a folder name and created if mising.
   */
  static getUserStorageFile(p0: string): JavaObject<"java.io.File">;
  /**
   * Adds or removes a marker indicating that a file should be deleted when
   * the application is next started. On the next application start, an
   * attempt is made to delete all files so marked. Any file marked for
   * deletion with this method must be located in the user storage folder.
   */
  deleteOnStartup(p0: JavaObject<"java.io.File">, p1: boolean): void;
  /**
   * Returns `true` if a file has been marked for deletion on the next
   * application start by passing it to
   * `#deleteOnStartup(java.io.File, boolean)`. Note that it is not
   * guaranteed that the file will actually be deleted, only that it is marked
   * and that an attempt to delete it will be made.
   */
  willDeleteOnStartup(p0: JavaObject<"java.io.File">): boolean;
  /**
   * Registers a task to be performed when Strange Eons is exiting. Exit tasks
   * are run only when it is certain that the application will exit; for
   * example, the user will already have been given a chance to save editors
   * with unsaved changes.
   * 
   * <p>
   * Exit tasks are performed calling the `run()` method of the
   * `task` object. A description of each task will be logged at
   * `Level.INFO` by calling the task's `toString()` method just
   * before it runs. If a task throws an exception, it will be logged but it
   * will not prevent other exit tasks from running.
   * 
   * <p>
   * Tasks are not guaranteed to run in a particular order; they may run from
   * any thread and may even run concurrently. In general, do not expect to be
   * able to open a window or perform other actions on the event dispatch
   * thread; to do so safely you would need to use `invokeLater` and the
   * application will probably exit before such code will get a chance to run.
   * 
   * <p>
   * Tasks are not guaranteed to run if the application is terminated
   * abnormally, including use of the terminate command from the script
   * debugger.
   */
  addExitTask(p0: JavaObject<"java.lang.Runnable">): void;
  /**
   * Registers a task to be performed when Strange Eons is has started up and
   * is ready to use. If called after Strange Eons has already finished
   * starting, the task will run immediately.
   * 
   * <p>
   * Startup tasks are performed calling the `run()` method of the
   * `task` object. A description of each task will be logged at
   * `Level.INFO` by calling the task's `toString()` method just
   * before it runs. If a task throws an exception, it will be logged but it
   * will not prevent other tasks from running.
   * 
   * <p>
   * Unlike exit tasks, startup tasks run on the event dispatch thread in the
   * order that they were registered.
   */
  addStartupTask(p0: JavaObject<"java.lang.Runnable">): void;
  /**
   * Returns the most recently valid markup target. Returns `null` if
   * there has either never been a valid target, or if the most recently valid
   * target is no currently valid (for example, if it has been disabled since
   * it became the current target). When responding to user action, this is
   * normally the markup target that you want since intervening user action is
   * likely to change the current target. For example, if the user selects a
   * menu item to activate your code, the act of opening the menu would clear
   * the current target, causing `#getCurrentMarkupTarget()` to return
   * `null`.
   */
  getMarkupTarget(): MarkupTarget;
  /**
   * Returns the current application-wide markup target, or `null` if
   * there is no currently valid target.
   */
  getCurrentMarkupTarget(): MarkupTarget;
  /**
   * Explicitly requests that the current application-wide
   * `MarkupTarget` be set to a specific object. If the request
   * succeeds, `true` is returned. In order to succeed, the new target
   * must either be `null` (to clear the current target) or a (strictly)
   * valid markup target. If the current target changes, a property change
   * event will be fired for `MARKUP_TARGET_PROPERTY`.
   */
  requestNewMarkupTarget(p0: JavaObject<"java.lang.Object">): boolean;
  /**
   * Inserts a string into the most recently valid application-wide markup
   * target. The current selection, if any, will be replaced. If there is no
   * such target, this method has no effect.
   */
  insertMarkup(p0: string): void;
  /**
   * Surrounds the selection in the current markup target with the prefix and
   * suffix. If the selection is already surrounded by prefix and suffix, or
   * if the selection already includes the prefix and suffix, then the prefix
   * and suffix are instead deleted from the selection. If no markup target is
   * available, this method has no effect.
   */
  insertMarkupTags(p0: string, p1: string): void;
  /**
   * Returns the global named object database for the application. The named
   * object database associates names with objects so that they can be shared
   * between scripts. Two common uses for this database:
   * <ol>
   * <li> Creating an object to hold functions that will be used by multiple
   * scripts later on. For example, a plug-in that adds new game component
   * types could register a named object in its extension plug-in that defines
   * a library of functions used by the individual DIY scripts. This can be
   * more efficient than calling `useLibrary` in every component script
   * because the library code only needs to be compiled once.
   * <li> Sharing information between scripts, or between different runs of
   * the same script. For example, one script could store information about a
   * game that is used by other scripts later on. The scripts that use this
   * data might not even be from the same plug-in.
   * </ol>
   * 
   * <p>
   * Once set, a named object will remain available until it is explicitly
   * removed or the application terminates. If scripts in different plug-ins
   * need to access a named object, you should set the bundle priorities in
   * the root files of the various plug-ins to ensure that the plug-in that
   * creates the named object is loaded before the plug-ins that rely on it.
   * 
   * <p>
   * The database returned from this method provides special support for
   * scripting. When accessed from a script, the database appears to be an
   * object whose properties are the names of stored objects. Named objects
   * can thus be set and looked up using array and property syntax:
   */
  getNamedObjects(): NamedObjectDatabase;
  /**
   * Initiates a bug report that can be submitted by the user. An optional
   * description and exception information will be included as part of the
   * report if provided. The exact details of how the report is filed and what
   * steps the user must complete are subject to change.
   */
  fileBugReport(p0: string, p1: JavaObject<"java.lang.Throwable">): void;
  /**
   * Returns the current contents of the application log. The application log
   * contains the messages posted to the logger, except those filtered out
   * because of the logging level that was active at the time.
   */
  static getLogEntries(): JavaObject<"java.util.List">;
  /**
   * This is a convenience method that sets or unsets a wait cursor on the
   * main application window. If the application window is not available yet,
   * then this method does nothing. Otherwise, it forwards the call to the
   * application window as if you had called
   * `StrangeEons.getWindow().setWaitCursor( appIsBusy )`.
   * 
   * <p>
   * This method nests: if you set a wait cursor four times, then you must
   * unset it four times before a regular cursor will be restored. To ensure
   * that the wait cursor is removed, you should place the call to unset the
   * wait cursor in a `finally` clause:
   * 
   * 
   * <p>
   * This method can be called from outside of the event dispatch thread.
   */
  static setWaitCursor(p0: boolean): void;
  /**
   * Returns the command line arguments that were passed to the application
   * from the command line when the application was started.
   */
  getCommandLineArguments(): CommandLineArguments;
  /**
   * Returns a window that can be used as a parent window for dialog boxes.
   * During startup, this method will return the splash window. Once the
   * application window is visible, that will be returned instead. In the
   * event that this method is called before the splash window appears, this
   * method will return `null`; however it is not normally possible for
   * plug-in code to execute before the splash window is available.
   * 
   * <p>
   * Note that plug-ins should not routinely open dialog boxes during
   * application startup; this method is meant to be used primarily for
   * displaying critical error messages.
   */
  static getSafeStartupParentWindow(): JavaObject<"java.awt.Window">;
  /**
   * This method is called when the application first starts as part of
   * passing control of the process to the application. Calling this method
   * again will throw an exception.
   */
  static main(p0: string[]): void;
  /**
   * Returns a basic string description of the application, in the following
   * format: `[StrangeEons <i>version</i>, <i>release type</i>
   * release, build <i>number</i>]`.
   */
  toString(): string;
  /**
   * The name of a property change event that is fired when the current markup
   * target changes.
   */
  static MARKUP_TARGET_PROPERTY: string;
  /**
   * Adds a new property change listener that will be notified when any
   * property change event is fired by the application.
   */
  addPropertyChangeListener(p0: JavaObject<"java.beans.PropertyChangeListener">): void;
  /**
   * Removes a previously added listener that listens for all property change
   * events.
   */
  removePropertyChangeListener(p0: JavaObject<"java.beans.PropertyChangeListener">): void;
  /**
   * Adds a new property change listener that will be notified when property
   * change events for the named property are fired by the application.
   */
  addPropertyChangeListener(p0: string, p1: JavaObject<"java.beans.PropertyChangeListener">): void;
  /**
   * Removes a previously added listener that listens for the named property
   * to change.
   */
  removePropertyChangeListener(p0: string, p1: JavaObject<"java.beans.PropertyChangeListener">): void;
  /**
   * Register a new export container capable of exporting file collections.
   */
  static registerExportContainer(p0: ExportContainer): void;
  /**
   * Unregister a registered export container type.
   */
  static unregisterExportContainer(p0: ExportContainer): void;
  /**
   * Returns an array of the registered export containers.
   */
  static getRegisteredExportContainers(): ExportContainer[];
  /**
   * Returns the full URL of a Strange Eons documentation page given a base
   * file name. If the name superficially looks like it is already a
   * `http[s]` URL then it is returned unchanged. A doc page can be the
   * main index page (`index`) or a page in one of the submanuals: the
   * user manual (prefix `um-`), the dev manual (prefix `dm-`), or
   * the translation manual (prefix `tm-`). If the base name is not
   * `index` and does not start with one of the specified manual
   * prefixes, it is assumed to be a shortened name for a user manual page and
   * that prefix is prepended. The name can include a hash fragment after the
   * base name to link to a specific section of the page.
   * 
   * <p>
   * Note that these rules may change in the future if the documentation is
   * reorganized.
   */
  static getUrlForDocPage(p0: string): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_StrangeEons = StrangeEons;

/**
 * This class defines the interface for interacting with the Strange Eons main
 * application window. There is exactly one main application window for any
 * running instance of the application, and it can be obtained by calling
 * `ca.cgjennings.apps.arkham.StrangeEons#getWindow()`.
 * 
 * <p>
 * Note that the application window is created after the `Theme` has been
 * installed but before any extension plug-ins are loaded. However, it will not
 * be made visible until the entire application startup procedure has completed.
 * Extensions may create windows that use this window as their parent, but they
 * should not rely on those windows being visible or usable until the
 * application is fully started. To create a window that will be visible during
 * startup (for example, to display a more complex error message than
 * `ErrorDialog` allows), use
 * `ca.cgjennings.apps.arkham.StrangeEons#getSafeStartupParentWindow()` as
 * the parent.
 */
declare class StrangeEonsAppWindow {
  constructor();
  /**
   * Returns a list of images suitable for use as the icons of a
   * `JFrame`. Plug-ins that create their own windows may use these
   * images to get the same window icons as the main application window.
   */
  static getApplicationFrameIcons(): JavaObject<"java.util.List">;
  /**
   * Forces all editor windows that are displaying a game component to redraw
   * their component preview. This is equivalent to looping over all of the
   * available component editors and calling each one's
   * `AbstractGameComponentEditor#redrawPreview()` method.
   */
  redrawPreviews(): void;
  /**
   * Adds a new editor to the application window. This will cause the editor
   * to be made visible and available to the user.
   */
  addEditor(p0: StrangeEonsEditor): void;
  /**
   * Returns the currently active editor window, or <tt>null</tt> if there is
   * no active editor.
   */
  getActiveEditor(): StrangeEonsEditor;
  /**
   * Returns an array of all currently open editor windows.
   */
  getEditors(): StrangeEonsEditor[];
  /**
   * Returns the number of editor windows that are currently open.
   */
  getEditorCount(): number;
  /**
   * Returns an array of all currently open editor windows that are editing a
   * certain file. If no editors currently have the file set as their save
   * file, returns an empty array.
   */
  getEditorsShowingFile(p0: JavaObject<"java.io.File">): StrangeEonsEditor[];
  /**
   * Selects the next editor after the one that is currently active.
   */
  selectNextEditor(): StrangeEonsEditor;
  /**
   * Selects the previous editor before the one that is currently active.
   */
  selectPreviousEditor(): StrangeEonsEditor;
  /**
   * Attempts to open a file in the application as if the user had used the
   * <b>File | Open</b> menu item and selected the specified file. Although a
   * successful attempt to open the file typically results in a new editor
   * being added to the application, be aware that the new editor will not
   * generally be open yet when this method returns.
   * 
   * <p>
   * <b>Note:</b> This method is threadsafe: it can be can be called from
   * outside of the event dispatch thread.
   */
  openFile(p0: JavaObject<"java.io.File">): void;
  /**
   * Sets a wait cursor on the application frame. This method nests, so if a
   * wait cursor is set multiple times, the normal interaction cursor will not
   * be restored until `setDefaultCursor()` is called a number of times
   * equal to the number of times this method was called. This method should
   * be paired with `setDefaultCursor()` using a `try ... finally`
   * block to ensure that the cursor is properly restored even if an exception
   * is thrown.:
   */
  setWaitCursor(): void;
  /**
   * Restore the standard cursor in the application frame. See {link
   * #setWaitCursor()} for details on use.
   */
  setDefaultCursor(): void;
  /**
   * Displays the application preferences dialog.
   */
  showPreferencesDialog(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"ca.cgjennings.apps.arkham.dialog.prefs.PreferenceCategory">): void;
  /**
   * Displays the application's About dialog.
   */
  showAboutDialog(): void;
  /**
   * Exits the application. The user will be given the opportunity to save
   * files with unsaved changes. This method will only return if the user
   * cancels the exit action.
   * <p>
   * If `restart` is `true`, then an attempt is made to relaunch
   * the application after exiting. This may be useful, for example, when a
   * plug-in update is pending.
   */
  exitApplication(p0: boolean): boolean;
  /**
   * Displays a message to inform the user that the application should be
   * restarted for optimal performance. The user will be allowed to choose
   * whether or not to restart.
   */
  suggestRestart(p0: string): void;
  /**
   * Returns the view of the open project, or `null` if no project is
   * open.
   */
  getOpenProjectView(): JavaObject<"ca.cgjennings.apps.arkham.project.ProjectView">;
  /**
   * Adds a custom component to the top of the application window. This can be
   * used to provide custom controls for a plug-in. Custom components are
   * added in a horizontal strip above the pane where editor windows are
   * displayed.
   */
  addCustomComponent(p0: JavaObject<"java.awt.Component">): void;
  /**
   * Adds a custom component to the top of the application window. The
   * component is added at a specific position with respect to the existing
   * components. If `index` is -1, `comp` will be added to the end
   * of the custom component bar. This is equivalent to
   * `addCustomComponent( comp )`.
   */
  addCustomComponent(p0: JavaObject<"java.awt.Component">, p1: number): void;
  /**
   * Adds a separator to the custom component bar at the top of the
   * application window. A reference to the added separator is returned. This
   * may be used to remove the separator later.
   */
  addCustomComponentSeparator(): JavaObject<"java.awt.Component">;
  /**
   * Removes a previously added custom component from the top of the
   * application window.
   */
  removeCustomComponent(p0: JavaObject<"java.awt.Component">): void;
  /**
   * Removes the custom component at position `index` in the custom
   * component area. Nearby separators are not affected.
   */
  removeCustomComponent(p0: number): void;
  /**
   * Returns the number of custom components that have been added to the top
   * of the application window.
   */
  getCustomComponentCount(): number;
  /**
   * Returns the custom component at position `index` in the custom
   * component area.
   */
  getCustomComponent(p0: number): JavaObject<"java.awt.Component">;
  /**
   * Adds a new `EditorAddedListener` to this editor.
   */
  addEditorAddedListener(p0: JavaObject<"ca.cgjennings.apps.arkham.StrangeEonsAppWindow.EditorAddedListener">): void;
  /**
   * Removes a new `EditorAddedListener` from this editor.
   */
  removeEditorAddedListener(p0: JavaObject<"ca.cgjennings.apps.arkham.StrangeEonsAppWindow.EditorAddedListener">): void;
  /**
   * Adds a new `EditorListener` that will apply to all editors. An
   * editor listener can also be added through the `StrangeEonsEditor`
   * interface, in which case it will apply to only that editor.
   */
  addEditorListener(p0: JavaObject<"ca.cgjennings.apps.arkham.StrangeEonsEditor.EditorListener">): void;
  /**
   * Removes an `EditorListener` that was added to all editors through
   * `#addEditorListener`. Note an editor listener must be removed from
   * the same object as the object it was added to; that is, a listener added
   * to the application window must be removed from the application window,
   * and a listener added to an individual editor must be removed from that
   * editor.
   */
  removeEditorListener(p0: JavaObject<"ca.cgjennings.apps.arkham.StrangeEonsEditor.EditorListener">): void;
  /**
   * Closes all open editor windows. If any editor has unsaved changes, the
   * user will be prompted to save them.
   */
  closeAllEditors(): boolean;
  /**
   * Returns the current open `Project`, or `null` if no project
   * is open.
   */
  getOpenProject(): JavaObject<"ca.cgjennings.apps.arkham.project.Project">;
  /**
   * Opens the project contained in the folder `projectFolder`. If the
   * project can be opened and there is already a project open in the editor,
   * the current project is closed automatically before opening the new
   * project. If the project cannot be opened, an error message is displayed.
   */
  setOpenProject(p0: JavaObject<"java.io.File">): boolean;
  /**
   * Closes the current open project, if any.
   */
  closeProject(): void;
  /**
   * Adds a new listener for changes to the current project.
   */
  addProjectEventListener(p0: JavaObject<"ca.cgjennings.apps.arkham.StrangeEonsAppWindow.ProjectEventListener">): void;
  /**
   * Removes a listener for changes to the current project.
   */
  removeProjectEventListener(p0: JavaObject<"ca.cgjennings.apps.arkham.StrangeEonsAppWindow.ProjectEventListener">): void;
  /**
   * Asks the application to add a window to the <b>Window</b> menu, such as a
   * modeless dialog, a frame window, or a palette window. The <b>Window</b>
   * menu automatically adds menu items for every open editor. Plug-ins can
   * use this method to add items for special windows that they create. When
   * the user selects the window's menu item, the window will be made visible,
   * moved to the front, and given focus.
   * 
   * <p>
   * Tracked windows will continue to be listed in the menu until they are
   * explicitly removed by calling `#stopTracking`.
   * 
   * <p>
   * Note that the the <b>Toolbox</b> menu offers similar (but more
   * comprehensive) functionality that is sufficient for most plug-ins.
   * Tracked windows are best suited to floating palettes and cases like the
   * script output window, which the user should think of as always existing,
   * even if momentarily hidden.
   */
  startTracking(p0: TrackedWindow): void;
  /**
   * Stops tracking a previously tracked window, removing it from the
   * application's
   * <b>Window</b> menu. If the window was not being tracked, this method has
   * no effect.
   */
  stopTracking(p0: TrackedWindow): void;
  /**
   * Inserts a menu item at a standard location in the application menu. This
   * allows you to add items to menus other than the <b>Toolbox</b>
   * and <b>Window</b> menus when another menu makes more sense This is a
   * convenient way to add new items to a menu. If you want more control over
   * menu placement, or to scan or replace existing items, see the
   * <tt>uiutils</tt> scripting library.
   */
  addMenuItem(p0: JavaObject<"ca.cgjennings.apps.arkham.StrangeEonsAppWindow.AppMenu">, p1: JavaObject<"javax.swing.JComponent">): void;
  /**
   * Removes a menu item previously added with `#addMenuItem`. This is a
   * convenient way to add new items to a menu. If you want more control over
   * menu placement, or to scan or replace existing items, see the
   * <tt>uiutils</tt> scripting library.
   */
  removeMenuItem(p0: JavaObject<"ca.cgjennings.apps.arkham.StrangeEonsAppWindow.AppMenu">, p1: JavaObject<"javax.swing.JComponent">): void;
  /**
   * The name of a property for which a change is fired when the user chooses
   * a different view quality setting.
   */
  static readonly VIEW_QUALITY_PROPERTY: string;
  /**
   * The name of a property for which a change is fired when the user chooses
   * a different preview backdrop setting.
   */
  static readonly VIEW_BACKDROP_PROPERTY: string;
  /**
   * By default, when an editor is added to the application window its text
   * components will automatically have the user's selected editor font set on
   * them. However, text fields that have this client property set to true
   * will be ignored.
   */
  static readonly NO_EDITOR_FONT: string;
}
declare type JavaType_ca_cgjennings_apps_arkham_StrangeEonsAppWindow = StrangeEonsAppWindow;

/**
 * This interface specifies the base level of functionality provided by every
 * Strange Eons editor. You are not expected to implement this interface
 * directly. Concrete editors are subclasses of
 * `AbstractStrangeEonsEditor`, and in practice all editors are of one of
 * two subclasses of this class: either `AbstractGameComponentEditor` or
 * `AbstractSupportEditor`. Game component editors are used to edit
 * `GameComponent`s, while support editors are used to edit non-component
 * project files. The purpose of this interface is to describe the basic
 * functionality that is common to both game component editors and support
 * editors without getting distracted by the details of the base class used to
 * provide the UI functionality.
 * 
 * <p>
 * The methods and interfaces defined in this interface can be divided into the
 * following categories: interface management (such as setting the title and
 * icon, selecting or closing the window, and so on), the editing framework
 * (which support file and content management and some standard commands like
 * `Commands#SAVE` and `Commands#PRINT`), and event services (such
 * as registering listeners for various editor-specific events).
 */
declare interface StrangeEonsEditor {
  /**
   * Sets the title of this document. As it shown in the document's tab, the
   * title text should be kept short. The `title` value may be
   * `null`, which is equivalent to an empty title.
   */
  setTitle(p0: string): void;
  /**
   * Returns the title used to describe this editor. The returned value is
   * never `null`; if a `null` title is set with `#setTitle`
   * then this method returns an empty string.
   */
  getTitle(): string;
  /**
   * Sets the preferred icon to use for this editor window. This icon may be
   * used to represent the window in various parts of the application
   * interface. Possible example uses include the following: the document tab,
   * the editor's item in the Window menu, and the frame icon of the editor's
   * detached window. Note, however, that there is no guarantee that the icon
   * will be used, or how.
   */
  setFrameIcon(p0: JavaObject<"javax.swing.Icon">): void;
  /**
   * Returns the editor window icon.
   */
  getFrameIcon(): JavaObject<"javax.swing.Icon">;
  /**
   * Sets the tool tip text to display for the editor's tab.
   */
  setToolTipText(p0: string): void;
  /**
   * Returns the tool tip text displayed for the editor's tab. If no tool tip
   * has been explicitly set and `#getFile()` returns a non-`null`
   * value, then a default tool tip will be returned.
   */
  getToolTipText(): string;
  /**
   * Selects this editor, making it the active editor.
   */
  select(): void;
  /**
   * Closes the editor window. If there are unsaved changes, the user will be
   * prompted first and may cancel the close attempt.
   */
  close(): boolean;
  /**
   * Attaches or detaches an editor from the tab strip. A detached editor is
   * shown in its own window, independent of the main application window.
   */
  setAttached(p0: boolean): void;
  /**
   * Returns `true` if the editor is attached to the tab strip.
   */
  isAttached(): boolean;
  /**
   * Returns a popup menu for this editor when the editor's tab is right
   * clicked in the document tab strip. Because a new menu instance is created
   * each time it is called, subclasses may call a super implementation to
   * obtain a default menu and then modify it.
   */
  getTabStripPopupMenu(): JavaObject<"javax.swing.JPopupMenu">;
  /**
   * Returns the edited game component, or `null` if this editor is not
   * editing a game component.
   */
  getGameComponent(): JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">;
  /**
   * Returns the standard file extension for the type of content displayed in
   * this editor.
   */
  getFileNameExtension(): string;
  /**
   * Returns a description of the content displayed in this editor. For
   * English descriptions, this should be plural as it is used to describe the
   * file type in save dialogs.
   */
  getFileTypeDescription(): string;
  /**
   * Sets the preferred file to use when saving the edited component.
   */
  setFile(p0: JavaObject<"java.io.File">): void;
  /**
   * Returns the file used to save this component, or `null` if it is a
   * new, unsaved file or the editor is not associated with any particular
   * file.
   */
  getFile(): JavaObject<"java.io.File">;
  /**
   * Returns `true` if this editor is editing a file that has unsaved
   * changes. If the content cannot be saved or does not use files, then this
   * method should return `false`.
   */
  hasUnsavedChanges(): boolean;
  /**
   * Inherits the contract of the overridden method.
   */
  canPerformCommand(p0: JavaObject<"ca.cgjennings.apps.arkham.commands.AbstractCommand">): boolean;
  /**
   * Inherits the contract of the overridden method.
   */
  isCommandApplicable(p0: JavaObject<"ca.cgjennings.apps.arkham.commands.AbstractCommand">): boolean;
  /**
   * Inherits the contract of the overridden method.
   */
  performCommand(p0: JavaObject<"ca.cgjennings.apps.arkham.commands.AbstractCommand">): void;
  /**
   * Saves this editor's content to its current save location. If it has not
   * been saved previously, and the command is supported, the user will be
   * prompted to select a file (see `#saveAs`).
   * 
   * <p>
   * Note that an editor can support the SAVE_AS command without supporting
   * the SAVE command, but not vice-versa.
   */
  save(): void;
  /**
   * Saves this editor's content to a file selected by the user. The user may
   * cancel the operation. If the save is performed, then the selected file
   * will become the new save path for the component.
   */
  saveAs(): void;
  /**
   * Clears the contents of this component to a blank state, if the user gives
   * permission.
   */
  clear(): void;
  /**
   * Exports the editor content as a different file format. The procedure for
   * exporting and the exact format(s) available will vary with the editor.
   */
  ["export"](): void;
  /**
   * Open the print dialog for this editor, allowing the user to print the
   * edited component. If this operation is not supported by this editor, an
   * `UnsupportedOperationException` is thrown.
   */
  print(): void;
  /**
   * Creates a duplicate of this editor. A new editor containing a copy of
   * this editor's content will be created and added to the application. The
   * new component is a deep copy, not a reference (changes to the new
   * component do not affect the original, and vice-versa).
   */
  spinOff(): StrangeEonsEditor;
  /**
   * Adds a new `EditorListener` to this editor. An editor listener can
   * also be added using `StrangeEonsAppWindow#addEditorListener`
   * interface, in which case it will apply to all editors. If a listener is
   * removed, it must be removed through the same interface as it was added
   * (the application or a specific editor).
   */
  addEditorListener(p0: JavaObject<"ca.cgjennings.apps.arkham.StrangeEonsEditor.EditorListener">): void;
  /**
   * Removes a new `EditorListener` from this editor.
   */
  removeEditorListener(p0: JavaObject<"ca.cgjennings.apps.arkham.StrangeEonsEditor.EditorListener">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_StrangeEonsEditor = StrangeEonsEditor;

/**
 * A `Subprocess` is a child process that has been started by, and is
 * being monitored by, the application. The subprocess runs concurrently with
 * the application. The output and error streams of the subprocess are connected
 * to the script console.
 * 
 * <p>
 * While `Subprocess` can be used to run any shell command, it has
 * {@linkplain #launch special support} for starting Java apps, and in
 * particular for starting Java apps included with this app, such as the script
 * debugger client.
 */
declare class Subprocess {
  /**
   * Creates a new Subprocess that will execute the specified command.
   */
  constructor(...p0: string[]);
  /**
   * Creates a new Subprocess that will execute the specified command.
   */
  constructor(p0: JavaObject<"java.util.List">);
  /**
   * Returns a new Subprocess that will launch an app that is part of this
   * app's main library or JAR file. For example, `launch("debugger")`
   * would launch the debugger client by starting a new runtime with the same
   * classpath as this app and passing it the `debugger` class.
   * 
   * <p>
   * If necessary, additional or replacement JVM arguments may be specified
   * <em>before</em> the class name (which is otherwise the first argument).
   */
  static launch(...p0: string[]): Subprocess;
  /**
   * Returns a new Subprocess that will launch an app that is part of this
   * app's main library or JAR file. For example, `launch("debugger")`
   * would launch the debugger client by starting a new runtime with the same
   * classpath as this app and passing it the `debugger` class.
   * 
   * <p>
   * If necessary, additional or replacement JVM arguments may be specified
   * <em>before</em> the class name (which is otherwise the first argument).
   */
  static launch(p0: JavaObject<"java.util.List">): Subprocess;
  /**
   * Returns `true` if this subprocess has been started. Once a
   * subprocess has started, its configuration cannot be modified. Once the
   * subprocess starts, this method will always return `true` even after
   * the subprocess ends.
   */
  isStarted(): boolean;
  /**
   * Returns `true` if this subprocess has been started and it is still
   * running.
   */
  isRunning(): boolean;
  /**
   * Sets whether the subprocess will be a survivor. If `true`, then the
   * process will not be destroyed when the application terminates.
   */
  setSurvivor(p0: boolean): void;
  /**
   * Returns `true` if this subprocess will continue after the
   * application terminates.
   */
  isSurvivor(): boolean;
  /**
   * Sets whether the subprocess will redirect the standard I/O streams to the
   * script console. The default is to redirect streams.
   */
  setStreamIORedirected(p0: boolean): void;
  /**
   * Returns `true` if this subprocess will redirect the standard I/O
   * streams to the script console.
   */
  isStreamIORedirected(): boolean;
  /**
   * Sets whether the exit code is written to the console when the process
   * ends. The default is `true`.
   */
  setExitCodeShown(p0: boolean): void;
  /**
   * Returns `true` if the exit code will be written to the console when
   * the process ends.
   */
  isExitCodeShown(): boolean;
  /**
   * Creates a control in the main application window that the user can use to
   * terminate the subprocess. The control will remove itself automatically
   * when the subprocess terminates.
   */
  createStopButton(p0: string): JavaObject<"javax.swing.JComponent">;
  /**
   * Starts the subprocess.
   */
  start(): void;
  /**
   * Stops the process if it is currently running. Otherwise, this method has
   * no effect. In most cases, this thread will wait for the subprocess to
   * finish executing before it returns, but if the subprocess does not exit
   * for some reason, it will give up and return after a timeout period.
   */
  stop(): void;
  /**
   * Waits for the subprocess to end.
   */
  waitFor(): void;
  /**
   * Returns the process's exit code, or -1 if the process has not completed.
   */
  getExitCode(): number;
  /**
   * Returns the application's class path.
   */
  static getClasspath(): string;
  /**
   * Returns a command that can be used to launch a Java runtime. Where
   * possible, this will be the full path to the specific Java runtime used to
   * start this app. The path is normally detected correctly automatically,
   * but if for some reason detection fails, the user setting
   * `invoke-java-cmd` can be set to a suitable path.
   * 
   * <p>
   * For example, on a Windows device on which the app itself was launched
   * with a version of AdoptOpenJDK 8, this might return:
   */
  static getJavaRuntimeExecutable(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_Subprocess = Subprocess;

/**
 * For various historical reasons, a number of different text encodings are used
 * across Strange Eons for various purposes. This class presents a single source
 * of truth for these encodings. This class contains both names and
 * `Charset` instances for all of the major text encodings used by Strange
 * Eons. Except for UTF-8, the members are named for their purpose rather than
 * for the actual encoding standard.
 * 
 * <p>
 * UTF-8 is generally preferred for new features.
 */
declare class TextEncoding {
  /**
   * Name of the UTF-8 8-bit Unicode encoding.
   */
  static readonly UTF8: string;
  /**
   * `Charset` for `#UTF8`.
   */
  static readonly UTF8_CS: JavaObject<"java.nio.charset.Charset">;
  /**
   * Name of the encoding used for card layout files (`.cardlayout)`.
   */
  static readonly CARD_LAYOUT: string;
  /**
   * `Charset` for `#CARD_LAYOUT`.
   */
  static readonly CARD_LAYOUT_CS: JavaObject<"java.nio.charset.Charset">;
  /**
   * Name of the encoding used for plug-in catalogues.
   */
  static readonly CATALOG: string;
  /**
   * `Charset` for `#CATALOG`.
   */
  static readonly CATALOG_CS: JavaObject<"java.nio.charset.Charset">;
  /**
   * Name of the encoding used for the debug protocol.
   */
  static readonly DEBUGGER: string;
  /**
   * `Charset` for `#DEBUGGER`.
   */
  static readonly DEBUGGER_CS: JavaObject<"java.nio.charset.Charset">;
  /**
   * Name of the encoding used for HTML and CSS resources (`.html`,
   * `.css`).
   */
  static readonly HTML_CSS: string;
  /**
   * `Charset` for `#HTML_CSS`.
   */
  static readonly HTML_CSS_CS: JavaObject<"java.nio.charset.Charset">;
  /**
   * Name of the encoding used for files processed with a
   * `ResourceParser`.
   */
  static readonly PARSED_RESOURCE: string;
  /**
   * `Charset` for `#PARSED_RESOURCE`.
   */
  static readonly PARSED_RESOURCE_CS: JavaObject<"java.nio.charset.Charset">;
  /**
   * Name of the encoding used for plain text files.
   */
  static readonly PLAIN_TEXT: string;
  /**
   * `Charset` for `#PLAIN_TEXT`.
   */
  static readonly PLAIN_TEXT_CS: JavaObject<"java.nio.charset.Charset">;
  /**
   * Name of the encoding used for plug-in root files.
   */
  static readonly PLUGIN_ROOT: string;
  /**
   * `Charset` for `#PLUGIN_ROOT`.
   */
  static readonly PLUGIN_ROOT_CS: JavaObject<"java.nio.charset.Charset">;
  /**
   * Name of the encoding used for source code (`.ajs`, `.js`,
   * `.ts`, etc.).
   */
  static readonly SOURCE_CODE: string;
  /**
   * `Charset` for `#SOURCE_CODE`.
   */
  static readonly SCRIPT_CODE_CS: JavaObject<"java.nio.charset.Charset">;
  /**
   * Name of the encoding used to store `resources.Settings`.
   */
  static readonly SETTINGS: string;
  /**
   * `Charset` for `#SETTINGS`.
   */
  static readonly SETTINGS_CS: JavaObject<"java.nio.charset.Charset">;
  /**
   * Name of the encoding used to store string tables (`.properties`).
   */
  static readonly STRINGS: string;
  /**
   * `Charset` for `#STRINGS`.
   */
  static readonly STRINGS_CS: JavaObject<"java.nio.charset.Charset">;
  /**
   * Name of the encoding used for `SETemplateProcessor` templates.
   */
  static readonly TEMPLATE: string;
  /**
   * `Charset` for `#TEMPLATE`.
   */
  static readonly TEMPLATE_CS: JavaObject<"java.nio.charset.Charset">;
  /**
   * Name of the encoding used to store plain spelling dictionary word lists.
   */
  static readonly WORD_LIST: string;
  /**
   * `Charset` for `#WORD_LIST`.
   */
  static readonly WORD_LIST_CS: JavaObject<"java.nio.charset.Charset">;
}
declare type JavaType_ca_cgjennings_apps_arkham_TextEncoding = TextEncoding;

/**
 * Interface implemented by objects which can be tinted by an HSBPanel.
 */
declare interface Tintable {
  setTint(p0: number, p1: number, p2: number): void;
  getTint(): number[];
}
declare type JavaType_ca_cgjennings_apps_arkham_Tintable = Tintable;

/**
 * The small black close button that is used on tool panels and windows.
 */
declare class ToolCloseButton {
  constructor();
  setOpaque(p0: boolean): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_ToolCloseButton = ToolCloseButton;

/**
 * A floating tool window, typically used to display special developer tool
 * windows. The content area of the window can be used in one of two ways:
 * either by adding a single child component using `#setBody` (this
 * component may have children of its own) or by obtaining the panel that
 * normally contains this child with `#getBodyPanel()`. If the second
 * method is used, then `setBody` and `getBody` must not be called.
 */
declare class ToolWindow {
  /**
   * Creates a new tool window.
   */
  constructor();
  constructor(p0: JavaObject<"java.awt.Window">, p1: boolean);
  constructor(p0: JavaObject<"java.awt.Window">, p1: string, p2: JavaObject<"java.awt.Dialog.ModalityType">);
  setTitle(p0: string): void;
  setIcon(p0: JavaObject<"javax.swing.Icon">): void;
  getIcon(): JavaObject<"javax.swing.Icon">;
  setResizable(p0: boolean): void;
  getBodyPanel(): JavaObject<"javax.swing.JPanel">;
  setBody(p0: JavaObject<"javax.swing.JComponent">): void;
  getBody(): JavaObject<"javax.swing.JComponent">;
  static WINDOW_LOCATION_BUG_WORKAROUND: boolean;
  /**
   * Closes the window. Subclasses may change the default close behaviour by
   * overriding `#windowClosing()`.
   */
  close(): void;
  setVisible(p0: boolean): void;
  /**
   * Creates a button that can be added to the title bar.
   */
  static createTitleButton(p0: string, p1: JavaObject<"javax.swing.Icon">, p2: JavaObject<"javax.swing.Icon">, p3: JavaObject<"javax.swing.Icon">): JavaObject<"javax.swing.JButton">;
  addTitleButton(p0: JavaObject<"javax.swing.JButton">): void;
  removeTitleButton(p0: JavaObject<"javax.swing.JButton">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_ToolWindow = ToolWindow;

/**
 * This interface is implemented by windows to be listed in the <b>Window</b>
 * menu. Except for `#getIcon`, this interface contains only methods
 * already implemented by windows, so windows to be tracked can either implement
 * this interface directly or else submit a proxy object that creates the window
 * on demand the first time it is made visible.
 */
declare interface TrackedWindow {
  /**
   * Returns the window title.
   */
  getTitle(): string;
  /**
   * Makes the tracked window visible or invisible.
   */
  setVisible(p0: boolean): void;
  /**
   * Moves the tracked window to the front; only called after the window is
   * made visible.
   */
  toFront(): void;
  /**
   * Requests that the window be given focus, if it is focusable.
   */
  requestFocusInWindow(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_TrackedWindow = TrackedWindow;

/**
 * An abstract base class for tracked windows that create the true window or
 * dialog on demand.
 */
declare class TrackedWindowProxy {
  /**
   * Creates a new proxy for a tracked window.
   */
  constructor(p0: string);
  /**
   * Creates a new proxy for a tracked window.
   */
  constructor(p0: string, p1: JavaObject<"javax.swing.Icon">);
  /**
   * This method is called to create the dialog or window being tracked. It
   * must return either a `JWindow`, a `JFrame`, or a modeless
   * `JDialog`.
   */
  createWindow(): JavaObject<"java.lang.Object">;
  getTitle(): string;
  setVisible(p0: boolean): void;
  toFront(): void;
  requestFocusInWindow(): boolean;
  getIcon(): JavaObject<"javax.swing.Icon">;
  /**
   * Disposes of the underlying window or frame if it has been created.
   */
  dispose(): void;
  /**
   * Returns whether the window is visible if it has been created, otherwise
   * returns false.
   */
  isVisible(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_TrackedWindowProxy = TrackedWindowProxy;

/**
 * A dialog box that allows the user to select a length unit from amongst cm,
 * inches, and points. The initial unit selection will be equal to
 * `Length#getDefaultUnit()`, and the default unit will be updated in
 * response to the user's selection.
 */
declare class UnitSelector {
  constructor();
  /**
   * Return the currently selected unit, one of `Length.CM`,
   * `Length.IN`, or `Length.PT`.
   */
  getUnit(): number;
  /**
   * Sets the currently selected unit. The value of `unit` must be one
   * of `Length.CM`, `Length.IN`, or `Length.PT`.
   */
  setUnit(p0: number): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_UnitSelector = UnitSelector;

/**
 * A ZUI-style previewer for vector images.
 */
declare class VectorImageViewer {
  /**
   * Creates a new viewer for vector images.
   */
  constructor();
  /**
   * Returns the vector image displayed by this viewer.
   */
  getImage(): JavaObject<"ca.cgjennings.graphics.shapes.VectorImage">;
  /**
   * Sets the vector image displayed by this viewer.
   */
  setImage(p0: JavaObject<"ca.cgjennings.graphics.shapes.VectorImage">): void;
  /**
   * Returns `true` if the zoom and pan will be reset when the image is
   * changed.
   */
  isScaleResetAutomatically(): boolean;
  /**
   * Sets whether the zoom and pan will be reset when the image is changed.
   * This is enabled by default.
   */
  setScaleResetAutomatically(p0: boolean): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_VectorImageViewer = VectorImageViewer;

/**
 * An enumeration of the different preview quality settings available from the
 * <b>View</b> menu. Objects that wish to modify their behaviour based on the
 * view quality setting should always use the static `#get()` method of
 * this class to obtain the current setting and not try to read the value
 * directly from settings themselves.
 * 
 * <p>
 * Objects can be notified when the view quality changes by registering a
 * property change listener for the property named
 * `StrangeEonsAppWindow#VIEW_QUALITY_PROPERTY` with the
 * `StrangeEonsAppWindow`. For example, the following Java code would
 * print a message to the standard error stream whenever the quality changes:
 */
declare class ViewQuality {
  static values(): ViewQuality[];
  static valueOf(p0: string): ViewQuality;
  static readonly LOW: ViewQuality;
  static readonly MEDIUM: ViewQuality;
  static readonly HIGH: ViewQuality;
  static readonly ULTRAHIGH: ViewQuality;
  /**
   * Returns an appropriate rendering target to use when rendering sheets at
   * this view quality.
   */
  getRenderTarget(): JavaObject<"ca.cgjennings.apps.arkham.sheet.RenderTarget">;
  /**
   * Returns the upsampling factor to use for a sheet in the sheet viewer. To
   * render a sheet, multiply this by `Sheet#getTemplateResolution()`.
   */
  getSheetViewerUpsample(p0: JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">): number;
  applyPreviewWindowHints(p0: JavaObject<"java.awt.Graphics2D">): void;
  /**
   * Returns the current view quality.
   */
  static ["get"](): ViewQuality;
  /**
   * Returns `true` if the view quality is set to automatic management
   * mode. When automatic management is enabled, `#get()` will return a
   * fixed value but specific rendering systems may choose to use a different
   * quality setting depending on system performance.
   */
  static isManagedAutomatically(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_ViewQuality = ViewQuality;

/**
 * An export container that creates ZIP archives.
 */
declare class ZIPExportContainer {
  constructor();
  getIdentifier(): string;
  selectLocation(p0: string, p1: JavaObject<"java.awt.Component">): boolean;
  setLocation(p0: JavaObject<"java.io.File">): void;
  createContainer(): void;
  addEntry(p0: string): JavaObject<"java.io.OutputStream">;
  closeContainer(p0: boolean): void;
  destroyContainer(): void;
  isFileFormatSupported(p0: string): boolean;
  toString(): string;
  configure(p0: JavaObject<"java.awt.Component">): void;
  isConfigurable(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_ZIPExportContainer = ZIPExportContainer;

