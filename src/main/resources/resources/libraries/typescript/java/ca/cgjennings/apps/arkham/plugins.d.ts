// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * An installed plug-in bridges the gap between a plug-in bundle and the
 * plug-ins that it contains. It is not the plug-in itself, but it creates and
 * manages instances of the plug-in on demand. This is an abstract base class
 * for the two basic types of plug-in in Strange Eons: extensions and "regular"
 * plug-ins (which encompasses both the `INJECTED` and `ACTIVATED`
 * plug-in types). These two types are similar except that extensions can only
 * be started once (during startup), while regular plug-ins are stopped and
 * started on demand.
 */
declare class AbstractInstalledPlugin {
  /**
   * Returns the plug-in description. If necessary, a new instance of the
   * plug-in will be created temporarily in order to get this information.
   */
  getDescription(): string;
  /**
   * Returns an icon for the plug-in. If the plug-in has a representative
   * image, an icon is returned based on that image. Otherwise, a generic icon
   * is returned based on the type of plug-in bundle.
   */
  getIcon(): JavaObject<"ca.cgjennings.ui.theme.ThemedIcon">;
  /**
   * Returns the name of the plug-in. If necessary, a new instance of the
   * plug-in will be created temporarily in order to get this information.
   */
  getName(): string;
  /**
   * Returns the plug-in instance managed by this InstalledPlugin, or
   * `null` if no instance currently exists. To create an instance, call
   * `#startPlugin()`.
   */
  getPlugin(): Plugin;
  /**
   * Returns the class or script identifier, in normalized form, that this
   * plug-in represents.
   */
  getPluginClass(): string;
  /**
   * Returns the type of the plug-in. If necessary, a new instance of the
   * plug-in will be created temporarily in order to get this information.
   */
  getPluginType(): number;
  /**
   * Returns a prefix that can be used to define a private namespace for the
   * plug-in when accessing settings. The same prefix will be used by the
   * plug-in context.
   */
  getSettingPrefix(): string;
  /**
   * Returns the plug-in's internal version. This is separate from the version
   * information in the catalog ID. If necessary, a new instance of the
   * plug-in will be created temporarily in order to get this information.
   */
  getVersion(): number;
  /**
   * Returns `true` if the plug-in represented by this object is
   * currently started.
   */
  isStarted(): boolean;
  /**
   * Instantiates and initializes the plug-in represented by this
   * InstalledPlugin. If an instance already exists, that instance is returned
   * as if by `#getPlugin()`.
   */
  startPlugin(): Plugin;
  /**
   * Shuts down the plug-in instance, if any. After this call returns,
   * `#getPlugin()` will return `null` unless the plug-in is
   * started again.
   */
  stopPlugin(): void;
  /**
   * Returns `true` if the two installed plug-ins are equal. Two
   * installed plug-ins are equal if they have the same class identifier.
   */
  equals(p0: JavaObject<"java.lang.Object">): boolean;
  /**
   * Returns a hash code based on the plug-in's class identifier, for
   * consistency with `#equals(java.lang.Object)`.
   */
  hashCode(): number;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_AbstractInstalledPlugin = AbstractInstalledPlugin;

/**
 * Simplifies writing a plug-in by providing default implementations of all
 * methods. Subclasses will typically override at least `#getPluginName()`,
 * `#getPluginDescription()`, and
 * `#showPlugin(ca.cgjennings.apps.arkham.plugins.PluginContext, boolean)`.
 */
declare class AbstractPlugin {
  constructor();
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * The abstract implementation returns `true`.
   */
  initializePlugin(p0: PluginContext): boolean;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * The abstract implementation does nothing.
   */
  unloadPlugin(): void;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * The abstract implementation returns the name of the class, with spaces
   * inserted between character pairs whenever a lower case letter is followed
   * by an upper case letter. For example:
   */
  getPluginName(): string;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * The abstract implementation returns `null`.
   */
  getPluginDescription(): string;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * The abstract implementation returns `1`.
   */
  getPluginVersion(): number;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * The abstract implementation returns `Plugin#ACTIVATED`.
   */
  getPluginType(): number;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * The abstract implementation does nothing.
   */
  showPlugin(p0: PluginContext, p1: boolean): void;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * The abstract implementation returns `false`.
   */
  isPluginShowing(): boolean;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * The abstract implementation returns `true`.
   */
  isPluginUsable(): boolean;
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>The abstract base class looks for an image in the same package and with
   * the same base file name as the class file.
   */
  getPluginIcon(): JavaObject<"ca.cgjennings.ui.theme.ThemedIcon">;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * The abstract implementation returns `null`.
   */
  getDefaultAcceleratorKey(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_AbstractPlugin = AbstractPlugin;

/**
 * The bundle installer is responsible for discovering, installing, and
 * uninstalling plug-in bundles, as well as linking them to the application at
 * runtime. Plug-in bundles are JAR-like archives that contain the code and
 * resources required by a plug-in. The following kinds of bundles are
 * recognized; each type is identified by a different file extension:
 * 
 * <table border=0>
 * <caption>Bundle types</caption>
 * <tr><th>Type     <th>Extension          <th>Description</tr>
 * <tr><td>Library  <td><tt>.selibrary</tt><td>Resources and code used by other
 * plug-ins</tr>
 * <tr><td>Theme    <td><tt>.setheme</tt>  <td>A user interface theme (compiled code
 * only)</tr>
 * <tr><td>Extension<td><tt>.seext</tt>    <td>Extension plug-ins that are loaded
 * during startup</tr>
 * <tr><td>Plug-in  <td><tt>.seplugin</tt> <td>Regular (activated or injected)
 * plug-ins</tr>
 * </table>
 * 
 * <p>
 * <b>Note:</b> Some plug-in files may have an additional extension,
 * <tt>.pbz</tt>. These are plug-in bundles that have been <i>published</i> to
 * prepare them for inclusion in the plug-in catalog. They cannot be installed
 * as-is, but must first be unpacked into the standard format. See
 * `PluginBundlePublisher`.
 * 
 * <p>
 * Plug-in loading happens primarily in three stages: discovery, linking, and
 * instantiation. During discovery, the plug-in folder is scanned for plug-in
 * bundle files of a particular type. After checking each bundle for validity,
 * and converting the bundle to `FORMAT_PLAIN` if required (see
 * `PluginBundle`), the bundle's `PluginRoot` is obtained and the
 * bundle is linked to the application. For library bundles, information about
 * the bundle is obtained from the root file and an `InstalledLibrary` is
 * created. For other bundles, information is obtained both from the root file
 * and from the theme or plug-in that the bundle contains. This is done by
 * instantiating the plug-in in information probe mode (see
 * `PluginContext#isInformationProbe`). Using this information, an
 * `InstalledPlugin` or `InstalledTheme` is created. (An
 * `InstalledPlugin` is not the plug-in itself, but it can be used to
 * create an instance of the plug-in.) Extensions are discovered, linked, and
 * instantiated all at once during application startup. Other plug-ins are
 * discovered and linked during start-up, but are started later (see
 * `ca.cgjennings.apps.arkham.StrangeEons#loadPlugins()`).
 */
declare class BundleInstaller {
  /**
   * The folder where plug-ins are installed.
   */
  static readonly PLUGIN_FOLDER: JavaObject<"java.io.File">;
  /**
   * A user settings key that points to an additional folder to search for
   * plug-ins.
   */
  static readonly USER_PLUGIN_FOLDER_KEY: string;
  /**
   * The file extension used by extension plug-in bundles (.seext)
   */
  static readonly EXTENSION_FILE_EXT: string;
  /**
   * The file extension used by plug-in bundles (.seplugin)
   */
  static readonly PLUGIN_FILE_EXT: string;
  /**
   * The file extension used by theme plug-in bundles (.setheme)
   */
  static readonly THEME_FILE_EXT: string;
  /**
   * The file extension used by library bundles (.selibrary)
   */
  static readonly LIBRARY_FILE_EXT: string;
  /**
   * The file extension used to by a bundle that will update an existing
   * bundle at next application start (.autoupdate)
   */
  static readonly UPDATE_FILE_EXT: string;
  /**
   * Sets one or more special bundles to be loaded as if they were in a
   * plug-in folder. This is normally set by starting the application with the
   * <tt>--plugintest</tt> option.
   */
  static setTestBundles(p0: JavaObject<"java.io.File">[]): void;
  /**
   * Returns a new array containing all of the registered test bundles, or an
   * empty array if there are no test bundles.
   */
  static getTestBundles(): JavaObject<"java.io.File">[];
  /**
   * Returns true if and only if the app is running in plug-in test mode.
   */
  static hasTestBundles(): boolean;
  /**
   * Returns a file representing the location of the main application's
   * <tt>.selibrary</tt> file or base class directory. The location can be
   * decoded if the application is unpacked to the local file system or if it
   * is stored in a plain plug-in bundle. If not, then an
   * `AssertionError` will be thrown.
   */
  static getApplicationLibrary(): JavaObject<"java.io.File">;
  /**
   * Applies pending bundle updates by copying .autoupdate bundles over their
   * old versions. This is called once during application start, before any
   * bundles are installed.
   */
  static applyPendingBundleUpdates(): void;
  /**
   * Searches for plug-in bundles (`.seplugin` files) in the plug-in
   * folders. Newly discovered plug-ins are linked to the application and
   * added to a
   * {@linkplain #getInstalledPlugins() list of installed plug-ins}, but they
   * are not started immediately. This is because regular plug-ins can be
   * reloaded while the application is running, a process which is
   * {@linkplain StrangeEons#loadPlugins() coordinated by the application}.
   */
  static loadPluginBundles(): void;
  /**
   * Returns an array of the installed plug-ins (from .seplugin bundles and
   * system plug-ins).
   */
  static getInstalledPlugins(): InstalledPlugin[];
  /**
   * Searches for library bundles (`.selibrary` files) in the plug-in
   * folders, and attempts to link the application to any libraries that it
   * finds. This method is not normally called by user code. To install a
   * library bundle, call `#installPluginBundle(java.io.File)`.
   */
  static loadLibraryBundles(): void;
  /**
   * Returns an array of the available `InstalledLibrary` objects
   * representing libraries loaded by the plug-in system.
   */
  static getInstalledLibraries(): InstalledLibrary[];
  /**
   * Searches for theme bundles (`.setheme` files) in the plug-in
   * folders, installing any themes that it finds.
   */
  static loadThemeBundles(): void;
  /**
   * Returns an array of the available `InstalledTheme`s.
   */
  static getInstalledThemes(): InstalledTheme[];
  /**
   * Returns the `InstalledTheme` whose `Theme` class has the name
   * className, or `null` if no such theme is available.
   */
  static getInstalledThemeForClassName(p0: string): InstalledTheme;
  /**
   * Searches for extension bundles (`.seext` files) in the plug-in
   * folders and attempts to start extension plug-ins that it finds. This is
   * called during application startup. It should never be called by user
   * code.
   */
  static loadExtensionBundles(p0: JavaObject<"ca.cgjennings.algo.ProgressListener">): void;
  /**
   * Returns an immutable set containing the UUIDs of bundles that failed to
   * start.
   */
  static getFailedUUIDs(): JavaObject<"java.util.Set">;
  /**
   * Returns an array of the extension plug-ins that were loaded by
   * `#loadExtensionBundles`. This should only be used for informational
   * purposes, e.g., querying for name, description, and version.
   */
  static getInstalledExtensions(): InstalledExtension[];
  /**
   * Shuts down installed extensions. This method is called during application
   * shutdown. It should never be called by user code.
   */
  static unloadExtensions(): void;
  /**
   * Returns the installed libraries, themes, plug-ins, etc. with the given
   * UUID (possibly empty). Typically, there is at most one installed bundle
   * object with a given UUID, but technically a plug-in bundle can contain
   * multiple plug-ins.
   */
  static getInstalledBundleObjectsForUUID(p0: JavaObject<"java.util.UUID">): InstalledBundleObject[];
  /**
   * Calling this method will prevent plug-ins bundles from being loaded,
   * except for any test bundles specified on the command line.
   */
  static disablePluginLoading(): void;
  /**
   * Returns the `CatalogID` extracted from a discovered bundle whose
   * UUID matches `uuid`, or `null`.
   */
  static getInstalledCatalogID(p0: JavaObject<"java.util.UUID">): JavaObject<"ca.cgjennings.apps.arkham.plugins.catalog.CatalogID">;
  /**
   * Returns `true` if a bundle with this file name but no catalog
   * information has been installed. It will be assumed by the catalog system
   * then when a catalog is opened that contains a bundle whose name is the
   * same as a bundle with no ID, the new bundle (now with catalog info)
   * updates the old bundle.
   */
  static isUncatalogedBundleName(p0: string): boolean;
  /**
   * Returns all of the `CatalogID`s from discovered bundles that
   * include catalog information.
   */
  static getInstalledCatalogIDs(): JavaObject<"ca.cgjennings.apps.arkham.plugins.catalog.CatalogID">[];
  /**
   * Returns the names (without path information) of all installed bundles
   * that do not include catalog information.
   */
  static getUncataloguedBundleNames(): string[];
  /**
   * Returns the file that a plug-in is stored in, or `null` if the
   * plug-in is not stored in a bundle.
   */
  static getBundleFileForPlugin(p0: string): JavaObject<"java.io.File">;
  /**
   * Returns the plug-in bundle file whose catalog ID uses the specified UUID.
   */
  static getBundleFileForUUID(p0: JavaObject<"java.util.UUID">): JavaObject<"java.io.File">;
  /**
   * Returns the PluginBundle associated with a loaded
   * plug-in bundle, or `null` if the file is not a loaded bundle.
   */
  static getPluginBundle(p0: JavaObject<"java.io.File">): PluginBundle;
  /**
   * Returns the PluginBundle associated with the loaded
   * plug-in that has the specified UUID, or `null` if there is no such
   * loaded bundle.
   */
  static getPluginBundle(p0: JavaObject<"java.util.UUID">): PluginBundle;
  /**
   * Checks if a plug-in with the given UUID is installed.
   */
  static isPluginBundleInstalled(p0: JavaObject<"java.util.UUID">): boolean;
  /**
   * Checks if a plug-in with the given `CatalogID`, or a newer version,
   * is installed.
   */
  static isPluginBundleInstalled(p0: JavaObject<"ca.cgjennings.apps.arkham.plugins.catalog.CatalogID">): boolean;
  /**
   * Checks if a plug-in with the given identifier is installed. The
   * identifier should be a string which either contains a UUID or the string
   * representation of a `CatalogID`. If it is a `CatalogID`, then
   * the version of the installed plug-in must match or be newer.
   */
  static isPluginBundleInstalled(p0: string): boolean;
  /**
   * Returns an array of the bundle files that have been dynamically added to
   * the class path. This set may include bundles that were discovered, but
   * not loaded (for example, if the bundle file was corrupt). In these cases,
   * calling `#getPluginBundle(java.io.File) getPluginBundle` for the
   * unloadable bundle will return `null`.
   */
  static getDiscoveredBundleFiles(): JavaObject<"java.io.File">[];
  /**
   * Returns the class loader for the plug-in system.
   */
  static getPluginClassLoader(): JavaObject<"java.lang.ClassLoader">;
  /**
   * If the plug-in bundle specified by bundleFile contains installation
   * notes, these are shown in a pop-up window.
   */
  static showBundleInstallationNotes(p0: JavaObject<"java.io.File">): void;
  /**
   * Returns a list of the plug-in identifiers in a bundle. A plug-in
   * identifier is either a class name (for a compiled plug-in class) or a
   * script identifier that consists of the string <tt>script:</tt> followed
   * by a URL that points to the script.
   */
  static listPluginsInBundle(p0: JavaObject<"java.io.File">): string[];
  /**
   * Installs a plug-in file by copying it to the user's plug-in folder. If
   * the source bundle is in a published form (the format typically used for
   * network transport by the catalogue system), it must be unpacked
   * <i>prior</i>
   * to installation with this method. If the bundle is a regular bundle file
   * in Web-safe format, it will be converted to plain format by this method.
   * If the bundle's catalogue ID is the same as an already installed bundle,
   * then this bundle will be copied to the folder as an <tt>.autoupdate</tt>
   * file and the installation will complete the next time the application
   * starts.
   * 
   * <p>
   * If the bundle file is in the plug-in folder and has already been
   * discovered and loaded by the plug-in system, then if it is currently
   * marked for uninstallation, the uninstall request will be cleared.
   * 
   * <p>
   * If the bundle is installed successfully, its installer (if any) will then
   * be run. If it is copied to an <tt>.autoupdate</tt> file, the installer
   * will run when the plug-in is installed after restart. this method will
   * clear the uninstall request.
   * 
   * <p>
   * This method returns a bitmask of flags that indicate the type of bundle
   * that was installed, the installation type, and whether a restart is
   * required. If the installer takes no action or simply clears the
   * uninstallation flag, it returns 0. If several bundles are being installed
   * together, successive return values can be binary or'd together to obtain
   * a summary of all actions that were taken.
   * 
   * <p>
   * This method does not re-scan the plug-in folders to link or start the
   * newly installed bundle. If a plug-in (as opposed to a theme or extension)
   * was installed, and if it was not an update, then the new plug-in can be
   * installed by {@linkplain #loadPluginBundles() loading the bundle}, then
   * {@linkplain StrangeEons#loadPlugins() reloading all plug-ins}.
   */
  static installPluginBundle(p0: JavaObject<"java.io.File">): number;
  /**
   * An installation flag that indicates that a restart is required.
   */
  static readonly INSTALL_FLAG_RESTART_REQUIRED: number;
  /**
   * An installation flag that indicates that a library bundle was installed.
   */
  static readonly INSTALL_FLAG_LIBRARY: number;
  /**
   * An installation flag that indicates that a theme bundle was installed.
   */
  static readonly INSTALL_FLAG_THEME: number;
  /**
   * An installation flag that indicates that an extension plug-in bundle was
   * installed.
   */
  static readonly INSTALL_FLAG_EXTENSION: number;
  /**
   * An installation flag that indicates that a regular plug-in bundle was
   * installed.
   */
  static readonly INSTALL_FLAG_PLUGIN: number;
  /**
   * An installation flag that indicates that a plug-in bundle was updated (or
   * will be when the application restarts).
   */
  static readonly INSTALL_FLAG_UPDATED: number;
  /**
   * An installation flag that indicates that a plug-in bundle was "updated"
   * to a previous version of the plug-in. (The updated flag bit will also be
   * set.)
   */
  static readonly INSTALL_FLAG_REGRESSED: number;
  /**
   * Completes the installation of one or more bundles by rescanning the
   * plug-in folders and loading new plug-ins. If a restart is required to
   * complete installation,
   * `ca.cgjennings.apps.arkham.StrangeEonsAppWindow#suggestRestart`
   * will be called to inform the user.
   */
  static finishBundleInstallation(p0: number): void;
  /**
   * Marks a plug-in for uninstallation. The bundle will not be uninstalled
   * immediately. If the bundle is still marked for uninstallation at
   * application shutdown, then the bundle's uninstaller will run (if any).
   * When the application is next started, the bundle file will be deleted.
   */
  static uninstallPluginBundle(p0: PluginBundle): void;
  /**
   * Returns `true` if the JavaFX runtime is available. This method will
   * attempt to locate, dynamically load, and start the runtime before
   * returning `false`.
   */
  static isFXRuntimeAvailable(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_BundleInstaller = BundleInstaller;

/**
 * Represents information about an error that has been printed as part of a
 * stack trace in the {@linkplain ScriptConsole script output window}. Contains
 * both an identifier that may be used to locate the original source file, and
 * an optional line number at which the error was located. Instances of this
 * class are not usually created directly, but are instead obtained from the
 * script console.
 */
declare class ConsoleErrorLocation {
  /**
   * Creates a new instance that describes an error with the specified source
   * identifier and line number.
   */
  constructor(p0: string, p1: number);
  /**
   * Returns the full file identifier for the error. For a script run in the
   * Quickscript window, this is "Quickscript". For a script run from a
   * plug-in, this may be a "res:" URL or a "file:" URL. For a script run in
   * the context of an open project, this will be a "project:" URL.
   */
  getIdentifier(): string;
  /**
   * Returns a shortened version of the identifier. If the identifier
   * represents a URL or local file, then this returns the last name on the
   * path (the file name). Otherwise, the full identifier is returned.
   */
  getShortIdentifier(): string;
  /**
   * Returns the line number (starting from 1) of the error, or 0 if the line
   * number is unknown.
   */
  getLineNumber(): number;
  /**
   * Returns the line number (starting from 1) of the error, within an
   * evaluated string or 0 if the line number is unknown or was not within an
   * `eval` function. When an error occurs during the evaluation of a
   * string, this returns the line number within that string while
   * `#getLineNumber()` returns the line number of the `eval()`
   * call.
   */
  getEvalLineNumber(): number;
  /**
   * Attempts to open the error location in an editor. If the location
   * represents a script file, the script is opened in a source editor (if it
   * can be located) and the caret moved to the relevant line. If the error
   * occurred in the Quickscript window, that is made visible (if necessary)
   * and the caret moved to the relevant line. If the identifier refers to a
   * plug-in resource, then the file may be opened in read-only mode unless
   * exactly one equivalent file can be located in an appropriate location in
   * the open project. If the identifier refers to a Java class, then it may
   * be opened in a source editor window if a relevant source file can be
   * located. If the file cannot be located or it cannot be opened for some
   * other reason, then error feedback (typically a beep) will be provided and
   * no editor will be opened.
   */
  open(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_ConsoleErrorLocation = ConsoleErrorLocation;

/**
 * Adds a simple input field to a script console to evaluate script code. Press
 * Escape to toggle closed.
 */
declare class ConsoleInput {
  /**
   * Creates a new ConsoleInput
   */
  constructor(p0: ScriptConsole);
  setConsoleInputVisible(p0: boolean): void;
  isConsoleInputVisible(): boolean;
  dispose(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_ConsoleInput = ConsoleInput;

/**
 * The standard implementation of `ScriptedPlugin` that executes
 * JavaScript-based plug-ins.
 */
declare class DefaultScriptedPlugin {
  /**
   * Creates a new scripted plug-in for the script identified by
   * `scriptId`, which is a script identifier in the format specified
   * for plug-in root files, namely a resource path for script file,
   * optionally starting with the prefix <tt>script:</tt>. (The script file
   * name presented to the script monkey and script debugger will never have
   * this prefix.)
   */
  constructor(p0: string);
  /**
   * <b>Scripted Plug-in Notes:</b> The script will be evaluated (so any code
   * with global scope will be run). Then, if the script defines an
   * `initialize()` function, it will be called, and if it returns
   * `false`, then this method will return `false`. Otherwise, the
   * plug-in's name, description, type, and version will be obtained and
   * cached by calling the functions `getName()`,
   * `getDescription()`, `getPluginType()`, and
   * `getVersion()`, respectively.
   * <p>
   * Inherits the contract of the overridden method.
   */
  initializePlugin(p0: PluginContext): boolean;
  /**
   * <b>Scripted Plug-in Notes:</b> Calls the script's `unload()`
   * function, if any.
   * <p>
   * Inherits the contract of the overridden method.
   */
  unloadPlugin(): void;
  /**
   * <b>Scripted Plug-in Notes:</b> Returns the previously cached plug-in name
   * (see `#initializePlugin`).
   * <p>
   * Inherits the contract of the overridden method.
   */
  getPluginName(): string;
  /**
   * <b>Scripted Plug-in Notes:</b> Returns the previously cached plug-in
   * description (see `#initializePlugin`).
   * <p>
   * Inherits the contract of the overridden method.
   */
  getPluginDescription(): string;
  /**
   * <b>Scripted Plug-in Notes:</b> Returns the previously cached plug-in
   * version (see `#initializePlugin`).
   * <p>
   * Inherits the contract of the overridden method.
   */
  getPluginVersion(): number;
  /**
   * <b>Scripted Plug-in Notes:</b> If called with `show == true`, calls
   * the script's `run()` function, if any. If called with
   * `show == false`, calls the script's `hide()` function, if
   * any.
   * <p>
   * Inherits the contract of the overridden method.
   */
  showPlugin(p0: PluginContext, p1: boolean): void;
  /**
   * <b>Scripted Plug-in Notes:</b> Returns the value of calling the script's
   * `isShowing()` function, if any. Otherwise, returns `false`.
   * <p>
   * Inherits the contract of the overridden method.
   */
  isPluginShowing(): boolean;
  /**
   * <b>Scripted Plug-in Notes:</b> Returns the previously cached plug-in type
   * (see `#initializePlugin`).
   * <p>
   * Inherits the contract of the overridden method.
   */
  getPluginType(): number;
  /**
   * Returns the script resource identifier for the script that is providing
   * plug-in functionality.
   */
  getScriptFile(): string;
  /**
   * Returns the `ScriptMonkey` used to manage the execution of the
   * plug-in's script code.
   */
  getScriptMonkey(): ScriptMonkey;
  /**
   * This method is provided as a convenience for other scripts that wish to
   * call a function defined in this plug-in.
   */
  call(p0: string, p1: JavaObject<"java.lang.Object">[]): JavaObject<"java.lang.Object">;
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * <b>Scripted Plug-in Notes:</b> The default implementation will query
   * the script, and if it gets no result, will look for an image file with
   * the same name (and in the same folder) as the plug-in
   * script. If no image file is found with one of these
   * names, or if the image file cannot be read, a default icon is returned.
   */
  getPluginIcon(): JavaObject<"ca.cgjennings.ui.theme.ThemedIcon">;
  /**
   * <p>
   * <b>Scripted Plug-in Notes:</b> The default implementation returns the
   * result of calling the script's `isUsable()` function, if any, and
   * otherwise returns `true`.
   * <p>
   * Inherits the contract of the overridden method.
   */
  isPluginUsable(): boolean;
  /**
   * <p>
   * <b>Scripted Plug-in Notes:</b> The default implementation returns the
   * result of calling the script's `getDefaultAcceleratorKey()`
   * function, if any, and otherwise returns `null`.
   * <p>
   * Inherits the contract of the overridden method.
   */
  getDefaultAcceleratorKey(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_DefaultScriptedPlugin = DefaultScriptedPlugin;

/**
 * The interface implemented by installer scripts and classes for plug-in
 * bundles. An installer is listed in a plug-in bundle's root file by adding an
 * {@linkplain PluginRoot#KEY_INSTALL_SCRIPT installer key}. The value of the
 * key must identify a script or class that implements this interface.
 * 
 * <p>
 * <b>Do not assume that the user interface is available when the methods in
 * this interface are invoked.</b> For example, you should not use
 * `ErrorDialog` to display error messages. You may, however, write
 * messages to the {@linkplain StrangeEons#log application log}.
 */
declare interface InstallationActions {
  /**
   * Called when a plug-in bundle is being installed before any plug-ins in
   * the bundle are instantiated.
   */
  install(p0: PluginBundle): void;
  /**
   * Called when a plug-in bundle is being uninstalled before the bundle file
   * is deleted.
   */
  uninstall(p0: PluginBundle): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_InstallationActions = InstallationActions;

/**
 * Dialog used to display the installation notes for a plug-in.
 */
declare class InstallationNotesViewer {
  constructor(p0: JavaObject<"java.awt.Frame">, p1: string);
  constructor(p0: JavaObject<"java.awt.Frame">, p1: JavaObject<"java.net.URL">);
  setPage(p0: string): void;
  setPage(p0: JavaObject<"java.net.URL">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_InstallationNotesViewer = InstallationNotesViewer;

/**
 * Implemented by objects that encapsulate a plug-in bundle that has been
 * discovered by the bundle installer. This interface defines a minimal level of
 * functionality; different kinds of plug-in bundles provide more specific
 * concrete implementations.
 */
declare class InstalledBundleObject {
  /**
   * Returns the bundle that this was loaded from, or `null` if this
   * represents a built-in plug-in.
   */
  getBundle(): PluginBundle;
  /**
   * Returns the bundle's root file, or `null` if it does not have a
   * root file.
   */
  getPluginRoot(): PluginRoot;
  /**
   * Returns the `CatalogID` for the source bundle, or `null` if
   * the bundle's root file does not specify an id (or there is no bundle).
   */
  getCatalogID(): JavaObject<"ca.cgjennings.apps.arkham.plugins.catalog.CatalogID">;
  /**
   * Returns the startup priority in the bundle's root file, or
   * `PluginRoot#PRIORITY_DEFAULT` if none is specified.
   */
  getPriority(): number;
  /**
   * Returns the name of the plug-in (or other bundle object). If necessary, a
   * new instance of the plug-in will be created temporarily in order to get
   * this information.
   */
  getName(): string;
  /**
   * Returns a description of the plug-in (or other bundle object). If
   * necessary, a new instance of the plug-in will be created temporarily in
   * order to get this information.
   */
  getDescription(): string;
  /**
   * Returns an icon for the plug-in (or other bundle object). If the plug-in
   * has a representative image, an icon is returned based on that image.
   * Otherwise, a generic icon is returned based on the type of plug-in
   * bundle.
   */
  getIcon(): JavaObject<"ca.cgjennings.ui.theme.ThemedIcon">;
  /**
   * Returns the representative image of the plug-in. If necessary, a new
   * instance of the plug-in will be created temporarily in order to get this
   * information.
   */
  getRepresentativeImage(): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns `true` if there is an update pending for this plug-in. A
   * pending update is an updated version of the plug-in that will be
   * installed automatically the next time the application starts.
   */
  isUpdatePending(): boolean;
  /**
   * Returns `true` if this plug-in's bundle has been marked for
   * uninstallation. (The plug-in's bundle will be deleted the next time the
   * application starts.)
   */
  isUninstallPending(): boolean;
  /**
   * Returns the name of the object.
   */
  toString(): string;
  /**
   * A comparator that sorts plug-ins by load order, then by priority, then by
   * name, then by catalog ID date.
   */
  compareTo(p0: InstalledBundleObject): number;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_InstalledBundleObject = InstalledBundleObject;

/**
 * An `InstalledExtension` bridges the gap between an extension plug-in
 * bundle and the plug-ins that it contains. It is not the plug-in itself, but
 * it creates and manages instances of the plug-in on demand. When a plug-in
 * bundle is installed, an instance is created for each plug-in listed in the
 * bundle's root file.
 */
declare class InstalledExtension {
  /**
   * Inherits the contract of the overridden method.
   */
  startPlugin(): Plugin;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_InstalledExtension = InstalledExtension;

/**
 * Represents an installed library. Generally, much less information is
 * available about libraries than about other kinds of bundle objects because
 * library bundles do not contain specific plug-ins.
 */
declare class InstalledLibrary {
  getName(): string;
  getDescription(): string;
  getIcon(): JavaObject<"ca.cgjennings.ui.theme.ThemedIcon">;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_InstalledLibrary = InstalledLibrary;

/**
 * An `InstalledPlugin` bridges the gap between a plug-in bundle and the
 * plug-ins that it contains. It is not the plug-in itself, but it creates and
 * manages instances of the plug-in on demand. When a plug-in bundle is
 * installed, an instance is created for each plug-in listed in the bundle's
 * root file.
 */
declare class InstalledPlugin {
  /**
   * Returns `true` if this plug-in is disabled. This state is tracked
   * in user `Settings`.
   */
  isEnabled(): boolean;
  /**
   * Sets whether this plug-in is enabled. Note that this state is not
   * enforced by `InstalledPlugin`. Rather, higher level code is
   * expected to check whether a plug-in is enabled before starting it.
   */
  setEnabled(p0: boolean): void;
  /**
   * Returns the accelerator key assigned to the plug-in. Types other than
   * `ACTIVATED` will always return `null`.
   */
  getAcceleratorKey(): JavaObject<"javax.swing.KeyStroke">;
  /**
   * Sets the accelerator key for the plug-in, or assigns no accelerator if
   * `null`.
   */
  setAcceleratorKey(p0: JavaObject<"javax.swing.KeyStroke">): void;
  /**
   * Reset the plug-in's accelerator key to the default value.
   */
  resetAcceleratorKey(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_InstalledPlugin = InstalledPlugin;

/**
 * Provides the information needed to allow the user to select a theme, and for
 * the `ThemeInstaller` to install a selected theme. These objects are
 * usually created by the `BundleInstaller` when the application starts.
 */
declare class InstalledTheme {
  /**
   * Creates a new `InstalledTheme` instance that describes the theme
   * with the given className.
   */
  constructor(p0: PluginBundle, p1: string);
  /**
   * Returns the fully qualified name of the class that must be instantiated
   * to install this theme (that is, the `Theme` subclass).
   */
  getThemeClass(): string;
  /**
   * Returns the theme's human-friendly name.
   */
  getName(): string;
  getDescription(): string;
  /**
   * Returns a small icon for the theme.
   */
  getIcon(): JavaObject<"ca.cgjennings.ui.theme.ThemedIcon">;
  /**
   * Returns a large icon for the theme.
   */
  getLargeIcon(): JavaObject<"ca.cgjennings.ui.theme.ThemedIcon">;
  /**
   * Returns a URL for the location of a screenshot image if one is available,
   * otherwise returns null.
   */
  getScreenshotUrl(): JavaObject<"java.net.URL">;
  /**
   * Returns a screenshot of the theme if one is available,
   * otherwise returns null.
   */
  getScreenshot(): JavaObject<"java.awt.image.BufferedImage">;
  equals(p0: JavaObject<"java.lang.Object">): boolean;
  hashCode(): number;
  toString(): string;
  compareTo(p0: InstalledBundleObject): number;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_InstalledTheme = InstalledTheme;

/**
 * Helper methods that support the implementation of the script library.
 */
declare class LibImpl {
  /**
   * Formats a string using C-style % format codes. The result is nearly
   * identical to `String.format` but it is more lenient about which
   * format specifiers will accept which types.
   * 
   * <p>
   * In particular, numeric format codes accept any type of number. If a
   * floating point type is passed to an integer format specifier, or
   * vice-versa, it will be converted to the appropriate type rather than
   * throwing an error.
   */
  static sprintf(p0: JavaObject<"java.util.Locale">, p1: string, ...p2: JavaObject<"java.lang.Object">[]): string;
  /**
   * Implements CommonJS require() support.
   */
  static ["require"](p0: string, p1: string, p2: JavaObject<"org.mozilla.javascript.Scriptable">, p3: JavaObject<"org.mozilla.javascript.Scriptable">, p4: JavaObject<"org.mozilla.javascript.Scriptable">): JavaObject<"java.lang.Object">;
  /**
   * Given a path and a child path, return the child path resolved against the
   * parent path. The child path may be absolute, in which case it is
   * returned unchanged. If the child path is relative, it is resolved against
   * the parent path.
   */
  static joinModulePath(p0: string, p1: string): string;
  /**
   * Return an array of `ScriptTraceElement`s that represents the script
   * stack frames for the current thread.
   */
  static getScriptTrace(): JavaObject<"ca.cgjennings.apps.arkham.plugins.LibImpl.ScriptTraceElement">[];
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_LibImpl = LibImpl;

/**
 * A registry of available scripting libraries. Plug-ins can register script
 * libraries for use by other plug-ins. Although it is always possible to access
 * scripts from other loaded plug-ins whether they are registered or not,
 * registering a library has some additional benefits. First, it clearly
 * identifies that the code is intended for use by other parties. Second, it
 * makes the library documentation available in the built-in API browser. And
 * finally, registered libraries are pre-loaded into the debugger so that break
 * points can be set in them even if they haven't been used by any scripts yet.
 */
declare class LibraryRegistry {
  /**
   * Registers a script library for use by plug-ins.
   */
  static register(p0: string): void;
  /**
   * Registers multiple libraries. The libraries are registered one at a time
   * as if `#register(java.lang.String)` was called for each in turn.
   */
  static register(...p0: string[]): void;
  /**
   * Returns `true` if the specified library has been registered, If the
   * library has not been registered, but it can be loaded successfully, then
   * it will be registered immediately, returning `true`. Otherwise,
   * returns `false`.
   */
  static isRegistered(p0: string): boolean;
  /**
   * Returns an array of all registered libraries.
   */
  static getLibraries(): string[];
  /**
   * Returns an array of all of the standard, built-in libraries.
   */
  static getStandardLibraries(): string[];
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_LibraryRegistry = LibraryRegistry;

/**
 * An interface that allows third-party code (plug-ins) to be integrated into
 * Strange Eons at run time. To be valid, a plug-in class must:
 * <ol>
 * <li> be a valid Java class in the classpath
 * <li> have an accessible no-argument constructor
 * <li> implement the `Plugin` interface
 * </ol>
 * <p>
 * Alternatively, the plug-in can be implemented by script code, with a
 * `DefaultScriptedPlugin` acting as the plug-in class and forwarding
 * plug-in method calls to the script.
 */
declare interface Plugin {
  /**
   * This method will be called once for each registered plug-in before any
   * other methods are called. It allows the plug-in to perform any required
   * initialization prior to the plug-in being shown. If initialization
   * succeeds, it should return `true`. Otherwise, the plug-in will not
   * be made available to the user. If this method returns `false`, a
   * warning is logged but no other action is taken. This allows the plug-in
   * the opportunity to display its own error message. If this method throws
   * an exception, a dialog is displayed that will include the message text of
   * the exception (if any).
   * <p>
   * Sometimes a plug-in is instantiated only in order to determine its name,
   * description, version, and type. In such cases, the plug-in's
   * `initializePlugin` method is still called, so that a localized
   * plug-in can provide a name and description in the appropriate language.
   * Plug-ins that do not wish to perform a complete initialization in such
   * cases can detect when the plug-in is being created for information
   * purposes only by calling the `PluginContext#isInformationProbe()`
   * method of the provided `context`.
   * <p>
   * <b>Note:</b> This method will never be called more than once for a given
   * <i>instance</i> of a plug-in class. However, multiple instances of the
   * same plug-in class are often created. Therefore, you should not assume
   * that this method will only be called once per session (unless it is an
   * `EXTENSION`).
   */
  initializePlugin(p0: PluginContext): boolean;
  /**
   * This method is called when the plug-in is about to be unloaded to give
   * the plug-in the chance to release any resources it may be holding. It
   * will be called prior to ending the application, or whenever the plug-in
   * will be stopped and restarted.
   * <p>
   * <b>Notes:</b>
   * <ol>
   * <li>It is not guaranteed that this method will be called if the program
   * terminates abnormally.
   * <li>This method will never be called more than once for a given
   * <i>instance</i> of a plug-in. (More than one instance of an
   * `ACTIVATED` or `INJECTED` plug-in may be created during a
   * session.)
   * <li>For `ACTIVATED` plug-ins that are currently showing,
   * `#showPlugin` will be called with `false` (in order to hide
   * the plug-in) before this method is called.
   * </ol>
   */
  unloadPlugin(): void;
  /**
   * Returns the name that should be shown to the user for this plug-in,
   * ideally in the UI locale. This should be a short name that describes the
   * plug-in's purpose in three words or less. If this is an `ACTIVATED`
   * plug-in, the returned value should ideally be a verb phrase that
   * describes the effect of activating the plug-in, such as "Select All
   * Lines". It should not include extraneous information, such as the
   * author's name; this kind of information can be included in the
   * description string or, ideally, in the plug-in's catalogue description.
   */
  getPluginName(): string;
  /**
   * Returns a description that can be shown to the user for this plug-in. The
   * returned string will be used to describe the purpose of the plug-in to
   * the user. This should be a single short sentence without any terminating
   * punctuation, such as "Selects all lines on the current deck page".
   */
  getPluginDescription(): string;
  /**
   * Returns a number representing the version or release number of the
   * plug-in. This is primarily for the user's information; the application
   * only compares versions using the date of the `CatalogID`.
   */
  getPluginVersion(): number;
  /**
   * Returns the type identifier of the plug-in. This must be one of
   * `ACTIVATED`, `INJECTED`, or `EXTENSION`.
   */
  getPluginType(): number;
  /**
   * Show (activate) or hide (deactivate) the plug-in. This method is most
   * often called when the user activates the plug-in's menu item.
   * <p>
   * Typically, the value of `show` will be the opposite of the value
   * currently returned by `#isPluginShowing`. If the plug-in uses a
   * modeless dialog box, then `isPluginShowing` should thus return
   * `true` when the dialog is showing.
   * <p>
   * If a modal dialog is shown, or if an operation that blocks the calling
   * thread is performed, then it will not be possible for the user to
   * activate the command again until this method returns. In that case,
   * `isPluginShowing` can be implemented to simply return
   * `false`.
   * <p>
   * <b>Notes:</b> This method is never called for `EXTENSION` plug-ins.
   * It is only called once, after initialization, for `INJECTED`
   * plug-ins.
   */
  showPlugin(p0: PluginContext, p1: boolean): void;
  /**
   * Returns `true` if this plug-in's interface is currently showing,
   * or, if it has no interface, if it is currently running.
   * <p>
   * If the plug-in blocks the event thread when shown (for example, if it
   * displays a modal dialog), then this method can simply return
   * `false`.
   * 
   * <b>Notes:</b> This method is only called for ACTIVATED plug-ins.
   */
  isPluginShowing(): boolean;
  /**
   * Returns `true` if it is currently valid to activate this plug-in by
   * calling `#showPlugin`. For example, a plug-in that only works on
   * components from a certain game might return `false` if the
   * currently edited component is not from that game.
   * 
   * <p>
   * <b>Note:</b> Plug-ins must still check for any conditions that are
   * required to hold in `#showPlugin`. The plug-in may be activated
   * without checking this method, or the state may change between the time
   * that this method is called and the time the plug-in is activated.
   * 
   * <p>
   * <b>Scripted Plug-in Notes:</b> The default implementation returns
   * `true`.
   */
  isPluginUsable(): boolean;
  /**
   * Returns an image that may be used to represent the plug-in.
   */
  getRepresentativeImage(): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns an icon that may be used to represent the plug-in on a menu or
   * toolbar. Strange Eons may {@linkplain ThemedIcon#derive(int) derive
   * different sizes} from this icon to fit the context where it is being
   * displayed.
   */
  getPluginIcon(): JavaObject<"ca.cgjennings.ui.theme.ThemedIcon">;
  /**
   * Return a string that describes the key stroke that is the preferred
   * default accelerator key for this plug-in. In most cases, you should
   * return `null` for no default accelerator. The user can always
   * assign an accelerator key of their choice to an `ACTIVATED` plug-in
   * through the plug-in manager dialog.
   * <p>
   * The format of the string is similar to that used by
   * `javax.swing.KeyStroke`, but the special modifier
   * <tt>menu</tt> may be used to describe the standard menu accelerator
   * modifier on this platform (Ctrl, Command, etc.). An invalid descriptor is
   * silently ignored. There is no guarantee that the requested accelerator
   * will actually be assigned. (For example, it might already be in use by
   * another command.)
   * 
   * <p>
   * <b>Note:</b> An accelerator key is only meaningful for `ACTIVATED`
   * plug-ins.
   */
  getDefaultAcceleratorKey(): string;
  /**
   * A plug-in type value. An activated plug-in adds a new command to the
   * application. The command will be made accessible to the user by adding a
   * menu item to the
   * <b>Toolbox</b> menu with the following characteristics:
   * <ul>
   * <li>The menu item's label text will be the value of
   * `#getPluginName()`.
   * <li>The menu item's tool tip text will be the value of
   * `#getPluginDescription()`.
   * <li>If the plug-in has a representative image (and the user enables this
   * feature), then that image will be used to create an icon for the menu
   * item.
   * <li>If `#isPluginUsable()` returns `true`, the item will be
   * enabled; otherwise disabled.
   * <li>If the plug-in is showing, then the item will have a check mark,
   * otherwise it will not.
   * <li>If the menu item is selected by the user, then the plug-in will
   * either be shown or hidden depending on whether it is currently shown.
   * That is, code similar to the following will be executed:<br>
   * `showPlugin( pluginContext, !isPluginShowing() )`
   * </ul>
   */
  readonly ACTIVATED: number;
  /**
   * A plug-in type value. An `INJECTED` plug-in fills a role between
   * the `ACTIVATED` and `EXTENSION` types. Like an
   * `ACTIVATED` plug-in, it is loaded and unloaded on demand. However,
   * like an `EXTENSION` plug-in, there is no explicit predetermined
   * means to activate the effect (i.e., there is no
   * <b>Toolbox</b>
   * menu item). Either the plug-in adds its own explicit activation
   * method(s), or the plug-in is activated passively.
   * 
   * <p>
   * This type of plug-in is typically used in the following cases:
   * <ul>
   * <li>Modifications are being made that are reversible (and do not require
   * the game database to be unlocked).
   * <li>New commands or other features are being added, but they will be
   * accessed by means other than the <b>Toolbox</b> menu. (A common example
   * being new commands for the project system.)
   * </ul>
   * 
   * <p>
   * When loaded, the `#showPlugin` method will be called once with
   * `show == true`, at which time it should install its modifications.
   * These should continue to take effect until `#unloadPlugin()` is
   * called, at which time the modifications should be removed.
   */
  readonly INJECTED: number;
  /**
   * A plug-in type value. Extension plug-ins are started exactly once, during
   * application startup and before the game database is
   * locked. Because of this, an extension is allowed to extend the database
   * by, for example, adding new games or component types.
   * 
   * <p>
   * Extensions are never "shown" (via `#showPlugin`); they should do
   * all of their work when `#initializePlugin` is called. An
   * extension's `#unloadPlugin` method will be called at shutdown
   * (unless the program terminates abnormally). This allows the extension to
   * release any system resources that it may be holding or perform other
   * cleanup; unlike an `INJECTED` plug-in, it is not expected to
   * reverse the changes that it makes.
   * 
   * <p>
   * To load successfully, an extension plug-in must both identify itself by
   * the `EXTENSION` type and be packaged in a bundle with the
   * <tt>.seext</tt> file name extension.
   */
  readonly EXTENSION: number;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_Plugin = Plugin;

/**
 * A plug-in bundle is a file that stores the code and resources required by a
 * plug-in. The `PluginBundle` class encapsulates operations that can be
 * performed on such a bundle <i>without actually linking it to the
 * application</i>. (The distinction is important because linking a plug-in
 * bundle to the application also typically locks the bundle file until the
 * application terminates.)
 * 
 * <p>
 * A plug-in bundle is essentially a ZIP archive, with the following
 * restrictions and exceptions:
 * <ol>
 * <li>All file names in the archive are encoded in UTF-8.
 * <li>The following byte sequence may occur before the normal start of the
 * file: 0x07, 0x88, 0x53, 0x45; in this case the bundle is called
 * <i>Web-safe</i>.
 * <li>The archive must contain a file named <tt>eons-plugin</tt>
 * in its root folder. This file must follow the format for a plug-in root file.
 * (Strictly speaking, a root file is optional for library bundles, but highly
 * recommended.) See `PluginRoot`.
 * </ol>
 * 
 * <p>
 * <b>Web-safe bundles:</b> Unless a server is properly configured to recognize
 * the standard plug-in file extensions and MIME types, the user's browser
 * (Internet Explorer in particular) may detect its type on the fly and convert
 * the file extension to <tt>.zip</tt> without informing the user. This makes it
 * difficult for users to install the plug-in, since they must both recognize
 * the problem and know the correct extension to use. A Web-safe bundle gets
 * around this by adding a few bytes to the start of the file, which prevents it
 * from being detected as a ZIP archive. However, a Web-safe bundle cannot be
 * linked to the application without first converting it back to the standard
 * format. Most of the methods in this class will transparently convert a
 * Web-safe bundle to a standard bundle; see the specific method descriptions
 * for details.
 * 
 * <p>
 * <b>Obsolete Formats:</b> Some alpha and beta releases of Strange Eons
 * supported bundles that used other archive formats. These bundles are no
 * longer supported, and attempting to create a `PluginBundle` instance
 * for such files, or to determine their format, will throw an exception.
 * Bundles stored in these obsolete formats would now typically be converted
 * into published bundles (see below).
 * 
 * <p>
 * <b>Published Bundles:</b> This class does not handle bundles that have been
 * <i>published</i>. Published bundles are the network transport format used by
 * the `Catalog` system. They have been reorganized and compressed using a
 * special multistep process that greatly reduces download size. Published
 * bundle files can be identified by an additional file extension. This
 * extension always starts with "p"; typically ".plzm" or ".pbz". For example,
 * <tt>myplugin.seplugin.pbz</tt> is the name of a published version of
 * <tt>myplugin.seplugin</tt>. Published bundles must be converted back to the
 * regular bundle format before they can be used with this class.
 */
declare class PluginBundle {
  /**
   * The bundle format is a plain ZIP-compatible archive bundle.
   */
  static readonly FORMAT_PLAIN: number;
  /**
   * The bundle format is a "Web-safe" wrapped bundle.
   */
  static readonly FORMAT_WRAPPED: number;
  /**
   * The file is not a valid plug-in bundle.
   */
  static readonly FORMAT_INVALID: number;
  /**
   * The file appears to be a library bundle (based on the file extension).
   */
  static readonly TYPE_LIBRARY: number;
  /**
   * The file appears to be a theme (based on the file extension).
   */
  static readonly TYPE_THEME: number;
  /**
   * The file appears to be an extension plug-in bundle (based on the file
   * extension).
   */
  static readonly TYPE_EXTENSION: number;
  /**
   * The file appears to be a plug-in bundle (based on the file extension).
   */
  static readonly TYPE_PLUGIN: number;
  /**
   * The file type is unknown (based on the file extension).
   */
  static readonly TYPE_UNKNOWN: number;
  /**
   * Creates a new plug-in bundle from a file path stored in a string. This
   * convenience constructor is equivalent to
   * `PluginBundle( new java.io.File( file ) )`.
   */
  constructor(p0: string);
  /**
   * Creates a new plug-in bundle instance for a file.
   */
  constructor(p0: JavaObject<"java.io.File">);
  /**
   * Returns a `PluginRoot` for the root file in this bundle, or
   * `null` if the plug-in does not have a root file. (A plug-in bundle
   * with no root file is invalid unless it is a library bundle.) If the
   * bundle format is not `FORMAT_PLAIN`, then it will first be
   * converted into a plain bundle as if by calling
   * `this.copy( this.getFile() )`.
   */
  getPluginRoot(): PluginRoot;
  /**
   * Returns the file represented by this plug-in bundle. This is always the
   * original file that was used in the constructor.
   */
  getFile(): JavaObject<"java.io.File">;
  /**
   * Returns a file that contains the contents of this bundle in
   * `FORMAT_PLAIN`. If the original bundle was already plain, then this
   * is equivalent to calling `#getFile()`. Otherwise, a temporary file
   * will be created in `FORMAT_PLAIN` and returned. (Repeated calls
   * will return the same file unless `#dispose()` is called in the
   * meantime.)
   */
  getPlainFile(): JavaObject<"java.io.File">;
  /**
   * Returns a `ZipFile` that represents the archived contents of this
   * bundle.
   */
  getZipFile(): JavaObject<"java.util.zip.ZipFile">;
  /**
   * Returns a `URL` that can be used as a base URL to access the
   * archived contents of this bundle without linking it against the
   * application.
   */
  getBaseURL(): JavaObject<"java.net.URL">;
  /**
   * Writes a copy of the plug-in bundle to `destination`. The copy of
   * the bundle will always be in `FORMAT_PLAIN`, but is otherwise
   * identical to the original bundle. The newly created bundle is returned as
   * a `PluginBundle`.
   * <p>
   * It is valid to use the file containing this bundle as the destination. In
   * this case, `this` is returned if the bundle is already unwrapped.
   * If the bundle is wrapped, it is unwrapped in place, replacing the
   * original file. In this case, this bundle's state is updated to reflect
   * the new status of the file.
   */
  copy(p0: JavaObject<"java.io.File">): PluginBundle;
  /**
   * Convert the plug-in bundle file into a wrapped version, replacing the
   * original file. If the file is already wrapped, this method does nothing.
   */
  wrap(): void;
  /**
   * Copies the bundle content into a ZIP archive with no file compression
   * (all files in the archive are `STORE`d). There are two primary
   * reasons for wanting an uncompressed archive:
   * <ol>
   * <li>When the plug-in will actually be run from the bundle in question
   * (i.e., when installing the bundle): after an initial access, the file
   * content will generally be found in the file system cache, so the
   * decompression overhead is not compensating for slow I/O operations.
   * <li>When the bundle file is going to be compressed again, such as when
   * creating an archive of plug-in bundles for distribution. Compressing
   * already compressed data generally achieves worse compression ratios than
   * only compressing once.
   * </ol>
   */
  createUncompressedArchive(): JavaObject<"java.io.File">;
  /**
   * Returns the storage format of this bundle, either `#FORMAT_PLAIN`
   * or `#FORMAT_WRAPPED`.
   * <p>
   * Note that if the file has been modified outside of this class between the
   * time this object was constructed and the the time this method is called,
   * this value may be out of date.
   */
  getFormat(): number;
  /**
   * Returns the apparent type of this bundle file, based on the file name's
   * extension. This will be one of `TYPE_LIBRARY`, `TYPE_THEME`,
   * `TYPE_EXTENSION`, `TYPE_PLUGIN`, or `TYPE_UNKNOWN`.
   */
  getType(): number;
  /**
   * Returns the apparent type of an arbitrary bundle file, based on the file
   * name's extension. The passed-in value can be any object; the object's
   * string value is used. This will be one of `TYPE_LIBRARY`,
   * `TYPE_THEME`, `TYPE_EXTENSION`, `TYPE_PLUGIN`, or
   * `TYPE_UNKNOWN`.
   */
  static getBundleType(p0: JavaObject<"java.lang.Object">): number;
  /**
   * Returns a large or small icon that can be used to represent a plug-in
   * bundle in message dialogs, etc. A valid icon is returned even if file is
   * `null`. However, if a valid plug-in file is named, the returned
   * icon may more accurately reflect the file's contents.
   */
  static getIcon(p0: JavaObject<"java.lang.Object">, p1: boolean): JavaObject<"ca.cgjennings.ui.theme.ThemedIcon">;
  /**
   * Returns the storage format of an arbitrary bundle file, which will be one
   * of `FORMAT_PLAIN`, `FORMAT_WRAPPED`, or
   * `FORMAT_INVALID`.
   */
  static getBundleFormat(p0: JavaObject<"java.io.File">): number;
  /**
   * Performs cleanup when a plug-in bundle instance is no longer required. If
   * a temporary copy of the bundle file was created in `FORMAT_PLAIN`,
   * calling this method will delete the temporary file. If this method is not
   * called, the temporary file will be deleted when the application
   * terminates. It is safe to continue using this instance after calling
   * `dispose()`, though potentially inefficient.
   * 
   * <p>
   * <b>Note:</b> In no event will calling this method delete the original
   * file. Only temporary files created during processing will be affected.
   */
  dispose(): void;
  /**
   * Returns a string representation of this bundle instance, including the
   * class name, file name, and bundle format.
   */
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_PluginBundle = PluginBundle;

/**
 * A plug-in context is passed to a plug-in when it is initialized, shown, or
 * hidden. It provides information about the context in which the plug-in code
 * is being executed.
 * 
 * <p>
 * To ease plug-in development, when a script is run directly from a code editor
 * window the script will be provided with a <i>dummy context instance</i>. A
 * dummy context is mostly compatible with a true context, but its
 * `#getPlugin` and `#getInstalledPlugin` methods will both return
 * `null`. Also, all dummy contexts share a single setting namespace, so
 * any plug-in settings that you create may vary depending on whether the script
 * is running from an installed plug-in or is being tested by running it from a
 * script editor.
 * 
 * <p>
 * <b>Note:</b> The scope and purpose of the plug-in context has changed
 * significantly in Strange Eons 3. Most things that a plug-in context was used
 * for in previous releases, such as looking up the game locale, can now be
 * accessed directly by the plug-in itself. The interface definition has changed
 * accordingly, meaning that older compiled plug-ins will need to be updated.
 * Scripts, however, will be given a context that provides backwards-compatible
 * implementations of most of the 2.x methods if the application is running in
 * compatibility mode.
 */
declare interface PluginContext {
  /**
   * Returns the plug-in instance that this context was created for. Returns
   * `null` if this is a script running with a dummy context.
   */
  getPlugin(): Plugin;
  /**
   * Returns an `AbstractInstalledPlugin` instance that is managing the
   * plug-in instance returned by `#getPlugin()`. This will either be an
   * instance of `InstalledPlugin` or `InstalledExtension`,
   * depending on the type of plug-in. Returns `null` if this is a
   * script running with a dummy context.
   */
  getInstalledPlugin(): AbstractInstalledPlugin;
  /**
   * Provides a hint about whether the plug-in should perform optional
   * initialization steps. If this method returns `true`, then the
   * plug-in is only being initialized to determine its name, version,
   * description, and/or type. The plug-in may use this as a hint that it need
   * only perform enough initialization to provide these services. This
   * instance of the plug-in will never be shown.
   */
  isInformationProbe(): boolean;
  /**
   * Returns a `Settings` instance that can be used to read and write
   * user settings using this plug-in's namespace. Any settings that you
   * create through this settings instance will exist in user settings (and
   * hence be saved between application runs), but have its keys transparently
   * decorated with a unique prefix so that this plug-in's settings cannot
   * clash with the main application settings or the settings of other
   * plug-ins.
   */
  getSettings(): JavaObject<"resources.Settings">;
  /**
   * Returns a bit mask representing the modifier keys that were held down
   * when the plug-in was activated. This method is only useful for
   * `ACTIVATED` plug-ins, and only for the context passed in when the
   * plug-in's
   * boolean)
   * method is called. In all other cases, it will return 0.
   * 
   * <p>
   * To use the result of this method, combine the modifiers that you wish to
   * test for using binary or (|) to create a mask value. Then check that the
   * bitwise and (&) of the return value and your mask are equal to your
   * mask:
   * 
   * 
   * <p>
   * Obtaining the modifiers held when a plug-in was activated can be used to
   * provide alternate modes of operation for a plug-in. Be aware, however,
   * that the user may assign a keyboard accelerator to the plug-in that
   * conflicts with your interpretation of the modifier values.
   */
  getModifiers(): number;
  /**
   * A modifier constant indicating that a Shift key was held down.
   */
  readonly SHIFT: number;
  /**
   * A modifier constant indicating that an Alt key was held down.
   */
  readonly ALT: number;
  /**
   * A modifier constant indicating that a Control or Ctrl key was held down.
   */
  readonly CONTROL: number;
  /**
   * A modifier constant indicating that a Control or Ctrl key was held down.
   */
  readonly CTRL: number;
  /**
   * A modifier constant indicating that a Meta key was held down.
   */
  readonly META: number;
  /**
   * A modifier constant indicating that the Command key (on Apple computers)
   * was held down.
   */
  readonly COMMAND: number;
  /**
   * A modifier constant indicating that the key used as a menu accelerator
   * key on this platform was held down. (For example, it maps to Ctrl on
   * Windows and Command on Mac.)
   */
  readonly MENU: number;
  getUILocale(): JavaObject<"java.util.Locale">;
  getGameLocale(): JavaObject<"java.util.Locale">;
  addUIText(p0: JavaObject<"java.util.Locale">, p1: string): void;
  addGameText(p0: JavaObject<"java.util.Locale">, p1: string): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_PluginContext = PluginContext;

/**
 * A factory for `PluginContext` instances.
 */
declare class PluginContextFactory {
  /**
   * Creates a plug-in context for the plug-in currently managed by the
   * specified installed plug-in instance.
   */
  static createContext(p0: AbstractInstalledPlugin, p1: number): PluginContext;
  /**
   * Creates a plug-in context suitable for probing the plug-in currently
   * managed by the specified installed plug-in instance.
   */
  static createProbeContext(p0: AbstractInstalledPlugin, p1: Plugin): PluginContext;
  /**
   * Creates a context for a plug-in. The plug-in must be the active plug-in
   * instance for an `InstalledPlugin`.
   */
  static createContext(p0: Plugin, p1: number): PluginContext;
  /**
   * Creates a context suitable for probing a plug-in. The plug-in must be the
   * active plug-in instance for an `InstalledPlugin`.
   */
  static createProbeContext(p0: Plugin): PluginContext;
  /**
   * Returns a dummy context. Dummy contexts are used when a script is run
   * from a code editor. They provide basic functionality so that plug-in
   * developers can test plug-in scripts by running the script directly from
   * the editor.
   */
  static createDummyContext(): PluginContext;
  /**
   * Returns a dummy context. Dummy contexts are used when a script is run
   * from a code editor. They provide basic functionality so that plug-in
   * developers can test plug-in scripts by running the script directly from
   * the editor.
   */
  static createDummyContext(p0: number): PluginContext;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_PluginContextFactory = PluginContextFactory;

/**
 * This is an unchecked exception that can be thrown from within a plug-in when
 * an unexpected error occurs from which the plug-in cannot recover. If it is
 * thrown while the plug-in is being initialized, it will prevent the plug-in
 * form being loaded.
 */
declare class PluginError {
  /**
   * Creates a plug-in error with no specific error message.
   */
  constructor();
  /**
   * Creates a plug-in error with the given error message.
   */
  constructor(p0: string);
  /**
   * Creates a plug-in error with the specified exception set as the root
   * cause.
   */
  constructor(p0: JavaObject<"java.lang.Throwable">);
  /**
   * Creates a plug-in error with the given error message that indicates the
   * specified exception as the root cause.
   */
  constructor(p0: string, p1: JavaObject<"java.lang.Throwable">);
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_PluginError = PluginError;

/**
 * A PluginException is thrown when a plug-in cannot be instantiated or there is
 * an unexpected error in the plug-in system.
 */
declare class PluginException {
  constructor(p0: JavaObject<"java.lang.Throwable">);
  constructor(p0: string, p1: JavaObject<"java.lang.Throwable">);
  constructor(p0: string);
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_PluginException = PluginException;

/**
 * Represents the information stored in a plug-in bundle's root file. This
 * includes the bundle's `CatalogID`, the plug-in objects contained in the
 * bundle, the bundle's startup priority, and other properties. If the bundle is
 * not stored in a plain format, creating a `PluginRoot` for the bundle
 * will convert it in place.
 */
declare class PluginRoot {
  /**
   * Read root file information from a plug-in bundle. Typically, this
   * constructor is not used directly. Instead, the root is obtained using
   * `PluginBundle#getPluginRoot()`, which caches the result.
   */
  constructor(p0: PluginBundle);
  /**
   * Read root file information directly from a root file, such as one stored
   * in a project folder.
   */
  constructor(p0: JavaObject<"java.io.File">);
  /**
   * Creates a root file by parsing a string that uses the root file format.
   */
  constructor(p0: string);
  /**
   * Converts a plug-in identifier into the normalized form expected by the
   * plug-in system. Scripts must start with "script:" followed by a "res:"
   * URL; classes must not start with "class:".
   * 
   * <p>
   * <b>Note:</b> Identifiers returned by `#getPluginIdentifiers()` will
   * already be in normal form.
   * 
   * <p>
   * The normalization process consists of the following:
   * <ol>
   * <li>Entries that end with ".js" and do not start with "class:" are
   * treated as scripts and will start with "script:" if they did not
   * previously.
   * <li>Entries that start with "res://" are treated as scripts and will
   * start with "script:" if they did not previously.
   * <li>All scripts will identify the script location by res:// URL.
   * <li>Class entries that start with "class:" will have this prefix removed.
   * <li>Class entries that end with ".class" or ".java" will have this suffix
   * removed.
   * </ol>
   */
  static normalizePluginIdentifier(p0: string): string;
  /**
   * Converts a plug-in identifier into a short, human-friendly form. The
   * decorated format is used by this class to create externalized identifiers
   * (as with `#toString`). The decorated form is equivalent to the
   * normalized form except that scripts will not start with "script:". (This
   * is acceptable since in normal form they will start with "res://", which
   * is not valid in a class name.)
   */
  static decoratePluginIdentifier(p0: string): string;
  /**
   * Returns the plug-in bundle that this root belongs to, or `null` if
   * this root object was not created from a bundle.
   */
  getBundle(): PluginBundle;
  /**
   * Returns the comment lines located at the top of the root file, if any.
   * The returned text will include the comment marker characters ('#' or
   * '!').
   */
  getComments(): string;
  /**
   * Sets the text of a comment that will be placed at the top of the root
   * file. Any existing comment block will be replaced. Lines in the comment
   * string should be separated by a newline character. Any lines that do not
   * already start with a comment marker ('#' or '!') will cause an
   * `IllegalArgumentException` to be thrown.
   */
  setComments(p0: string): void;
  /**
   * Returns the bundle's load priority as an integer.
   */
  getPriority(): number;
  /**
   * Sets the bundle's load priority from an integer value. Bundles are loaded
   * in order of their priority values, from lowest to highest. That is,
   * setting this to a lower value gives the bundle a higher load priority. If
   * the priority value corresponds to one of the special named priorities
   * ("GAME", "EXPANSION, "HIGH", "NORMAL", "LOW"), then writing the root file
   * will write the value as the keyword rather than an integer string. If the
   * value corresponds to the default load priority, then the key will be
   * omitted altogether.
   */
  setPriority(p0: number): void;
  /**
   * Returns the catalog ID for this root file, or `null` if none is
   * defined.
   */
  getCatalogID(): JavaObject<"ca.cgjennings.apps.arkham.plugins.catalog.CatalogID">;
  /**
   * Sets the catalog ID for this root file.
   */
  setCatalogID(p0: JavaObject<"ca.cgjennings.apps.arkham.plugins.catalog.CatalogID">): void;
  /**
   * Returns the identifier of the {@linkplain InstallationActions installer
   * class or script} for this root file.
   */
  getInstallerIdentifier(): string;
  /**
   * Sets the identifier of the {@linkplain InstallationActions installer
   * class or script} to run during installation or uninstallation of the
   * associated plug-in bundle. Setting this to `null` will clear the
   * current installer, if any.
   */
  setInstallerIdentifier(p0: string): void;
  /**
   * Returns an array of the compiled class and script identifiers that
   * represent plug-ins (or themes) stored in this bundle.
   */
  getPluginIdentifiers(): string[];
  /**
   * Replaces the existing plug-in identifiers with the identifiers in the
   * specified array.
   */
  setPluginIdentifiers(p0: string[]): void;
  /**
   * Adds a new plug-in identifier to the list of identifiers. Does nothing if
   * the plug-in is already listed.
   */
  addPluginIdentifier(p0: string): void;
  /**
   * Removes a new plug-in identifier from the list of identifiers. Does
   * nothing if the plug-in is not listed.
   */
  removePluginIdentifier(p0: string): void;
  /**
   * Sets the value of a client property, or removes the property if
   * `value` is `null`.
   */
  putClientProperty(p0: string, p1: string): void;
  /**
   * Returns the value of a client property, or `null` if the property
   * is not defined.
   */
  getClientProperty(p0: string): string;
  /**
   * Returns the value of a client property, or `null` if the property
   * is not defined. The property will be localized for the
   * {@linkplain Language#getInterface() user interface language}, if
   * possible.
   */
  getLocalizedClientProperty(p0: string): string;
  /**
   * Returns an immutable set of all client property keys that are defined at
   * the time the method is called.
   */
  getClientPropertyKeys(): JavaObject<"java.util.Set">;
  /**
   * Returns an array of messages describing syntax errors in the file. The
   * returned array will contain one element for each error.
   */
  getErrors(): string[];
  /**
   * Writes this plug-in root as a new archive file entry (with the name
   * <tt>eons-plugin</tt>) to an archive output stream.
   */
  writeToBundleArchive(p0: JavaObject<"java.util.zip.ZipOutputStream">): void;
  /**
   * Writes this plug-in root to a UTF-8 encoded text file.
   */
  writeToFile(p0: JavaObject<"java.io.File">): void;
  /**
   * Updates the plug-in bundle that this plug-in was created from so that its
   * root file matches the current state of this root. This may be a lengthy
   * operation, as the bundle must first be copied and then the original file
   * overwritten.
   */
  updateBundle(): void;
  /**
   * Compares two roots based on their priorities. This implements a natural
   * sort order for plug-in roots that sorts them into their preferred order
   * for installation.
   */
  compareTo(p0: PluginRoot): number;
  /**
   * Returns a string that is equivalent to the code in the original root
   * file, though not necessarily identical. It may leave out some comments,
   * blank lines, or invalid lines, may store keys in a different order, and
   * may use more modern syntax where applicable.
   */
  toString(): string;
  /**
   * Returns `true` if and only if the specified object is a root file
   * with the same {@linkplain #toString() string representation}.
   */
  equals(p0: JavaObject<"java.lang.Object">): boolean;
  /**
   * Returns a hash code for this root file.
   */
  hashCode(): number;
  /**
   * The name of the file that contains the plug-in root in a bundle file
   * ("eons-plugin").
   */
  static readonly ROOT_FILE: string;
  /**
   * The prefix that may explicitly prefix a scripted plug-in entry. Present
   * in {@linkplain #normalizePluginIdentifier(java.lang.String) normal form}.
   */
  static readonly SCRIPT_PREFIX: string;
  /**
   * The prefix that may explicitly prefix a compiled plug-in entry. Not
   * present in {@linkplain #normalizePluginIdentifier(java.lang.String) normal form}.
   */
  static readonly CLASS_PREFIX: string;
  /**
   * The property key in the root file that describes the catalog ID.
   */
  static readonly KEY_ID: string;
  /**
   * The property key that defines the bundle's load priority. When a group of
   * plug-ins is discovered, the priority values will be used to determine the
   * order that the plug-ins are installed in. This is mainly useful for
   * extensions, where an extension that installs additional material for a
   * game might rely on the game plug-in already being installed. The priority
   * is also used to group plug-ins in the
   * <b>Toolbox</b> menu.
   */
  static readonly KEY_PRIORITY: string;
  /**
   * Property key that identifies a script to run after installing and before
   * uninstalling the plug-in bundle.
   */
  static readonly KEY_INSTALL_SCRIPT: string;
  /**
   * A predefined priority value used when the value of the priority key is
   * the string "GAME". Equivalent to the value 100.
   */
  static readonly PRIORITY_GAME: number;
  /**
   * A predefined priority value used when the value of the priority key is
   * the string "EXPANSION". Equivalent to the value 500.
   */
  static readonly PRIORITY_EXPANSION: number;
  /**
   * A predefined priority value used when the value of the priority key is
   * the string "HIGH". Equivalent to the value 1000.
   */
  static readonly PRIORITY_HIGH: number;
  /**
   * A predefined priority value used when the value of the priority key is
   * the string "NORMAL". Equivalent to the value 5000.
   */
  static readonly PRIORITY_NORMAL: number;
  /**
   * A predefined priority value used when the value of the priority key is
   * the string "LOW". Equivalent to the value 10000.
   */
  static readonly PRIORITY_LOW: number;
  /**
   * The default priority used when no value is specified in the root file.
   */
  static readonly PRIORITY_DEFAULT: number;
  /**
   * The name of the plug-in bundle. The name returned by the plug-in(s) takes
   * precedence, so this is useful mainly for library bundles.
   */
  static readonly CLIENT_KEY_NAME: string;
  /**
   * The description of the plug-in bundle. The description returned by the
   * plug-in(s) takes precedence, so this is useful mainly for library
   * bundles.
   */
  static readonly CLIENT_KEY_DESCRIPTION: string;
  /**
   * Resource URL string of a representative image for the bundle. Used for
   * library bundles, since they contain no plug-ins.
   */
  static readonly CLIENT_KEY_IMAGE: string;
  /**
   * A comma-separated list of interface locales supported by the plug-in.
   */
  static readonly CLIENT_KEY_UI_LANGUAGES: string;
  /**
   * A comma-separated list of game locales supported by the plug-in.
   */
  static readonly CLIENT_KEY_GAME_LANGUAGES: string;
  /**
   * The plug-in name that will be shown in the catalogue if a catalogue
   * listing is extracted from this root file.
   */
  static readonly CLIENT_KEY_CATALOG_NAME: string;
  /**
   * The plug-in description that will be shown in the catalogue if a
   * catalogue listing is extracted from this root file.
   */
  static readonly CLIENT_KEY_CATALOG_DESCRIPTION: string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_PluginRoot = PluginRoot;

/**
 * A plug-in that allows editing and running small scripts from within Strange
 * Eons without the need to create a project or script file. This can be used to
 * test small snippets of code, hack game components, or to experiment with the
 * language or APIs.
 */
declare class QuickscriptPlugin {
  /**
   * Creates a new instance of the plug-in. This is called by the application
   * when the plug-in is being started.
   */
  constructor();
  /**
   * Returns the window that is used to display the script editor when the
   * plug-in is activated.
   */
  getWindow(): JavaObject<"java.awt.Window">;
  /**
   * Returns the editor component used to edit script files. This can be used
   * to add custom commands or modify the edited script.
   */
  getEditor(): JavaObject<"ca.cgjennings.ui.textedit.CodeEditorBase">;
  /**
   * Run the current script.
   */
  run(p0: boolean): void;
  initializePlugin(p0: PluginContext): boolean;
  unloadPlugin(): void;
  getPluginName(): string;
  getPluginDescription(): string;
  getPluginVersion(): number;
  showPlugin(p0: PluginContext, p1: boolean): void;
  isPluginShowing(): boolean;
  getPluginType(): number;
  getPluginIcon(): JavaObject<"ca.cgjennings.ui.theme.ThemedIcon">;
  isPluginUsable(): boolean;
  getDefaultAcceleratorKey(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_QuickscriptPlugin = QuickscriptPlugin;

/**
 * A window that provides a console that can be written to. The console supports
 * both an output stream and an error stream, each of which is displayed in its
 * own style in the window. Plain text output sent to the console will also be
 * sent to the
 * {@linkplain System#out standard output}/{@linkplain System#err standard error}
 * streams. In addition to supporting plain text, is possible to write null {@linkplain ca.cgjennings.apps.arkham.plugins.ScriptConsole.ConsolePrintWriter#insertImage(java.awt.Image) images},
 * {@linkplain ca.cgjennings.apps.arkham.plugins.ScriptConsole.ConsolePrintWriter#insertComponent(java.awt.Component) user interface components},
 * and blocks of simple
 * {@linkplain ca.cgjennings.apps.arkham.plugins.ScriptConsole.ConsolePrintWriter#insertHTML(java.lang.String) HTML code}
 * to the console.
 * 
 * <p>
 * The console recognizes text patterns characteristic of the stack trace
 * elements printed when an exception is thrown, and is capable of opening the
 * associated source files.
 * 
 * <p>
 * <b>Note:</b> Instead of creating a new console window, use the {@linkplain ScriptMonkey#getSharedConsole() shared console
 * created by the scripting system}.
 */
declare class ScriptConsole {
  /**
   * Creates new output console window.
   */
  constructor(p0: JavaObject<"java.awt.Frame">);
  setVisible(p0: boolean): void;
  /**
   * Returns an output stream that can be used to write to the stdout stream
   * of the console. No translation is performed on the bytes written to this
   * stream.
   */
  getOutputStream(): JavaObject<"java.io.OutputStream">;
  /**
   * Returns an output stream that can be used to write to the stdout
   * "information" stream of the console.
   */
  getInfoStream(): JavaObject<"java.io.OutputStream">;
  /**
   * Returns an output stream that can be used to write to the stderr
   * "warning" stream of the console.
   */
  getWarningStream(): JavaObject<"java.io.OutputStream">;
  /**
   * Returns an output stream that can be used to write to the stderr stream
   * of the console. No translation is performed on the bytes written to this
   * stream.
   */
  getErrorStream(): JavaObject<"java.io.OutputStream">;
  /**
   * Returns a `PrintWriter` that can be used to write to the stdout
   * stream of the console.
   */
  getWriter(): JavaObject<"ca.cgjennings.apps.arkham.plugins.ScriptConsole.ConsolePrintWriter">;
  /**
   * Returns a `PrintWriter` that can be used to write to the stdout
   * "information" stream of the console.
   */
  getInfoWriter(): JavaObject<"ca.cgjennings.apps.arkham.plugins.ScriptConsole.ConsolePrintWriter">;
  /**
   * Returns a `PrintWriter` that can be used to write to the stderr
   * "warning" stream of the console.
   */
  getWarningWriter(): JavaObject<"ca.cgjennings.apps.arkham.plugins.ScriptConsole.ConsolePrintWriter">;
  /**
   * Returns a `PrintWriter` that can be used to write to the stderr
   * stream of the console.
   */
  getErrorWriter(): JavaObject<"ca.cgjennings.apps.arkham.plugins.ScriptConsole.ConsolePrintWriter">;
  /**
   * Flush all pending console output.
   */
  flush(): void;
  /**
   * Request that writes to the stdout stream of this console be queued up
   * until a subsequent call to `#flush()`. It is not always possible to
   * obey this request.
   */
  queue(): void;
  clear(): void;
  /**
   * Returns the current console text.
   */
  getHistoryText(): JavaObject<"java.lang.Object">;
  /**
   * Moves the scrollbar to the first line.
   */
  scrollToTop(): void;
  /**
   * Moves the scrollbar to the last line.
   */
  scrollToBottom(): void;
  getIcon(): JavaObject<"javax.swing.Icon">;
  /**
   * Returns a description of the error at the offset into the console text
   * under the specified point in the console window. Returns `null` if
   * the line at that point does not represent a valid stack trace entry.
   */
  getErrorAtPoint(p0: JavaObject<"java.awt.Point">): ConsoleErrorLocation;
  /**
   * Returns a description of the error at the offset into the console text
   * under the specified point in the console window. Returns
   * `null` if the line at that point does not represent a valid
   * stack trace entry.
   */
  getErrorAtPoint(p0: JavaObject<"java.awt.geom.Point2D">): ConsoleErrorLocation;
  /**
   * Returns a description of the error at the line at offset `pos` in
   * the script console's text, or `null` if that line is not a stack
   * trace line. The script console does not remember which lines are produced
   * from a script stack trace. Rather, it attempts to parse lines on demand
   * to extract the needed information. Therefore it can be fooled by lines
   * that closely mimic the format of script stack traces.
   * <p>
   * If the line at the requested position cannot be parsed as a script stack
   * trace, then the immediately following line will also be tried. This is a
   * convenience in case the requested line is the line of the error message
   * rather than a trace element.
   */
  getErrorAtOffset(p0: number): ConsoleErrorLocation;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_ScriptConsole = ScriptConsole;

/**
 * This interface is implemented by plug-ins that operate by executing scripts.
 */
declare interface ScriptedPlugin {
  /**
   * Return the name of the script file the plug-in executes; this might not
   * be an actual path depending on the script's origin.
   */
  getScriptFile(): string;
  /**
   * Returns the `ScriptMonkey` for the script being run by the plug-in.
   * This encapsulates the script's execution context. If the plug-in creates
   * contexts dynamically as it runs scripts, the plug-in may return
   * `null` if it is not currently executing a script.
   */
  getScriptMonkey(): ScriptMonkey;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_ScriptedPlugin = ScriptedPlugin;

/**
 * A `Runnable` that can execute script code in another thread. This can
 * be used to parallelize script code using `SplitJoin`. It is also used
 * by the `threads` library to support with script code.
 */
declare class ScriptedRunnable {
  /**
   * A runnable that executes the script code represented by the specified
   * `ScriptedRunnable.Future` instance. From script code, a
   * `ScriptedRunnable` can be instantiated by passing any function to
   * this constructor. A trivial example:
   */
  constructor(p0: JavaObject<"ca.cgjennings.apps.arkham.plugins.ScriptedRunnable.Future">);
  /**
   * Implements the `Runnable` interface required for threads and
   * `SplitJoin` tasks. This will perform the necessary setup to execute
   * script code in a given thread, call the scripted function (with no
   * arguments), then clean up the script execution environment.
   */
  run(): void;
  /**
   * Returns the return value of the script function. If an exception was
   * thrown by the function, it will be thrown when this is called. If the
   * function has not completed or returned no value, returns `null`.
   */
  getReturnValue(): JavaObject<"java.lang.Object">;
  /**
   * Returns `true` if the runnable has completed.
   */
  hasReturnValue(): boolean;
  /**
   * Returns a unique default name for a thread running in a script. The name
   * consists of the text "Scripted Thread", a space, and an integer that
   * increases monotonically with each call.
   */
  static getDefaultThreadName(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_ScriptedRunnable = ScriptedRunnable;

/**
 * A `ScriptMonkey` manages the execution of a script from Strange Eons.
 */
declare class ScriptMonkey {
  /**
   * If a component's private settings set this key, then the script it
   * contains will be executed when the component is installed in an editor.
   */
  static readonly ON_INSTALL_EVENT_KEY: string;
  /**
   * If a component's private settings set this key, then `Sheet`s
   * evaluate the script it contains and call the function
   * `onPaint( Graphics2D, GameComponent, Sheet )`.
   */
  static readonly ON_PAINT_EVENT_KEY: string;
  /**
   * A boolean setting key that stores whether the script output console
   * should be cleared before running a script. This applies to user-initiated
   * actions, like right-clicking on a script editor and choosing <b>Run</b>.
   * It has no effect in other circumstances, such as when plug-ins are being
   * loaded.
   */
  static readonly CLEAR_CONSOLE_ON_RUN_KEY: string;
  /**
   * Creates a new `ScriptMonkey` that can be used to execute script
   * code.
   */
  constructor(p0: string);
  /**
   * The script engine tracks two identifiers for the source of the script.
   * One is the "sourcefile" variable available to the script. When a plug-in
   * is running, this will normally be the same name as the other, true,
   * identifier. But when running a script "on demand", as from the project
   * <b>Run</b> command or the <b>Quickscript</b> window, then the
   * `ScriptMonkey` will typically be constructed using the file name
   * "Quickscript", because many scripts check for this and change their
   * behaviour accordingly. (For example, the source code for a plug-in might
   * run a test of the plug-in functionality.) However, in this case the
   * script will also report the identifier "Quickscript" in error messages,
   * which may not be ideal. This method can be used to set the internal name
   * to a different value than the one available to the script, so that error
   * messages display a more appropriate name.
   */
  setInternalFileName(p0: string): void;
  /**
   * Returns the shared script console.
   */
  static getSharedConsole(): ScriptConsole;
  /**
   * Attaches this script monkey to the shared console. Input from the console
   * will be executed in the context of this monkey until the binding is
   * changed.
   */
  bindToConsoleInput(): void;
  /**
   * The reserved variable name for the
   * {@linkplain StrangeEons application instance} (`Eons`)
   */
  static readonly VAR_APPLICATION: string;
  /**
   * The reserved variable name for the script's
   * PluginContext (`PluginContext`).
   */
  static readonly VAR_CONTEXT: string;
  /**
   * The reserved variable name for the active (edited) game component
   * (`Component`).
   */
  static readonly VAR_COMPONENT: string;
  /**
   * The reserved variable name for the active (selected) editor
   * (`Editor`).
   */
  static readonly VAR_EDITOR: string;
  /**
   * The reserved variable name for the source file name (`sourcefile`).
   */
  static readonly VAR_FILE: string;
  /**
   * The standard encoding for script code stored in a file (UTF-8).
   */
  static readonly SCRIPT_FILE_ENCODING: JavaObject<"java.nio.charset.Charset">;
  /**
   * Returns an object that implements a Java interface by calling script
   * functions. Functions that are not defined in the evaluated script code
   * will do nothing. If such missing functions return a value in the
   * specified interface, they will return zero if the return type is a
   * primitive numeric type, or `null` otherwise.
   */
  implement(p0: JavaObject<"java.lang.Class">): JavaObject<"java.lang.Object">;
  /**
   * Evaluates a script from a URL. Any errors will be displayed on the script
   * console.
   */
  eval(p0: JavaObject<"java.net.URL">): JavaObject<"java.lang.Object">;
  /**
   * Evaluates a script from a reader. Any errors will be displayed on the
   * script console.
   */
  eval(p0: JavaObject<"java.io.Reader">): JavaObject<"java.lang.Object">;
  /**
   * Evaluates a script stored in a string. Any errors will be displayed on
   * the script console.
   */
  eval(p0: string): JavaObject<"java.lang.Object">;
  /**
   * Call a script function, returning `null` without displaying an
   * error if the method does not exist. If a script error occurs, an error
   * message is displayed and `null` is returned.
   */
  ambivalentCall(p0: string, ...p1: JavaObject<"java.lang.Object">[]): JavaObject<"java.lang.Object">;
  /**
   * Call a script function. If the function does not exist, an error message
   * is displayed and a `NoSuchMethodException` exception is returned.
   * If a script error occurs, the error is printed on the console and
   * returned. Otherwise, the return value of the function (or `null`)
   * is returned.
   */
  call(p0: string, ...p1: JavaObject<"java.lang.Object">[]): JavaObject<"java.lang.Object">;
  /**
   * Bind a value to a variable name in the global scope of the script.
   */
  bind(p0: string, p1: JavaObject<"java.lang.Object">): void;
  /**
   * Binds the specified `PluginContext` to the global scope.
   */
  bind(p0: PluginContext): void;
  /**
   * Handles an error as if it was an uncaught exception thrown from a script.
   */
  static scriptError(p0: JavaObject<"java.lang.Throwable">): void;
  /**
   * Runs a script file stored in a resource file. The script is simply
   * evaluated; no specific function is called or result captured. Returns
   * `true` if the script was loaded and run without error,
   * `false` otherwise.
   */
  static runResourceScript(p0: string, p1: boolean): boolean;
  /**
   * Runs a resource creation script stored in a resource file. The script is
   * evaluated and then its `createResource()` method is invoked. The
   * result of that function is then returned. If there is an error loading or
   * running the script, a `null` value is returned. If the script is
   * missing, an error message is shown. If there is an error in the script,
   * it is displayed in the output console.
   */
  static runResourceCreationScript(p0: string): JavaObject<"java.lang.Object">;
  /**
   * If the debugger is enabled, sets whether a breakpoint should be set at
   * the start of the next script evaluation. This setting reverts to false
   * when the next script is evaluated. If the debugger is not enabled, this
   * method has no effect.
   */
  setBreakpoint(p0: boolean): void;
  /**
   * Sets the `Settings` object that is used to look up settings with
   * <tt>$<i>setting_name</i></tt> syntax.
   */
  setSettingProvider(p0: JavaObject<"resources.Settings">): void;
  /**
   * Returns the `Settings` object that is used to look up settings with
   * <tt>$<i>setting_name</i></tt> syntax.
   */
  getSettingProvider(): JavaObject<"resources.Settings">;
  /**
   * Sets the `Language` object that is used to look up interface
   * strings with <tt>@<i>string_key</i></tt> syntax. Passing `null`
   * will reset the language to `Language.getInterface()`.
   */
  setUiLangProvider(p0: JavaObject<"resources.Language">): void;
  /**
   * Returns the `Language` object that is used to look up interface
   * strings with <tt>@<i>string_key</i></tt> syntax.
   */
  getUiLangProvider(): JavaObject<"resources.Language">;
  /**
   * Sets the `Language` object that is used to look up game strings
   * with <tt>#<i>string_key</i></tt> syntax. Passing `null` will reset
   * the language to `Language.getGame()`.
   */
  setGameLangProvider(p0: JavaObject<"resources.Language">): void;
  /**
   * Returns the `Language` object that is used to look up game strings
   * with <tt>#<i>string_key</i></tt> syntax.
   */
  getGameLangProvider(): JavaObject<"resources.Language">;
  /**
   * Evaluate a library file within the current script context. This method is
   * not intended for external use, although nothing prevents it. It is
   * invoked from within scripts in order to process `useLibrary()`
   * calls.
   */
  static includeLibrary(p0: JavaObject<"javax.script.ScriptEngine">, p1: string): void;
  /**
   * Returns a library as a string. If the string contains <tt>:</tt>, it is
   * treated as a URL and the library is fetched from that location.
   * Otherwise, it is assumed to be a standard library that lives in
   * <tt>resources/libraries</tt>. In this case, the ".js" extension is added
   * automatically.
   */
  static getLibrary(p0: string): string;
  /**
   * Returns `true` if a library identifier is actually a URL. For
   * example, it would return `false` for "imageutils", but `true`
   * for "res://my/library.js".
   */
  static isLibraryNameAURL(p0: string): boolean;
  /**
   * Returns a string describing the current file and line of the script
   * running on the current thread.
   */
  static getCurrentScriptLocation(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_ScriptMonkey = ScriptMonkey;

/**
 * An evaluator factory that creates evaluators for <script> tags in
 * `MarkupRenderer`s.
 */
declare class StrangeEonsEvaluatorFactory {
  constructor();
  createEvaluator(p0: JavaObject<"ca.cgjennings.layout.MarkupRenderer">): JavaObject<"ca.cgjennings.layout.Evaluator">;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_StrangeEonsEvaluatorFactory = StrangeEonsEvaluatorFactory;

/**
 * This dialog class is used to help create dialogs from containers in the
 * uilayout scripting library.
 * 
 * This class is public only to allow access from script code; there is no need
 * for regular code to refer to this class.
 */
declare class UILibraryDialogTemplate {
  /**
   * Creates new form UILibraryDialogTemplate
   */
  constructor(p0: JavaObject<"java.awt.Frame">, p1: boolean, p2: JavaObject<"java.awt.Component">, p3: JavaObject<"javax.swing.Icon">, p4: string, p5: string);
  static getDefaultIcon(): JavaObject<"javax.swing.Icon">;
  handleOKAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  handleCancelAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  getCloseButton(): number;
  setVisible(p0: boolean): void;
  getOKButton(): JavaObject<"javax.swing.JButton">;
  getCancelButton(): JavaObject<"javax.swing.JButton">;
  showDialog(): number;
  getContent(): JavaObject<"java.awt.Component">;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_UILibraryDialogTemplate = UILibraryDialogTemplate;

/**
 * Helper methods and classes used to support implementation of the UI script
 * libraries (<a href='scriptdoc:uicontrols'>uicontrols</a>,
 * <a href='scriptdoc:uilayout'>uilayout</a>, and
 * <a href='scriptdoc:uibindings'>uibindings</a>).
 * 
 * This class is public only to allow access from script code; there is no need
 * for regular code to refer to this class.
 */
declare class UILibraryHelper {
  /**
   * Support method used to help implement container layout for the
   * <a href='scriptdoc:uilayout#StackcontrolAbstractContainer'>Stack</a>
   * layout container.
   */
  static createStack(p0: JavaObject<"java.lang.Object">[]): JavaObject<"javax.swing.JPanel">;
  static createPane(p0: JavaObject<"java.lang.Object">[], p1: JavaObject<"javax.swing.Icon">): JavaObject<"javax.swing.JOptionPane">;
  /**
   * Creates a new control that can be used to edit script content. Used by
   * the <a href='scriptdoc:uicontrols'>uicontrols</a> library.
   */
  static createCodeArea(): JavaObject<"javax.swing.JComponent">;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_UILibraryHelper = UILibraryHelper;

