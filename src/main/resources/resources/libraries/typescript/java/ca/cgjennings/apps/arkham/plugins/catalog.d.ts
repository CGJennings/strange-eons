// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * Checks for updates to plug-ins and the application at regular intervals and
 * displays feedback to the user when updates are available.
 */
declare class AutomaticUpdater {
  /**
   * Called when any kind of plug-in check occurs; updates the setting that
   * tracks when the last update took place.
   */
  static markUpdate(): void;
  /**
   * Returns the number of milliseconds that elapse between automatic checks,
   * depending on the update frequency setting.
   */
  static getMillisecondsBetweenChecks(): number;
  /**
   * Returns `true` if, according to current settings, an automatic
   * update check is overdue.
   */
  static isUpdateOverdue(): boolean;
  /**
   * Returns the number of milliseconds before the next update check should be
   * performed, or `Long.MAX_VALUE` if no update check will be
   * performed. Note that this may be less than 0 if an update is overdue.
   */
  static getMillisecondsUntilNextCheck(): number;
  /**
   * Checks if an update is overdue, and if so checks if updates are available
   * in a separate thread. If they are, displays feedback to the user.
   */
  static performAutomaticUpdate(): void;
  /**
   * Returns `true` if it can determine with certainty that an
   * application update is available. If no update is available, or if any
   * error occurs, it will return `false`. This call bypasses the usual
   * update infrastructure; for example, it does not reset the time until the
   * next update check.
   */
  static isApplicationUpdateAvailable(): boolean;
  /**
   * A bit flag returned by `#performUpdate` when there is a plug-in
   * update available.
   */
  static readonly AVAILABLE_PLUGIN_UPDATE: number;
  /**
   * A bit flag returned by `#performUpdate` when there is an
   * application update available.
   */
  static readonly AVAILABLE_APP_UPDATE: number;
  /**
   * A bit flag returned by `#performUpdate` when there are new plug-ins
   * available.
   */
  static readonly AVAILABLE_NEW_PLUGIN: number;
  /**
   * Performs an update check immediately, even if an update is not overdue.
   * The value of `updateAction` must be one of:
   * `ACTION_TELL_USER`, `ACTION_OPEN_CATALOG`,
   * `ACTION_INSTALL_IMMEDIATELY`. If `allCatalogs` is
   * `true`, then all catalogs in the user's catalog URL history will be
   * checked. Otherwise, only the default catalog is checked. Returns a
   * bitwise combination of `true` if any updates were found, or
   * `false` otherwise.
   */
  static performUpdate(p0: number, p1: boolean): number;
  /**
   * When updates are found, tell the user about them.
   */
  static readonly ACTION_TELL_USER: number;
  /**
   * When updates are found, open the plug-in catalog dialog.
   */
  static readonly ACTION_OPEN_CATALOG: number;
  /**
   * When updates are found, install the plug-ins in the background.
   */
  static readonly ACTION_INSTALL_IMMEDIATELY: number;
  /**
   * This is called during shutdown to write required information into user
   * settings. It is public only to cross a package boundary and should not be
   * called by plug-ins.
   */
  static writePendingUpdateInformation(): void;
  static getUpdateAllCatalogs(): boolean;
  static setUpdateAllCatalogs(p0: boolean): void;
  static getUpdateFrequency(): number;
  static readonly FREQUENCY_NEVER: number;
  static readonly FREQUENCY_MONTHLY: number;
  static readonly FREQUENCY_WEEKLY: number;
  static readonly FREQUENCY_DAILY: number;
  static readonly FREQUENCY_ALWAYS: number;
  static setUpdateFrequency(p0: number): void;
  static getUpdateAction(): number;
  static readonly ACTION_SHOW_MESSAGE: number;
  static readonly ACTION_SHOW_CATALOG: number;
  static readonly ACTION_INSTALL: number;
  static setUpdateAction(p0: number): void;
  static isShowingAppUpdates(): boolean;
  static setShowingAppUpdates(p0: boolean): void;
  static isShowingNewPlugins(): boolean;
  static setShowingNewPlugins(p0: boolean): void;
  /**
   * Starts a timer that counts down until the next automatic update is due.
   * If the timer is already running, it will be reset to match the current
   * update frequency. The timer is normally started during application
   * startup.
   */
  static startAutomaticUpdateTimer(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_catalog_AutomaticUpdater = AutomaticUpdater;

/**
 * A collection of `Listing`s that describe plug-ins from a download
 * source. The source may be local or, more typically, located over a network.
 * The catalog can determine whether its listings match installed plug-ins, and
 * if so compare their versions to determine if the listing is newer. Listings
 * in the catalog can be "flagged" for installation, and flagged listings can be
 * downloaded and installed automatically.
 * <p>
 * Catalogs can be described using plain text files, and a catalog in this
 * format can be instantiated from a remote URL. On a server, a catalog and its
 * plug-ins would be located together in a single folder. The catalog would be
 * stored in this folder as
 * <tt>catalog.txt</tt>, and the listings in the catalog would point to the file
 * names of plug-in bundles stored in the folder. To create the catalog locally,
 * it would be constructed with the URL of the base folder. The constructor will
 * download the catalog, and the base URL will be used to download any installed
 * plug-ins.
 * <p>
 * Catalog listings may be marked as "hidden". In this case, they are placed at
 * the end of a catalog when it is loaded, after all regular listings. When
 * iterating over the catalog, if the catalog size is determined using
 * `#size()`, then you will not see hidden listings. To iterate over all
 * listings, including hidden listings, use `#trueSize()`. Hidden listings
 * are usually added to a catalog when it contains components that are required
 * by other components but not useful by themselves. They can also be used to
 * link to required components that are in other catalogs. For example, this
 * could be used to create a private catalog that contains a component that
 * requires a plug-in from another site:
 */
declare class Catalog {
  /**
   * Creates a new, empty catalog with a `null` base URL. This can be
   * useful as a temporary placeholder in a UI while downloading a catalog, or
   * it can be used by subclasses.
   */
  constructor();
  /**
   * Creates a catalog from a collection of `Listing`s. This is normally
   * used to create a temporary local catalog in order to write a catalog
   * description file. The base URL is not required unless installation is
   * attempted, and may be `null`.
   */
  constructor(p0: JavaObject<"java.net.URL">, p1: JavaObject<"java.util.Collection">);
  /**
   * Loads a catalog from a base URL. The URL of the catalog will be the base
   * URL with "catalog.txt" appended.
   */
  constructor(p0: JavaObject<"java.net.URL">);
  /**
   * Loads a catalog from a base URL. The URL of the catalog will be the base
   * URL with "catalog.txt" appended. If `feedback` if non-`null`,
   * then it will be updated with progress information.
   */
  constructor(p0: JavaObject<"java.net.URL">, p1: boolean, p2: JavaObject<"javax.swing.JProgressBar">);
  /**
   * Returns the locally cached catalog, if any. If there is no locally cached
   * catalog, returns `null`.
   */
  static getLocalCopy(): Catalog;
  /**
   * Returns the base URL used to resolve the location of plug-in bundles
   * listed in the catalog.
   */
  getBaseURL(): JavaObject<"java.net.URL">;
  /**
   * Returns the number of listings in the catalog, not counting any hidden
   * listings. The first hidden listing, if any, begins at the index equal to
   * this value.
   */
  size(): number;
  /**
   * Returns the number of listings in the catalog, including any hidden
   * listings. The number of hidden listings is always equal to
   * `trueSize() - size()`.
   */
  trueSize(): number;
  /**
   * Returns the listing at index `n` in the catalog.
   */
  ["get"](p0: number): Listing;
  /**
   * Compares the listing at index `n` with the set of installed
   * plug-ins and returns a `VersioningState` value that describes the
   * relative version of the installed plug-in, if any.
   */
  getVersioningState(p0: number): JavaObject<"ca.cgjennings.apps.arkham.plugins.catalog.Catalog.VersioningState">;
  /**
   * Mark the listing at index `n` for installation. All flagged
   * plug-ins are installed together when `#installFlaggedPlugins()` is
   * called.
   */
  setInstallFlag(p0: number, p1: boolean): void;
  /**
   * Returns `true` if the listing at the indicated index is flagged for
   * installation.
   */
  getInstallFlag(p0: number): boolean;
  /**
   * Returns a count of the number of plug-ins that are currently flagged for
   * installation from this catalog.
   */
  getInstallFlagCount(): number;
  /**
   * Determines the installation requirements set for the plug-ins that are
   * currently flagged for installation. The installation requirements set
   * includes not just the plug-ins that are flagged for download, but any
   * plug-ins that those plug-ins require (recursively). The requirements set
   * is returned as a bit set in which the indexes of each possible listing
   * are set to 0 if that listing would not be installed and 1 if it would.
   */
  determineInstallationRequirements(): JavaObject<"java.util.BitSet">;
  /**
   * Attempt to download and install all plug-ins that are currently flagged
   * for installation. If a listing includes a <tt>requires</tt> entry, other
   * plug-ins in the catalog that are named in the requires entry will be
   * automatically flagged if they are not already flagged and they are not
   * installed and up to date. This is recursive: if a required plug-in has
   * required plugins, they are also added (and so on). When this method
   * returns, all installation flags in this catalog will be cleared.
   */
  installFlaggedPlugins(): boolean;
  /**
   * Returns `true` if a restart (of the application) would be required
   * after the currently selected plug-ins are installed. The answer is based
   * on the types of plug-ins flagged for installation, and the types of any
   * plug-ins they require.
   * <p>
   * If this method returns `false`, a restart may still be required if
   * one of the plug-in bundles could not be written and an autoupdate file
   * was generated.
   */
  isRestartRequiredAfterInstall(): boolean;
  /**
   * Returns the index of the listing in this catalog that has the requested
   * UUID. If no listing matches the UUID, returns -1.
   */
  findListingByUUID(p0: JavaObject<"java.util.UUID">): number;
  /**
   * Reload the catalog from the source. This will clear all download flags.
   * If an exception occurs, the original catalog and settings are retained.
   */
  reload(): void;
  /**
   * Adds a listing to the catalog. If the version information for the listing
   * indicates that the plug-in is too old for this version of the
   * application, then the listing is not added.
   */
  add(p0: Listing): void;
  /**
   * Removes the listing whose catalog ID matches the provided UUID.
   */
  remove(p0: JavaObject<"java.util.UUID">): boolean;
  /**
   * Write the catalog to a stream as a catalog description file.
   */
  write(p0: JavaObject<"java.io.OutputStream">): void;
  /**
   * Adds a new post-installation hook. All current post-installation hooks
   * are called after one or more new bundles are installed by calling
   * `#installFlaggedPlugins()`. This can be used to detect a previously
   * missing plug-in bundle and change the behaviour of the application or
   * plug-in accordingly. For example, when the core spelling bundle is
   * missing, the application installs a hook that will activate spelling
   * checking if the bundle is later installed.
   */
  static addPostInstallationHook(p0: JavaObject<"java.lang.Runnable">): void;
  /**
   * Removes a previously installed post-installation hook. It is safe to call
   * this from <i>within</i> a hook (hooks can uninstall themselves).
   */
  static removePostInstallationHook(p0: JavaObject<"java.lang.Runnable">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_catalog_Catalog = Catalog;

/**
 * A dialog that can download, display, and install plug-ins from catalogues
 */
declare class CatalogDialog {
  /**
   * Property that changes when the dialog switches to a new catalog.
   */
  static readonly CATALOG_PROPERTY: string;
  /**
   * The string "eonscat:", the prefix that marks a Strange Eons <i>cat
   * link</i>. A cat link consists of this prefix followed the text of a
   * catalog search filter. When Strange Eons gains focus and a cat link is on
   * the clipboard, a catalog dialog showing the results of the specified
   * search filter will be displayed. For example, putting the following text
   * on the clipboard (or system selection on *NIX) would filter out
   * everything but the
   * <b>Developer Tools</b> plug-in (since it has the specified UUID):<br>
   * `eonscat:39f10fa9-6574-4be1-9dd6-3e658c9a6fd3`
   */
  static readonly CATLINK_PREFIX: string;
  /**
   * Creates a new dialog for downloading plug-ins.
   */
  constructor(p0: JavaObject<"java.awt.Frame">);
  /**
   * Creates a new dialog for downloading plug-ins.
   */
  constructor(p0: JavaObject<"java.awt.Frame">, p1: JavaObject<"java.net.URL">);
  /**
   * Creates a new dialog for downloading plug-ins.
   */
  constructor(p0: JavaObject<"java.awt.Frame">, p1: JavaObject<"java.net.URL">, p2: boolean);
  /**
   * Sets the current listing filter. This is a comma-separated list of search
   * tokens that can be edited by the user. Each token is matched against
   * either a default set of keys (including name, description, core, tags,
   * and id) or else against a specific tag. To match a specific tag, start
   * the token with the tag name followed by '='.
   * 
   * Tokens that start with '!' will hide listings that match the rest of the
   * token. If all tokens start with '!', then all listings that are not
   * hidden will be shown. Otherwise, only listings that match the non-'!'
   * tokens and do not match the '!' tokens will be shown.
   */
  setListingFilter(p0: string): void;
  /**
   * Returns the current filter being applied to catalogue listings. If no
   * filter is applied, an empty string is returned.
   */
  getListingFilter(): string;
  /**
   * Selects all currently visible plug-ins for installation if possible. Does
   * not affect the selection state of any plug-ins that are filtered out of
   * the view.
   */
  selectFilteredListingsForInstallation(): void;
  /**
   * Sets a text message that will be displayed the next time the this dialog
   * gains focus, or clears the current message if `null`. This can be
   * used to provide an explanatory message or additional help when the dialog
   * is being displayed under program control (for example, if the program is
   * specifying the filter text).
   */
  setPopupText(p0: string): void;
  /**
   * Returns the current `eonscat:` link text that is on the clipboard,
   * or `null` if the clipboard is empty or not an `eonscat:`
   * link. On platforms with a system selection (primarily those based on the
   * X Window System), the system selection is checked first. If there is no
   * system selection or it does not contain a link, then then system
   * clipboard is checked.
   */
  static getCatalogSearchClip(): string;
  dispose(): void;
  handleOKAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  handleCancelAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_catalog_CatalogDialog = CatalogDialog;

/**
 * A unique identifier for a particular version of a particular plug-in bundle.
 * This ID consists of two parts: a UUID that is unique to a given plug-in
 * bundle, and an encoded date that identifies the version.
 */
declare class CatalogID {
  /**
   * Creates an ID with a new UUID and the current time. This is used when
   * adding a new bundle to a catalog.
   */
  constructor();
  /**
   * Creates an ID with a UUID taken from the ID of an existing bundle and the
   * current time. This is used to update an existing bundle when a new
   * version becomes available.
   */
  constructor(p0: CatalogID);
  /**
   * Creates an ID with the given UUID and the current time.
   */
  constructor(p0: JavaObject<"java.util.UUID">);
  toString(): string;
  toDateString(): string;
  toUUIDString(): string;
  /**
   * Returns the ID's date as a string formatted for ease of reading by the
   * user.
   */
  getFormattedDate(): string;
  /**
   * If a string contains an ID string description of the form
   * <tt>CATALOGID{<i>uuid</i>:<i>date</i>}</tt>
   * returns it as a `CatalogID`. Otherwise returns null.
   */
  static extractCatalogID(p0: string): CatalogID;
  /**
   * Compares the UUID of this ID with another ID returns `true` if and
   * only if they are the same.
   */
  sameUUID(p0: CatalogID): boolean;
  /**
   * Returns `true` if this ID and `rhs` are equal, meaning that
   * `rhs` is also an ID, and its UUID and date match exactly.
   */
  equals(p0: JavaObject<"java.lang.Object">): boolean;
  hashCode(): number;
  /**
   * Compares this ID to another ID and returns `true` if and only if
   * they have the same UUID and the date of `rhs` is newer than the
   * date of this ID.
   */
  isOlderThan(p0: CatalogID): boolean;
  /**
   * Compares the date of this ID with another ID, without considering whether
   * the UUIDs match. Returns a negative value if `rhs` is newer, zero
   * if they are the same, or a positive value if this ID is newer.
   */
  compareDates(p0: CatalogID): number;
  /**
   * Returns the unique identifier (UUID) for this ID.
   */
  getUUID(): JavaObject<"java.util.UUID">;
  /**
   * Returns the date (timestamp) for this ID.
   */
  getDate(): JavaObject<"java.util.GregorianCalendar">;
  /**
   * Get a bundle's catalog ID. If the bundle is Web-safe, it is first
   * unwrapped to a temporary file. The bundle's root file is located, and it
   * will be parsed and its embedded ID will be returned. Note that if you
   * might wish to access the rest of the plug-in's root file content, it will
   * be more efficient to use code similar to the following:
   */
  static getCatalogID(p0: JavaObject<"java.io.File">): CatalogID;
  /**
   * Change a bundle's catalog id. This involves copying the bundle to a
   * temporary location, then writing over the original bundle but replacing
   * the <tt>eons-plugin</tt> root file to include the new UUID.
   */
  static setCatalogID(p0: JavaObject<"java.io.File">, p1: CatalogID): void;
  /**
   * A command line tool for creating and updating IDs. It accepts zero or
   * more arguments with the following form:
   * Where:
   * <dl>
   * <dt>`--touch`</dt><dd>generate and print the date part of an ID
   * with current timestamp</dd>
   * <dt>`--xfile`</dt><dd>will extract and print the ID from plug-in
   * bundle 'file'</dd>
   * <dt>`--tfile`</dt><dd>will generate or touch the ID in plug-in
   * bundle 'file'</dd>
   * <dt>`n`</dt><dd>a series of one or more integers will generate a
   * group of that many IDs</dd>
   * <dt>`existing ID`</dt><dd>using an existing ID will touch the ID
   * (make the date current)</dd>
   * </dl>
   * Generated IDs and timestamps are printed to the output stream, unless
   * using the `--t` option (in which case the root file of the bundle
   * itself is modified).
   */
  static main(p0: string[]): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_catalog_CatalogID = CatalogID;

/**
 * A table control that is used to build a list of Catalog IDs. Only one ID with
 * a given UUID is allowed (the newest). To observe changes to the list, listen
 * for changes to the `#LIST_MODIFIED_PROPERTY` property.
 */
declare class CatalogIDListPanel {
  /**
   * A property that changes when entries are added to or removed from the
   * list. When an ID is removed, the new value will be `null`. When an
   * ID is added or replaced, the new value will be the the new ID.
   */
  static readonly LIST_MODIFIED_PROPERTY: string;
  /**
   * Creates new form CatalogIDListPanel
   */
  constructor();
  /**
   * Sets an ID whose UUID cannot be added to the list. For example, if you
   * were editing a root file's "requires" list, you'd forbid the bundle's own
   * ID from being required.
   */
  setForbiddenID(p0: CatalogID): void;
  /**
   * Adds this ID to the table, or if an ID with the same UUID is already
   * present, sets the date to the newer of this ID and the existing one.
   */
  addID(p0: CatalogID): number;
  /**
   * Clear all IDs in the panel.
   */
  clearIDs(): void;
  /**
   * Adds IDs from a comma-separated list of IDs (catalog listing format).
   */
  addFromString(p0: string): void;
  /**
   * Sets the panel's IDs to the values of a list.
   */
  initFromString(p0: string): void;
  /**
   * Returns the IDs in the panel as a string in catalog listing format.
   */
  toString(): string;
  /**
   * Identical to `#toString()`, but returns `null` if the list is
   * empty.
   */
  toCatalogString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_catalog_CatalogIDListPanel = CatalogIDListPanel;

/**
 * Dialog used to configure options for automatic update checks.
 */
declare class ConfigureUpdatesDialog {
  /**
   * Creates new form CoreUpdateDialog
   */
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_catalog_ConfigureUpdatesDialog = ConfigureUpdatesDialog;

declare class CoreUpdateDialog {
  /**
   * Creates new form CoreUpdateDialog
   */
  constructor(p0: boolean);
  handleOKAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  handleCancelAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  showDialog(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_catalog_CoreUpdateDialog = CoreUpdateDialog;

/**
 * A catalog listing that provides information about a plug-in bundle that the
 * user might wish to download. A listing can include technical information to
 * enable downloading, verifying, and installing the plug-in, versioning
 * information (a `CatalogID`), category information, and a description
 * for the user.
 */
declare class Listing {
  /**
   * Creates a new listing based on a local file that might be added to a
   * catalog. The file must be a plug-in bundle. If it already has a catalog
   * ID, that ID will be used. Otherwise a new ID will be generated and added
   * to the file. Note that no checksum will be set for this listing since
   * checksums are based on the actual download file, which is typically a
   * published bundle generated from the plug-in bundle.
   */
  constructor(p0: JavaObject<"java.io.File">);
  /**
   * Returns the (possibly localized) value of a key in the catalog
   * properties. The value will be looked up by appending UI locale
   * information in the following order:
   * The first key that is defined will be returned, or else
   * `null` will be returned if the none of these keys are defined. For
   * example, on a French system in Canada, when looking up the key
   * <tt>homepage</tt>, the following keys are searched (in order):
   * <tt>homepage_fr_CA</tt>,
   * <tt>homepage_fr</tt>, <tt>homepage</tt>.
   */
  ["get"](p0: string): string;
  /**
   * Sets the value of the given key. If the value is set to `null`, the
   * key will be removed.
   */
  ["set"](p0: string, p1: string): void;
  /**
   * Returns the catalog ID for this listing, or `null` if none is set.
   */
  getCatalogID(): CatalogID;
  /**
   * Sets the catalog ID for this listing, or clears it if `null`.
   */
  setCatalogID(p0: CatalogID): void;
  /**
   * Returns the download file checksum string for this listing, or
   * `null` if none is present. The checksum string can be used to check
   * that the file downloaded correctly.
   */
  getChecksum(): string;
  /**
   * Sets the checksum value for the listing from a computed checksum value,
   * or removes it if `null`. Checksums are computed on the actual
   * download file (typically a published bundle); they are not computed on
   * the plug-in bundle unless the plug-in bundle is the actual file that will
   * be downloaded.
   */
  setChecksum(p0: MD5Checksum): void;
  /**
   * Returns `true` if the checksum in this listing matches the checksum
   * of a file. If this listing has no checksum, returns `true` without
   * computing the file's checksum. Note that checksums should be computed
   * against the actual file that is downloaded (typically a published
   * bundle), not against any other forms.
   */
  checksumMatches(p0: JavaObject<"java.io.File">): boolean;
  /**
   * The catalog ID (required).
   */
  static readonly ID: string;
  /**
   * The URL, either absolute or relative to the catalog if it starts with
   * "./" (required).
   */
  static readonly URL: string;
  /**
   * The name of the plug-in (may be localized) (required).
   */
  static readonly NAME: string;
  /**
   * The human friendly version of the plug-in.
   */
  static readonly VERSION: string;
  /**
   * The download size (bytes).
   */
  static readonly SIZE: string;
  /**
   * The installed (unpacked) size (bytes).
   */
  static readonly INSTALL_SIZE: string;
  /**
   * The human-friendly description (may be localized).
   */
  static readonly DESCRIPTION: string;
  /**
   * The MD5 checksum of the unpacked bundle.
   */
  static readonly DIGEST: string;
  /**
   * A URL for more information.
   */
  static readonly HOME_PAGE: string;
  /**
   * An optional date that overrides the catalog ID.
   */
  static readonly DATE: string;
  /**
   * Name of the plug-in developer.
   */
  static readonly CREDIT: string;
  /**
   * Tags that can be searched for.
   */
  static readonly TAGS: string;
  /**
   * The minimum build number needed by the plug-in.
   */
  static readonly MINIMUM_VERSION: string;
  /**
   * The maximum build number that the plug-in is compatible with.
   */
  static readonly MAXIMUM_VERSION: string;
  /**
   * A list of other catalog IDs required by this plug-in.
   */
  static readonly REQUIRES: string;
  /**
   * A catalog ID that should be uninstalled if this is installed.
   */
  static readonly REPLACES: string;
  /**
   * The listing should not be included in the download list shown to the
   * user.
   */
  static readonly HIDDEN: string;
  /**
   * The listing is a core component and should be shown with a core component
   * icon (the value identifies the core and is used for filtering).
   */
  static readonly CORE: string;
  /**
   * The listing supports the game with the specific listed game code listed.
   */
  static readonly GAME: string;
  /**
   * A comment specific to the listing.
   */
  static readonly COMMENT: string;
  compareTo(p0: Listing): number;
  /**
   * Returns `true` if and only if the listing has exactly the same keys
   * and values as the specified listing. (This method is not named
   * `equals` to avoid confusion with
   * `#compareTo(ca.cgjennings.apps.arkham.plugins.catalog.Listing) compareTo`,
   * which simply compares the names of the listings for sorting purposes.)
   */
  isIdenticalTo(p0: Listing): boolean;
  getName(): string;
  getVersion(): string;
  getSize(): number;
  getDisplayDate(): string;
  getDescription(): string;
  getHomePage(): JavaObject<"java.net.URL">;
  /**
   * Compares the version of the application to the version information
   * included in the catalog listing, if any. Returns 0 if the version
   * information indicates that this plug-in is compatible, -1 if the plug-in
   * is deprecated for this version (the application is too new), or 1 if the
   * plug-in requires a new version of the application.
   */
  getApplicationCompatibility(): number;
  /**
   * Returns `true` if the listing is hidden. A listing is hidden if its
   * `hidden` property is set to `yes`, or if it is set to
   * `depends` and the plug-in is either not installed or is up to date.
   */
  isHidden(): boolean;
  /**
   * Returns `true` if this plug-in appears to be "new", that is, added
   * recently and not seen by the user before. A listing is considered new if
   * its timestamp is more recent than the timestamp of the newest bundle that
   * was observed when the application was last run.
   */
  isNew(): boolean;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_catalog_Listing = Listing;

/**
 * Creates checksums for byte sequences using the MD5 algorithm, as obtained
 * from the crypto API. In the the event that the algorithm is unavailable or
 * throws an exception while computing the checksum, the caller will be shielded
 * from this failure while the checksum would normally be computed. However,
 * when the checksum is requested after such an algorithm failure, `null`
 * will be returned, and if a failed checksum is compared to a known checksum
 * using `#matches`, it will always return `true`.
 * 
 * <p>
 * <b>Security Warning:</b> Note that this class is only intended to be used to
 * detect issues such as possibly corrupt downloads. It must not be used when
 * the security of a system depends on the results.
 */
declare class MD5Checksum {
  /**
   * Creates a new checksum instance.
   */
  constructor();
  /**
   * Resets this checksum instance. Resetting the checksum prepares it to
   * compute a new checksum; the result of the previously computed checksum,
   * if any, will be lost.
   */
  reset(): void;
  /**
   * Processes the next group of bytes to include in the checksum. This is
   * equivalent to `update( bytes, 0, bytes.length )`.
   */
  update(p0: number[]): void;
  /**
   * Processes the next block of bytes to be included in the checksum.
   */
  update(p0: number[], p1: number, p2: number): void;
  /**
   * Completes the checksum operation and returns the checksum bytes. If the
   * checksum operation has already been completed, this will return the same
   * checksum bytes until the next call to `#reset()`. If there has been
   * any internal failure of the checksum algorithm, this method will return
   * `null`.
   */
  getChecksum(): number[];
  /**
   * Completes the checksum and returns a string that represents the checksum
   * value. If there has been any internal failure of the checksum algorithm,
   * this method will return `null`.
   */
  getChecksumString(): string;
  /**
   * Completes the checksum and returns `true` if this checksum matches
   * a previously produced checksum string. If there has been any internal
   * failure of the checksum algorithm, or if the comparison string is
   * `null`, this method will return `true`.
   */
  matches(p0: string): boolean;
  /**
   * Returns a new checksum that contains a checksum value for the given file.
   */
  static forFile(p0: JavaObject<"java.io.File">): MD5Checksum;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_catalog_MD5Checksum = MD5Checksum;

/**
 * Applies and configures network proxy settings. The proxy engine is
 * initialized by calling `#install()`. To display a dialog that allows
 * the user to manage proxy settings, call `#showProxySettingsDialog`
 * (after the application is running).
 * 
 * <p>
 * <b>Note:</b> Proxy passwords are stored using a simple encryption mechanism
 * that will prevent casual snooping, but this should not be relied upon. If
 * proxy password theft is a concern, ensure that other security measures (such
 * as appropriate file permissions) are in place.
 */
declare class NetworkProxy {
  /**
   * Closes the configuration dialog as if Cancel was pressed.
   */
  handleCancelAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  /**
   * Closes the configuration dialog as if OK was pressed.
   */
  handleOKAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  /**
   * This method is called during application startup to install the proxy
   * handling mechanism.
   */
  static install(): void;
  /**
   * Shows a dialog that allows the user to configure proxy settings.
   */
  static showProxySettingsDialog(p0: JavaObject<"javax.swing.JComponent">): void;
  static setProxyType(p0: JavaObject<"ca.cgjennings.apps.arkham.plugins.catalog.NetworkProxy.ProxyType">): void;
  static getProxyType(): JavaObject<"ca.cgjennings.apps.arkham.plugins.catalog.NetworkProxy.ProxyType">;
  static setServer(p0: string): void;
  static getServer(): string;
  static setPort(p0: number): void;
  static getPort(): number;
  static setUser(p0: string): void;
  static getUser(): string;
  static setPassword(p0: string): void;
  static getPassword(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_catalog_NetworkProxy = NetworkProxy;

/**
 * Utility methods for converting plug-in bundles to and from published catalog
 * bundles (such as ".pbz" files). A published bundle is the network transport
 * format used to transmit plug-in bundles from a remote catalog server to
 * Strange Eons.
 * 
 * <p>
 * A published bundle compresses an existing bundle with a high-efficiency
 * compression method. For best results, the existing bundle should first be
 * re-packed so that the underlying ZIP/JAR does not compress any entries (i.e.
 * all entries are written with `STORE`). This will reduce the overall
 * file size compared to compressing an already compressed bundle. (The project
 * command to publish a bundle performs this step automatically.)
 * 
 * <p>
 * <b>Note:</b> Previously, a two-process was used in which the original bundle
 * (a type of JAR file) was compressed with Pack200, then the result compressed
 * as described above. However, support for Pack200 was removed from Java. As
 * the required tools are no longer distributed with JREs starting in Java 14,
 * bundles published with older versions of the app can no longer be
 * decompressed by newer versions of the app. (They can be unpacked by an older
 * version, then the bundle installed in the newer version.)
 */
declare class PluginBundlePublisher {
  /**
   * Converts a bundle into an uncompressed, packed representation format. The
   * output file must still be compressed to complete the publication process.
   * 
   * <p>
   * The specified bundle file is expected to use the
   * plain format. This method <i>does not
   * verify the format</i>, and the result of using a non-plain bundle is
   * undefined.
   */
  static packBundle(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">): void;
  /**
   * Converts an uncompressed, packed file into a plain, uncompressed plug-in
   * bundle that can be loaded by the Strange Eons plug-in system. A published
   * bundle must be {@linkplain #decompress decompressed} before it can be
   * unpacked.
   */
  static unpackBundle(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">): void;
  /**
   * Compresses a file using the specified compression method. Compression is
   * applied after packing to complete the publication process. The final
   * output file should have the same name as the original bundle with the
   * file extension of the compression method appended. For example, if the
   * bundle "OmicronPlugin.seplugin" is compressed using BZip2 compression,
   * the resulting file should be named "OmicronPlugin.seplugin.pbz".
   */
  static compress(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">, p2: JavaObject<"ca.cgjennings.apps.arkham.plugins.catalog.PluginBundlePublisher.CompressionMethod">): void;
  /**
   * Decompresses a file previously compressed with the specified compression
   * method. If the method is `null`, then a compression method will be
   * chosen based on the input file name. If no method can be detected from
   * the file name, an `IOException` will be thrown.
   */
  static decompress(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">, p2: JavaObject<"ca.cgjennings.apps.arkham.plugins.catalog.PluginBundlePublisher.CompressionMethod">): void;
  /**
   * Converts a published bundle file to a standard plug-in bundle,
   * decompressing and unpacking it with a single method call. An optional
   * listener can be provided that will be notified of the progress of the
   * bundle conversion.
   * 
   * <p>
   * The compression method is detected automatically from the file name. If
   * the destination is `null`, a file in the same folder with the
   * publication extension (such as `.pbz`) removed will be used. An
   * optional listener may be supplied that will be notified of the unpacking
   * progress.
   */
  static publishedBundleToPluginBundle(p0: JavaObject<"java.io.File">, p1: JavaObject<"java.io.File">): JavaObject<"java.io.File">;
}
declare type JavaType_ca_cgjennings_apps_arkham_plugins_catalog_PluginBundlePublisher = PluginBundlePublisher;

