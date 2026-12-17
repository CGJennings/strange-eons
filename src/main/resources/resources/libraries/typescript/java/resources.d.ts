// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * An abstract base class for creating memory-sensitive caches of objects that
 * can be loaded (or created) on demand from an identifier. The cache operates
 * like a map: objects are requested by their identifier (such as a file or
 * URL). If the object matching the identifier is not already in the cache, it
 * will be
 * {@linkplain #loadResource(java.lang.Object) loaded from the identifier},
 * stored in the cache, and returned. The next time the object is requested
 * using its identifier, it will be returned immediately (without loading) if it
 * is still in the cache. However, if the object has no references to it outside
 * of the cache, then it may be cleared from the cache at any time in order to
 * make more memory available. If it is requested again in the future after
 * being cleared, it will be reloaded.
 * 
 * <p>
 * It is guaranteed that every cached object that has no other references to it
 * will be cleared before an `OutOfMemory` error is thrown. The cache can
 * also be {@linkplain #clear() cleared on demand}, and individual objects
 * {@linkplain #remove(java.lang.Object) removed}.
 * 
 * <p>
 * Caches based on this class also support the {@linkplain CacheMetrics cache metrics} registry provided by the
 * ResourceKit. To use this
 * feature, simply
 * {@linkplain ResourceKit#registerCacheMetrics(resources.CacheMetrics) register}
 * a metrics instance returned by `#createCacheMetrics(boolean)`. Then
 * your cache will be listed with others in, for example, the developer tools
 * plug-in.
 */
declare class AbstractResourceCache {
  /**
   * Creates a new resource cache with the given name. If the given name is
   * `null`, a default name will be generated using the name of the
   * concrete class.
   */
  constructor(p0: JavaObject<"java.lang.Class">, p1: string);
  /**
   * Returns the resource associated with the specified identifier. The
   * resource may be returned from the cache, or if it is unavailable in the
   * cache it will be created by calling `#loadResource`.
   * 
   * <p>
   * If the requested resource does not exist, the result depends on the
   * subclass implementation. Some subclasses may return a default resource to
   * stand in for the requested resource. Others may return `null` or
   * throw an exception.
   */
  ["get"](p0: JavaObject<"java.lang.Object">): JavaObject<"java.lang.Object">;
  /**
   * Removes the identified object from the cache, if it is present. The
   * object will be reloaded the next time it is requested.
   */
  remove(p0: JavaObject<"java.lang.Object">): void;
  /**
   * Clears all cached resources.
   */
  clear(): void;
  /**
   * Returns the number of resources that are currently cached.
   */
  size(): number;
  /**
   * Returns an estimate of the amount of memory currently consumed by cached
   * objects, or -1 if an estimate is not available. This method will call
   * `#estimateResourceMemoryUse` for each cached resource. If any
   * resource returns -1, this method will return -1. Otherwise, it returns
   * the sum of all of the size estimates of the individual resources.
   */
  estimateMemoryUse(): number;
  /**
   * Creates a new cache metrics instance for this cache. Typically, only one
   * instance is created and it is then registered so it can be looked up by
   * support tools.
   */
  createCacheMetrics(p0: boolean): CacheMetrics;
  /**
   * Returns a string description of the cache useful for debugging purposes.
   */
  toString(): string;
}
declare type JavaType_resources_AbstractResourceCache = AbstractResourceCache;

/**
 * An accelerator table maps command names to keyboard gestures. Like a
 * `Language` instance, it can load gestures from a resource file and it
 * uses file name patterns to combine a baseline set of definitions with
 * context-sensitive overrides. In the case of an accelerator table, the
 * following patterns are used to create platform-specific variants:
 * Other variant names may be added in future to support new target
 * platforms.
 */
declare class AcceleratorTable {
  /**
   * Creates a new, empty accelerator table.
   */
  constructor();
  /**
   * Creates a new accelerator table that reads its content from the specified
   * resource file. The table will also check for a file with the same name in
   * the `keys` subfolder of the user storage folder, and load any
   * definitions found there. Tables created using this constructor can null
   * null null null     {@linkplain #set(java.lang.String, javax.swing.KeyStroke) modify the
   * key mappings} and {@linkplain #update save changes back again}.
   */
  constructor(p0: string);
  /**
   * Adds key mappings from the specified resource file. The loaded mappings
   * will not override any user mappings loaded when the table was created.
   */
  addAcceleratorsFrom(p0: string): void;
  /**
   * Returns the key stroke associated with an arbitrary key.
   */
  ["get"](p0: string): JavaObject<"javax.swing.KeyStroke">;
  /**
   * Sets the keystroke associated with an arbitrary key in the user table. If
   * the accelerator is set to the same value as that loaded from the resource
   * files, then the value will revert to the default instead of modifying the
   * user table.
   */
  ["set"](p0: string, p1: JavaObject<"javax.swing.KeyStroke">): void;
  /**
   * Converts a string to a single key stroke. The string may use one of two
   * formats: the verbose format use by the `KeyStroke` class, or a
   * compact format that requires less typing. The compact format uses the
   * form `[modifiers*+]key`. Here,`modifiers` represents a
   * sequence of one or more modifier keys. Each modifier is represented by a
   * single letter:
   * 
   * <table border=0>
   * <caption>Modifier letter codes</caption>
   * <tr valign=top><th>`P` <td>Platform-specific menu accelerator key
   * (Control on most platforms; Command on OS X)
   * <tr valign=top><th>`M` <td>Meta (Command)
   * <tr valign=top><th>`C` <td>Control
   * <tr valign=top><th>`A` <td>Alt
   * <tr valign=top><th>`S` <td>Shift
   * <tr valign=top><th>`G` <td>AltGr (not recommended for shortcut
   * keys)
   * </table>
   * 
   * <p>
   * <b>Examples:</b><br> `HOME`<br> `ctrl X`<br>
   * `ctrl alt DELETE`<br> `C+X`<br> `CA+DELETE`<br>
   * `C + A + Delete`
   */
  static acceleratorFromString(p0: string): JavaObject<"javax.swing.KeyStroke">;
  /**
   * Returns a string that can be
   * {@linkplain #acceleratorFromString(java.lang.String) converted back} into
   * the specified key stroke. Returns an empty string if the key stroke is
   * `null`. The string will use the compact form if possible.
   */
  static stringFromAccelerator(p0: JavaObject<"javax.swing.KeyStroke">): string;
  /**
   * Returns the standard accelerator table for the application.
   */
  static getApplicationTable(): AcceleratorTable;
}
declare type JavaType_resources_AcceleratorTable = AcceleratorTable;

/**
 * A `CacheMetrics` instance provides information about a cache of
 * objects, and provides limited control over cache behaviour. A cache can
 * register its `CacheMetrics` instance with the
 * ResourceKit
 * to make it available for programmatic access.
 */
declare interface CacheMetrics {
  /**
   * Returns the number of items held in the cache, or -1 if this information
   * is not available.
   */
  getItemCount(): number;
  /**
   * Returns an estimate of the total number of bytes consumed by all of the
   * currently cached objects, or -1 if this information is not available.
   */
  getByteSize(): number;
  /**
   * Clears the cache; requesting a previously cached object through the
   * caching mechanism will cause it to be reloaded. This can be useful during
   * plug-in development if the cache is holding an out-of-date version of a
   * resource. Some caches may not support this feature; in this case the
   * method does nothing.
   */
  clear(): void;
  /**
   * Returns `true` if the underlying cache supports clearing with the
   * `#clear()` method.
   */
  isClearSupported(): boolean;
  /**
   * Returns the class that most closely represents the type of cached
   * content.
   */
  getContentType(): JavaObject<"java.lang.Class">;
  /**
   * Returns a string that describes the cache and the type of cached content,
   * e.g., "Image Cache".
   */
  toString(): string;
  /**
   * Returns a string describing the status of the cache. A typical
   * implementation might be:
   */
  status(): string;
}
declare type JavaType_resources_CacheMetrics = CacheMetrics;

/**
 * The set of named core components that can be loaded and installed on demand.
 * This class also provides static methods that can be used to install other
 * bundles on demand.
 */
declare class CoreComponents {
  static values(): CoreComponents[];
  static valueOf(p0: string): CoreComponents;
  /**
   * Core typefaces for body text and last resort glyphs.
   */
  static readonly CORE_TYPEFACES: CoreComponents;
  /**
   * Resources required to perform live spelling checking.
   */
  static readonly SPELLING_COMPONENTS: CoreComponents;
  /**
   * Library needed to enable PDF output via `PDFPrintSupport`.
   */
  static readonly PDF_OUTPUT_SUPPORT: CoreComponents;
  /**
   * Library needed to load SVG image files using `SVGVectorImage`.
   */
  static readonly SVG_IMAGE_SUPPORT: CoreComponents;
  /**
   * Returns the catalog ID that identifies this core component.
   */
  getCatalogID(): JavaObject<"ca.cgjennings.apps.arkham.plugins.catalog.CatalogID">;
  /**
   * Returns an installation state for the core component. The return value
   * will be one of:
   */
  getInstallationState(): JavaObject<"ca.cgjennings.apps.arkham.plugins.catalog.Catalog.VersioningState">;
  /**
   * Returns an installation state for an arbitrary catalog ID. The return
   * value will be one of:
   */
  static getInstallationState(p0: JavaObject<"ca.cgjennings.apps.arkham.plugins.catalog.CatalogID">): JavaObject<"ca.cgjennings.apps.arkham.plugins.catalog.Catalog.VersioningState">;
  /**
   * Ensures that this core component is installed and up to date. If not, the
   * user is prompted to download the missing component. If the user refuses,
   * a `MissingCoreComponentException` is thrown.
   */
  validate(): void;
  /**
   * Check for the presence of core or other required plug-ins, and install
   * them if required. If `descriptor` is a `CoreComponents`
   * identifier, that component is checked for. Otherwise the value is
   * converted to a string and parsed as follows:
   * <ol>
   * <li> The string is split into tokens by breaking at newlines; each token
   * represents one required plug-in bundle.
   * <li> Each token must contain a catalog ID. This ID identifies the
   * plug-in.
   * <li> The ID may optionally follow a URL ending in a '/'. This URL is
   * taken to be the location of the catalog that lists the bundle. If no URL
   * is present, the standard SE catalog is implied. Example:
   * <tt>http://somewhere.tld/CATALOGUEID{...}</tt>.
   * </ol>
   */
  static validateCoreComponents(p0: JavaObject<"java.lang.Object">): void;
}
declare type JavaType_resources_CoreComponents = CoreComponents;

/**
 * A language object manages language-related resources for a particular locale.
 * This includes a table of strings (that can be expanded using resource
 * bundles), a pluralizer, and a string a collator. Other resources can be
 * located using localized strings in the string table, or searching for
 * matching resource files using `#getResourceChain`. Static methods
 * `#string` and `#gstring` provide quick access to strings defined
 * in the default user interface and game languages, respectively.
 * 
 * <p>
 * More than one language instance can be defined for a locale, and they can
 * either be kept isolated from each other or linked together in an inheritance
 * chain. When localizing a plug-in, you can either add your strings to the
 * default interface and/or game languages (in which case you must avoid
 * conflicting key names) or create your own. The best option is to create your
 * own and set the default instance as their parents, although this takes a
 * little more work.
 */
declare class Language {
  /**
   * Create an empty language resource for a locale. If `loc` is
   * `null`, the current UI locale is used.
   */
  constructor(p0: JavaObject<"java.util.Locale">);
  /**
   * Create an empty language resource for a locale described by a locale
   * description, such as `"en_CA"`.
   */
  constructor(p0: string);
  /**
   * Sets this language's parent. If a string cannot be found in this
   * language's string table, and a non-`null` parent is defined, then
   * the chain of parents will be searched to locate a definition.
   */
  setParent(p0: Language): void;
  /**
   * Returns this language's parent, or `null` if it has no parent. The
   * language's parent is consulted if this language does not define a string.
   */
  getParent(): Language;
  /**
   * Changes the locale used by this language instance. If the supplied locale
   * is `null`, the default locale is used. The supplied locale must
   * include a language and may optionally include a region (country).
   * 
   * <p>
   * Variants are not supported. If the supplied locale includes a variant,
   * the variant part of the locale will be dropped silently. (In this case,
   * `#getLocale()` will return a value that is not equal to the locale
   * passed to the method.)
   */
  setLocale(p0: JavaObject<"java.util.Locale">): void;
  /**
   * Returns the locale used by this language instance.
   */
  getLocale(): JavaObject<"java.util.Locale">;
  /**
   * Adds strings from a new set of resource files to this language. The
   * resource files to be loaded will be determined as if by calling
   * `#getResourceChain(java.lang.String, java.lang.String)`. If the
   * base resource name includes an extension (a suffix starting with a '.'
   * character), that extension will be used to locate the resource files. If
   * the base resource name does not include an extension, the extension
   * `.properties` will be used.
   * 
   * <p>
   * To prevent the accidental replacement of strings from the main
   * application, this method will not alter the value of string keys that are
   * already defined. If you wish to replace the value of an existing key, you
   * can do so using the `#set(java.lang.String, java.lang.String)`
   * method.
   */
  addStrings(p0: string): void;
  /**
   * Returns a string defined in this language instance.
   */
  ["get"](p0: string): string;
  /**
   * A synonym for `#get(java.lang.String)` that can be called from
   * scripts without specifying an overload.
   */
  str(p0: string): string;
  /**
   * Returns a formatted string defined in this language. Formatting flags in
   * the localized string will be filled in using the supplied arguments. The
   * formatting flags accepted by the method are exactly the same as those
   * supported by `String.format` (similar to `sprintf` in C).
   */
  ["get"](p0: string, ...p1: JavaObject<"java.lang.Object">[]): string;
  /**
   * Returns `true` if the specified key if defined.
   */
  isKeyDefined(p0: string): boolean;
  /**
   * Explicitly sets a key to a fixed value, overriding the result that would
   * be obtained from the loaded string tables. If value is `null`, any
   * value previously set with this method is removed.
   */
  ["set"](p0: string, p1: string): void;
  /**
   * Returns a copy of all of the keys defined in this language (not including
   * any parents).
   */
  keySet(): JavaObject<"java.util.Set">;
  /**
   * Returns an iterator that iterates over the keys in this language (not
   * including any parents).
   */
  iterator(): JavaObject<"java.util.Iterator">;
  /**
   * Returns a `Collator` that can be used to sort strings in this
   * language.
   */
  getCollator(): JavaObject<"java.text.Collator">;
  /**
   * Returns a pluralizer for strings in the this language.
   */
  getPluralizer(): JavaObject<"ca.cgjennings.i18n.IntegerPluralizer">;
  /**
   * Returns the shared Language instance that represents the UI language.
   */
  static getInterface(): Language;
  /**
   * Returns the shared Language instance that represents the game language.
   */
  static getGame(): Language;
  /**
   * Sets the locale used for the shared interface language.
   */
  static setInterfaceLocale(p0: JavaObject<"java.util.Locale">): void;
  /**
   * Returns the user interface locale.
   */
  static getInterfaceLocale(): JavaObject<"java.util.Locale">;
  /**
   * Sets the locale used for the shared game language.
   */
  static setGameLocale(p0: JavaObject<"java.util.Locale">): void;
  /**
   * Returns the game locale.
   */
  static getGameLocale(): JavaObject<"java.util.Locale">;
  /**
   * Returns a string looked up with the default interface language. Cover for
   * `Language.getInterface().get( key )`.
   */
  static ["string"](p0: string): string;
  /**
   * Formats and returns a format string looked up with the default interface
   * language. Formatting flags in the localized string will be filled in
   * using the supplied args.
   */
  static ["string"](p0: string, ...p1: JavaObject<"java.lang.Object">[]): string;
  /**
   * Returns a string looked up with the default game language. Cover for
   * `Language.getInterface().get( key )`.
   */
  static gstring(p0: string): string;
  /**
   * Formats and returns a format string looked up with the default game
   * language. Formatting flags in the localized string will be filled in
   * using the supplied `args`.
   */
  static gstring(p0: string, ...p1: JavaObject<"java.lang.Object">[]): string;
  /**
   * Parses a locale description in ll_CC format and returns the
   * `Locale`.
   */
  static parseLocaleDescription(p0: string): JavaObject<"java.util.Locale">;
  /**
   * Returns `true` if a locale description represents a valid locale.
   * In order to be valid, a locale description must have one of the following
   * forms, where x indicates a lower case letter and X indicates an upper
   * case letter:<br>
   * xx<br>
   * xx_XX<br>
   * Note that variants (further descriptions of the locale that may follow
   * the country code after an additional underscore) are not supported by
   * Strange Eons at this time.
   */
  static isLocaleDescriptionValid(p0: string): boolean;
  /**
   * Returns a sorted array of the available interface locales.
   */
  static getInterfaceLocales(): JavaObject<"java.util.Locale">[];
  /**
   * Returns a sorted array of the available game locales.
   */
  static getGameLocales(): JavaObject<"java.util.Locale">[];
  /**
   * Returns a sorted array of all available locales. This includes a large
   * set of known standard locales along with any added interface and game
   * locales not included in this known set.
   */
  static getLocales(): JavaObject<"java.util.Locale">[];
  /**
   * Returns an array of resources that match the requested file name from
   * least to most specialized for the locale's language. This is done by
   * composing the following resource file names, in order:
   * <ol>
   * <li>`baseName + suffix`
   * <li>`baseName + "_" + locale.getLanguage() + suffix`
   * <li>`baseName + "_" + locale.getLanguage() + "_" + locale.getCountry() + suffix`
   * </ol>
   * At each of these steps, if there is a resource available that matches the
   * name, it will be added to the returned array. If not, then the search
   * ends. (If the locale does not specify a country, step 3 will not be
   * performed. If it does not specify a language, then neither step 2 nor
   * step 3 will be performed.) Thus, this method returns an array of between
   * 0 and 3 resource files. For example, the following line would return the
   * main application interface text resources that match the interface
   * locale:<br>
   * `Language.getInterface().getResourceChain( "text/interface/eons-text", ".properties" )`
   */
  getResourceChain(p0: string, p1: string): string[];
  /**
   * Returns a flag icon for the country part of locale `loc`. If the
   * locale has no country part, or if no flag is available for the country, a
   * blank placeholder icon will be returned. The placeholder icon is the same
   * size as the flag icon would have been, if one was available. In no event
   * will `null` be returned.
   */
  static getIconForCountry(p0: JavaObject<"java.util.Locale">): JavaObject<"javax.swing.Icon">;
  /**
   * Returns an icon for the language part of locale `loc`. If the
   * locale has no language part, or if no icon is available for the language,
   * a blank placeholder icon will be returned. The placeholder icon is the
   * same size as the language icon would have been, if one was available. In
   * no event will `null` be returned.
   */
  static getIconForLanguage(p0: JavaObject<"java.util.Locale">): JavaObject<"javax.swing.Icon">;
  /**
   * Returns an icon that represents the language and country of a locale. If
   * a representation for the language or country is not available, that part
   * of the resulting icon will be blank. In no event will `null` be
   * returned.
   */
  static getIconForLocale(p0: JavaObject<"java.util.Locale">): JavaObject<"javax.swing.Icon">;
  /**
   * Marks the locale `loc` as a "preferred locale" for interface
   * language purposes. This method is not normally called directly. Instead,
   * plug-in authors will place a `ui-languages` client property in
   * their root file with a comma-separated list of all of the interface
   * locales supported by the plug-in. The bundle installer will automatically
   * mark these as preferred when it loads the bundle. Preferred locales are
   * given priority when the user selects languages in the `Preferences`
   * dialog.
   */
  static addInterfaceLocale(p0: JavaObject<"java.util.Locale">): void;
  /**
   * Marks the locale `loc` as a "preferred locale" for game language
   * purposes. This method is not normally called directly. Instead, plug-in
   * authors will place a `game-languages` client property in their root
   * file with a comma-separated list of all of the game locales supported by
   * the plug-in. The bundle installer will automatically mark these as
   * preferred when it loads the bundle. Preferred locales are given priority
   * when the user selects languages in the `Preferences` dialog.
   * <p>
   * <b>Note:</b> Adding a locale that includes a country automatically
   * implies that the base locale with only a language and no country is also
   * preferred.
   */
  static addGameLocale(p0: JavaObject<"java.util.Locale">): void;
  /**
   * Returns the string representation of this language, a string describing
   * the language's locale.
   */
  toString(): string;
}
declare type JavaType_resources_Language = Language;

/**
 * Provides low-level access to the global and user settings tables. This class
 * is used primarily to initialize settings during application startup. For
 * general purpose setting access, use the abstractions provided by
 * `Settings`.
 */
declare class RawSettings {
  /**
   * Returns the inherited value of the setting key, or `null` if it is
   * not defined. This method will search both user settings and the global
   * settings table, returning the first hit.
   */
  static getSetting(p0: string): string;
  /**
   * Returns the value of a user setting. If the key is not defined in the
   * user settings table, `null` will be returned. The global settings
   * table is never consulted.
   */
  static getUserSetting(p0: string): string;
  /**
   * Sets the value of a key in the user settings table.
   */
  static setUserSetting(p0: string, p1: string): void;
  /**
   * Removes a key from user settings. If the key has a global value, it will
   * revert to that value.
   */
  static removeUserSetting(p0: string): void;
  /**
   * This method is called during application startup to load the user
   * settings from the preferences file. It is declared public in order to
   * cross a package boundary, but it should not be called by user code.
   */
  static readUserSettings(): void;
  /**
   * Calling this method schedules the user settings to be written to the
   * preference file in the near future. Call this method after changing a
   * user preference so that the change is saved in the event that the
   * application does not terminate normally. Because this method only
   * schedules an update, it returns very quickly. This means that it can be
   * called very often in response to user action even if the preferences are
   * written to an unusually slow device.
   */
  static writeUserSettings(): void;
  /**
   * Writes the user settings to the preference file immediately. This method
   * is called during application shutdown to ensure that a final copy of any
   * changes gets written. To store changes to user preferences at other
   * times, call `#writeUserSettings()`.
   */
  static writeUserSettingsImmediately(): void;
  /**
   * Merge settings from a resource file into the global settings table. These
   * settings will be visible from every context, including all game
   * components (although their value may also be overridden).
   */
  static loadGlobalSettings(p0: string): void;
  /**
   * Returns the value of a setting key in the default setting data.
   */
  static getDefaultSettingValue(p0: string): string;
  /**
   * Sets the value of a global setting. This setting will not persist after
   * the application terminates. Moreover, if a user setting is defined with
   * the same key name, it will take precedence over this one.
   */
  static setGlobalSetting(p0: string, p1: string): void;
  /**
   * This is called during startup sometime after `#readUserSettings()`
   * is called. If there was no user setting file to read settings from, or if
   * the `--migrateprefs` option was set on the command line, this
   * method will attempt to migrate compatible settings from a previous major
   * version of the application.
   */
  static migratePreferences(): boolean;
  /**
   * Obfuscates a string. This converts a string into a form that is difficult
   * for a human to associate with the original string without the help of a
   * computer. This should be used as an additional layer of protection if you
   * intend to store private information in the user's settings. The primary
   * protection for such information is the file system permissions: a user's
   * settings file should be owned by that user and should not be readable by
   * other users. Obfuscating the private text is an additional precaution to
   * protect the text from being read by a casual observer should the value
   * happen to be displayed (for example, if the user's settings file is open
   * in a text editor on the screen).
   * 
   * <p>
   * <b>This is not intended to be a secure encryption method.</b>
   * The original string can be readily recovered by passing the obfuscated
   * string to `#unobfuscate`.
   */
  static obfuscate(p0: string): string;
  /**
   * Recovers the original text of an obfuscated string.
   */
  static unobfuscate(p0: string): string;
}
declare type JavaType_resources_RawSettings = RawSettings;

/**
 * The resource kit manages a virtual resource folder that combines resources
 * from many sources (main application, installed plug-in bundles, project
 * folder, etc.) into a single virtual file system. Resources in this file
 * system are identified using a relative URL-like syntax with three parts (two
 * of which are optional):
 * 
 * <p>
 * <tt>[/] [folder/]* file.ext</tt>
 * <ol>
 * <li>The first part is the least used and most technical:<br>
 * If the first character is a slash (/), then the identifier is absolute;
 * otherwise the rest of the name is relative to `/resources`. (Resources
 * are normally stored in the `resources` folder of the file system;
 * however, sometimes it is useful to access a resource that is in the classpath
 * of the application or a plug-in bundle. This can be done using an absolute
 * identifier.)
 * <li>The second part consists of zero or more folder names separated by
 * slashes.
 * <li>The third part, the only part which must be present, is the file
 * identifier. Note that a path that ends in a folder name instead of a file
 * name is not considered valid. The result of using such an identifier is
 * undefined.
 * </ol>
 * 
 * In order to locate the actual resource file for a resource name, call
 * `#composeResourceURL` with the identifier. This will return a URL that
 * can be used to access the resource, or `null` if the resource cannot be
 * found.
 * 
 * <p>
 * Alternatively, you can create a URL object for a resource using the special
 * protocol `res:`, for example:<br>
 * `URL u = new URL( "res://icons/application/app.png" );`
 * 
 * <p>
 * Note that the URLs produced with these two different methods are <b>not</b>
 * the same. A `res:` URL is a URL for the virtual file system, while
 * `composeResourceURL` returns a URL for the actual location of the file.
 * In fact, when you try to access a `res:` URL's data using a method like
 * `openStream`, the protocol handler will itself call
 * `composeResourceURL` to find the file in question.
 */
declare class ResourceKit {
  /**
   * Returns a string that describes the specific build of this release of the
   * application. This method is here only for backwards compatibility with
   * old plug-ins.
   */
  static getMicroversionString(): string;
  /**
   * Returns an estimate of the desktop scaling factor of the primary display.
   */
  static estimateDesktopScalingFactor(): number;
  /**
   * Returns the URL of a resource from a path and file relative to a
   * conceptual resources folder. The conceptual resources folder typically
   * represents many different virtual folders, including the resources folder
   * of the main application and that of any installed plug-in bundles. If the
   * requested file cannot be found, `null` will be returned.
   * 
   * <p>
   * The contents of the virtual resources folder are determined by searching
   * for the requested file in the following locations (in order until a file
   * is found):
   * <ol>
   * <li>If the resource path is actually an absolute URL then it is converted
   * to a URL object and returned, except that if it is a `res://` URL
   * the procedure continues as if the `res://` prefix was not present.
   * Absolute URLs are indicated by the presence of a colon (:) in the
   * identifier.
   * <li>The contents of the user resource folder, if any.
   * <li>The `resources` folders of the main application and all
   * installed plug-in bundles, in the order of installation.
   * <li>The `resources` folder (if any) of all task folders in the open
   * project. Note that this URL is typically only valid while the project is
   * open. This is used when testing plug-in code in a project; resource paths
   * in the code will locate the plug-in's resources as if it were installed.
   * </ol>
   * 
   * <p>
   * <b>Folders:</b> Resource identifiers can include relative paths, but the
   * final part of the identifier must name a file, not a directory. The
   * result of attempting to compose a resource URL that points to a
   * directory, or of attempting to use such a URL should one be returned, if
   * undefined.
   * 
   * <p>
   * <b>Case Sensitivity:</b> Because the virtual file system actually reads
   * its files from a mixture of sources, file names may or may not be case
   * sensitive depending on where the actual file is located. Therefore, you
   * should always assume that resource identifiers are case sensitive.
   */
  static composeResourceURL(p0: string): JavaObject<"java.net.URL">;
  /**
   * Searches for a resource in the open project. This method can locate a
   * resource within a project plug-in task folder by the same resource
   * path that would be used to locate the resource if the plug-in
   * were actually installed. This is essentially the final step
   * in the algorithm used by `#composeResourceURL` before it gives up
   * and returns null.
   * 
   * <p>
   * The process of finding a resource in a project consists of checking
   * each plug-in task folder in turn, looking for a `resources` folder
   * and then locating the resource relative to the folder.
   */
  static findResourceInProject(p0: string): JavaObject<"java.net.URL">;
  /**
   * Returns a resource path for a resource that is relative
   * to the specified class.
   */
  static getIdentifier(p0: JavaObject<"java.lang.Class">, p1: string): string;
  /**
   * Returns a normalized version of the identifier. Because
   * `#composeResourceURL` accepts both virtual resource paths and
   * regular URLs, a given resource file can be accessed by multiple
   * identifiers. This method reduces some (though not all) redundant names to
   * their plain virtual resource path equivalent, if one exists. The intended
   * purpose is to improve the efficiency of caching mechanisms or other cases
   * where it could be useful to quickly detect that two different identifier
   * strings actually refer to the same resource.
   * <i>Most plug-in developers will never have a reason to call this
   * method.</i>
   * 
   * <p>
   * The precise effect of this method may change from version to version, but
   * the following three conditions are guaranteed:
   * <ol>
   * <li>If the identifier is `null`, it will be returned unchanged.
   * <li>If the identifier is a virtual resource path rather than an absolute
   * URL, it will be returned unchanged and the method will return very
   * quickly.
   * <li>If the identifier is an absolute URL identifier, then it <i>may</i>
   * be changed to a virtual resource path that points to the same file.
   * <li>Any two identifiers that (a) are changed by this method and (b) refer
   * to the same file will be changed to the same string.
   * </ol>
   */
  static normalizeResourceIdentifier(p0: string): string;
  /**
   * Returns `true` if a resource file is not expected to change during
   * the lifetime of the application. This can be used as a hint to caching
   * mechanisms that the resource is safe to cache. For example, resources
   * that come from an installed plug-in bundle can be cached because the
   * bundle contents cannot change while the application is still running,
   * while resources that come from a project must be handled more carefully
   * because the user might modify them at any time.
   */
  static isResourceStatic(p0: JavaObject<"java.net.URL">): boolean;
  /**
   * Returns an input stream that can be used to read from the specified
   * resource.
   */
  static getInputStream(p0: string): JavaObject<"java.io.InputStream">;
  /**
   * Returns an icon created from an image resource. By default, this method
   * looks for the icon in the application's "icons" resource folder. Plug-ins
   * that wish to load an icon from a different folder can override this by
   * using a full "res://" resource descriptor or by starting the resource
   * with a '/' and providing the full path to the resource. For example to
   * load the icon from the resource "foo/icon.png", you could use either
   * "res://foo/icon.png" or "/resources/foo/icon.png".
   * <p>
   * The returned icon is a `ThemedImageIcon` instance. This means that
   * the currently installed `Theme` will be given an opportunity to
   * modify the resource location, modify the returned image before it is
   * converted into an icon, or both.
   */
  static getIcon(p0: string): JavaObject<"ca.cgjennings.ui.theme.ThemedIcon">;
  /**
   * Returns an image after allowing the installed theme an opportunity to
   * modify it to match the interface theme. This should not be used
   * on images that will be drawn on game components!
   */
  static getThemedImage(p0: string): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Given the path to a resource file containing an image, returns the image.
   * If it exists and the file is valid, the returned image will use either
   * the <tt>INT_RGB</tt> or <tt>INT_ARGB</tt> formats. (Or, if the setting
   * <tt>premultiply-image-alpha</tt> is `true`, then a premultiplied
   * equivalent.)
   * 
   * <p>
   * The resource file must either be an image encoded in one of the supported
   * file types (PNG, JPEG, or JPEG2000) or else a script file with the
   * extension
   * <tt>.js</tt> that contains a resource creation script. (See
   * `ScriptMonkey#runResourceCreationScript`.)
   * 
   * <p>
   * If the file does not exist or is not a valid image file (or resource
   * script), then a special "missing image" image is returned to indicate
   * this visually to the user.
   * 
   * <p>
   * Note that images may be cached, so if the resource is modified then the
   * returned result may not reflect these changes.
   */
  static getImage(p0: string): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * This method returns an image as if by `#getImage`, but without
   * obvious feedback for the user. The wait cursor is not set while loading
   * the image, and an error dialog is not displayed if the attempt to load
   * the image fails.
   */
  static getImageQuietly(p0: string): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns an array of image resources for the provided names. Each name
   * will be looked up and the matching image found as if by calling
   * `#getImageQuietly(java.lang.String)` for each name in turn, and
   * placing the result at the matching index in the output array. The benefit
   * of getting images with this method is that they can be loaded
   * concurrently if the system has multiple processors (CPUs or cores).
   * 
   * <p>
   * The supplied output array may be `null`, in which case a new array
   * will be created. If a non-`null` output array is given, it must be
   * at least as long as the number of names provided.
   */
  static getImagesQuietly(p0: string[], p1: JavaObject<"java.awt.image.BufferedImage">[]): JavaObject<"java.awt.image.BufferedImage">[];
  /**
   * Returns the stand-in image that is used when an image cannot be loaded.
   */
  static getMissingImage(): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Prepares a newly obtained image for use by ensuring that it is in the
   * image format required by the application. For example, when an image is
   * read from a file it may be returned as whatever type of image was the
   * most convenient for the file format. This method will check the format of
   * an image, convert it to the optimal format if necessary, and then return
   * it. If no conversion is required, the original image is returned. Note
   * that images that you obtain via the resource kit or other parts of the
   * Strange Eons API will already be in the correct format.
   */
  static prepareNewImage(p0: JavaObject<"java.awt.Image">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Given the path to a resource file containing a vector image, returns the
   * image. The resource file must be in the SVG format. Note that there are
   * some limitations on the supported SVG features: SVG files with scripts
   * are not supported at all, and filter effects are not completely
   * supported.
   * 
   * <p>
   * If the specified file does not exist or is not valid, a special "missing
   * image" image is returned.
   */
  static getVectorImage(p0: string): JavaObject<"ca.cgjennings.graphics.shapes.VectorImage">;
  /**
   * Returns the vector image used as a stand-in when a requested resource
   * cannot be loaded.
   */
  static getMissingVectorImage(): JavaObject<"ca.cgjennings.graphics.shapes.VectorImage">;
  /**
   * Returns an icon that displays a vector image at the specified width and
   * height. The icon size can be changed later using methods in the returned
   * `VectorIcon`.
   */
  static getVectorIcon(p0: string, p1: number, p2: number): JavaObject<"ca.cgjennings.graphics.shapes.VectorIcon">;
  /**
   * Returns a `Font` instance for the <i>standard body font</i>: this
   * is the default Times-like serif font that is the default font for markup
   * on game components. It is normally accessed by its family name via
   * `#getBodyFamily()` rather than by `Font`. Please see the
   * documentation for that method for further details.
   */
  static getBodyFont(): JavaObject<"java.awt.Font">;
  /**
   * Returns the family name of the <i>standard body font</i>: this is the
   * default Times-like serif font that is the default font for markup on game
   * components. If the core typefaces library is installed, then this will
   * return the core body font from that library. Otherwise, it will return a
   * serif font that depends on the platform and available system fonts. (It
   * is strongly recommended that the core typefaces library be installed so
   * that game components will appear consistent across platforms.)
   */
  static getBodyFamily(): string;
  /**
   * Returns the default font for editing markup in a text field.
   */
  static getEditorFont(): JavaObject<"java.awt.Font">;
  /**
   * Returns a font that is optimized for displaying characters at very small
   * size. This is useful for dynamically creating small icons or other UI
   * elements. The returned font is only guaranteed to support the basic ASCII
   * character set, and might not include distinct lower case letters.
   */
  static getTinyFont(): JavaObject<"java.awt.Font">;
  /**
   * Creates a single font from a file in the application resources. The font
   * is not registered, meaning that it is not visible to the rest of the
   * application if looked up by its family name.
   */
  static getFont(p0: string, p1: number): JavaObject<"java.awt.Font">;
  /**
   * Attempts to register a single font. The font is first loaded from the
   * resource file as if by using `#getFont`. If this is successful,
   * then an attempt is made to register the font. A registered font can be
   * created by its family name just as if it were installed in the user's
   * operating system. For example, it can be used in markup boxes with the
   * `<family>` tag or the font family text attribute. (If
   * registration fails, it is usually because a font with the same
   * name&mdash;possibly the same font&mdash;is installed on the user's
   * system.)
   */
  static registerFont(p0: string): JavaObject<"resources.ResourceKit.FontRegistrationResult">;
  /**
   * Attempts to register a group of font resources as a single family. (For
   * example, the regular, bold, italic, and bold italic versions of the
   * font.) The method takes a string containing a comma-separated list of
   * resource files; each resource file is one of the fonts to register. The
   * first entry in the list should be the regular variant of the file; the
   * order of the remaining resources does not matter. Each resource in the
   * list will be loaded and registered as if by
   * `#registerFont(java.lang.String)`, and an array of registration
   * results is returned. Typically, the caller will want to get the name of
   * the font to use for `TextStyle`s by calling
   * `ResourceKit.registerFontList( families )[0].getFamily()`.
   * 
   * <p>
   * After the first entry in the list, subsequent entries will be assumed to
   * be located in the same resource folder as the first entry if they do not
   * include a '/' character. For example, the following list would load a
   * family of two fonts located in the <tt>foo/fonts</tt>
   * resource folder: <tt>foot/fonts/bar_regular.ttf, bar_italic.ttf</tt>.
   */
  static registerFontFamily(p0: string): JavaObject<"resources.ResourceKit.FontRegistrationResult">[];
  /**
   * Returns `true` if one or more fonts with the specified family name
   * have been registered through `#registerFont`.
   */
  static isFamilyRegistered(p0: string): boolean;
  /**
   * Returns a font instance that is equivalent to `font` but which will
   * default to using kerning and ligatures (if available for the font and if
   * supported by the particular rendering method). Note that this method is
   * not needed for markup text drawn on components, as the markup system
   * already provides its own support for kerning and ligatures, and it looks
   * up fonts by family name rather than `Font` instance.
   */
  static enableKerningAndLigatures(p0: JavaObject<"java.awt.Font">): JavaObject<"java.awt.Font">;
  /**
   * Registers a cache's metrics instance to make it available for lookup.
   */
  static registerCacheMetrics(p0: CacheMetrics): void;
  /**
   * Unregisters a cache's metrics instance. Most caches exist for the
   * lifetime of the application and are never unregistered.
   */
  static unregisterCacheMetrics(p0: CacheMetrics): void;
  /**
   * Returns an array of the currently registered cache metrics instances,
   * sorted by name (that is, their `toString()` value).
   */
  static getRegisteredCacheMetrics(): CacheMetrics[];
  static missingKeyError(p0: string): void;
  /**
   * This method is called during startup to allow the resource kit to set up
   * its shared file dialogs. This method is public only to cross a package
   * boundary. There is no need for user code to call this method.
   */
  static initializeFileDialogs(): void;
  /**
   * Displays a file dialog for opening a single game component.
   */
  static showOpenDialog(p0: JavaObject<"java.awt.Component">): JavaObject<"java.io.File">;
  /**
   * Displays a file dialog for opening multiple game components.
   */
  static showMultiOpenDialog(p0: JavaObject<"java.awt.Component">): JavaObject<"java.io.File">[];
  /**
   * Displays a file dialog for saving a single game component. If the
   * selected file exists, the user must confirm whether they wish to replace
   * the existing file.
   */
  static showSaveDialog(p0: JavaObject<"java.awt.Component">, p1: string): JavaObject<"java.io.File">;
  /**
   * Displays a file dialog for opening a single image file.
   */
  static showImageFileDialog(p0: JavaObject<"java.awt.Component">): JavaObject<"java.io.File">;
  /**
   * Displays a file dialog for opening a single image file that will accept
   * only bitmap image formats (such as JPEG) and not vector image formats
   * (such as SVG).
   */
  static showBitmapImageFileDialog(p0: JavaObject<"java.awt.Component">): JavaObject<"java.io.File">;
  /**
   * Displays a file dialog for exporting content to a ZIP archive. If the
   * selected file exists, the user must confirm whether they wish to replace
   * the existing file.
   */
  static showZipFileDialog(p0: JavaObject<"java.awt.Component">, p1: string): JavaObject<"java.io.File">;
  /**
   * Displays a file dialog for saving a file. If the selected file exists,
   * the user must confirm whether they wish to replace the existing file.
   */
  static showGenericSaveDialog(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"java.io.File">, p2: string, ...p3: string[]): JavaObject<"java.io.File">;
  /**
   * Displays a file dialog for opening a file.
   */
  static showGenericOpenDialog(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"java.io.File">, p2: string, ...p3: string[]): JavaObject<"java.io.File">;
  /**
   * Displays a file dialog for exporting a file. If the selected file exists,
   * the user must confirm whether they wish to replace the existing file.
   */
  static showGenericExportFileDialog(p0: JavaObject<"java.awt.Component">, p1: string, p2: string, p3: string): JavaObject<"java.io.File">;
  /**
   * Displays a file dialog for opening a script file.
   */
  static showScriptFileDialog(p0: JavaObject<"java.awt.Component">): JavaObject<"java.io.File">;
  /**
   * Displays a file dialog for opening a plug-in bundle file.
   */
  static showPluginFileDialog(p0: JavaObject<"java.awt.Component">): JavaObject<"java.io.File">;
  /**
   * Displays a file dialog for opening a project folder.
   */
  static showProjectFolderDialog(p0: JavaObject<"java.awt.Component">): JavaObject<"java.io.File">;
  static showFolderDialog(p0: JavaObject<"java.awt.Component">, p1: string, p2: string): JavaObject<"java.io.File">;
  /**
   * Shows a print dialog for a print job. This method may display either the
   * native dialog (that allows selection from native print services) or a
   * custom dialog (that allows selection from non-native print services)
   * depending on application preference settings.
   */
  static showPrintDialog(p0: JavaObject<"java.awt.print.PrinterJob">): boolean;
  /**
   * Creates a new, mutable print request attribute set based on the
   * application preference settings.
   */
  static createPrintRequestAttributeSet(p0: JavaObject<"java.awt.print.PrinterJob">): JavaObject<"javax.print.attribute.PrintRequestAttributeSet">;
  /**
   * Strips illegal characters out of a potential file name. If no characters
   * are stripped, `name` is returned unchanged.
   */
  static makeStringFileSafe(p0: string): string;
  /**
   * Makes a string safe for inclusion as literal HTML by escaping ampersands,
   * less than symbols, and greater than symbols with their HTML entity
   * expressions. If the string contains none of these characters, the
   * original string is returned (including if it is `null`).
   */
  static makeStringHTMLSafe(p0: string): string;
  /**
   * Returns the first font family that is installed from a comma-separated
   * list of font families.
   */
  static findAvailableFontFamily(p0: string, p1: string): string;
  /**
   * Normalizes a font family name provided by a user. This removes any
   * leading or trailing whitespace from the family name. If the family name
   * starts with the prefix "cloud:", then the
   * remainder of the name is treated as a cloud font family name. The requested
   * cloud font family is downloaded and registered, if required, and its
   * family name is returned without the prefix, ready to use as a
   * text attribute value.
   */
  static normalizeFontFamilyName(p0: string): string;
  /**
   * Reads a `GameComponent` from a file. If an error occurs while
   * reading or creating the component, an error message will be displayed to
   * the user as if the component was opened using the <b>File|Open</b>
   * command, and `null` will be returned.
   */
  static getGameComponentFromFile(p0: JavaObject<"java.io.File">): JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">;
  /**
   * Reads a `GameComponent` from a file. If an error occurs while
   * reading or creating the component, and `reportError` is
   * `true`, then an error message will be displayed to the user as if
   * the component was opened using the <b>File|Open</b>
   * command. In any case, if the component cannot be created then
   * `null` will be returned.
   */
  static getGameComponentFromFile(p0: JavaObject<"java.io.File">, p1: boolean): JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">;
  /**
   * Reads a `GameComponent` from an input stream. If an error occurs
   * while reading or creating the component, and `reportError` is
   * `true`, then an error message will be displayed to the user as if
   * the component was opened using the <b>File|Open</b>
   * command. In any case, if the component cannot be created then
   * `null` will be returned.
   */
  static getGameComponentFromStream(p0: JavaObject<"java.io.InputStream">, p1: string, p2: boolean): JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">;
  /**
   * Writes a `GameComponent` to a file.
   */
  static writeGameComponentToFile(p0: JavaObject<"java.io.File">, p1: JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">): void;
  /**
   * Creates a custom cursor from a base resource name.
   * If the resource does not include a slash, then the path
   * `icons/cursors/` will be used.
   * The suffix `.png` will be appended to locate a set
   * of multiresolution images, and the suffix `.cursor`
   * will be appended to locate a simple UTF-8 text file containing
   * the following metadata, one item per line:
   * the accessible cursor name; the constant name of one a built-in
   * cursor to use as a fallback; the x; and the y coordinates of the
   * hotspot in the base cursor image.
   * 
   * If the accessible cursor name starts with `@`, then the
   * remainder of the line is treated as an interface string key.
   * If the cursor cannot be created, and the specified fallback
   * cannot be decoded, the default cursor is returned.
   */
  static createCustomCursor(p0: string): JavaObject<"java.awt.Cursor">;
  /**
   * Creates a custom cursor using an image resource, which may be a
   * multiresolution image resource.
   */
  static createCustomCursor(p0: string, p1: JavaObject<"java.awt.Point">, p2: string, p3: JavaObject<"java.awt.Cursor">): JavaObject<"java.awt.Cursor">;
  static createBleedBanner(p0: JavaObject<"java.awt.Image">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a bleed banner icon. This is an icon based on a variation of
   * a standard image, `icons/banner/banner.jpg`, with a specific
   * alpha gradient effect applied to the bottom edge. (An example use
   * is the new game component dialog.)
   */
  static createBleedBanner(p0: string): JavaObject<"ca.cgjennings.ui.theme.ThemedIcon">;
  /**
   * Creates a new wait icon (an animated icon that indicates a lengthy
   * delay). These icons are tied to a specific component, so a new one must
   * be created whenever one is required.
   */
  static createWaitIcon(p0: JavaObject<"javax.swing.JComponent">): JavaObject<"ca.cgjennings.ui.AnimatedIcon">;
}
declare type JavaType_resources_ResourceKit = ResourceKit;

/**
 * A collection of keys (names) that map to `String` values. Settings are
 * generally used to store configuration information: the configurable feature
 * is given a key name, and that key name can then be used to look up the
 * feature's current value.
 * 
 * <p>
 * The main application uses settings to control program behaviour and store
 * user preferences. (For example, the `#getUser user setting` with the
 * key name <tt>find-incremental</tt> will have a value of either
 * <tt>yes</tt> or <tt>no</tt> depending on whether the incremental search
 * option is currently selected in the find and replace window for code
 * editors.) Game components may use settings to control how cards are laid out.
 * In some cases, settings are also used to localize text for the game language.
 * 
 * <p>
 * Internally, all setting values are stored as strings. However, a number of
 * methods are provided that accept other data types and convert back and forth
 * between strings automatically. Some of these expect the key name to include a
 * specific suffix, and will append this to the key name if it is not present.
 * The use of suffixes helps to distinguish the intended type of the setting
 * when it is listed in a <tt>.settings</tt> file.
 * 
 * <p>
 * Settings instances can have another settings instance as a parent. If the
 * value of a key is requested, and it is not defined in a given instance, then
 * that instance will ask its parent to return its value for the key. This
 * process continues recursively until a value is found or a settings instance
 * is reached that has no parent. Another way to understand this is that a
 * settings instance defines a <i>scope</i>
 * (in the sense of programming language theory) within the scope defined by its
 * parent. The most common place where plug-in developers encounter such scopes
 * is with the private settings instances found in `GameComponent`s. These
 * are always children of the game settings for the
 * game that the component belongs to, which in turn is a child of the
 * `#getShared shared global settings instance`. Thus, plug-in developers
 * can store the default values for settings used by the game component in the
 * game's settings instance. This avoids unnecessary duplication and makes it
 * easier to change those defaults in future versions of the plug-in. It also
 * allows the end user to "hack" the layout of a component by modifying the
 * component's private settings to override values normally defined in the
 * game's settings, such as image templates and text regions.
 * 
 * <p>
 * Most settings instances have a chain of parents that ultimately leads back to
 * the global `#getShared shared settings instance`, which combines
 * application default settings, temporary setting changes, and user preferences
 * in a single space. Note that the shared settings instance is read-only. You
 * can, however, change `#getUser user preference settings`.
 */
declare class Settings {
  /**
   * Creates a new, empty `Settings` scope whose parent is the shared
   * global scope.
   */
  constructor();
  /**
   * Create a new settings scope within the scope of `parent`. Passing
   * `null` or `Settings.getShared()` for the parent will use the
   * shared global scope.
   */
  constructor(p0: Settings);
  /**
   * Returns the `Settings` instance that represents the shared global
   * scope.
   * 
   * <p>
   * Currently, attempting to set or reset a setting key in the shared scope
   * will cause an `UnsupportedOperationException` to be thrown,
   * although this may change in the future.
   */
  static getShared(): Settings;
  /**
   * Returns the `Settings` instance that represents user settings. User
   * settings are used to store data that must persist between program runs,
   * such as the recent file list and preference choices.
   * 
   * <p>
   * Because user settings take precedence over the standard Strange Eons
   * settings, it can also be used to permanently modify a setting defined by
   * a default value in the shared setting scope. However, this is not usually
   * recommended. The preferred way to achieve this is to write an extension
   * that temporarily changes the setting for the duration of the program run.
   * This way, the extension can be uninstalled to eliminate the effect at a
   * later time. (See `RawSettings#setGlobalSetting`.)
   * 
   * <p>
   * The user settings scope should not generally be used to directly store
   * preference settings for a third-party plug-in. Instead, use
   * `PluginContext#getSettings()` to get a
   * `#createNamespace namespace` within the user settings that is
   * unique to the plug-in. This ensures that your setting names will not
   * conflict with the standard application settings or other plug-ins.
   */
  static getUser(): Settings;
  /**
   * Returns a view of an existing `java.util.Properties` object as a
   * `Settings` object. The `Settings` object is fully backed by
   * the `Properties` object: changes to one will affect the other.
   */
  static forProperties(p0: string, p1: JavaObject<"java.util.Properties">): Settings;
  /**
   * Returns a view of these settings within a namespace. All keys accessed
   * through the returned `Settings` will add the namespace prefix to
   * their keys. Namespace names always end in a colon (:), a character not
   * normally used in key names. If the supplied name does not end in a colon,
   * a colon will be added to the name automatically. For example, if the
   * namespace "alpha" is created, and the returned settings instance is asked
   * to get or set the value of the "arbitrary-example" key, it will look up
   * the key named "alpha:arbitrary-example" in this settings instance.
   * 
   * <p>
   * Plug-ins may obtain a private namespace through their
   * `PluginContext` for storing preferences in user settings without
   * fear of conflicting with other plug-ins (as long as conventions for key
   * names are followed).
   */
  createNamespace(p0: string): Settings;
  /**
   * Returns the parent scope of this `Settings`, or `null` if
   * this is the shared scope.
   */
  getParent(): Settings;
  /**
   * Returns an immutable set of all of the keys that have values defined at
   * this scope. Keys that are visible from this scope because they exist in a
   * parent scope, but which are not actually defined in this scope, are not
   * included. To get all of the keys that are visible from this scope, use
   * `#getVisibleKeySet()` instead.
   * 
   * <p>
   * Note that the returned set represents a copy of the keys defined at this
   * scope when the method was called. It does not change when this underlying
   * `Settings` instance is modified.
   */
  getKeySet(): JavaObject<"java.util.Set">;
  /**
   * Returns an iterator over the keys in this settings instance.
   */
  iterator(): JavaObject<"java.util.Iterator">;
  /**
   * Returns an immutable set of all of the keys that are visible from this
   * scope, including all parent scopes.
   * 
   * <p>
   * Note that the returned set represents a <i>copy</i> of the keys visible
   * from this scope when the method was called.
   */
  getVisibleKeySet(): JavaObject<"java.util.Set">;
  /**
   * Returns the number of keys that are defined at this scope. Additional
   * keys may be visible from this scope if they are defined in a parent
   * scope. If you need to know the total number of unique keys that are
   * visible from this scope, call `getVisibleKeySet().size()`.
   */
  size(): number;
  /**
   * Returns a setting value, or `null` if it is not defined.
   */
  ["get"](p0: string): string;
  /**
   * Returns a setting value, or a default value if it is not defined.
   */
  ["get"](p0: string, p1: string): string;
  /**
   * Returns a setting value which can be localized. Key names are generated
   * in the order [key_ll_CC, key_ll, key] (where key is the supplied key
   * name, and ll and CC and the language and country codes of the specified
   * locale) and the first key found is returned. If no key is found,
   * `null` is returned.
   * 
   * <p>
   * <b>Note:</b> While this method is useful in some situations, in most
   * cases it is preferable to use `Language#getResourceChain` to load
   * an appropriate sequence of `.settings` files and merge them using
   * `#addSettingsFrom(java.lang.String)`.
   */
  getLocalized(p0: string, p1: JavaObject<"java.util.Locale">): string;
  /**
   * Returns a setting value, or `null` if it is not defined. This
   * method searches only the local scope, without delegating to parent
   * setting scopes.
   */
  getOverride(p0: string): string;
  /**
   * Sets the value of a key at this scope.
   */
  ["set"](p0: string, p1: string): void;
  /**
   * Removes the specified key from this scope. When a key is removed, a
   * subsequent `#get get` of the key will search the parent scope, just
   * as if the key had never been set. That is, the key's value is reset to
   * the default value stored in the parent.
   */
  reset(p0: string): void;
  /**
   * Sets multiple key, value pairs with a single method call.
   */
  setSettings(...p0: string[]): void;
  /**
   * Adds settings stored in a `.settings` resource file to this
   * settings object. The resource file defines keys and values using lines
   * with the format
   * <tt>key = value</tt>. Long entries may be broken over multiple physical
   * lines by ending each physical line except the last with a backslash.
   * Spaces, newlines, equals signs, colons, hashes, and backslashes may be
   * inserted using the escape sequence <tt>\&nbsp;</tt>, <tt>\n</tt>,
   * <tt>\=</tt>,
   * <tt>\:</tt>, <tt>\#</tt>, and <tt>\\</tt>, respectively. Unicode
   * characters may be inserted using standard Java-style
   * <tt>\<!-- -->uXXXX</tt> escape sequences, and must be used for characters
   * outside of the ISO8859-15 character set. Note that if you edit the file
   * in the built-in code editor, the editor will convert such characters to
   * escape sequences automatically.
   */
  addSettingsFrom(p0: string): void;
  /**
   * Adds entries stored in a map collection to this settings instance.
   */
  addSettingsFrom(p0: JavaObject<"java.util.Map">): void;
  /**
   * Adds entries from another `Settings` instance to this instance. If
   * a key is defined in both instances, the current value in this instance
   * will be replaced. Keys from the source's parent, if any, are not copied.
   */
  addSettingsFrom(p0: Settings): void;
  /**
   * Returns the value of a text key. This is essentially the same as
   * `#get(java.lang.String)`, with the following exceptions:
   * <ol>
   * <li> the key name will have `-text` appended if necessary
   * <li> if the key is not defined, instead of returning `null` the
   * method will return `[MISSING: <i>key name</i>]`
   * </ol>
   * This is useful when the contents of a key will be displayed directly on a
   * game component, as a missing or reset key will be immediately obvious to
   * the viewer.
   */
  getText(p0: string): string;
  /**
   * Sets the value of a text key. This is equivalent to calling
   * `#set(java.lang.String, java.lang.String)`, except that the key
   * will have the suffix `-text` appended if necessary.
   */
  setText(p0: string, p1: string): void;
  /**
   * Returns a boolean value based on the value of `key`. Any of "yes",
   * "true", or "1" are mapped to `true`, and all other values are
   * mapped to `false` (including `null`).
   */
  getYesNo(p0: string): boolean;
  /**
   * Returns a boolean value based on the value of `key`. Any of "yes",
   * "true", or "1" are mapped to `true`, and all other values are
   * mapped to `false`.
   */
  getYesNo(p0: string, p1: boolean): boolean;
  /**
   * Sets the value of a key with a `boolean` value suitable for reading
   * with `#getYesNo`.
   */
  setYesNo(p0: string, p1: boolean): void;
  /**
   * Returns a boolean value based on the value of `key`. This is a
   * cover for `#getYesNo(java.lang.String)`.
   */
  getBoolean(p0: string): boolean;
  /**
   * Returns a boolean value based on the value of `key`. This is a
   * cover for `#getYesNo(java.lang.String, boolean)`.
   */
  getBoolean(p0: string, p1: boolean): boolean;
  /**
   * Sets the value of a key with a `boolean` value. This is a cover for
   * `#setYesNo`.
   */
  setBoolean(p0: string, p1: boolean): void;
  /**
   * Returns a `boolean` value for an arbitrary string using the same
   * rules as those used by `#getYesNo(java.lang.String)`. Namely: any
   * of "yes", "true", or "1" are mapped to `true`, and all other values
   * are mapped to `false` (including `null`).
   */
  static yesNo(p0: string): boolean;
  /**
   * Returns an integer value based on the value of `key`. The
   * conversion of the value is performed as if by
   * `#integer(java.lang.String)`.
   */
  getInt(p0: string): number;
  /**
   * Returns the value of the specified key as an integer value. If the value
   * is invalid or not defined, the default value is returned.
   */
  getInt(p0: string, p1: number): number;
  /**
   * Sets the value of a key to an integer value suitable for reading with
   * `#getInt`.
   */
  setInt(p0: string, p1: number): void;
  /**
   * Parses a string into an integer value. Values that fit the following
   * pattern can be parsed:
   * A basic integer value consists of an
   * optional sign (+ or -) followed by decimal digits. If the digits follow
   * 0x, 0X, or #, then the value is treated as a hexadecimal (base 16)
   * number. In this case, the digits may include the letters a-f (or A-F). If
   * the digits follow 0, then the value is treated as an octal (base 8)
   * number. In this case the allowed digits are 0-7 inclusive.
   * 
   * <p>
   * If the value includes a decimal point ('.'), then the value will be
   * parsed up to the decimal point and any following digits ignored.
   * 
   * <p>
   * If the value cannot be parsed, or if it falls outside of the range
   * `Integer#MIN_VALUE`...`Integer#MAX_VALUE`, a
   * `ParseError` is thrown.
   */
  static integer(p0: string): number;
  /**
   * Returns the value of the specified key as a `float` value. The
   * conversion of the value is performed as if by
   * `#number(java.lang.String)`, except for being single precision
   * floating point rather than double precision floating point.
   */
  getFloat(p0: string): number;
  /**
   * Returns the value of the specified key as an float value. If the value is
   * invalid or not defined, the default value is returned.
   */
  getFloat(p0: string, p1: number): number;
  /**
   * Sets the value of a key to a float value suitable for reading with
   * `#getFloat`.
   */
  setFloat(p0: string, p1: number): void;
  /**
   * Returns the value of the specified key as a double value. The conversion
   * of the value is performed as if by `#number(java.lang.String)`.
   */
  getDouble(p0: string): number;
  /**
   * Returns the value of the specified key as a double value. If the value is
   * invalid or not defined, the default value is returned.
   */
  getDouble(p0: string, p1: number): number;
  /**
   * Sets the value of a key to a double value suitable for reading with
   * `#getDouble`.
   */
  setDouble(p0: string, p1: number): void;
  /**
   * Parses a string into a `double` value. The value is parsed as if by
   * `Double#parseDouble`, except that surrounding whitespace is
   * ignored.
   */
  static ["number"](p0: string): number;
  /**
   * Returns the value of the specified key as a `Colour`;
   * <i>the key name will have `-colour` appended if necessary.
   * </i>
   * The colour must be expressed in one of the formats described under
   * `#colour(java.lang.String)`.
   */
  getColour(p0: string): JavaObject<"resources.Settings.Colour">;
  /**
   * Returns the value of the specified key as a `Colour`;
   * <i>the key name will have `-colour` appended if necessary.
   * </i>
   * If the value is invalid or not defined, the default value is returned.
   */
  getColour(p0: string, p1: JavaObject<"java.awt.Color">): JavaObject<"resources.Settings.Colour">;
  /**
   * Returns the value of the specified key as a `Colour`;
   * <i>the key name will have `-colour` appended if necessary.
   * </i>
   * If the value is invalid or not defined, a `Colour` is created for
   * the ARGB value represented by `defaultValue` and returned.
   */
  getColour(p0: string, p1: number): JavaObject<"resources.Settings.Colour">;
  /**
   * Sets the value of the specified key to a suitable value for the specified
   * colour; <i>the key name will have `-colour` appended if necessary.
   * </i>
   */
  setColour(p0: string, p1: JavaObject<"java.awt.Color">): void;
  /**
   * Returns the value of the specified key as a `Colour`;
   * <i>the key name will have `-colour` appended if necessary.
   * </i>
   * This is a cover for `#getColour(java.lang.String)`.
   */
  getColor(p0: string): JavaObject<"resources.Settings.Colour">;
  /**
   * Returns the value of the specified key as a `Colour`;
   * <i>the key name will have `-colour` appended if necessary.
   * </i>
   * This is a cover for `#getColour(java.lang.String, java.awt.Color)`.
   */
  getColor(p0: string, p1: JavaObject<"java.awt.Color">): JavaObject<"resources.Settings.Colour">;
  /**
   * Returns the value of the specified key as a `Colour`;
   * <i>the key name will have `-colour` appended if necessary.
   * </i>
   * This is a cover for `#getColour(java.lang.String, int)`.
   */
  getColor(p0: string, p1: number): JavaObject<"resources.Settings.Colour">;
  /**
   * Sets the value of the specified key to a suitable value for the specified
   * colour; <i>the key name will have `-colour` appended if necessary.
   * </i>
   * This is a cover for `#setColour(java.lang.String, java.awt.Color)`.
   */
  setColor(p0: string, p1: JavaObject<"java.awt.Color">): void;
  /**
   * Returns a `Colour` parsed from a string value. The colour must be
   * expressed using one of the following formats:
   * 
   * <p>
   * <b>RGB colour value, hexadecimal:</b> `[#][AA]RRGGBB`<br>
   * A colour in the sRGB colour space defined using either 6 or 8 hexadecimal
   * (base 16) digits. The colour value may optionally start with a '#'
   * character, like colour values in HTML.
   * 
   * <p>
   * Each pair of hexadecimal digits defines the level of red (RR), green
   * (GG), or blue (BB) used in the resulting colour: 00 means no amount of
   * that primary should be used, and ff (equivalent to decimal 255) means the
   * maximum amount of that primary should be used. For example, the purest,
   * brightest possible red colour would be specified as #ff0000; that is, the
   * maximum amount of red and no amount of any other primary.
   * 
   * <p>
   * If the colour value consists of exactly 6 hexadecimal digits, then it
   * will be completely <i>opaque</i>. If there are 8 hexadecimal digits, then
   * the first two digits specify an opacity (or alpha) value for the colour,
   * also as a value between 00 and ff. A value of 00 is completely
   * transparent (effectively invisible), while values between 00 and ff
   * specify increasing degrees of translucency. For example, a colour with an
   * alpha value of 80 (128 in decimal) would show 50% of the underlying
   * colour when painted onto a surface.
   * 
   * <p>
   * <b>RGB colour value, decimal:</b> `[rgb[a]](R,G,B[,A])`<br>
   * A colour in the sRGB colour space defined using either 3 or 4 fractional
   * values. This is essentially the same as the above format, but it uses
   * decimal colour components instead of hexadecimal. The colour value must
   * be placed inside parentheses, and may optionally be prefixed with either
   * "rgb" or "rgba" (like colour values in HTML). For legibility, you can add
   * one or more spaces between the components.
   * 
   * <p>
   * Each fraction defines the level of red (R), green (G), or blue (B) as a
   * value between 0 and 1. For example, the colour #ff0000 above would be
   * expressed as (1, 0, 0); the colour 50% grey would be expressed as (0.5,
   * 0.5, 0.5). If a fourth value is supplied, it defines the alpha value of
   * the colour. For example, the value (1, 1, 1, 0.5) yields a 50%
   * translucent white.
   * 
   * <p>
   * <b>HSB colour value, decimal:</b> `hsb[a](H,S,B[,A])`<br>
   * A colour in the HSB (HSV) colour space defined using either 3 or four
   * decimal numbers, representing the Hue, Saturation, Brightness, and an
   * optional Alpha value. The hue value is an angle, measured in degrees,
   * which defines a point on the edge of a colour wheel where 0&deg; is pure
   * red, 120&deg; is pure green, and 240&deg; is pure blue. The saturation
   * value is a number between 0 and 1, where 0 is desaturated (grey) and 1 is
   * fully saturated. The brightness value is also a number between 0 and 1,
   * where 0 represents black and 1 represents maximum brightness. If a fourth
   * value is supplied, it defines the alpha value of the colour as described
   * above. For example, the value hsb(180, 1, 1, 0.8) yields pure cyan with
   * an alpha of 80%.
   */
  static colour(p0: string): JavaObject<"resources.Settings.Colour">;
  /**
   * Cover method for `#colour(java.lang.String)`.
   */
  static color(p0: string): JavaObject<"resources.Settings.Colour">;
  /**
   * Returns the value of the specified key as a tint configuration;
   * <i>the key name will have `-tint` appended if necessary. </i>
   * The tint must be expressed using the format described under
   * `#tint(java.lang.String)`. The returned float array is suitable for
   * use with a `TintingFilter`.
   */
  getTint(p0: string): number[];
  /**
   * Returns the value of the specified key as a tint configuration;
   * <i>the key name will have `-tint` appended if necessary. </i>
   * If the value is invalid or not defined, the default value is returned.
   * Note that it is up to the caller to ensure that if a default is supplied
   * that it is a valid tint configuration (namely, that is has length three).
   */
  getTint(p0: string, p1: number[]): number[];
  /**
   * Sets the specified key to a suitable value for the given tint
   * configuration;
   * <i>the key name will have `-tint` appended if necessary. </i>
   * The tint configuration will be taken from the first three elements of the
   * specified array.
   */
  setTint(p0: string, p1: number[]): void;
  /**
   * Sets the specified key to a suitable value for the given tint
   * configuration;
   * <i>the key name will have `-tint` appended if necessary. </i>
   */
  setTint(p0: string, p1: number, p2: number, p3: number): void;
  /**
   * Returns a tint configuration parsed from a string value. A tint
   * configuration is used to express colours in relative terms. A tint
   * setting consists of the following components, analogous to how HSB
   * colours are defined by `#colour`:
   * The value of H is a positive or negative
   * change in the hue angle, expressed in degrees, such as -90.0. The values
   * for S and B are scaling factors that are applied to the saturation and
   * brightness values, respectively. The "tint" keyword and parentheses are
   * optional.
   * 
   * <p>
   * The tint configuration returned from this method consists of an array of
   * three floating point values containing the hue, saturation, and
   * brightness components as above, except that the angle is converted to a
   * value between 0 and 1 by dividing it by 360. This is the same format that
   * is expected by `TintingFilter`s.
   */
  static tint(p0: string): number[];
  /**
   * Returns the `Region` represented by the value of the specified key;
   * <i>the key name will have `-region` appended if necessary.
   * </i>
   * The returned region is limited to integer precision. The region value
   * must use one of the following forms:
   * 
   * <p>
   * `<i>x</i>, <i>y</i>, <i>w</i>, <i>h</i>`<br>
   * A list of four numbers that specify the <i>x</i>-position,
   * <i>y</i>-position, width, and height of the region.
   * 
   * <p>
   * `d(<i>parent</i>, <i>dx</i>, <i>dy</i>, <i>dw</i>,
   * <i>dh</i>)`<br>
   * This form allows you to specify one region in terms of another region.
   * For example, if a region key has the value `d(other,5,-10,0,0)`,
   * then the value of the region would be determined by looking up the value
   * of the region with the key name "other-region", and then shifting it to
   * the right by 5 units and up by 10 units.
   */
  getRegion(p0: string): JavaObject<"resources.Settings.Region">;
  /**
   * Returns the `Region` represented by the value of the specified key;
   * <i>the key name will have `-region` appended if necessary.
   * </i>
   * If the value is not defined or is invalid, the default value is returned.
   */
  getRegion(p0: string, p1: JavaObject<"resources.Settings.Region">): JavaObject<"resources.Settings.Region">;
  /**
   * Sets the specified key to a suitable value for the given region;
   * <i>the key name will have `-region` appended if necessary.
   * </i>
   */
  setRegion(p0: string, p1: JavaObject<"resources.Settings.Region">): void;
  /**
   * Returns a `Region` defined by a comma-separated list of four
   * integers in the specified value. The value must describe a region using
   * the first of the formats described
   * {@linkplain #getRegion(java.lang.String) above}.
   */
  static region(p0: string): JavaObject<"resources.Settings.Region">;
  /**
   * Returns the `Region2D` represented by the value of the specified
   * key;
   * <i>the key name will have `-region` appended if necessary.
   * </i>
   * The region value must use one of the forms listed in
   * `#getRegion(java.lang.String)`.
   */
  getRegion2D(p0: string): JavaObject<"resources.Settings.Region2D">;
  /**
   * Returns the `Region2D` represented by the value of the specified
   * key;
   * <i>the key name will have `-region` appended if necessary.
   * </i>
   * If the value is not defined or is invalid, the default value is returned.
   */
  getRegion2D(p0: string, p1: JavaObject<"resources.Settings.Region2D">): JavaObject<"resources.Settings.Region2D">;
  /**
   * Sets the specified key to a suitable value for the given region;
   * <i>the key name will have `-region` appended if necessary.
   * </i>
   */
  setRegion2D(p0: string, p1: JavaObject<"resources.Settings.Region2D">): void;
  /**
   * Returns a `Region2D` defined by a comma-separated list of four
   * numbers in the specified value.
   */
  static region2D(p0: string): JavaObject<"resources.Settings.Region2D">;
  /**
   * Returns a CupShape for
   * changing the flow of markup text from the value of the specified key;
   * <i>the key name will have `-region` appended if necessary.
   * </i>
   * The value of the key is a comma-separated list of 5 numbers, specifying
   * the left and right insets at the top of the shape, the y-position at
   * which to switch to the bottom insets, and finally the left and right
   * insets at the bottom of the shape.
   */
  getCupShape(p0: string): JavaObject<"ca.cgjennings.layout.PageShape">;
  /**
   * Returns a CupShape for
   * changing the flow of markup text from the specified value. The supplied
   * string must be a comma-separated list of 5 numbers, specifying the left
   * and right insets at the top of the shape, the y-position at which to
   * switch to the bottom insets, and finally the left and right insets at the
   * bottom of the shape.
   */
  static cupShape(p0: string): JavaObject<"ca.cgjennings.layout.PageShape.CupShape">;
  /**
   * Returns a font point size from the specified key;
   * <i>the key name will have `-pointsize` appended if necessary.
   * </i>
   */
  getPointSize(p0: string): number;
  /**
   * Returns a font point size from the specified key;
   * <i>the key name will have `-pointsize` appended if necessary.
   * </i>
   * If the value is not defined or invalid, the default value is returned.
   */
  getPointSize(p0: string, p1: number): number;
  /**
   * Returns a font based on the specified font but with the point size given
   * in the the specified key;
   * <i>the key name will have `-pointsize` appended if necessary.
   * </i>
   * If the value is not defined, invalid, or is the same as the source font's
   * point size, the source font will be returned. Otherwise, a new font is
   * returned that is identical to the source font except that its point size
   * matches the size defined by the value of the key.
   */
  getPointSize(p0: string, p1: JavaObject<"java.awt.Font">): JavaObject<"java.awt.Font">;
  /**
   * Returns an alignment value suitable for use with a markup renderer from
   * the value of the specified key;
   * <i>the key name will have `-alignment` appended if necessary.
   * </i>
   * The value will be converted into an alignment value as described under
   * `#textAlignment`.
   */
  getTextAlignment(p0: string): number;
  /**
   * Sets the text alignment of a markup renderer to match the value of an
   * alignment key;
   * <i>the key name will have `-alignment` appended if necessary.
   * </i>
   * The value will be converted into an alignment value as described under
   * `#textAlignment`.
   */
  getTextAlignment(p0: string, p1: JavaObject<"ca.cgjennings.layout.MarkupRenderer">): void;
  /**
   * Returns an alignment value suitable for use with a
   * `MarkupRenderer`. The alignment value is a comma-separated list of
   * the following case-insensitive tokens:
   * <dl>
   * <dt>`left` <dd>sets the horizontal alignment to left-aligned
   * 
   * <dt>`right` <dd>sets the horizontal alignment to right-aligned
   * <dt>`center` <dd>sets the horizontal alignment to center-aligned
   * <dt>`centre` <dd>synonym for `center`
   * <dt>`top` <dd>sets the vertical alignment to top-aligned
   * 
   * <dt>`bottom` <dd>sets the vertical alignment to bottom-aligned
   * <dt>`middle` <dd>sets the vertical alignment to center-aligned
   * <dt>`justified` <dd>sets text justification to justified
   * <dt>`unjustified` <dd>sets text justification to unjustified
   * 
   * <dt>`ragged` <dd>synonym for `unjustified`
   * </dl>* default value for category
   * 
   * <p>
   * The tokens are divided into three categories: horizontal alignment,
   * vertical alignment, and justification. If more than one token in the same
   * category appears in the list, the rightmost value takes precedence. For
   * example, the value `right, top, left` would result in left- and
   * top-aligned text. If any category is left unspecified, the default value
   * for the category is used.
   */
  static textAlignment(p0: string): number;
  /**
   * Returns a `TextStyle` suitable for use with markup from the value
   * of the specified key;
   * <i>the key name will have `-style` appended if necessary. </i>
   * The value will converted into a text style as described under
   * `#textStyle`.
   */
  getTextStyle(p0: string, p1: JavaObject<"ca.cgjennings.layout.TextStyle">): JavaObject<"ca.cgjennings.layout.TextStyle">;
  /**
   * Returns a `TextStyle` suitable for use with markup from the
   * specified value. If a base text style is provided, then that style will
   * be modified with the style information embedded in the value. Otherwise,
   * a new, empty style will be created and filled in from the value. The
   * value describes zero or more style settings using the following format:
   * 
   * <p>
   * Style settings are separated from each other by semicolons (';'). Each
   * style setting consists of two parts, a key name and a value, separated by
   * a colon (':'). The key is the name of a `TextAttribute` key. It not
   * case sensitive, and you may substitute spaces for underscores. For
   * example, the key name "underline" matches
   * `TextAttribute#UNDERLINE`, and the key name "numeric shaping"
   * matches `TextAttribute#NUMERIC_SHAPING`. By default, a value must
   * be the name of one of the predefined values found in
   * `TextAttribute`; these names are also case insensitive and allow
   * the use of spaces for underscores. For example, the following style
   * setting would enable underlined text:<br> `underline: underline on`
   * 
   * <p>
   * Some attribute keys require values that are not predefined. For example,
   * the `FAMILY` key requires a string that names the desired font. The
   * parser lets you describe strings, colours, integers and floating point
   * numbers literally. Other values can be set using script expressions.
   * 
   * <p>
   * <b>Examples and Additional Information</b><br>
   * String values must be explicitly marked off with quotes (' or "), or the
   * text will be interpreted as a text attribute constant. When setting a
   * text attribute constant, you can leave off the prefix for the key type.
   * In this example, the parser infers that `oblique` means
   * `POSTURE_OBLIQUE` from the fact that the key is
   * `POSTURE`:<br> `family: 'Helvetica'; posture: oblique`
   * 
   * <p>
   * Integers and floating point values are written as an optional sign
   * followed by a sequence of digits. Sequences that include a decimal point
   * are interpreted as floating point values. Colour values are specified
   * using the same formats as described under
   * `#colour(java.lang.String)`; colours described with a sequence of
   * hex digits must start with a '#' to distinguish them from integers.
   * 
   * <p>
   * Placing braces around a value causes it to be interpreted as a script
   * expression. The expression is evaluated, and the result becomes the value
   * assigned to the attribute. This can be used to determine a value
   * dynamically at runtime or to create appropriate objects for keys that
   * take values not supported by the parser, such as
   * `TransformAttribute`:<br>
   * `family: {ResourceKit.bodyFamily`; size: 10; foreground: #ff0000;}<br>
   */
  static textStyle(p0: string, p1: JavaObject<"ca.cgjennings.layout.TextStyle">): JavaObject<"ca.cgjennings.layout.TextStyle">;
  /**
   * Returns a text-fitting method constant from the value of the specified
   * key;
   * <i>the key name will have `-text-fitting` appended if necessary.
   * </i>
   * The value is mapped to a text-fitting constant as follows:
   */
  getTextFittingMethod(p0: string): number;
  /**
   * Returns the code(s) for the selected expansion(s), assuming that these
   * settings are a game component's private settings. If no expansion is set,
   * it will return the code for the generic "base game" expansion.
   */
  getExpansionCode(): string;
  /**
   * Returns the expansion logical variant index for the selected expansion,
   * assuming that these settings are a game component's private settings. If
   * no variant is set, returns 0. If the variant is a boolean value (which
   * was a valid value in versions of Strange Eons prior to 3), it will be
   * silently converted to "0" or "1".
   * 
   * <p>
   * If the settings do not define a value for the variant key
   * (`Expansion#VARIANT_SETTING_KEY`) and a non-`null`
   * `Sheet` instance is provided, then a default value will be
   * determined by looking up the value of the key
   * `sheetWithDefaultValue.getExpansionSymbolKey() + "-invert"`. This
   * is for backwards compatibility with components from previous versions. To
   * set a default variant for a component, it is recommended that you set the
   * value of the `Expansion.VARIANT_SETTING_KEY` key with the desired
   * default variant when the component is first created.
   */
  getExpansionVariant(p0: JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">): number;
  /**
   * Returns the `URL` of a resource from the value of the specified
   * key. The value of the key will be looked up using
   * `#get(java.lang.String)`, and if the value is non-`null` then
   * it will be converted into a URL as if by
   * `ResourceKit#composeResourceURL` using the value of the key. If the
   * key is not defined, a `ParseError` will be thrown.
   */
  getResourceURL(p0: string): JavaObject<"java.net.URL">;
  /**
   * Return an image for the resource identified by the value of the specified
   * key. The value of the key is treated as a resource identifier and loaded
   * as if by `ResourceKit#getImage(java.lang.String)`. If the value of
   * the key is `null`, a placeholder "missing image" graphic is
   * returned.
   */
  getImageResource(p0: string): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns an image resource that is one in a numbered sequence. The value
   * of the key should include the string "00". This string will be replaced
   * by the value of the specified number. If the number is less than 10, it
   * will be preceded by a 0. The value, after the number has been replaced,
   * will be passed to `ResourceKit#getImage(java.lang.String)` to load
   * an appropriate image. If the value of the key is `null`, a
   * placeholder "missing image" graphic is returned.
   * 
   * <p>
   * For example, suppose the following files are included in a plug-in:<br>
   * If the value of the key `sample-images` is
   * `xyzzy/sample-00-image.png`, then calling
   * `getNumberedImageResource( "sample-images", 2 )` would return the
   * `sample-02-image.png` resource as an image.
   */
  getNumberedImageResource(p0: string, p1: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Return an icon for the resource identified by the value of the specified
   * key. The value of the key is treated as a resource identifier and loaded
   * as if by `ResourceKit#getIcon(java.lang.String)`. If the value of
   * the key is `null`, a placeholder "missing image" icon is returned.
   */
  getIconResource(p0: string): JavaObject<"javax.swing.Icon">;
  /**
   * Registers a font family using the value of a setting key. The value of
   * the key must be a comma-separated list of font resources. If the
   * registration fails, an error will be displayed and a fallback family will
   * be returned.
   */
  registerFontFamily(p0: string): string;
  /**
   * Saves the position of a window for later recall by writing it as a group
   * of settings. The `prefix` is a unique prefix for that window. To
   * restore the position later, call `#applyWindowSettings` using the
   * same prefix. Usually used with {@linkplain #getUser() user settings}.
   */
  storeWindowSettings(p0: string, p1: JavaObject<"java.awt.Window">): void;
  /**
   * Restores the position and size of a window from the last time its
   * settings were stored in this settings object.
   */
  applyWindowSettings(p0: string, p1: JavaObject<"java.awt.Window">): boolean;
  /**
   * Returns a string that describes this settings instance.
   */
  toString(): string;
  /**
   * Adds a property change listener for this scope. The listener will be
   * notified when any key's value changes at this scope. The name of the
   * property specified by the event is the name of the key that is changing.
   * Changes made in parent scopes will not fire an event, but you may also
   * add listeners to each of the parent scopes.
   */
  addPropertyChangeListener(p0: JavaObject<"java.beans.PropertyChangeListener">): void;
  /**
   * Removes a listener that was previously added to this `Settings`.
   */
  removePropertyChangeListener(p0: JavaObject<"java.beans.PropertyChangeListener">): void;
  /**
   * A `PropertyChangeListener` that will print diagnostic information
   * to the script console when a setting changes.
   */
  static readonly DEBUG_LISTENER: JavaObject<"java.beans.PropertyChangeListener">;
}
declare type JavaType_resources_Settings = Settings;

/**
 * A high-level representation of a drawable graphic that can be used by
 * <i>Strange Eons</i> in various contexts. This class is often the starting
 * point when working with images {@linkplain #get selected by the user}. The
 * class provides a common interface that can be used to work with both bitmap
 * and vector images transparently.
 * 
 * <p>
 * For drawing purposes, a `StrangeImage` can be treated as either a
 * {@linkplain #asBufferedImage() bitmap} or
 * {@linkplain #asVectorImage() vector} image regardless of the original format.
 * It can also be
 * {@linkplain #paint(java.awt.Graphics2D, int, int, int, int, boolean) painted directly}.
 * 
 * <p>
 * A `StrangeImage` must have a positive width and height. Breaking this
 * condition will lead to bugs that may be hard to detect. If you must return a
 * representation of an image with a zero width or height, return an
 * {@linkplain #getInvisibleImage() invisible image} instead.
 */
declare class StrangeImage {
  /**
   * Constructs a new `StrangeImage`.
   */
  constructor();
  /**
   * Paints the image to a graphics context at the specified location and
   * dimensions.
   */
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: number, p2: number, p3: number, p4: number, p5: boolean): void;
  /**
   * Paints the image to a graphics context at the specified location and
   * dimensions. The location and size are specified using double precision
   * floating point values; depending on the underlying implementation, these
   * coordinates may be rounded to a less accurate form before painting.
   */
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: number, p2: number, p3: number, p4: number, p5: boolean): void;
  /**
   * Paints the image to a graphics context within the bounds of the specified
   * rectangle.
   */
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"java.awt.geom.Rectangle2D">, p2: boolean): void;
  /**
   * Returns a version of the image as a `BufferedImage` image. The
   * returned value may be shared, so the image must not be modified. If the
   * underlying image type is a bitmap image, then the returned image will be
   * the same size as the original image. The returned image is guaranteed to
   * use an RGB or ARGB pixel format.
   */
  asBufferedImage(): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a version of the image as a `VectorImage` image. Note that
   * if the underlying image is a bitmap image, this will <b>not</b>
   * convert the image into a true vector format (for example, by applying a
   * tracing algorithm). It simply provides a `VectorImage` interface to
   * the underlying bitmap data.
   */
  asVectorImage(): JavaObject<"ca.cgjennings.graphics.shapes.VectorImage">;
  /**
   * Returns a new buffered image representing the image content. The image
   * will be resized, if necessary, to the specified size. If
   * `fitToSize` is `true`, then the original aspect ratio of the
   * image will be maintained. The returned image is guaranteed to use an RGB
   * or ARGB pixel format.
   */
  toBufferedImage(p0: number, p1: number, p2: boolean): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a typical pixel width for the image. If the underlying image is a
   * bitmap image, this will return the true pixel width of that image.
   */
  getWidth(): number;
  /**
   * Returns a typical pixel height for the image. If the underlying image is
   * a bitmap image, this will return the true pixel height of that image.
   */
  getHeight(): number;
  /**
   * Returns the image width as a `double` value. Depending on the
   * underlying image, this may return a more accurate measure of the true
   * image width than `#getWidth()`.
   */
  getWidth2D(): number;
  /**
   * Returns the image height as a `double` value. Depending on the
   * underlying image, this may return a more accurate measure of the true
   * image height than `#getHeight()`.
   */
  getHeight2D(): number;
  /**
   * Returns the aspect ratio of the image, that is, the width divided by the
   * height. When painting the image at a particular width or height, one can
   * calculate the value for other dimension that will maintain the same image
   * shape using the aspect ratio:
   * <table border=0>
   * <caption>Compute size from aspect ratio</caption>
   * <tr><th>Known Dimension:&nbsp;<th>Other Dimension Calculated Using:</tr>
   * <tr><td>width<td>height = width / aspectRatio</tr>
   * <tr><td>height<td>width = height * aspectRatio</tr>
   * </table>
   */
  getAspectRatio(): number;
  /**
   * Returns `true` if some parts of the image may not be opaque. If
   * this returns `false`, then it is guaranteed that the image
   * completely covers a rectangular area described by the specified width and
   * height when
   * {@linkplain #paint(java.awt.Graphics2D, int, int, int, int, boolean) painted}.
   * If this method returns `true`, then some parts of the painted area
   * <i>may</i> not be completely covered.
   */
  isTransparent(): boolean;
  /**
   * Returns `true` if the underlying image is a vector image. If you
   * wish to work with the original image in its underlying form, you can use
   * code like the following:
   */
  isVectorFormat(): boolean;
  /**
   * Creates a new `StrangeImage` from the specified bitmap image
   * source.
   */
  static create(p0: JavaObject<"java.awt.Image">): StrangeImage;
  /**
   * Creates a new `StrangeImage` from the specified vector image
   * source.
   */
  static create(p0: JavaObject<"ca.cgjennings.graphics.shapes.VectorImage">): StrangeImage;
  /**
   * Returns a `StrangeImage` for the given identifier. The identifier
   * can be a local file path or a `file:`,
   * `http:`, `res:`, or `project:` URL. Any string that is
   * valid in a portrait panel will produce the same image here, except for
   * the empty string that produce's the component-specific default portrait.
   */
  static ["get"](p0: string): StrangeImage;
  /**
   * Returns a `BufferedImage` for the given identifier. The identifier
   * can be a local file path or a `file:`,
   * `http:`, `res:`, or `project:` URL. Any string that is
   * valid in a portrait panel will produce the same image here, except for
   * the empty string that produce's the component-specific default portrait.
   * 
   * <p>
   * This method is similar to `#get`, but ensures that the returned
   * image is a `BufferedImage` bitmap. Vector images will be converted
   * to bitmaps automatically. Where possible, prefer code that works with
   * both bitmaps and vectors transparently by using `#get` instead.
   */
  static getAsBufferedImage(p0: string): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns whether or not an identifier refers to a valid image. For
   * example, passing a file identifier for a file that does not exist would
   * return false. Note that this will load (and cache) the image if it is not
   * already loaded.
   */
  static exists(p0: string): boolean;
  /**
   * Returns a URL for a user image identifier, or `null`. If the
   * identifier is `null` or empty, then `null` is returned. (An
   * empty string is typically used to indicate that a default image should be
   * used.)
   */
  static identifierToURL(p0: string): JavaObject<"java.net.URL">;
  /**
   * Returns `true` if the image identifier names a local file, as
   * opposed to a special URL.
   */
  static isFileIdentifier(p0: string): boolean;
  /**
   * Returns a `StrangeImage` that is completely invisible. This can be
   * used as a stand-in image for an image with a zero width or height, since
   * `StrangeImage`s must have a non-zero area.
   */
  static getInvisibleImage(): StrangeImage;
  /**
   * Returns a standard image returned from `#get` when an image cannot
   * be obtained from the specified identifier.
   */
  static getMissingImage(): StrangeImage;
}
declare type JavaType_resources_StrangeImage = StrangeImage;

