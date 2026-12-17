// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * A registry of all `TaskAction`s that can be performed.
 */
declare class Actions {
  /**
   * The maximum (highest) possible action priority.
   */
  static readonly PRIORITY_MAX: number;
  /**
   * The default action priority.
   */
  static readonly PRIORITY_DEFAULT: number;
  /**
   * The minimum (lowest) possible action priority.
   */
  static readonly PRIORITY_MIN: number;
  /**
   * The priority used by built-in file management actions, such as delete and
   * rename.
   */
  static readonly PRIORITY_FILE_MANAGEMENT: number;
  /**
   * The priority used by secondary file management actions, such as show
   * folder.
   */
  static readonly PRIORITY_FILE_MANAGEMENT_SECONDARY: number;
  /**
   * This priority is used by built-in actions that should normally appear at
   * the top of a command list. (Use a higher value to ensure your action has
   * greater priority.) This is usually the default "Open" action, if it
   * applies.
   */
  static readonly PRIORITY_STANDARD_FIRST: number;
  /**
   * This priority is used by actions that relate to executing, compiling,
   * building or debugging code or running automated processes. The built-in
   * commands to run and debug scripts use this priority.
   */
  static readonly PRIORITY_BUILD: number;
  /**
   * This priority is used by second tier build commands. For example, Make
   * Deck uses this so that it falls after the factory automation commands.
   */
  static readonly PRIORITY_BUILD_SECONDARY: number;
  /**
   * This priority is used by clipboard operations (copy, paste).
   */
  static readonly PRIORITY_CLIPBOARD: number;
  /**
   * This priority is used by tools that import, export, or convert file
   * formats.
   */
  static readonly PRIORITY_IMPORT_EXPORT: number;
  /**
   * This priority is used by built-in actions that should normally appear at
   * the bottom of a command list.
   */
  static readonly PRIORITY_STANDARD_LAST: number;
  /**
   * This priority is used by developer tools designed to help debug project
   * extensions.
   */
  static readonly PRIORITY_DEBUGGING_TOOL: number;
  /**
   * Registers a new action with the default priority. Equivalent to
   * `register( action, Actions.PRIORITY_DEFAULT )`.
   */
  static register(p0: TaskAction): void;
  /**
   * Registers a new action. If the action was already registered, it will be
   * re-registered at the new priority. An action cannot be registered if it
   * has the same name (as returned by `TaskAction#getActionName()`) as
   * an already-registered action.
   */
  static register(p0: TaskAction, p1: number): void;
  /**
   * Unregisters a registered task action. If the action is not registered,
   * this method does nothing.
   */
  static unregister(p0: TaskAction): void;
  /**
   * Returns the registered action with the given name, or `null` if no
   * action has this name. Each action must have a unique name, which is
   * returned by `TaskAction#getActionName()`.
   */
  static findActionByName(p0: string): TaskAction;
  /**
   * Returns the original, unspecialized instance of an action. If no action
   * with the given name is registered, returns `null`. This is useful
   * if you need to call a method on a task action by casting it to its actual
   * type. For example:
   */
  static getUnspecializedAction(p0: string): TaskAction;
  /**
   * Returns the current priority of a registered action.
   */
  static getPriorityForAction(p0: TaskAction): number;
  /**
   * Return an array of all actions registered at the root level (that is, the
   * root of action trees and the most specialized of specialized actions).
   */
  static getRootActions(): TaskAction[];
}
declare type JavaType_ca_cgjennings_apps_arkham_project_Actions = Actions;

/**
 * Task action to add a new locale based on an existing `.properties`
 * file.
 */
