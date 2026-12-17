// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * The abstract base class for main application commands in Strange Eons.
 * 
 * <p>
 * Because this class is descended from Swing `Action`s, it includes a
 * property map that can be used to set its name, icon, and so forth. However,
 * this class also defines several convenience methods for setting these
 * properties (all of which are `final`). Some of these perform additional
 * processing on the input before setting it as the value for the relevant
 * property (see, for example, `#setName(java.lang.String)`. In these
 * cases you can bypass the additional processing by setting the relevant
 * property value directly.
 */
declare class AbstractCommand {
  /**
   * Creates a command with no predefined name or icon.
   */
  constructor();
  /**
   * Defines a command using a name determined by the specified string key.
   */
  constructor(p0: string);
  /**
   * Defines a command using a name determined by the specified string key and
   * an icon loaded from the given icon resource.
   */
  constructor(p0: string, p1: string);
  /**
   * Updates the command's state. This method is called to update the
   * command's internal state. It is typically called just before a menu
   * containing the a menu item whose action is set to the command is
   * displayed. (The default implementation does nothing.)
   */
  update(): void;
  /**
   * Sets the name of the action. If the name contains an ampersand (&),
   * the following character will be used to set the mnemonic letter for the
   * action.
   */
  setName(p0: string): void;
  /**
   * Sets the name of the command by looking up nameKey in the global
   * interface `Language`. The localized text for the key will be used
   * to set the name as if by calling `#setName`. Before using the value
   * of the key, platform-specific variants will be checked for by appending
   * "-win", "-mac", or "-other" to the key name, depending on the platform.
   * If the platform-specific key exists, it is used instead.
   * 
   * <p>
   * The name key will also be used to set the ID to use when the command is
   * added to a `ContextBar`. The ID is generated automatically by:
   * removing "app-" from the start of the key if present, replacing hyphens
   * with underscores, and converting the key to uppercase. To change the
   * default ID, use `putValue( BUTTON_ID_KEY, customID )`.
   */
  setNameKey(p0: string): void;
  /**
   * Returns the name of the command, or `null`.
   */
  getName(): string;
  /**
   * Sets the command's icon.
   */
  setIcon(p0: JavaObject<"javax.swing.Icon">): void;
  /**
   * Sets the command's icon from an icon resource identifier. The icon is
   * loaded as if by `ResourceKit#getIcon`.
   */
  setIcon(p0: string): void;
  /**
   * Returns the command's icon.
   */
  getIcon(): JavaObject<"javax.swing.Icon">;
  /**
   * Sets the accelerator key for this command. If `null`, no
   * accelerator key is assigned.
   */
  setAccelerator(p0: JavaObject<"javax.swing.KeyStroke">): void;
  /**
   * Returns the accelerator key for this command, or `null` if the
   * command has no accelerator key.
   */
  getAccelerator(): JavaObject<"javax.swing.KeyStroke">;
  /**
   * The key used for storing the ID string to use for this command when it is
   * added to a context bar using `ContextBar.CommandButton`. If this is
   * `null`, then a non-`null` ID must be provided when creating
   * the button.
   */
  static readonly BUTTON_ID_KEY: string;
  /**
   * Returns a string including the command's ID and whether or not it is
   * enabled, suitable for debugging purposes.
   */
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_commands_AbstractCommand = AbstractCommand;

/**
 * An abstract base class for commands that toggle a state when selected. Note
 * that whether a toggle command is selected or not is determined by the value
 * of the action's `SELECTED_KEY` key. It is up to the subclass to set
 * this key to an appropriate initial value. (The `#isSelected()` method
 * is simply a convenience that reads the value of this key and casts the result
 * to a boolean value.)
 */
declare class AbstractToggleCommand {
  /**
   * Creates a command with no predefined name or icon.
   */
  constructor();
  /**
   * Defines a command using a name determined by the specified string key.
   */
  constructor(p0: string);
  /**
   * Defines a command using a name determined by the specified string key and
   * an icon loaded from the given icon resource.
   */
  constructor(p0: string, p1: string);
  /**
   * Returns `true` if the command is selected, that is, if the toggle
   * state is currently enabled.
   */
  isSelected(): boolean;
  /**
   * Sets whether the command is selected. This should be used to set the
   * command's initial state. It does not cause the command to be performed.
   */
  setSelected(p0: boolean): void;
  /**
   * If the command is enabled, toggles the selected state of the command by
   * generating a fake action event.
   */
  toggle(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_commands_AbstractToggleCommand = AbstractToggleCommand;

/**
 * This interface is implemented by classes that can be consulted about the
 * commands they are able to perform. Commands that are aware of this interface
 * can ask a commandable of interest (typically the current editor) if it wants
 * to handle the command. If the commandable does want to handle the command,
 * then the command will delegate command processing to the commandable.
 */
declare interface Commandable {
  /**
   * Returns `true` if the commandable wishes to handle the given
   * command. This method defines the set of commands that the commandable
   * responds to. The commandable might not be able to act on the command at
   * the current moment. For example, a commandable that responds to "Cut"
   * could return true from `handlesCommand`, but false from
   * `#isCommandApplicable` if there is currently no selection to cut.
   */
  canPerformCommand(p0: AbstractCommand): boolean;
  /**
   * Returns `true` if the `command` can be performed by this
   * commandable in its current state. If `#canPerformCommand` would
   * return false for this command, then this must also return false.
   */
  isCommandApplicable(p0: AbstractCommand): boolean;
  /**
   * Performs the command. If `#isCommandApplicable` would return
   * `false` for this command, then this should do nothing.
   */
  performCommand(p0: AbstractCommand): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_commands_Commandable = Commandable;

/**
 * Standard command actions supported by Strange Eons.
 */
declare class Commands {
  /**
   * Displays a dialog that allows the user to create a new game component.
   */
  static readonly NEW_GAME_COMPONENT: AbstractCommand;
  /**
   * Displays a dialog that allows the user to create a new project.
   */
  static readonly NEW_PROJECT: AbstractCommand;
  /**
   * Displays a dialog that allows the user to open game components.
   */
  static readonly OPEN: AbstractCommand;
  /**
   * Displays a dialog that allows the user to open a project.
   */
  static readonly OPEN_PROJECT: AbstractCommand;
  /**
   * Closes the active editor. If the editor has unsaved changes, the user
   * will be given the option to save the file or cancel the command.
   */
  static readonly CLOSE: AbstractCommand;
  /**
   * Closes all open editors. If any editor has unsaved changes, the user will
   * be given the option to save the file or cancel the command.
   */
  static readonly CLOSE_ALL: AbstractCommand;
  /**
   * Closes the open project, if any.
   */
  static readonly CLOSE_PROJECT: AbstractCommand;
  /**
   * Saves the current document in editors that support this command.
   */
  static readonly SAVE: DelegatedCommand;
  /**
   * Saves the current document under a new name in editors that support this
   * command.
   */
  static readonly SAVE_AS: DelegatedCommand;
  /**
   * Saves every open editor that supports the `#SAVE` command and has
   * unsaved changes.
   */
  static readonly SAVE_ALL: AbstractCommand;
  /**
   * Exports content from editors that support this command.
   */
  static readonly EXPORT: DelegatedCommand;
  /**
   * Prints content from editors that support this command.
   */
  static readonly PRINT: DelegatedCommand;
  /**
   * Exits the application after giving the user a chance to save open files
   * with unsaved changes.
   */
  static readonly EXIT: AbstractCommand;
  /**
   * Adds a clone of the current document to the application.
   */
  static readonly SPIN_OFF: DelegatedCommand;
  /**
   * Clears all content from editors that support this command.
   */
  static readonly CLEAR: DelegatedCommand;
  /**
   * A `DelegatedCommand` for the clipboard cut operation. The default
   * action will attempt to perform a cut in the active component, or your
   * editor can handle the command itself.
   */
  static readonly CUT: DelegatedCommand;
  /**
   * A `DelegatedCommand` for the clipboard copy operation. The default
   * action will attempt to perform a copy in the active component, or your
   * editor can handle the command itself.
   */
  static readonly COPY: DelegatedCommand;
  /**
   * A `DelegatedCommand` for the clipboard paste operation. The default
   * action will attempt to perform a paste in the active component, or your
   * editor can handle the command itself.
   */
  static readonly PASTE: DelegatedCommand;
  /**
   * A `DelegatedCommand` for selecting all content in a component that
   * supports selection. The default action will attempt to perform a select
   * all in the active component, (such as a text field or a list that
   * supports multiple selection) or your editor can handle the command
   * itself.
   */
  static readonly SELECT_ALL: DelegatedCommand;
  /**
   * Activates a search tool in an editor that supports this command.
   */
  static readonly FIND: DelegatedCommand;
  /**
   * Activates the find in project field, making it visible if necessary.
   */
  static readonly FIND_IN_PROJECT: AbstractCommand;
  /**
   * Shows the <b>Preferences</b> dialog using the default location and
   * category.
   */
  static readonly PREFERENCES: AbstractCommand;
  /**
   * Enables and disables Ink Saver mode.
   */
  static readonly VIEW_INK_SAVER: AbstractToggleCommand;
  /**
   * Toggles visibility of the context bar.
   */
  static readonly VIEW_CONTEXT_BAR: AbstractToggleCommand;
  /**
   * Toggles visibility of drag handles in decks.
   */
  static readonly VIEW_DECK_HANDLES: AbstractToggleCommand;
  /**
   * Toggles visibility of snapping grid in decks.
   */
  static readonly VIEW_DECK_GRID: AbstractToggleCommand;
  /**
   * Toggles visibility of page margins in decks.
   */
  static readonly VIEW_DECK_MARGIN: AbstractToggleCommand;
  /**
   * Toggles visibility of the source code navigator.
   */
  static readonly VIEW_SOURCE_NAVIGATOR: AbstractToggleCommand;
  /**
   * Toggles visibility of region boxes on game component previews, which
   * helps when debugging component layouts.
   */
  static readonly VIEW_REGION_BOXES: AbstractToggleCommand;
  /**
   * Toggles visibility of region boxes on game component previews, which
   * helps when debugging component layouts.
   */
  static readonly VIEW_PORTRAIT_BOXES: AbstractToggleCommand;
  /**
   * Toggles visibility of bleed margin box on game component previews, which
   * helps when debugging component layouts.
   */
  static readonly VIEW_UNSAFE_BOXES: AbstractToggleCommand;
  /**
   * Toggles visibility of card outline on game component previews, which
   * helps when debugging component layouts.
   */
  static readonly VIEW_EDGE_BOXES: AbstractToggleCommand;
  /**
   * Creates a new expansion symbol.
   */
  static readonly EXPANSION_NEW: DelegatedCommand;
  /**
   * Copies the expansion symbol on the current component.
   */
  static readonly EXPANSION_COPY: DelegatedCommand;
  /**
   * Pastes the last-copies expansion symbol onto the current component.
   */
  static readonly EXPANSION_PASTE: DelegatedCommand;
  /**
   * Opens an `ExpansionSelectionDialog` for the active game component
   * editor.
   */
  static readonly EXPANSION_CHOOSE: DelegatedCommand;
  /**
   * Opens a dialog that allows the user to modify the paragraph attributes of
   * a block of markup text.
   */
  static readonly MARKUP_ALIGNMENT: DelegatedCommand;
  /**
   * Opens a dialog that allows the user to modify the paragraph attributes of
   * a block of markup text.
   */
  static readonly MARKUP_INSERT_COLOUR: DelegatedCommand;
  /**
   * Opens a dialog that allows the user to modify the font attributes of a
   * block of markup text.
   */
  static readonly MARKUP_INSERT_FONT: DelegatedCommand;
  /**
   * Inserts or removes bold tags around the selected text.
   */
  static readonly MARKUP_BOLD: DelegatedCommand;
  /**
   * Inserts or removes italic tags around the selected text.
   */
  static readonly MARKUP_ITALIC: DelegatedCommand;
  /**
   * Inserts or removes underline tags around the selected text.
   */
  static readonly MARKUP_UNDERLINE: DelegatedCommand;
  /**
   * Inserts or removes strikethrough tags around the selected text.
   */
  static readonly MARKUP_STRIKETHROUGH: DelegatedCommand;
  /**
   * Inserts or removes superscript tags around the selected text.
   */
  static readonly MARKUP_SUPERSCRIPT: DelegatedCommand;
  /**
   * Inserts or removes subscript tags around the selected text.
   */
  static readonly MARKUP_SUBSCRIPT: DelegatedCommand;
  /**
   * Inserts or removes heading tags around the selected text.
   */
  static readonly MARKUP_HEADING: DelegatedCommand;
  /**
   * Inserts or removes subheading tags around the selected text.
   */
  static readonly MARKUP_SUBHEADING: DelegatedCommand;
  /**
   * Opens a dialog that allows the user to select an image, a tag for which
   * will be inserted into the markup target.
   */
  static readonly MARKUP_INSERT_IMAGE: DelegatedCommand;
  /**
   * Opens a dialog that allows the user to select an symbol or character
   * to be inserted into the markup target.
   */
  static readonly MARKUP_INSERT_CHARACTERS: DelegatedCommand;
  /**
   * Displays the markup abbreviation table editor.
   */
  static readonly MARKUP_ABBREVIATIONS: AbstractCommand;
  /**
   * Moves the selected objects in front of other objects in a deck.
   */
  static readonly TO_FRONT: DelegatedCommand;
  /**
   * Moves the selected objects behind other objects in a deck.
   */
  static readonly TO_BACK: DelegatedCommand;
  /**
   * Groups together the selected objects.
   */
  static readonly GROUP: DelegatedCommand;
  /**
   * Breaks up the selected group into separate objects.
   */
  static readonly UNGROUP: DelegatedCommand;
  /**
   * Aligns the selected objects to the left edge of the most recently
   * selected object.
   */
  static readonly ALIGN_LEFT: DelegatedCommand;
  /**
   * Aligns the selected objects to the horizontal centre of the most recently
   * selected object.
   */
  static readonly ALIGN_CENTER: DelegatedCommand;
  /**
   * Aligns the selected objects to the right edge of the most recently
   * selected object.
   */
  static readonly ALIGN_RIGHT: DelegatedCommand;
  /**
   * Aligns the selected objects to the top edge of the most recently selected
   * object.
   */
  static readonly ALIGN_TOP: DelegatedCommand;
  /**
   * Aligns the selected objects to the vertical middle of the most recently
   * selected object.
   */
  static readonly ALIGN_MIDDLE: DelegatedCommand;
  /**
   * Aligns the selected objects to the bottom edge of the most recently
   * selected object.
   */
  static readonly ALIGN_BOTTOM: DelegatedCommand;
  /**
   * Distributes the selected objects evenly across the horizontal axis.
   */
  static readonly DISTRIBUTE_HORZ: DelegatedCommand;
  /**
   * Distributes the selected objects evenly across the vertical axis.
   */
  static readonly DISTRIBUTE_VERT: DelegatedCommand;
  /**
   * Turns the deck selection left.
   */
  static readonly TURN_LEFT: DelegatedCommand;
  /**
   * Turns the deck selection right.
   */
  static readonly TURN_RIGHT: DelegatedCommand;
  /**
   * Turns the deck selection 180 degrees.
   */
  static readonly TURN_180: DelegatedCommand;
  /**
   * Mirrors the deck selection horizontally.
   */
  static readonly FLIP_HORZ: DelegatedCommand;
  /**
   * Mirrors the deck selection vertically.
   */
  static readonly FLIP_VERT: DelegatedCommand;
  /**
   * Centers all content on a deck page.
   */
  static readonly CENTER_CONTENT: DelegatedCommand;
  /**
   * Locks the selected deck items.
   */
  static readonly LOCK: DelegatedCommand;
  /**
   * Locks the selected deck items.
   */
  static readonly UNLOCK: DelegatedCommand;
  /**
   * Unlocks all locked deck items.
   */
  static readonly UNLOCK_ALL: DelegatedCommand;
  /**
   * Edits the selected an item in a deck; if the selection has more than one
   * object in it, only the last-selected item is considered.
   */
  static readonly EDIT_PAGE_ITEM: DelegatedCommand;
  /**
   * Opens the style editor for the selected page items in a deck.
   */
  static readonly EDIT_STYLE: DelegatedCommand;
  /**
   * Copy the style information for the current selection into the global
   * style clipboard.
   */
  static readonly COPY_STYLE: DelegatedCommand;
  /**
   * Apply the current global style clipboard style settings to the deck
   * selection.
   */
  static readonly PASTE_STYLE: DelegatedCommand;
  /**
   * Inverts the current selection.
   */
  static readonly SELECT_INVERSE: DelegatedCommand;
  /**
   * Restores the previous selection in a deck.
   */
  static readonly SELECT_RESTORE: DelegatedCommand;
  /**
   * Runs the script in the active code editor.
   */
  static readonly RUN_FILE: DelegatedCommand;
  /**
   * Debugs the script in the active code editor.
   */
  static readonly DEBUG_FILE: DelegatedCommand;
  /**
   * Tests the bundle associated with the open editor file (or project view
   * selection).
   */
  static readonly TEST_BUNDLE: AbstractCommand;
  /**
   * Makes the bundle associated with the open editor file (or project view
   * selection).
   */
  static readonly MAKE_BUNDLE: AbstractCommand;
  /**
   * Moves the selected lines up in a code editor.
   */
  static readonly MOVE_LINES_UP: DelegatedCommand;
  /**
   * Moves the selected lines down in a code editor.
   */
  static readonly MOVE_LINES_DOWN: DelegatedCommand;
  /**
   * Comments out the selected lines in a code editor.
   */
  static readonly COMMENT_OUT: DelegatedCommand;
  /**
   * Removes trailing spaces from the ends of source lines.
   */
  static readonly REMOVE_TRAILING_SPACES: DelegatedCommand;
  /**
   * Sorts selected lines in a code editor.
   */
  static readonly SORT: DelegatedCommand;
  /**
   * Opens the code completion popup in the current code editor, if available.
   */
  static readonly COMPLETE_CODE: DelegatedCommand;
  /**
   * Formats (pretty prints) the current editor content, if a suitable
   * formatter is available.
   */
  static readonly FORMAT_CODE: DelegatedCommand;
  /**
   * Displays the source code abbreviation table editor.
   */
  static readonly CODE_ABBREVIATIONS: AbstractCommand;
  /**
   * Opens a dialog box that allows the user to configure update
   * notifications.
   */
  static readonly CONFIGURE_UPDATES: AbstractCommand;
  /**
   * Opens the plug-in catalog.
   */
  static readonly PLUGIN_CATALOG: AbstractCommand;
  /**
   * Opens the plug-in manager.
   */
  static readonly PLUGIN_MANAGER: AbstractCommand;
  /**
   * Command that displays context-sensitive help. The command searches the
   * component tree of the control with focus. It looks for either a component
   * of type JHelpButton or else a component with the
   * client property `#HELP_CONTEXT_PROPERTY` set. If either of these is
   * found, the help page that they describe is displayed. If no suitable page
   * is found, then the User Manual will be displayed instead.
   * 
   * <p>
   * The action command of the action event used to fire the command can be
   * the name of a help page to open, either the title of a Wiki article or a
   * URL. In this case, that page is opened directly instead of searching the
   * component tree.
   */
  static readonly HELP: DelegatedCommand;
  /**
   * A client property that names a Web page that shows help for that part of
   * the interface. The property value should be a `String`. The value
   * can either be the name of a page in the Wiki or else the URL of a Web
   * page.
   */
  static readonly HELP_CONTEXT_PROPERTY: string;
  /**
   * Opens the User Manual for browsing.
   */
  static readonly HELP_USER_MANUAL: AbstractCommand;
  /**
   * Opens the Developer Manual for browsing.
   */
  static readonly HELP_DEV_MANUAL: AbstractCommand;
  /**
   * Opens the Translation Manual for browsing.
   */
  static readonly HELP_TRANSLATOR_MANUAL: AbstractCommand;
  /**
   * Opens the JS API documentation for browsing.
   */
  static readonly HELP_DEV_JS_API: AbstractCommand;
  /**
   * Opens the Java API documentation for browsing.
   */
  static readonly HELP_DEV_JAVA_API: AbstractCommand;
  /**
   * Files a bug report with no specific message or exception information.
   */
  static readonly FILE_BUG_REPORT: AbstractCommand;
  /**
   * Displays the About dialog.
   */
  static readonly ABOUT: AbstractCommand;
  /**
   * Returns a command handler that is currently able to handle this command
   * by following a default search strategy. The exact strategy used to find a
   * relevant `Commandable` may change in future versions, but it is
   * guaranteed that:
   * <ul>
   * <li> any registered handlers will be consulted first (in order of
   * registration)
   * <li> the active editor (if any) will be consulted after any registered
   * handlers
   * <li> the main application window will be consulted last
   * </ul>
   * The first consulted command handler for which the command is currently
   * applicable will be returned, or if no handler is found, `null` is
   * returned instead.
   * 
   * <p>
   * Note that if you wish to create a command that is delegated to a
   * `Commandable` that can be discovered through this method, it is
   * sufficient to subclass `DelegatedCommand`.
   */
  static findCommandable(p0: AbstractCommand): Commandable;
  /**
   * Registers a new command handler to be consulted when trying to execute a
   * `DelegatedCommand`.
   */
  static registerCommandable(p0: Commandable): void;
  /**
   * Unregisters a previously registered command handler.
   */
  static unregisterCommandable(p0: Commandable): void;
  /**
   * Returns the item in a popup menu that will execute the specified command,
   * or `null` if the menu does not contain such an item.
   */
  static findCommand(p0: JavaObject<"javax.swing.JPopupMenu">, p1: AbstractCommand): JavaObject<"javax.swing.JMenuItem">;
  /**
   * Returns the item in a menu that will execute the specified command, or
   * `null` if the menu does not contain such an item.
   */
  static findCommand(p0: JavaObject<"javax.swing.JMenu">, p1: AbstractCommand): JavaObject<"javax.swing.JMenuItem">;
  /**
   * Returns the item in a menu bar that will execute the specified command,
   * or `null` if the menu does not contain such an item.
   */
  static findCommand(p0: JavaObject<"javax.swing.JMenuBar">, p1: AbstractCommand): JavaObject<"javax.swing.JMenuItem">;
}
declare type JavaType_ca_cgjennings_apps_arkham_commands_Commands = Commands;

/**
 * Delegated commands are commands that are normally handled by a
 * `Commandable`, such as a `StrangeEonsEditor`, instead of being
 * handled by the command itself.
 */
declare class DelegatedCommand {
  constructor();
  constructor(p0: string);
  constructor(p0: string, p1: string);
  constructor(p0: string, p1: string, p2: string);
  /**
   * Executes the delegated command by finding a command handler to delegate
   * to; if no `Commandable` is found, and a default action is
   * applicable, then the default action is performed by calling
   * `#performDefaultAction`.
   */
  actionPerformed(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  /**
   * Performs a default action for this delegated command. If no relevant
   * `Commandable` wishes to handle a command, and if
   * `#isDefaultActionApplicable()` returns `true`, then this
   * method is called to handle the command. (The base class implementation
   * does nothing.)
   */
  performDefaultAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  /**
   * Returns `true` if a default action is applicable. (The base class
   * implementation returns `false`.)
   */
  isDefaultActionApplicable(): boolean;
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * For delegated commands, this method updates the command's enabled state
   * based on whether a `Commandable` is currently available to handle
   * the command and whether a default action is currently applicable.
   */
  update(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_commands_DelegatedCommand = DelegatedCommand;