declare class AddLocale {
  constructor();
  getLabel(): string;
  getDescription(): string;
  performOnSelection(p0: Member[]): boolean;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_AddLocale = AddLocale;

/**
 * Task action that adds a new subtask to a project or task group.
 */
declare class AddTask {
  constructor();
  getLabel(): string;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_AddTask = AddTask;

/**
 * Task action that shows the selected HTML document(s) in the system web
 * browser.
 */
declare class Browse {
  constructor();
  getLabel(): string;
  getDescription(): string;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  appliesToSelection(p0: Member[]): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_Browse = Browse;

/**
 * Task action that allows the user to choose a custom icon to represent a task
 * folder. Plug-ins may register additional icons for the user to pick from
 * using `Task#registerCustomIcon(java.lang.String)`.
 */
declare class ChangeIcon {
  constructor();
  getLabel(): string;
  getDescription(): string;
  performOnSelection(p0: Member[]): boolean;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_ChangeIcon = ChangeIcon;

/**
 * Task action that deletes build products. This task action can be used with
 * custom task types. It is applicable to any task folder that defines the key
 * with the name `#KEY_CLEAN_EXTENSIONS` ("clean-ext"). The value of this
 * key should be set to a comma-separated list of the file extensions of all
 * file types that should be deleted by the action. For example, the value
 * "class,jar" would delete all compiled Java class files and JAR archives.
 */
declare class Clean {
  constructor();
  getLabel(): string;
  getDescription(): string;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
  /**
   * Set the key with this name on a task's settings to a comma-separated list
   * of file extensions and the clean command will automatically apply to that
   * task and delete the files with those extensions.
   */
  static readonly KEY_CLEAN_EXTENSIONS: string;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_Clean = Clean;

/**
 * Task action that displays the difference (diff) between two text files. This
 * implementation uses a simple built-in diff viewer.
 */
declare class CompareFiles {
  constructor();
  getLabel(): string;
  getDescription(): string;
  performOnSelection(p0: Member[]): boolean;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  appliesToSelection(p0: Member[]): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_CompareFiles = CompareFiles;

/**
 * A task action that compiles selected Java source files. The static method
 * `#getCompiler()` has been exposed to provide access to the Java
 * compiler for your own use.
 */
declare class Compile {
  constructor();
  getLabel(): string;
  getDescription(): string;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
  /**
   * Returns a `Compiler` that can be used to compile Java source files,
   * or `null` if none is available. If a compiler has been set
   * explicitly using `#setCompiler`, then the most recently set
   * compiler is returned. Otherwise, a default compiler implementation is
   * used. The default implementation should be available on any system with a
   * Java 6+ JDK (Java Development Kit) installed.
   * 
   * <p>
   * If no compiler has been explicitly set and the default implementation is
   * not available, this method returns `null`.
   */
  static getCompiler(): JavaObject<"ca.cgjennings.apps.arkham.project.Compile.Compiler">;
  /**
   * Explicitly sets the compiler implementation to use. Plug-in developers
   * may call this to replace the default `Compiler` with a custom
   * implementation.
   */
  static setCompiler(p0: JavaObject<"ca.cgjennings.apps.arkham.project.Compile.Compiler">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_Compile = Compile;

/**
 * A task action that compiles <i>all</i> Java source files in a plug-in task.
 */
declare class CompileAll {
  constructor();
  getLabel(): string;
  getDescription(): string;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
  perform(p0: Project, p1: Task, p2: Member): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_CompileAll = CompileAll;

/**
 * A task action tree that can convert and/or recompress a source image to one
 * of the standard Strange Eons image formats for plug-ins (png, jpg, jp2).
 */
declare class ConvertImage {
  constructor();
  getLabel(): string;
  getDescription(): string;
  /**
   * Setting key that stores that default value for the option to replace the
   * original file.
   */
  static KEY_REPLACE_ORIGINAL: string;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_ConvertImage = ConvertImage;

/**
 * A task action for converting between spelling dictionary formats (plain text,
 * common prefix length compression, and ternary tree).
 */
declare class ConvertSpellingDictionary {
  constructor();
  getLabel(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_ConvertSpellingDictionary = ConvertSpellingDictionary;

/**
 * A file that contains the desired number of copies of different components in
 * a deck task. Can be queried with a file name to retrieve the number of copies
 * of that item to include.
 */
declare class CopiesList {
  /**
   * Creates an empty list that returns 1 copy for all cards. This list cannot
   * be stored.
   */
  constructor();
  /**
   * Creates a copies list using the standard copies list file for a task
   * folder.
   */
  constructor(p0: Task);
  /**
   * Creates a copies list using the entries stored in an arbitrary file.
   */
  constructor(p0: JavaObject<"java.io.File">);
  /**
   * Return the number of copies for a file with the same file name as the
   * specified file.
   */
  getCopyCount(p0: JavaObject<"java.io.File">): number;
  /**
   * Returns the number of copies for a file with the specified name. If the
   * name ends with the suffix ".eon", and the copies list does not contain a
   * matching entry but does contain an entry for the same file name without a
   * suffix, then the ".eon" suffix will be ignored.
   */
  getCopyCount(p0: string): number;
  /**
   * Sets the number of copies to include for a file with the same name as the
   * specified file.
   */
  setCopyCount(p0: JavaObject<"java.io.File">, p1: number): void;
  /**
   * Sets the number of copies to include for a file with the specified name.
   */
  setCopyCount(p0: string, p1: number): void;
  /**
   * Returns the name part of each entry explicitly included in the copies
   * list.
   */
  getListEntries(): string[];
  /**
   * Write the copies data to the file used to construct this list.
   */
  store(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_CopiesList = CopiesList;

/**
 * Task action that copies the project selection to the clipboard.
 */
declare class Copy {
  constructor();
  getLabel(): string;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_Copy = Copy;

/**
 * Task action that cuts the project selection to the clipboard.
 */
declare class Cut {
  constructor();
  getLabel(): string;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_Cut = Cut;

/**
 * A deck packer lays out a deck of game components automatically. The layout
 * algorithm is a modified bin-packing algorithm that balances producing a
 * minimal page count against grouping the objects in the deck sensibly.
 */
declare class DeckPacker {
  /**
   * Creates a new deck packer. The layout initially contains no game
   * components and will target PA4-sized paper (assuming that paper size is
   * installed in the application settings, which it is unless explicitly
   * removed). PA4 layouts can be printed on both North American letter and
   * ISO A4 paper.
   */
  constructor();
  /**
   * Adds one copy of a game component stored in a file to the resulting
   * layout. This is a convenience for `add( gcFile, 1 )`.
   */
  add(p0: JavaObject<"java.io.File">): boolean;
  /**
   * Reads a game component from a file and adds it to the resulting layout.
   * Some kinds of components, such as other decks, cannot be added to a deck.
   * Adding components of this type will have no effect on the resulting
   * layout, and this method will return `false` to signal that the
   * component was skipped. If an error occurs while loading the file, an
   * error message will be displayed, the file will be skipped, and this
   * method will return `false`.
   */
  add(p0: JavaObject<"java.io.File">, p1: number): boolean;
  /**
   * Removes all previously added games components.
   */
  clear(): void;
  /**
   * Returns `true` if the layout will be designed for double-sided
   * printing.
   */
  isLayoutDoubleSided(): boolean;
  /**
   * Sets whether the layout will be designed for double-sided printing.
   * Double-sided layouts place the front face of a component on an
   * odd-numbered page, and the matching back face on the following page. The
   * layout order of the following page is flipped horizontally so that they
   * will line up correctly when printed.
   */
  setLayoutDoubleSided(p0: boolean): void;
  /**
   * Returns the quality setting for the layout algorithm.
   */
  getLayoutQuality(): number;
  /**
   * Sets the layout algorithm quality setting. The quality setting is a value
   * between 0 and 9 inclusive, where lower values favour speed over quality,
   * and higher values favour quality over speed. Higher quality layouts try
   * harder to pack components more neatly and/or into a smaller number of
   * pages.
   */
  setLayoutQuality(p0: number): void;
  /**
   * The layout quality value that maximizes layout speed.
   */
  static readonly QUALITY_SPEED: number;
  /**
   * The layout quality value that maximizes compactness.
   */
  static readonly QUALITY_FIT: number;
  /**
   * Returns the paper type used to create the layout.
   */
  getPaper(): JavaObject<"ca.cgjennings.apps.arkham.deck.PaperProperties">;
  /**
   * Sets the paper format to use for laying out cards. The paper's size and
   * margin determine the area available to lay out components on each page.
   */
  setPaper(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.PaperProperties">): void;
  /**
   * Create a deck layout using the current cards and layout options. This
   * method creates and returns a new deck.
   */
  createLayout(): JavaObject<"ca.cgjennings.apps.arkham.deck.Deck">;
  /**
   * Create a deck layout using the current cards and layout options. This
   * method uses the deck of the supplied editor. The deck is expected to be
   * new and empty.
   */
  createLayout(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.DeckEditor">): void;
  /**
   * Returns `true` if front and back faces should be grouped together.
   * This has no effect if double-sided layout is enabled.
   */
  isGroupingEnabled(): boolean;
  /**
   * Sets whether front and back faces should be grouped together. This has no
   * effect if double-sided layout is enabled.
   */
  setGroupingEnabled(p0: boolean): void;
  /**
   * Returns `true` if bleed margins should be added to faces.
   */
  isBleedMarginEnabled(): boolean;
  /**
   * Sets whether bleed margins should be added to card faces.
   */
  setBleedMarginEnabled(p0: boolean): void;
  /**
   * Sets the cancellation flag. If a deck is being laid out, this will cause
   * the layout algorithm to throw an exception. It can be called in response
   * to user requests to cancel the layout operation.
   */
  cancel(): void;
  /**
   * Returns `true` if the cancellation flag has been set.
   */
  isCancelled(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_DeckPacker = DeckPacker;

/**
 * An empty deck task. The main feature is support for automatically creating a
 * deck from the cards in the task.
 */
declare class DeckTask {
  /**
   * The setting key that stores the name of the `CopiesList` file for
   * the task.
   */
  static readonly KEY_COPIES_LIST_FILE: string;
  /**
   * Returns `true` if the specified task is a kind that supports copies
   * list files.
   */
  static taskCanHaveCopiesList(p0: Task): boolean;
  /**
   * Returns the name of the file that contains the copies list for the task,
   * or `null` if this is not a deck or factory task. If the specified
   * task is `null`, the default copies file name is returned.
   */
  static getCopiesListFileName(p0: Task): string;
  /**
   * Changes the name of the copies list file for this task. This does not
   * change the name of the actual file, but changes the name of the file that
   * project actions will look for to locate the copies list.
   */
  static setCopiesListFileName(p0: Task, p1: string): void;
  /**
   * Returns `true` if the given member is a copies list in a task.
   */
  static isCopiesList(p0: Member): boolean;
  constructor();
  getLabel(): string;
  getDescription(): string;
  getType(): string;
  initializeNewTask(p0: Project, p1: Task): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_DeckTask = DeckTask;

/**
 * A task for storing project documentation or other text.
 */
declare class DocumentTask {
  constructor();
  getLabel(): string;
  getDescription(): string;
  getType(): string;
  initializeNewTask(p0: Project, p1: Task): boolean;
  /**
   * Registers support for a new kind of document to document tasks.
   */
  static registerDocumentType(p0: TaskAction): void;
  /**
   * Unregisters support for a previously registered document type.
   */
  static unregisterDocumentType(p0: TaskAction): void;
  /**
   * Returns an array of the registered document types.
   */
  static getDocumentTypes(): TaskAction[];
}
declare type JavaType_ca_cgjennings_apps_arkham_project_DocumentTask = DocumentTask;

/**
 * Task action that allows the user to define regions interactively by drawing
 * them on the selected image.
 */
declare class DrawRegion {
  constructor();
  getLabel(): string;
  getDescription(): string;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
  performOnSelection(p0: Member[]): boolean;
  perform(p0: Project, p1: Task, p2: Member): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_DrawRegion = DrawRegion;

/**
 * Task action that exports a project to an archive. This action applies to the
 * project folder, and when performed it creates a ZIP archive of the project
 * contents. The chosen export file name is retained in the project's settings.
 */
declare class Export {
  constructor();
  getLabel(): string;
  getDescription(): string;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
  appliesToSelection(p0: Member[]): boolean;
  static readonly KEY_EXPORT_FILE: string;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_Export = Export;

/**
 * A combo box that selects an image from the image resources in a project.
 */
declare class ImageResourceCombo {
  constructor();
  constructor(p0: Member);
  constructor(p0: JavaObject<"java.io.File">);
  setRepresentativeImageMode(p0: boolean): void;
  isRepresentativeImageMode(): boolean;
  setResourceBase(p0: JavaObject<"java.io.File">): void;
  getResourceBase(): JavaObject<"java.io.File">;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_ImageResourceCombo = ImageResourceCombo;

/**
 * Task action that creates a plug-in bundle from the contents of a plug-in task
 * folder. The bundle is written to the project folder using the name stored in
 * the task's `#KEY_BUNDLE_FILE` (`bundle-file`). If this key is not
 * defined, then <tt>bundle.seplugin</tt> is used as a base.
 */
declare class MakeBundle {
  constructor();
  getLabel(): string;
  getDescription(): string;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  /**
   * Task setting that stores the name of the file to use for the bundle.
   */
  static readonly KEY_BUNDLE_FILE: string;
  /**
   * User setting that controls whether root file IDs are touched
   * automatically during the make.
   */
  static readonly KEY_AUTOTOUCH: string;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_MakeBundle = MakeBundle;

/**
 * Task action that automatically lays out a deck of cards.
 */
declare class MakeDeck {
  constructor();
  getLabel(): string;
  getDescription(): string;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_MakeDeck = MakeDeck;

/**
 * A member of a project. This is the base class for objects that that can be
 * part of a project. Members of a project also correspond to files in the file
 * system; the file for a given member can be obtained by calling
 * `#getFile`.
 */
declare class Member {
  /**
   * Creates a new project member with the specified parent, representing the
   * specified file. Project members are not normally created this way, but
   * are instead obtained, directly or indirectly from a `Project`'s
   * `#getChildrenImpl() children`.
   * 
   * <p>
   * Note that this constructor can be used to explicitly create a member that
   * is not actually in a project. This is sometimes useful (for example, to
   * obtain a `MetadataSource` for an arbitrary file), but it will
   * invalidate some parts of the `Member` contract (such as
   * `#getProject()` always returning a non-`null` value).
   */
  constructor(p0: Member, p1: JavaObject<"java.io.File">);
  /**
   * Returns the member that is this member's parent, or `null` if this
   * is the member representing the `Project` (or if it was explicitly
   * created with a `null` parent).
   */
  getParent(): Member;
  /**
   * Returns the `Task` this member belongs to. Returns this member if
   * it is a task or project. If the member is in a project but not in a task
   * folder, the `Project` is returned.
   * 
   * <p>
   * In the event that the member is not actually in a project, returns
   * `null` (this is only possible when a member is explicitly created
   * with a `null` parent).
   */
  getTask(): Task;
  /**
   * Returns the `Project` this member belongs to.
   * 
   * <p>
   * In the event that the member is not actually in a project, returns
   * `null` (this is only possible when a member is explicitly created
   * with a `null` parent).
   */
  getProject(): Project;
  /**
   * Returns the file represented by this project member. The result will
   * never be `null`, although the returned file may not exist if
   * changes have been made to the filesystem that have not yet been detected
   * by the project system.
   */
  getFile(): JavaObject<"java.io.File">;
  /**
   * Returns a <tt>project:</tt> URL that can be used to access this member
   * whenever this project is the main open project. Returns `null` if
   * the file has been deleted.
   */
  getURL(): JavaObject<"java.net.URL">;
  /**
   * Returns the name of this project member. Typically, this is the same as
   * the name of the corresponding file, including any file name extensions.
   */
  getName(): string;
  /**
   * Returns the base file name of this project member. The base file name is
   * the same as the file name, less the file name extension and accompanying
   * dot (if any). For example, the base name of "image.png" is "image".
   */
  getBaseName(): string;
  /**
   * Returns the file name extension of this project member. File name
   * extensions are commonly used to deduce the type of a file. They are the
   * portion of the file's name that falls after a dot character ('.'). For
   * example, if the file name is "image.png", then the returned extension is
   * "png". If the file name has multiple extensions, only the final extension
   * is returned. For example, if the file name is "archive.tar.gz", then this
   * method would return "gz" as the extension. If the file name does not
   * include a dot, then an empty string is returned to indicate that the file
   * name has no extension. Note that this means that the method returns the
   * same extension for files with no extension as it does for files that end
   * in a dot character.
   */
  getExtension(): string;
  /**
   * Returns an icon that is appropriate for this member. This is essentially
   * a cover method for `getMetadataSource().getIcon( this )`.
   */
  getIcon(): JavaObject<"ca.cgjennings.ui.theme.ThemedIcon">;
  /**
   * Returns `true` if this member is a folder rather than a file. (All
   * `Task`s and `Project`s are also folders.)
   */
  isFolder(): boolean;
  /**
   * Returns `true` if this member has children.
   */
  hasChildren(): boolean;
  /**
   * Returns the number of children that this member has (possibly zero).
   */
  getChildCount(): number;
  /**
   * Returns the child member at the specified index. The index must be from 0
   * to `getChildCount()`-1, inclusive.
   */
  getChildAt(p0: number): Member;
  /**
   * Returns the children of this member as an array. Excluded and hidden
   * files will not be listed as children of the member (see
   * `#setExcludedFilePatterns(java.lang.String[])` for more
   * information).
   */
  getChildren(): Member[];
  /**
   * Returns an iterator over this member's children. The returned iterator
   * does not support the remove operation.
   */
  iterator(): JavaObject<"java.util.Iterator">;
  /**
   * Returns the child of this member whose file is equal to the specified
   * file, or `null` if there is no such child. The file must be an
   * immediate child of this child, not simply a descendant.
   */
  findChild(p0: JavaObject<"java.io.File">): Member;
  /**
   * Finds a child of this member by name. Returns `null` if there is no
   * such child. If the specified name contains one or more slashes ('/'),
   * then the find operation will be repeated recursively for each path
   * segment. For example, `findChild( "nested/folder/file.png" )` is
   * equivalent to calling
   * `findChild( "nested" ).findChild( "folder" ).findChild( "file.png" )`,
   * except that if any of the calls returns `null`, the process stops
   * immediately and the method returns `null`.
   */
  findChild(p0: string): Member;
  /**
   * Returns the index at which the specified member can be found as a child
   * of this member. If the specified member is not a child of this member,
   * returns -1.
   */
  getIndex(p0: Member): number;
  /**
   * Renames the file associated with this member. Calling this method is
   * preferable to calling `getFile().renameTo` because this method
   * correctly handles additional details and special cases that the
   * `File` method is unaware of, such as updating any editors
   * displaying the file and informing
   * RenameListeners.
   */
  renameFile(p0: string): void;
  /**
   * Deletes the file associated with this member. <i>If this member is a
   * folder, then any children it may have will also be deleted.</i>
   * Calling this method is preferable to calling `getFile().delete()`
   * because this method correctly handles additional details and special
   * cases that the `File` method is unaware of, such as updating any
   * editors displaying the file and informing
   * RenameListeners.
   */
  deleteFile(): void;
  /**
   * Sets a list of file name patterns that will be ignored by the project
   * system. Any file name that matches one of the specified patterns will be
   * ignored. It will not be returned as one of the children of its parent
   * member and it will not appear in project views. Each pattern in the array
   * is a string (empty or `null` strings in the array will be ignored).
   * The patterns can either specify an exact name to match or they can
   * include wildcards: the * wildcard matches 0 or more characters, while the
   * ? wildcard matches any one character. For example, the pattern "*.gif"
   * would exclude all files ending in ".gif". File patterns are case
   * insensitive: in the previous example, a file named "SAMPLE.GIF" would
   * also be excluded.
   * 
   * <p>
   * <b>Excluded versus Hidden:</b><br>
   * When a member's children are requested, files that are <i>excluded</i>
   * or <i>hidden</i> are not listed. The difference is that excluded files
   * (files that match one of the excluded patterns set with this method) are
   * not considered to be part of the project at all, while hidden files are
   * parts of the project that are not shown to the user. For example, task
   * folders include a configuration file that is hidden so that it does not
   * appear in the project view, but the configuration file is still part of
   * the project (it is required for the project to function correctly!).
   * Files that start with a '.' or that are considered hidden by the
   * operating system (on Windows, files have a "hidden" attribute that can be
   * set hide the file) are also considered hidden by projects.
   * 
   * <p>
   * Most of the time there is no practical difference between hidden or
   * excluded files for plug-in authors. The main exception is that if you are
   * copying project files from one place to another, you should leave out
   * excluded files but copy hidden files. To do this, you could get a list of
   * files from the parent member using `member.getFile().listFiles()`,
   * then skip any files for which `#isFileExcluded(java.io.File)`
   * returns `true`.
   */
  static setExcludedFilePatterns(...p0: string[]): void;
  /**
   * Returns an array containing the file name patterns that will be ignored
   * by the project system.
   */
  static getExcludedFilePatterns(): string[];
  /**
   * Returns `true` if file exclusion patterns have been set and
   * `f` matches one of the patterns.
   */
  static isFileExcluded(p0: JavaObject<"java.io.File">): boolean;
  /**
   * Compares two project members. This method is designed to sort members in
   * the same folder into a nice order for display. It is not intended for
   * general comparison of arbitrary project members.
   */
  compareTo(p0: Member): number;
  /**
   * Returns `true` if and only if the specified object is a project
   * member for the same file as this project member.
   */
  equals(p0: JavaObject<"java.lang.Object">): boolean;
  /**
   * Returns a hash code for this member.
   */
  hashCode(): number;
  /**
   * Returns the project member's base name.
   */
  toString(): string;
  /**
   * Hints to the project that this is a good time to update this node's
   * children to reflect changes to the file system. This method is typically
   * called after creating, deleting, or updating a number of this member's
   * children.
   * 
   * <p>
   * Projects monitor their members for changes. For example, a folder in a
   * project will detect when a new file has been added to it and update its
   * children accordingly. However, there is typically a short delay before
   * such changes will be reflected in the project view. The exact delay is
   * platform dependent, but it is typically between 100-5000&nbsp;ms. This
   * delay allows changes to the project structure to be made in bulk when a
   * large number of files are being updated. Calling this method is suggests
   * two things to the project system: that the contents of this node have
   * been modified, and that now is a good time to resynchronize the project's
   * member tree with the actual files on disk. Thus, calling this method is
   * entirely optional, but it may make the project view appear more
   * responsive.
   * 
   * <p>
   * <b>Note:</b>
   * If you write files to a project folder from a thread other than the event
   * dispatch thread, you can safely update the project from that thread by
   * calling this method. However, it is not safe in general to work with
   * project members from outside of the EDT. Instead, keep a reference to the
   * member that requires updating, and work only with `File` objects
   * within the other thread (except for calling this method).
   */
  synchronize(): void;
  /**
   * Returns `true` if this is an ancestor of `child`.
   */
  isAncestorOf(p0: Member): boolean;
  /**
   * Returns a `MetadataSource` that is appropriate for fetching
   * metadata for a file of the type represented by this member.
   */
  getMetadataSource(): MetadataSource;
  /**
   * Adds a new source of metadata. Sources are always checked in most recent
   * first order. The first source that applies to a given member will be
   * returned as its source. Note, however, that sources can be cached. After
   * adding a new source to a live project, synchronize relevant members to
   * clear any cached sources.
   */
  static registerMetadataSource(p0: MetadataSource): void;
  /**
   * Removes a previously registered source of metadata.
   */
  static unregisterMetadataSource(p0: MetadataSource): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_Member = Member;

/**
 * A task action that loads settings from a settings file into the shared
 * settings or a game's settings. Useful when developing plug-ins that require
 * certain settings to be available, such as DIY component scripts.
 */
declare class MergeSettings {
  constructor();
  getLabel(): string;
  add(p0: number, p1: TaskAction): void;
  ["get"](p0: number): TaskAction;
  iterator(): JavaObject<"java.util.Iterator">;
  size(): number;
  appliesToSelection(p0: Member[]): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_MergeSettings = MergeSettings;

/**
 * A task action that loads strings from a string table into the game or UI
 * language. Useful when developing plug-ins that use localized text.
 */
declare class MergeStrings {
  constructor();
  getLabel(): string;
  add(p0: number, p1: TaskAction): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_MergeStrings = MergeStrings;

/**
 * Used by metadata sources to cache expensive information. A metadata cache can
 * associate any arbitrary object with a project member. The cache monitors file
 * modification times and will not return a cached value if they do not match.
 * The entire cache is cleared when an entry from a different project is added.
 * Cache entries are also cleared when memory runs low to free up space.
 */
declare class MetadataCache {
  /**
   * Creates a new, empty cache.
   */
  constructor();
  /**
   * Returns the cached object for the member, if available and still valid.
   * Otherwise, returns `null`, in which case the cache object should be
   * regenerated and added with `#put`.
   */
  ["get"](p0: Member): JavaObject<"java.lang.Object">;
  /**
   * Associates the specified object with the specified `Member` in the
   * cache.
   */
  put(p0: Member, p1: JavaObject<"java.lang.Object">): void;
  /**
   * Removes any item that may be associated with the specified member from
   * the cache.
   */
  remove(p0: Member): void;
  /**
   * Clears all entries from the cache.
   */
  clear(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_MetadataCache = MetadataCache;

/**
 * An object that can determine metadata for one or more file types. Note that
 * if `#appliesTo` returns `false` for a given member, then the
 * result of passing that member to any other method is undefined.
 * 
 * <p>
 * A typical metadata source is shared between many different members, and may
 * even represent more than one type of file. For this reason, methods that
 * query metadata require you to pass in the specific member for which the data
 * is desired.
 */
declare class MetadataSource {
  constructor();
  /**
   * Returns `true` if this source is intended to provide metadata for a
   * given project member. The base class returns `true` for anything,
   * as it provides the fallback implementation for unspecialized file types.
   */
  appliesTo(p0: Member): boolean;
  /**
   * After locating the correct source for a given member, a specific instance
   * is requested by calling this method. The base class simply returns
   * `this`, which shares the source with all members that it applies
   * to. Subclasses may return an instance that is unique to a particular
   * member. For example, they might supply a unique icon that is a thumbnail
   * version of the member.
   */
  getSpecificInstanceFor(p0: Member): MetadataSource;
  /**
   * Returns a short description of the type of file represented by the
   * specified member.
   */
  getDescription(p0: Member): string;
  /**
   * Return an icon that is appropriate for a particular member. Override this
   * to provide a suitable icon for the file type.
   * 
   * <p>
   * The base implementation provides built-in icons for certain common file
   * types, and otherwise attempts to fetch the system icon for the file type.
   */
  getIcon(p0: Member): JavaObject<"ca.cgjennings.ui.theme.ThemedIcon">;
  /**
   * Publishes metadata to a `PropertyConsumer`. This method may return
   * before all available data has been published and continue to add new data
   * as it becomes available. Once all of the available data has been
   * published, if the consumer is still valid, its
   * `PropertyConsumer#doneAddingProperties()` method will be called.
   * 
   * <p>
   * The base class implementation calls `#fillInMetadataImpl` and then
   * calls the consumer's `PropertyConsumer#doneAddingProperties()`
   * method. This will fill in the member's file type description and basic
   * file-based metadata.
   * 
   * <p>
   * <b>Note:</b> If you want to create a metadata source that adds some
   * properties from another thread (because they take time to provide), use
   * `ThreadedMetadataSource` as your base class.
   */
  fillInMetadata(p0: Member, p1: JavaObject<"ca.cgjennings.apps.arkham.project.MetadataSource.PropertyConsumer">): void;
  /**
   * Returns the metadata that would be generated by `#fillInMetadata`
   * as a `Map`. Unlike `#fillInMetadata`, this method will block:
   * the returned map will include all available metadata. The map's iterator
   * is guaranteed to return keys in the same order as they would have been
   * added in by `fillInMetadata`. Be aware that the keys in this map
   * are the names of the metadata entries, and that these are typically
   * localized. Therefore, the key names will vary depending on the interface
   * locale.
   */
  getMetadata(p0: Member): JavaObject<"java.util.Map">;
  /**
   * Returns a character set encoding for the specified member if it
   * represents a character-based file. If it is not, then this method returns
   * `null`.
   */
  getDefaultCharset(p0: Member): JavaObject<"java.nio.charset.Charset">;
  static readonly ICON_PROJECT: JavaObject<"javax.swing.Icon">;
  static readonly ICON_FOLDER: JavaObject<"javax.swing.Icon">;
  static readonly ICON_FILE: JavaObject<"javax.swing.Icon">;
  static readonly ICON_IMAGE: JavaObject<"javax.swing.Icon">;
  static readonly ICON_VECTOR_IMAGE: JavaObject<"javax.swing.Icon">;
  static readonly ICON_JAVA: JavaObject<"javax.swing.Icon">;
  static readonly ICON_SCRIPT: JavaObject<"javax.swing.Icon">;
  static readonly ICON_AUTOMATION_SCRIPT: JavaObject<"javax.swing.Icon">;
  static readonly ICON_TYPESCRIPT: JavaObject<"javax.swing.Icon">;
  static readonly ICON_SETTINGS: JavaObject<"javax.swing.Icon">;
  static readonly ICON_PROPERTIES: JavaObject<"javax.swing.Icon">;
  static readonly ICON_COLLECTION: JavaObject<"javax.swing.Icon">;
  static readonly ICON_TABLE: JavaObject<"javax.swing.Icon">;
  static readonly ICON_HTML: JavaObject<"javax.swing.Icon">;
  static readonly ICON_MARKDOWN: JavaObject<"javax.swing.Icon">;
  static readonly ICON_STYLE_SHEET: JavaObject<"javax.swing.Icon">;
  static readonly ICON_PLUGIN_ROOT: JavaObject<"javax.swing.Icon">;
  static readonly ICON_CLASS: JavaObject<"javax.swing.Icon">;
  static readonly ICON_BLANK: JavaObject<"javax.swing.Icon">;
  static readonly ICON_COPIES_LIST: JavaObject<"javax.swing.Icon">;
  static readonly ICON_DOCUMENT: JavaObject<"javax.swing.Icon">;
  static readonly ICON_FONT: JavaObject<"javax.swing.Icon">;
  static readonly ICON_EON_DEFAULT: JavaObject<"javax.swing.Icon">;
  static readonly ICON_EON_PLUGIN: JavaObject<"javax.swing.Icon">;
  static readonly ICON_EON_EXTENSION: JavaObject<"javax.swing.Icon">;
  static readonly ICON_EON_THEME: JavaObject<"javax.swing.Icon">;
  static readonly ICON_EON_LIBRARY: JavaObject<"javax.swing.Icon">;
  static readonly ICON_PACKED_BUNDLE: JavaObject<"javax.swing.Icon">;
  static readonly ICON_CLASS_MAP: JavaObject<"javax.swing.Icon">;
  static readonly ICON_CONVERSION_MAP: JavaObject<"javax.swing.Icon">;
  static readonly ICON_SILHOUETTES: JavaObject<"javax.swing.Icon">;
  static readonly ICON_TILE_SET: JavaObject<"javax.swing.Icon">;
  static readonly ICON_CARD_LAYOUT: JavaObject<"javax.swing.Icon">;
  static readonly ICON_DICT_CPL: JavaObject<"javax.swing.Icon">;
  static readonly ICON_DICT_TST: JavaObject<"javax.swing.Icon">;
  static readonly ICON_TEXT_INDEX: JavaObject<"javax.swing.Icon">;
  static readonly ICON_TASK: JavaObject<"javax.swing.Icon">;
  static readonly ICON_TASK_PLUGIN: JavaObject<"javax.swing.Icon">;
  static readonly ICON_TASK_FACTORY: JavaObject<"javax.swing.Icon">;
  static readonly ICON_TASK_EXPBOARD: JavaObject<"javax.swing.Icon">;
  static readonly ICON_TASK_CASEBOOK: JavaObject<"javax.swing.Icon">;
  static readonly ICON_TASK_DECK: JavaObject<"javax.swing.Icon">;
  static readonly ICON_TASK_DOCUMENTATION: JavaObject<"javax.swing.Icon">;
  static readonly ICON_TASK_GROUP: JavaObject<"javax.swing.Icon">;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_MetadataSource = MetadataSource;

/**
 * A `TaskActionTree` that contains commands for creating new files. Look
 * up and extend this action to add new file types to the <b>New</b>
 * menu.
 */
declare class New {
  constructor();
  getLabel(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_New = New;

/**
 * Allows the user to select one of a set of document formats and create a
 * document of that type.
 */
declare class NewDocumentDialog {
  /**
   * Creates new form NewDocumentDialog
   */
  constructor(p0: TaskAction[], p1: Member);
  handleOKAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  handleCancelAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  showDialog(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_NewDocumentDialog = NewDocumentDialog;

/**
 * Dialog that manages the creation of a new project folder.
 */
declare class NewProjectDialog {
  /**
   * Creates new form NewProjectDialog
   */
  constructor(p0: JavaObject<"java.awt.Frame">);
  updateErrorMessage(): void;
  handleOKAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  showDialog(): Project;
  handleCancelAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  /**
   * Returns a default resource ID. The resource ID is a property of a project
   * (with key `Project#KEY_RESOURCE_ID`) that identifies the default
   * name for the subfolder within a plug-in task's resources folder that
   * should be used in order to avoid naming conflicts with other plug-ins.
   * The method returns a default resource ID to use when this value is not
   * available. The new project dialog will set a project's resource ID to
   * this value unless the project type sets its own value.
   */
  static getDefaultResourceID(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_NewProjectDialog = NewProjectDialog;

/**
 * A kind of task that can be added to a project.
 */
declare class NewTaskType {
  constructor();
  /**
   * The standard task type for decks.
   */
  static readonly DECK_TYPE: string;
  /**
   * The standard task type for case books.
   */
  static readonly CASEBOOK_TYPE: string;
  /**
   * The standard task type for component factories.
   */
  static readonly FACTORY_TYPE: string;
  /**
   * The standard task type for documentation folders.
   */
  static readonly DOCUMENTATION_TYPE: string;
  /**
   * The standard task type for expansion boards.
   */
  static readonly EXPANSION_BOARD_TYPE: string;
  /**
   * The standard task type for plug-ins.
   */
  static readonly PLUGIN_TYPE: string;
  /**
   * The standard default task type.
   */
  static readonly GENERIC_TYPE: string;
  /**
   * The task type for task groups.
   */
  static readonly TASK_GROUP_TYPE: string;
  /**
   * The task subtype for scripted factories.
   */
  static readonly FACTORY_SCRIPTED_SUBTYPE: string;
  /**
   * Returns the localized, human-readable name of this task type.
   */
  getLabel(): string;
  /**
   * Returns the localized, human-readable description of this task type as a
   * simple HTML document.
   */
  getDescription(): string;
  /**
   * Returns a string that describes the type of task created by this
   * `NewTaskType`. The default implementation returns
   * <tt>"TASK"</tt>, the generic task type. Returning <tt>"PROJECT"</tt> is
   * illegal, because that type is reserved to identify project folders. The
   * <tt>type</tt> setting of new tasks of this type will be set to the value
   * returned by this method.
   * <p>
   * `TaskAction`s often decide whether or not they can be applied to a
   * given file based on the type and/or subtype of the task folder they
   * belong to.
   * <p>
   * Note that the type identifier returned by this method does not have to be
   * unique.
   */
  getType(): string;
  /**
   * Returns a string that describes the subtype of task created by this
   * `NewTaskType`. This can be `null` to indicate no subtype.
   * (The default implementation returns `null`.) The
   * <tt>subtype</tt> setting of new tasks of this type will be set to the
   * value returned by this method if it is non-`null`.
   */
  getSubtype(): string;
  /**
   * Returns a string that identifies an image resource to be used to locate
   * the icon image for this task type. If `null`, a default icon will
   * be used based on the project type. If this value is non-`null`,
   * then the <tt>icon</tt> setting of new tasks of this type will be set to
   * the returned value. The icon used in the project view can be changed
   * during `#initializeNewTask` by changing the value of this setting.
   */
  getIconResource(): string;
  /**
   * This method is called when this task type is added to a project. By the
   * time this is called, the task folder will already exist and the
   * <tt>type</tt>, <tt>subtype</tt>, and <tt>icon</tt> settings will be
   * filled in using the values returned from this object, if any.
   * 
   * <p>
   * The project view will be synchronized with the task after this method
   * returns, so any new files added to the task folder will be detected
   * immediately.
   * 
   * <p>
   * The default implementation does nothing, which means the user will simply
   * have a new, empty task folder after adding the new task.
   * 
   * <p>
   * This method should return `true` if the initialization is
   * successful. If it returns `false`, or the method throws an
   * exception, then the task folder will be deleted. If an exception was
   * thrown, then a generic error message will be displayed; if the method
   * returns `false` then it is assumed that the method displayed its
   * own, more specific message.
   */
  initializeNewTask(p0: Project, p1: Task): boolean;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * This method is overridden to return the task type's label.
   */
  toString(): string;
  /**
   * Registers a new task type.
   */
  static register(p0: NewTaskType): void;
  /**
   * Unregisters a new task type.
   */
  static unregister(p0: NewTaskType): void;
  /**
   * Returns `true` if a new task type instance is currently registered.
   */
  static isRegistered(p0: NewTaskType): boolean;
  /**
   * Returns an array of the types that are currently registered, sorted by
   * type and then by label.
   */
  static getNewTaskTypes(): NewTaskType[];
}
declare type JavaType_ca_cgjennings_apps_arkham_project_NewTaskType = NewTaskType;

/**
 * A task action that opens project files. How a file is handled when it is
 * opened depends on the user's settings, which may specify rules for various
 * file extensions. The default rule has Strange Eons first check if it knows
 * how to open the file (either via a registered `InternalOpener` or else
 * via a built-in default file handling mechanism). If it does not know how to
 * deal with the file itself, and if the platform supports this capability, the
 * Strange Eons will ask the operating system to open the file if it knows how.
 */
declare class Open {
  constructor();
  getLabel(): string;
  performOnSelection(p0: Member[]): boolean;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  tryDesktopOpen(p0: JavaObject<"java.io.File">): boolean;
  tryDesktopEdit(p0: JavaObject<"java.io.File">): boolean;
  tryDesktopPrint(p0: JavaObject<"java.io.File">): boolean;
  tryInternalOpen(p0: Project, p1: Member, p2: JavaObject<"java.io.File">): boolean;
  /**
   * Runs a command as if for the `OpenRule#CUSTOM_COMMAND` rule. See
   * `#setRuleCommand(java.lang.String, java.lang.String)` for details.
   */
  static runCommand(p0: JavaObject<"java.io.File">, p1: string): boolean;
  /**
   * Splits a command string into tokens by splitting on spaces unless those
   * spaces are enclosed in a quote sequence. See
   * `#setRuleCommand(java.lang.String, java.lang.String)` for details.
   */
  static splitCommand(p0: string): string[];
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
  /**
   * Returns an array of the extensions for which an `OpenRule` has been
   * set.
   */
  static getRuleExtensions(): string[];
  /**
   * Sets the rule used to open files with the given extension. The rule will
   * be applied to all files with the given extension unless a
   * `SpecializedAction` overrides the standard open action. (Note that
   * specializing the open action is not recommended. Instead, if you wish to
   * add custom code to handle opening certain files, you should register an
   * `InternalOpener` with the standard open action.)
   */
  static setOpenRule(p0: string, p1: JavaObject<"ca.cgjennings.apps.arkham.project.Open.OpenRule">): void;
  /**
   * Returns the `OpenRule` that controls handling for files with the
   * given file name extension. If no rule is explicitly set for an extension,
   * the default rule is `OpenRule#INTERNAL_OPEN`.
   */
  static getOpenRule(p0: string): JavaObject<"ca.cgjennings.apps.arkham.project.Open.OpenRule">;
  /**
   * Returns the rule that controls handling files with the given file name
   * extension to its default state.
   */
  static deleteOpenRule(p0: string): void;
  /**
   * Sets the command to execute when opening files with the given file name
   * extension when they use the open rule `OpenRule#CUSTOM_COMMAND`.
   * <p>
   * The escape sequence
   * <tt>%f</tt> will be replaced with the complete path to the file. (The
   * sequence <tt>%%</tt> may be used to insert a plain percent sign.) Command
   * line tokens that contain spaces must be enclosed in double quotes; to
   * include a double quote within such a sequence it must be escaped as
   * <tt>\&quot;</tt>.
   */
  static setRuleCommand(p0: string, p1: string): void;
  /**
   * Returns the command that is executed when opening files with the given
   * file name extension if it uses the open rule
   * `OpenRule#CUSTOM_COMMAND`.
   */
  static getRuleCommand(p0: string): string;
  /**
   * Registers a new internal opener for handling a custom file type.
   */
  static registerOpener(p0: JavaObject<"ca.cgjennings.apps.arkham.project.Open.InternalOpener">): void;
  /**
   * Unregisters a previously registered internal opener for handling a custom
   * file type. Has no effect if the opener is `null` or is not
   * registered.
   */
  static unregisterOpener(p0: JavaObject<"ca.cgjennings.apps.arkham.project.Open.InternalOpener">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_Open = Open;

/**
 * Task action that allows a project's packaging to be converted, switching
 * between folder- and package-based projects.
 */
declare class Packaging {
  constructor();
  getLabel(): string;
  getDescription(): string;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
  appliesToSelection(p0: Member[]): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_Packaging = Packaging;

/**
 * Paste files on clipboard into the selected folder of a project.
 */
declare class Paste {
  constructor();
  getLabel(): string;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  performOnSelection(p0: Member[]): boolean;
  appliesToSelection(p0: Member[]): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_Paste = Paste;

/**
 * Task action that converts a plug-in bundle in a project into a task folder.
 */
declare class PluginImportAction {
  constructor();
  getLabel(): string;
  getDescription(): string;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
  perform(p0: Project, p1: Task, p2: Member): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_PluginImportAction = PluginImportAction;

/**
 * Unpack an existing plug-in into a task folder.
 */
declare class PluginImportTask {
  constructor();
  getLabel(): string;
  getDescription(): string;
  getType(): string;
  initializeNewTask(p0: Project, p1: Task): boolean;
  /**
   * Converts a bundle into a task folder by unpacking the contents of the
   * bundle archive.
   */
  static createTaskFromBundle(p0: TaskGroup, p1: JavaObject<"java.io.File">): Task;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_PluginImportTask = PluginImportTask;

/**
 * Create a new plug-in using an extendable wizard.
 */
declare class PluginTask {
  constructor();
  getLabel(): string;
  getDescription(): string;
  getType(): string;
  initializeNewTask(p0: Project, p1: Task): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_PluginTask = PluginTask;

/**
 * A wizard dialog that is displayed when the user creates a new plug-in task.
 * Plug-in authors can add new kinds of plug-in projects to the dialog by
 * registering a `WizardKit` with this class.
 */
declare class PluginWizardDialog {
  /**
   * Creates a new wizard dialog that will fill in the provided new, empty
   * task. The task may be `null` to assist in testing of new wizard
   * kits.
   */
  constructor(p0: JavaObject<"java.awt.Frame">, p1: Task);
  showDialog(): boolean;
  /**
   * Registers a new kit that can be used to create plug-in tasks.
   */
  static registerWizardKit(p0: JavaObject<"ca.cgjennings.apps.arkham.project.PluginWizardDialog.WizardKit">): void;
  /**
   * Unregisters a kit that was previously registered.
   */
  static unregisterWizardKit(p0: JavaObject<"ca.cgjennings.apps.arkham.project.PluginWizardDialog.WizardKit">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_PluginWizardDialog = PluginWizardDialog;

/**
 * Projects simplify the management of multi-file projects.
 */
declare class Project {
  /**
   * Opens an existing project. If the folder is not a project folder, throws
   * an exception.
   */
  constructor(p0: JavaObject<"java.io.File">);
  /**
   * Opens an existing project, either from a project folder or from a project
   * package file.
   */
  static open(p0: JavaObject<"java.io.File">): Project;
  /**
   * Returns the canonical `ProjectView` associated with this project,
   * or `null` if no view is associated with it.
   */
  getView(): ProjectView;
  getURL(): JavaObject<"java.net.URL">;
  /**
   * Returns the `Member` instance pointed to by file or URL path
   * in a string. This method is a scripting convenience that invokes either
   * the `#findMember(java.io.File)` or `#findMember(java.net.URL)`
   * method as appropriate.
   */
  findMember(p0: string): Member;
  /**
   * Returns the `Member` instance pointed to by a URL. The URL protocol
   * must either be `file:` or `project:`. If the file specified
   * by the URL is not part of the project, `null` is returned.
   */
  findMember(p0: JavaObject<"java.net.URL">): Member;
  /**
   * Returns the `Member` instance that represents a file in a project.
   * If the file is not part of the project, then `null` is returned.
   */
  findMember(p0: JavaObject<"java.io.File">): Member;
  /**
   * Returns `true` if the specified file exists and is a project
   * folder.
   */
  static isProjectFolder(p0: JavaObject<"java.io.File">): boolean;
  /**
   * Returns `true` if the specified file exists and is a packaged
   * project container.
   */
  static isProjectPackage(p0: JavaObject<"java.io.File">): boolean;
  /**
   * Creates a new project folder with the specified project name. The project
   * will be created as a subfolder of `projectFolder`. The returned
   * file can be used to create a `Project` instance for the new project
   * using the `#Project(java.io.File)` constructor.
   */
  static createProject(p0: JavaObject<"java.io.File">, p1: string): JavaObject<"java.io.File">;
  static readonly PROJECT_TASK_TYPE: string;
  /**
   * Returns an icon that is appropriate for this member, in this case the
   * standard icon for projects.
   */
  getIcon(): JavaObject<"ca.cgjennings.ui.theme.ThemedIcon">;
  synchronizeAll(): void;
  /**
   * Writes the contents of this project to a package project ("crate") file.
   * A packaged project is essentially a ZIP archive that uses the file
   * extension `.seproject`. When a packaged project is opened in the
   * application, it will unpack the file to a temporary folder and open that
   * folder as a project. When the project is closed, it will then copy the
   * modified package back to the original package file. If a project was
   * opened from a package file, then `#getPackageFile()` will return a
   * non-`null` value.
   */
  toPackage(p0: JavaObject<"java.io.File">): void;
  /**
   * Unpack a project package file into a project folder. The project folder
   * will be a subfolder of `targetParent`, which must be a folder.
   */
  static unpackage(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">): JavaObject<"java.io.File">;
  /**
   * If this project is stored in a package, returns the package file.
   * Otherwise, returns `null`.
   */
  getPackageFile(): JavaObject<"java.io.File">;
  static readonly KEY_RESOURCE_ID: string;
  /**
   * Closes the project. A project must be closed when no longer needed to
   * make sure that any pending changes get written to the file system. If the
   * project is a packaged type, then closing the project will also update the
   * original package archive to reflect the current state of the project.
   */
  close(): void;
  /**
   * Returns an iterator over all task folders in the project, including the
   * project itself.
   */
  taskIterator(): JavaObject<"java.util.Iterator">;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_Project = Project;

/**
 * A dialog for selecting project file folders, or folders OTHER THAN project
 * file folders.
 */
declare class ProjectFolderDialog {
  /**
   * Creates a new project folder dialog that allows folder selection using
   * the specified mode.
   */
  constructor(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"ca.cgjennings.apps.arkham.project.ProjectFolderDialog.Mode">);
  /**
   * Uses the specified setting key to recall and store the initial selected
   * folder for the dialog. The value of the setting key is used to set the
   * initial folder, and if the user selects a folder then the parent of that
   * folder will be stored in the key.
   */
  useSettingKey(p0: string): void;
  /**
   * Sets the currently selected folder. If the file is `null`, the
   * folder will be set to a platform-dependent default location. If the
   * specified file does not exist or is not a folder, the selection is
   * unchanged.
   */
  setSelectedFolder(p0: JavaObject<"java.io.File">): void;
  /**
   * Returns the currently selected folder.
   */
  getSelectedFolder(): JavaObject<"java.io.File">;
  /**
   * Sets the label text of the button that accepts the selected file and
   * closes the dialog (the "OK" button). If no text is set explicitly, a
   * generic label will be used.
   */
  setAcceptButtonText(p0: string): void;
  /**
   * Returns the label text of the button that accepts the selected file and
   * closes the dialog (the "OK" button).
   */
  getAcceptButtonText(): string;
  /**
   * Sets the initial name to use when the user first creates a new folder. If
   * set to `null`, then the default name is used.
   */
  setSuggestedFolderName(p0: string): void;
  /**
   * Returns the initial name to use when the user first creates a new folder,
   * or `null` if no suggested name has been set.
   */
  getSuggestedFolderName(): string;
  /**
   * Displays the selection dialog and allows the user to select a file. If
   * the user selects a file, the file is returned. If the user cancels the
   * dialog, `null` is returned.
   */
  showDialog(): JavaObject<"java.io.File">;
  static isFolderDialogEnabled(): boolean;
  handleOKAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  handleCancelAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_ProjectFolderDialog = ProjectFolderDialog;

/**
 * Helper methods that are useful when writing `TaskAction`s and other
 * project-related classes and scripts. The file and stream copying methods are
 * threadsafe.
 */
declare class ProjectUtilities {
  /**
   * Simplifies a description of the target of an action. Actions are asked
   * whether they apply to a member, along with its task and project. When a
   * task is selected, the member will be `null`. Likewise, then a
   * project is selected, the task will also be `null`. If a
   * `TaskAction` does not wish to alter its behaviour when applied to
   * these different member types, it can call this method to collapse these
   * three parameters to a single value, the selected member (no matter the
   * type).
   */
  static simplify(p0: Project, p1: Task, p2: Member): Member;
  /**
   * Simplify an array of non-`null` members, if possible, by
   * eliminating duplicates and keeping only the ancestor if an ancestor and a
   * descendent both occur. Given the following members:
   * a merged version would consist of:
   * The order of elements in `members` is maintained in the
   * merged result.
   */
  static merge(p0: Member[]): Member[];
  /**
   * Deletes a file or folder and all of its contents, if possible. Note that
   * if the deletion fails, and the file is a folder, some of the files or
   * folders it contains may have been deleted before the failure occurred.
   * 
   * <p>
   * This method can be used to safely delete both regular files and project
   * files. It will detect whether any file it should delete is a member of
   * the open project, and hand such files off to `Member#deleteFile()`
   * for safe deletion.
   * 
   * <p>
   * Since this method deletes files recursively, the caller should be doubly
   * sure that the specified file is correct. As a precaution, the method will
   * throw an exception if asked to delete the root folder of a file system.
   */
  static deleteAll(p0: JavaObject<"java.io.File">): boolean;
  /**
   * Recursively copy a file or folder into a folder.
   */
  static copyFolder(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">): void;
  /**
   * Copy a file. This is not recursive, and should not be used to copy
   * folders. The file attributes of the source file will also be copied, if
   * possible.
   */
  static copyFile(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">): void;
  /**
   * Moves a file. This is not recursive and should not be used to move
   * folders.
   */
  static moveFile(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">): void;
  /**
   * Check carefully whether two file objects refer to the same file in the
   * file system.
   */
  static sameFile(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">): boolean;
  /**
   * Copy the content of a file to an output stream.
   */
  static copyFile(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.OutputStream">): void;
  /**
   * Copy the content from a file stored in the application resources to a
   * file.
   */
  static copyResourceToFile(p0: string, p1: JavaObject<"java.io.File">): void;
  /**
   * Copy the content of an input stream to an output stream.
   */
  static copyStream(p0: JavaObject<"java.io.InputStream">, p1: JavaObject<"java.io.OutputStream">): void;
  /**
   * Copy the content of an input stream to a file.
   */
  static copyStream(p0: JavaObject<"java.io.InputStream">, p1: JavaObject<"java.io.File">): void;
  /**
   * Return the complete text of a file as a string.
   */
  static getFileText(p0: JavaObject<"java.io.File">, p1: string): string;
  /**
   * Copy the content of a reader to a writer.
   */
  static copyReader(p0: JavaObject<"java.io.Reader">, p1: JavaObject<"java.io.Writer">): void;
  /**
   * Copy the content of a reader to a file using the ISO-8859-15 encoding.
   * {@linkplain #copyReader(java.io.Reader, java.io.File, java.lang.String) Specifying an encoding explicitly is recommended.}
   */
  static copyReader(p0: JavaObject<"java.io.Reader">, p1: JavaObject<"java.io.File">): void;
  /**
   * Copy the content of a reader to a file using a specified encoding.
   */
  static copyReader(p0: JavaObject<"java.io.Reader">, p1: JavaObject<"java.io.File">, p2: string): void;
  /**
   * The encoding used to store settings files.
   */
  static readonly ENC_SETTINGS: string;
  /**
   * The encoding used to store script files (UTF-8).
   */
  static readonly ENC_SCRIPT: string;
  /**
   * The encoding used to store properties (UI text).
   */
  static readonly ENC_UI_PROPERTIES: string;
  /**
   * The UTF-8 encoding.
   */
  static readonly ENC_UTF8: string;
  /**
   * Create a ZIP output stream for writing a plug-in bundle or ZIP archive.
   * In order to be a valid plug-in bundle, a valid <tt>eons-plugin</tt> file
   * must be written into the archive's root folder. If `webSafe` is
   * `false` and the archive contains no `eons-plugin` file, then
   * the result will be a plain ZIP file that can be used to create a portable
   * archive for other purposes.
   */
  static createPluginBundleArchive(p0: JavaObject<"java.io.OutputStream">, p1: boolean): JavaObject<"java.util.zip.ZipOutputStream">;
  /**
   * This is a convenience method that creates a plug-in bundle archive that
   * will be written to a file.
   */
  static createPluginBundleArchive(p0: JavaObject<"java.io.File">, p1: boolean): JavaObject<"java.util.zip.ZipOutputStream">;
  /**
   * Copy one or more files into an archive.
   */
  static copyToArchive(p0: JavaObject<"java.util.zip.ZipOutputStream">, p1: JavaObject<"java.io.File">, p2: string, p3: boolean, p4: boolean, p5: boolean): void;
  /**
   * Returns `true` if the `possibleChild` has `container`
   * as an ancestor. Returns `true` if the two files are equal. If
   * either file is `null`, returns `false`.
   */
  static contains(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">): boolean;
  /**
   * Returns the `preferred` file name if it is not in use, otherwise
   * generates a numbered variant of the name that does not already exist at
   * the time the method is called. A typical use is to create an alternative
   * target file if the target of a copy operation already exists.
   */
  static getAvailableFile(p0: JavaObject<"java.io.File">): JavaObject<"java.io.File">;
  /**
   * Returns a file's extension as a lowercase string. If the file has no
   * extension, an empty string is returned. A file's extension consists of
   * the suffix starting after its final period (<tt>.</tt>) character. Given
   * a file with the name
   * <tt>myPony.pony.Zip</tt>, this method returns <tt>zip</tt> as the file
   * extension. Extensions are a fairly reliable cross-platform mechanism for
   * identifying the content type of a file.
   */
  static getFileExtension(p0: JavaObject<"java.io.File">): string;
  /**
   * Matches a file against a list of file extensions. If the file is not a
   * folder and it's file name matches any of the extensions, then this method
   * returns `true`, otherwise `false`. The list of extensions
   * should be one or more lowercase strings, each of which is a file
   * extension without a '<tt>.</tt>' (e.g., <tt>png</tt>, <tt>eon</tt>,
   * <tt>xml</tt>, etc.). Note that the file does not need to exist in order
   * to be matched by this function, but if it does exist, it must not be a
   * folder.
   */
  static matchExtension(p0: JavaObject<"java.io.File">, ...p1: string[]): boolean;
  static matchExtension(p0: JavaObject<"java.io.File">, p1: string): boolean;
  static matchExtension(p0: Member, ...p1: string[]): boolean;
  static matchExtension(p0: Member, p1: string): boolean;
  /**
   * Returns a new file with the same name and path as `f` except that
   * it will have the extension `newExtension`. If the name did not have
   * an extension previously, a period and the new extension are appended.
   * Otherwise, the last extension in the name is removed and the new
   * extension appended to replace it. If the original file has a parent path,
   * the new file will have the same parent.
   */
  static changeExtension(p0: JavaObject<"java.io.File">, p1: string): JavaObject<"java.io.File">;
  /**
   * Tries to make a file relative to another base file. If this is possible,
   * the relative file is returned. Otherwise, the original file that was to
   * be made relative is returned. If either file is relative, it will be made
   * absolute first (using the current directory).
   */
  static makeFileRelativeTo(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">): JavaObject<"java.io.File">;
  /**
   * Returns a localized string that describes a file size (or other
   * measurement in bytes).
   */
  static formatByteSize(p0: number): string;
  /**
   * Returns the contents of a text file stored in resources as a string, or
   * `null` if there is no such resource.
   */
  static getResourceText(p0: string, p1: string): string;
  /**
   * Returns the contents of a text file stored in resources as a string, or
   * `null` if there is no such resource. The text must be encoded in
   * UTF-8.
   */
  static getResourceText(p0: string): string;
  /**
   * Creates a file that contains the given text in the UTF-8 encoding.
   */
  static writeTextFile(p0: JavaObject<"java.io.File">, p1: string): void;
  /**
   * Creates a file that contains the given text.
   */
  static writeTextFile(p0: JavaObject<"java.io.File">, p1: string, p2: string): void;
  /**
   * Returns the contents of a file as a string.
   */
  static getFileAsString(p0: JavaObject<"java.io.File">, p1: string): string;
  /**
   * Runs a script whose source text is stored in a file. This is a cover for
   * `runScript( script, null, null, null, false )`.
   */
  static runScript(p0: JavaObject<"java.io.File">): JavaObject<"java.lang.Object">;
  /**
   * Runs a script file. This is a cover for
   * `runScript( scriptName, script, null, null, null, false )`.
   */
  static runScript(p0: string, p1: string): JavaObject<"java.lang.Object">;
  /**
   * Runs a script whose source text is stored in a file. The script's return
   * value, if any, is returned by this method. In the script, the variables
   * `project`, `task`, and `member` will be bound to the
   * values passed to this method. The script will be provided with a default
   * `PluginContext` that is not associated with any plug-in.
   */
  static runScript(p0: JavaObject<"java.io.File">, p1: Project, p2: Task, p3: Member, p4: boolean): JavaObject<"java.lang.Object">;
  /**
   * Runs a script whose source text is stored in a string. The script's
   * return value, if any, is returned by this method. In the script, the
   * variables `project`, `task`, and `member` will be bound
   * to the values passed to this method. The script will be provided with a
   * default `PluginContext` that is not associated with any plug-in.
   */
  static runScript(p0: string, p1: string, p2: Project, p3: Task, p4: Member, p5: boolean): JavaObject<"java.lang.Object">;
  /**
   * Executes a shell command on the local system. The first string passed in
   * is the command name, and each subsequent string is an argument to pass to
   * the command. This method will not return until the command completes, and
   * any output from the command will appear in the script console.
   */
  static exec(...p0: string[]): number;
  /**
   * Executes a shell command on the local system. The first string passed in
   * is the command name, and each subsequent string is an argument to pass to
   * the command. Any output from the command will appear in the script
   * console. This method will return immediately; the command will run in the
   * background.
   */
  static execAsync(...p0: string[]): void;
  /**
   * If there is a support editor that is being used to edit this file, and
   * the editor supports the <b>Save</b> command, and the editor has unsaved
   * changes, the editor will be asked to save the file.
   */
  static saveIfBeingEdited(p0: JavaObject<"java.io.File">): void;
  /**
   * Tries to save every open editor that is a member of the current project.
   */
  static saveAllOpenProjectFiles(p0: boolean): void;
  static listMatchingMembers(p0: Member, p1: boolean, ...p2: string[]): JavaObject<"java.util.List">;
  /**
   * A array of extensions that can be passed to `#matchExtension` to
   * match plug-in bundle files.
   */
  static readonly BUNDLE_EXTENSIONS: string[];
  /**
   * A array of extensions that can be passed to `#matchExtension` to
   * match image files.
   */
  static readonly IMAGE_EXTENSIONS: string[];
}
declare type JavaType_ca_cgjennings_apps_arkham_project_ProjectUtilities = ProjectUtilities;

/**
 * A view that displays the open project.
 */
declare class ProjectView {
  /**
   * The property name of a property change event that is fired when this view
   * is about to close. To listen for the active project being closed, rather
   * than a specific view, register a `ProjectEventListener` with the
   * application window instead.
   */
  static readonly VIEW_CLOSING_PROPERTY: string;
  /**
   * Creates a new project view.
   */
  constructor();
  setFindInProjectsVisible(p0: boolean): void;
  setProject(p0: Project): void;
  getProject(): Project;
  /**
   * Updates the visual representation of the specified member.
   */
  repaint(p0: Member): void;
  /**
   * Scrolls the view, if required, so that the specified member is visible.
   */
  ensureVisible(p0: Member): void;
  /**
   * Selects the specified member in the project view.
   */
  select(p0: Member): void;
  /**
   * Selects the specified member in the project view without clearing the
   * current selection.
   */
  addToSelection(p0: Member): void;
  /**
   * Clears the current project member selection.
   */
  clearSelection(): void;
  /**
   * Returns an array of the currently selected members. If no members are
   * selected, an empty array is returned.
   */
  getSelectedMembers(): Member[];
  /**
   * Adds a new selection listener that will be notified when then project
   * selection changes.
   */
  addSelectionListener(p0: JavaObject<"ca.cgjennings.apps.arkham.project.ProjectView.SelectionListener">): void;
  /**
   * Removes a previously registered selection listener.
   */
  removeSelectionListener(p0: JavaObject<"ca.cgjennings.apps.arkham.project.ProjectView.SelectionListener">): void;
  /**
   * If the specified member is a folder, task, or project with children, the
   * member's visual representation will be expanded to make those children
   * visible.
   */
  expandFolder(p0: Member): void;
  /**
   * If the specified member is a folder, task, or project with children, the
   * member's visual representation will be collapsed to make those children
   * invisible.
   * 
   * <p>
   * If the view displays project members as a tree with nodes that can be
   * opened and closed to display or hide their contents, then this method
   * closes the tree node that represents the member. Other possible view
   * implementations might use a different representation for tree nodes, in
   * which case this method will have a different visual interpretation or may
   * even have no effect at all.
   */
  collapseFolder(p0: Member): void;
  /**
   * Returns `true` if the specified member is a folder, task, or
   * project with children, and the member's visual representation is
   * currently collapsed.
   */
  isFolderCollpased(p0: Member): boolean;
  /**
   * Collapses the specified folder and all of its children.
   */
  collapseAll(p0: Member): void;
  /**
   * Expands the specified folder and all of its children.
   */
  expandAll(p0: Member): void;
  /**
   * Copies the currently selected members to the clipboard as a file
   * selection.
   */
  copy(): void;
  /**
   * Cuts the currently selected members to the clipboard as a file selection.
   * Note that the members are not deleted immediately, but will only be
   * deleted if the clipboard contents are pasted. On some platforms, cut will
   * only work delete the original files when they are pasted within the
   * application; otherwise they will be copied instead.
   */
  cut(): void;
  /**
   * Pastes the current clipboard contents into the selected project member,
   * is possible. The following clipboard data types can be pasted into a
   * project:
   * <dl>
   * <dt>files</dt>
   * <dd>The appropriate file is copied into the destination folder.</dd>
   * <dt>images</dt>
   * <dd>The image will be written into a new <tt>.png</tt> image file. Be
   * aware that some operating systems (notably Windows) do not include
   * transparency information (the alpha channel) for images on the clipboard.
   * Typically this means that if the copied image has transparency it will be
   * placed on the clipboard as if drawn over a solid black background).</dd>
   * <dt>URLs (as copied text)</dt>
   * <dd>If the text on the clipboard appears to be a URL, then the contents
   * of the URL will be downloaded and written to a new file in the
   * folder.</dd>
   * </dl>
   */
  paste(): void;
  /**
   * Place a window near the (inferred) locus of attention in the project
   * view. This would be used, for example, to open a small editor or dialog
   * box in response to the user selecting a command in the project view. This
   * is a convenince for `moveToLocusOfAttention( w, 0 )`.
   */
  moveToLocusOfAttention(p0: JavaObject<"java.awt.Window">): void;
  /**
   * Place a window near the (inferred) locus of attention in the project
   * view. This would be used, for example, to open a small editor or dialog
   * box in response to the user selecting a command in the project view.
   */
  moveToLocusOfAttention(p0: JavaObject<"java.awt.Window">, p1: number): void;
  /**
   * Sets an accelerator used by this view for a `TaskAction`. If
   * `command` is true, then a key stroke should represent a plain key
   * (such as "F1"); a modifier key prefix will be added automatically based
   * on the platform.
   */
  setAccelerator(p0: TaskAction, p1: string, p2: boolean): void;
  /**
   * Releases resources held by this view. Failure to call this when closing a
   * project could result in a resource leak. After calling this method, this
   * view should not be added to a container or otherwise made visible.
   */
  dispose(): void;
  /**
   * Registers a new custom view tab to be displayed in project views.
   */
  static registerViewTab(p0: ViewTab): void;
  /**
   * Unregisters a previously registered custom view tab.
   */
  static unregisterViewTab(p0: ViewTab): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_ProjectView = ProjectView;

/**
 * Task action that prepares a bundle for publication in a catalogue by creating
 * an equivalent <i>published bundle</i>. Published bundles are a highly
 * compressed network transport format used by the catalogue system to reduce
 * network use when installing plug-ins from a catalogue server.
 */
declare class PublishBundle {
  constructor();
  getLabel(): string;
  getDescription(): string;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  /**
   * Converts a bundle to published format and returns a `Listing`
   * containing any catalog information specified by the bundle's root file.
   */
  static publish(p0: JavaObject<"java.io.File">, p1: number): JavaObject<"ca.cgjennings.apps.arkham.plugins.catalog.Listing">;
  /**
   * Converts a bundle to published format and returns a `Listing`
   * containing any catalog information specified by the bundle's root file.
   * If publication fails, an error is displayed to the user and the method
   * returns `null`. The caller can specify a compression method to use
   * for the bundle; if this is `null`, then both BZIP2 and LZMA
   * compression will be tested and the one which yields the smallest
   * published bundle size will be used.
   */
  static publish(p0: JavaObject<"java.io.File">, p1: JavaObject<"ca.cgjennings.apps.arkham.plugins.catalog.PluginBundlePublisher.CompressionMethod">): JavaObject<"ca.cgjennings.apps.arkham.plugins.catalog.Listing">;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_PublishBundle = PublishBundle;

/**
 * Project action that rasterizes vector images (creating bitmapped versions of
 * the image).
 */
declare class RasterizeImage {
  constructor();
  getLabel(): string;
  getDescription(): string;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  appliesToSelection(p0: Member[]): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_RasterizeImage = RasterizeImage;

/**
 * Task action for renaming project files. Also allows you to register listeners
 * that will be notified when files are renamed (through the project system).
 */
declare class Rename {
  constructor();
  getLabel(): string;
  appliesToSelection(p0: Member[]): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  /**
   * Renames a member.
   */
  static rename(p0: Member, p1: string): JavaObject<"java.io.File">;
  /**
   * Rename a file in the project as if using this action, but without
   * displaying a dialog. This is the recommended way to rename a project
   * member, as it handles a number of special cases.
   * <p>
   * Note that renaming a file should not be used to move a file to a
   * different folder. In other words, the parent of the new file should be
   * the same as the parent of the original file.
   */
  static rename(p0: Member, p1: JavaObject<"java.io.File">, p2: string): JavaObject<"java.io.File">;
  /**
   * Adds a new listener for file rename events. All instances of the rename
   * action share a common listener list (there is normally only one
   * instance). This makes it easier to register a listener because the rename
   * action does not need to be looked up.
   */
  static addRenameListener(p0: JavaObject<"ca.cgjennings.apps.arkham.project.Rename.RenameListener">): void;
  /**
   * Removes a rename event listener. The listener will no longer receive
   * rename events when a project file is renamed.
   */
  static removeRenameListener(p0: JavaObject<"ca.cgjennings.apps.arkham.project.Rename.RenameListener">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_Rename = Rename;

/**
 * An basic interactive editor for <tt>eons-plugin</tt> files. It recursively
 * scans for candidate script files and displays them in a pickable list. It
 * generates a valid root file from the selected files, retaining comments at
 * the top of the file (if any). An alternate view allows the user to edit the
 * code directly.
 */
declare class RootEditor {
  /**
   * Shows the root editor for a plug-in root file. If an editor for this root
   * is already open, then that window will gain focus. Otherwise, a new root
   * window will be created.
   */
  static showRootEditor(p0: Member, p1: number): RootEditor;
  dispose(): void;
  handleOKAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  handleCancelAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  /**
   * If this setting key is set to `true`, the editor won't
   * automatically generate a catalogue ID when you open a root file that
   * doesn't have one.
   */
  static readonly KEY_NO_AUTOMATIC_ID: string;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_RootEditor = RootEditor;

/**
 * Task action that runs or debugs a selected script. Action to run or debug a
 * script.
 */
declare class Run {
  /**
   * Creates a new run or debug action, depending on the specified parameter.
   */
  constructor(p0: boolean);
  getLabel(): string;
  getDescription(): string;
  getActionName(): string;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  /**
   * Run a script file as if using this action. The variables `project`,
   * `task`, and `member` are passed to the script but may be
   * `null` if the script does not rely on them. If the script is
   * currently being edited by the application, any unsaved changes will be
   * saved before running.
   */
  runFile(p0: JavaObject<"java.io.File">, p1: Project, p2: Task, p3: Member): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_Run = Run;

/**
 * Task action that runs the make script associated with a scripted factory.
 */
declare class ScriptedFactoryBuild {
  constructor();
  getLabel(): string;
  getDescription(): string;
  getActionName(): string;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_ScriptedFactoryBuild = ScriptedFactoryBuild;

/**
 * Performs a multi-threaded search of a file tree and informs a listener of the
 * results.
 */
declare class Searcher {
  /**
   * Begins a new search in the background, passing matches to the specified
   * receiver.
   */
  constructor(p0: Member, p1: JavaObject<"java.util.regex.Pattern">, p2: JavaObject<"ca.cgjennings.apps.arkham.project.Searcher.ResultReceiver">);
  /**
   * Returns the number of files that have been scanned so far.
   */
  getFilesSearched(): number;
  /**
   * Cancels the search before it completes.
   */
  cancel(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_Searcher = Searcher;

/**
 * Task action that shows the contents of a folder using the desktop shell.
 */
declare class ShowFolder {
  constructor();
  getLabel(): string;
  getDescription(): string;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  appliesToSelection(p0: Member[]): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_ShowFolder = ShowFolder;

/**
 * A superclass for actions that specialize one of the built-in actions by
 * modifying their behaviour. The same action can be specialized multiple times.
 * As long as each instance is well-behaved and passes all calls that they don't
 * care about on to `superAction`, multiple specializations can only
 * interfere with each other if there is overlap between the cases they
 * specialize. When two or more actions specialize the same case (such as files
 * with a certain extension), only the last one registered takes effect.
 */
declare class SpecializedAction {
  /**
   * Creates a specialized action that is initially uninstalled. Specialized
   * actions must be installed onto an existing action. The result of trying
   * to use this action before it is installed are undefined.
   */
  constructor();
  /**
   * Use this instance to specialize an already registered action.
   */
  constructor(p0: TaskAction);
  /**
   * Use this instance to specialize an already registered action by name.
   */
  constructor(p0: string);
  /**
   * Installs this specialized action as a specialized version of the action
   * with the given name.
   */
  install(p0: string): void;
  /**
   * Installs this specialized action as a specialization of the specified
   * action. Note that this action can only be installed once: to reinstall a
   * specialized action after uninstallation, create a new instance of the
   * specialized action.
   */
  install(p0: TaskAction): void;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * This implementation returns the same name as that of the original action.
   */
  getActionName(): string;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * This implementation returns the result of calling this method on the
   * original action.
   */
  getLabel(): string;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * This implementation returns the result of calling this method on the
   * original action.
   */
  performOnSelection(p0: Member[]): boolean;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * This implementation returns the result of calling this method on the
   * original action.
   */
  perform(p0: Project, p1: Task, p2: Member): boolean;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * This implementation returns the result of calling this method on the
   * original action.
   */
  appliesToSelection(p0: Member[]): boolean;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * This implementation returns the result of calling this method on the
   * original action.
   */
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
  /**
   * Returns the action that this action specializes.
   */
  getSuperAction(): TaskAction;
  /**
   * Returns the topmost super action in the chain of specialized actions.
   * This is similar to `#getSuperAction()`, except that if an action
   * has been specialized multiple times, this method will return the
   * original, unspecialized action at the top of the specialization chain.
   */
  getRootAction(): TaskAction;
  /**
   * Removes this action from the specialization chain of the root action.
   */
  uninstall(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_SpecializedAction = SpecializedAction;

/**
 * A task is kind of subproject within a project; the type of a task determines
 * the kinds of actions that may be performed within it.
 */
declare class Task {
  /**
   * Creates a task that represents a task already stored on disk.
   */
  constructor(p0: TaskGroup, p1: JavaObject<"java.io.File">);
  static isTaskFolder(p0: JavaObject<"java.io.File">): boolean;
  getSettings(): JavaObject<"resources.Settings">;
  /**
   * Creates a new, empty task. If this succeeds, then the task can be opened
   * using the returned file. This is a low-level method that creates the
   * basic file structure for a task. To add a new task to a project, see
   * java.lang.String).
   */
  static createTask(p0: JavaObject<"java.io.File">, p1: string, p2: string): JavaObject<"java.io.File">;
  writeTaskSettings(): void;
  readTaskSettings(): void;
  static readonly KEY_TYPE: string;
  static readonly KEY_SUBTYPE: string;
  static readonly KEY_ICON: string;
  /**
   * Add the resource path to a new custom task icon that can be selected by
   * the user using `ChangeIcon`.
   */
  static registerCustomIcon(p0: string): void;
  /**
   * Remove the resource path to a new custom task icon that can be selected
   * by the user using `ChangeIcon`.
   */
  static unregisterCustomIcon(p0: string): void;
  /**
   * Returns an array of all registered custom icons.
   */
  static getCustomIcons(): string[];
}
declare type JavaType_ca_cgjennings_apps_arkham_project_Task = Task;

/**
 * An action that can be performed on a member of project.
 */
declare class TaskAction {
  constructor();
  /**
   * Returns the human-readable name of this action.
   */
  getLabel(): string;
  /**
   * Returns a unique internal name for this action. Actions can be looked up
   * by this name. The default implementation returns the class name,
   * converted to lowercase.
   */
  getActionName(): string;
  /**
   * Returns an icon for this action, or `null` if the action should not
   * be associated with an icon.
   */
  getIcon(): JavaObject<"javax.swing.Icon">;
  /**
   * Returns a longer description of the action, suitable for use as a tool
   * tip.
   */
  getDescription(): string;
  toString(): string;
  /**
   * Perform this action on a member of a project, a project or a task. If the
   * project itself is the target, `task` and `member` will be
   * `null`. If a task is the target, then `member` will be null.
   * If an error occurs while executing the task, then it is the action's
   * responsibility to inform the user. This method can return `false`
   * to indicate that if the action is being applied to multiple members, it
   * should stop immediately rather than continue to the next member.
   */
  perform(p0: Project, p1: Task, p2: Member): boolean;
  /**
   * Returns `true` if this action can be performed on the specified
   * member of a project, project or a task. If the project itself is the
   * target, `task` and `member` will be `null`. If a task
   * is the target, then `member` will be null. If an error occurs while
   * executing the task, then it is the action's responsibility to inform the
   * user. This method can return `false` to indicate that if the action
   * is being applied to multiple members, it should stop immediately rather
   * than continue to the next member.
   */
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
  /**
   * Returns `true` if this action is applicable to any of the specified
   * `Member`s. By overriding this, you can modify whether an action is
   * listed depending on which other members are selected. For example, you
   * could create a command that can only be applied to a singleton selection
   * by checking the length of `members` and returning `false` if
   * it is not 1, and otherwise calling the super implementation.
   */
  appliesToSelection(p0: Member[]): boolean;
  /**
   * Applies this action to all of the specified project members. By
   * overriding this, you can modify what happens when the user tries to
   * initiate this action. For example, you could add a verification dialog
   * and call the super implementation only if the user verifies the action.
   */
  performOnSelection(p0: Member[]): boolean;
  /**
   * Recursively apply a task action to all of the children of a member that
   * that action applies to. The application is depth first---an action that
   * would lead to deleting a tree can succeed because the children would be
   * deleted first.
   */
  applyToChildren(p0: Project, p1: Task, p2: Member): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_TaskAction = TaskAction;

/**
 * An abstract `TaskAction` for actions that contain one or more child
 * actions. The action is applicable if any of the children are applicable. A
 * `TaskActionTree` is never performed, but it's children can be. Adding a
 * `null` value as a child indicates logical separation between two groups
 * of children. This may be manifested, for example, as a separator in a command
 * menu.
 */
declare class TaskActionTree {
  constructor();
  perform(p0: Project, p1: Task, p2: Member): boolean;
  appliesToSelection(p0: Member[]): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
  add(p0: TaskAction): void;
  add(p0: number, p1: TaskAction): void;
  /**
   * Returns the index at which to
   * `#add(int, ca.cgjennings.apps.arkham.project.TaskAction)` an action
   * in order to place it at the start or end of the numbered section. A new
   * section begins whenever a `null` action (separator) appears in the
   * list of actions; the first section (before any separator) is numbered 0.
   * If the specified section number is higher than the actual number of
   * sections, the returned index will append actions to the end of the list.
   */
  getSectionIndex(p0: number, p1: boolean): number;
  remove(p0: number): TaskAction;
  remove(p0: TaskAction): TaskAction;
  ["get"](p0: number): TaskAction;
  size(): number;
  indexOf(p0: TaskAction): number;
  findActionByName(p0: string): TaskAction;
  iterator(): JavaObject<"java.util.Iterator">;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_TaskActionTree = TaskActionTree;

/**
 * A `TaskGoup` is a task folder that is allowed to contain other
 * `Task`s. Moving a task folder into a task that is not a task group will
 * cause the moved task to lose its task status and become a plain file.
 */
declare class TaskGroup {
  constructor(p0: TaskGroup, p1: JavaObject<"java.io.File">);
  /**
   * Create a new task in a project using a `NewTaskType` as a template.
   * The new task is returned. If the task folder cannot be created or is only
   * partially created, but cannot be completed to to point of initializing
   * it, then it will be removed. If initialization begins but is not
   * completed, it will be left in place.
   */
  addNewTask(p0: NewTaskType, p1: string): Task;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_TaskGroup = TaskGroup;

/**
 * A task action that starts a separate copy of the application in order to test
 * a plug-in bundle.
 */
declare class TestBundle {
  constructor();
  getLabel(): string;
  getDescription(): string;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  appliesToSelection(p0: Member[]): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_TestBundle = TestBundle;

/**
 * This task action applies to `.properties` files that are not in the
 * default language (that is, they have at least one underscore `_` in the
 * file name, e.g., `X_en.properties`).
 */
declare class Translate {
  constructor();
  getLabel(): string;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
  perform(p0: Project, p1: Task, p2: Member): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_Translate = Translate;

/**
 * A task action that displays files in a preview window. This is the default
 * action for files that can be viewed but not edited within Strange Eons, such
 * as image and font files.
 */
declare class View {
  constructor();
  getLabel(): string;
  getDescription(): string;
  performOnSelection(p0: Member[]): boolean;
  tryInternalView(p0: Project, p1: Member, p2: JavaObject<"java.io.File">): boolean;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_View = View;

/**
 * An interface implemented by classes that can add a tab to the project
 * information area displayed at the bottom of `ProjectView`s. New view
 * tab types are registered using `ProjectView#registerViewTab`.
 */
declare interface ViewTab {
  /**
   * Returns the label that will be used for tabs of this type.
   */
  getLabel(): string;
  /**
   * Returns a unique identifier for this view tab.
   */
  getViewTabName(): string;
  /**
   * Returns a component that will display the content of this tab. If this
   * method returns `null`, then nothing will be added to the view for
   * this project.
   */
  createViewForProject(p0: ProjectView, p1: Project): JavaObject<"java.awt.Component">;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_ViewTab = ViewTab;

/**
 * A task action that displays a window in order to simulate a printed deck of
 * cards. A virtual deck can be used to play test a deck without printing.
 */
declare class VirtualDeck {
  constructor();
  getLabel(): string;
  getDescription(): string;
  perform(p0: Project, p1: Task, p2: Member): boolean;
  appliesTo(p0: Project, p1: Task, p2: Member): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_project_VirtualDeck = VirtualDeck;

