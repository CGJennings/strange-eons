// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * A font axis descriptor. Fonts with variable axes can be
 * adjusted along these axes to create a wide variety of
 * styles. For example, instead of offering "regular" and
 * "bold" versions of a font, a variable font might offer
 * a "weight" axis that can be adjusted to any value between
 * 100 and 900. Standard axes should be used automatically
 * when a font with the relveant attributes is requested.
 */
declare class Axis {
  /**
   * Returns a string representation of the axis.
   */
  toString(): string;
  tag: string;
  min: number;
  max: number;
}
declare type JavaType_ca_cgjennings_graphics_cloudfonts_Axis = Axis;

/**
 * A set of descriptive categories that a cloud font can belong to.
 * These categories are useful to help narrow down the search for a font.
 */
declare class CategorySet {
  constructor(p0: boolean, p1: boolean, p2: boolean, p3: boolean, p4: boolean, p5: boolean, p6: boolean);
  equals(p0: CategorySet): boolean;
  equals(p0: JavaObject<"java.lang.Object">): boolean;
  isSubsetOf(p0: CategorySet): boolean;
  isSupersetOf(p0: CategorySet): boolean;
  union(p0: CategorySet): CategorySet;
  intersection(p0: CategorySet): CategorySet;
  hasEmptyIntersectionWith(p0: CategorySet): boolean;
  isEmpty(): boolean;
  isDisplay(): boolean;
  isHandwriting(): boolean;
  isMonospace(): boolean;
  isSansSerif(): boolean;
  isSerif(): boolean;
  isSymbols(): boolean;
  isOther(): boolean;
  /**
   * Returns a string description of the categories in this set,
   * consisting of a comma-separated list of category names.
   */
  toString(): string;
}
declare type JavaType_ca_cgjennings_graphics_cloudfonts_CategorySet = CategorySet;

/**
 * Represents a font that can be downloaded from a `CloudFontCollection`.
 * 
 * <p>While some methods are included to obtain basic information about the font,
 * these may be provided without access to the actual font, and therefore
 * are not definitive since a remote font could change at any time.
 */
declare interface CloudFont {
  /**
   * Returns the family that includes the font.
   */
  getFamily(): CloudFontFamily;
  /**
   * Returns the name of the font.
   */
  getName(): string;
  /**
   * Returns a description of the style of the font,
   * if any is available, such as "Regular" or "BoldItalic".
   */
  getStyle(): string;
  /**
   * Returns an array of variable axes associated with the font.
   */
  getAxes(): Axis[];
  /**
   * Returns an AWT font for this cloud font, downloading it
   * from the cloud if necessary. If the entire font family
   * should be downloaded, use
   * `CloudFontFamily#download()` instead
   * as it may download needed files more efficiently.
   */
  getFont(): JavaObject<"java.awt.Font">;
  /**
   * Returns the file of the downloaded font, downloading it
   * from the cloud if necessary.
   */
  getFontFile(): JavaObject<"java.io.File">;
  /**
   * Returns true if the font is downloaded locally.
   * In some cases, requesting the font may initiate a download
   * even if this method returns true (for example, if the local
   * copy is out of date.)
   */
  isDownloaded(): boolean;
  /**
   * Returns true if this font was successfully registered during a call
   * to `CloudFontFamily#register()`.
   */
  isRegistered(): boolean;
  /**
   * Returns a string descriptor of the font.
   */
  toString(): string;
}
declare type JavaType_ca_cgjennings_graphics_cloudfonts_CloudFont = CloudFont;

/**
 * A collection of cloud fonts. Calling any method may incur
 * an intial network request to retrieve metadata.
 */
declare interface CloudFontCollection {
  /**
   * Returns an array of available families in this cloud collection.
   */
  getFamilies(): CloudFontFamily[];
  /**
   * Returns a family by name.
   */
  getFamily(p0: string): CloudFontFamily;
  /**
   * Attempts to locate a font family in the collection that matches the
   * description, which should be a family name or part of a family name.
   */
  match(p0: string): CloudFontFamily[];
  /**
   * Requests that the collection refresh its metadata from the cloud.
   */
  refresh(): void;
}
declare type JavaType_ca_cgjennings_graphics_cloudfonts_CloudFontCollection = CloudFontCollection;

/**
 * A connector provides the connection details needed
 * to connect to a cloud font collection, and a location
 * where the collection can be cached locally.
 */
declare interface CloudFontConnector {
  /**
   * Returns a unique identifier for the connector.
   * This can be used to distinguish data from different connectors,
   * for example, when storing settings.
   */
  getIdentifier(): string;
  /**
   * Given a path to a font resource relative to the cloud file system
   * root, returns a URL that can be used to download the resource.
   */
  getUrlForFontPath(p0: string): JavaObject<"java.net.URL">;
  /**
   * Returns a URL for metadata that describes the available fonts.
   */
  getUrlForMetadata(): JavaObject<"java.net.URL">;
  /**
   * Returns a URL that returns a version code for the font metadata.
   * When this version code changes, any cached metadata should be considered stale.
   */
  getUrlForMetadataVersion(): JavaObject<"java.net.URL">;
  /**
   * Returns the root directory of the local cache. This directory
   * is used to store downloaded font files and metadata. Two collection
   * instances should not share the same cache root.
   */
  getLocalCacheRoot(): JavaObject<"java.io.File">;
  /**
   * Creates a collection that will use this connector's
   * connection details.
   */
  createFontCollection(): CloudFontCollection;
}
declare type JavaType_ca_cgjennings_graphics_cloudfonts_CloudFontConnector = CloudFontConnector;

/**
 * A panel that allows the user to browse and select cloud fonts.
 */
declare class CloudFontExplorerPanel {
  /**
   * Creates new form CloudFontExplorerPanel
   */
  constructor();
  /**
   * Sets whether the user is allowed to select multiple font families at once.
   */
  setMultipleSelectionEnabled(p0: boolean): void;
  /**
   * Returns whether the user is allowed to select multiple font families at once.
   */
  isMultipleSelectionEnabled(): boolean;
  /**
   * Returns the currently selected font families.
   */
  getSelectedFamilies(): JavaObject<"java.util.List">;
  /**
   * Adds a listener that is notified when the user's selected font families change.
   */
  addFamilySelectionListener(p0: JavaObject<"java.awt.event.ActionListener">): void;
  /**
   * Removes a font family selection listener.
   */
  removeFamilySelectionListener(p0: JavaObject<"java.awt.event.ActionListener">): void;
  /**
   * Updates the font list to reflect the current status of any listed fonts.
   * This should be called if fonts are registered or loaded from outside of the panel.
   */
  updateFontStatus(): void;
  /**
   * Returns the total number of font families available.
   */
  getFamilyCount(): number;
  /**
   * Returns the number of font families that are listed after filtering is applied.
   */
  getFilteredFamilyCount(): number;
  /**
   * Adds a listener that is notified when the filter changes.
   */
  addFilterChangedListener(p0: JavaObject<"java.awt.event.ActionListener">): void;
  /**
   * Removes a filter changed listener.
   */
  removeFilterChangedListener(p0: JavaObject<"java.awt.event.ActionListener">): void;
  showWaitCursor(): void;
  hideWaitCursor(): void;
}
declare type JavaType_ca_cgjennings_graphics_cloudfonts_CloudFontExplorerPanel = CloudFontExplorerPanel;

/**
 * A family of related cloud fonts that come from a single collection
 * and share a family name.
 */
declare interface CloudFontFamily {
  /**
   * Returns the collection to which this family belongs.
   */
  getCollection(): CloudFontCollection;
  /**
   * Returns the family name. Note that this is based on the file
   * name, as the actual fonts might not be downloaded. Therefore
   * this name may not exactly match the family name in the actual
   * fonts.
   */
  getName(): string;
  /**
   * Returns the name of the designer of the typeface,
   * if available.
   */
  getTypeDesigner(): string;
  /**
   * Returns the type of font license for this family,
   * if available.
   */
  getLicenseType(): string;
  /**
   * Returns the set of categories that describe this family,
   * such as whether it is a serif or sans-serif font,
   * and whether or not it is intended for display or text.
   */
  getCategories(): CategorySet;
  /**
   * Returns the subsets for which this font provides coverage.
   */
  getSubsets(): string[];
  /**
   * Returns true if the font provides coverage for the specified
   * subset.
   */
  hasSubset(p0: string): boolean;
  /**
   * Returns the variable axes associated with fonts in this family.
   */
  getAxes(): Axis[];
  /**
   * Returns true if the family has at least one non-regular weight.
   */
  hasWeights(): boolean;
  /**
   * Returns true if the family has at least one italic or oblique variant.
   */
  hasItalics(): boolean;
  /**
   * Returns true if the family has at least one variable axis.
   * Note that the Java font API may not support all variable axes.
   */
  isVariable(): boolean;
  /**
   * Returns the fonts that are part of this family.
   */
  getCloudFonts(): CloudFont[];
  /**
   * Returns an array of AWT fonts, one for each font in this family,
   * downloading them as necessary.
   */
  getFonts(): JavaObject<"java.awt.Font">[];
  /**
   * Registers this font family. Registered font families can be located
   * by their family name when creating a font.
   */
  register(): JavaObject<"resources.ResourceKit.FontRegistrationResult">[];
  /**
   * Returns true if all fonts in the family have been downloaded
   * to the local cache. Individual fonts can be checked using
   * `CloudFont#isDownloaded()`.
   */
  isDownloaded(): boolean;
  /**
   * Returns true if the family has been registered.
   */
  isRegistered(): boolean;
}
declare type JavaType_ca_cgjennings_graphics_cloudfonts_CloudFontFamily = CloudFontFamily;

/**
 * Provides a default cloud font collection.
 */
declare class CloudFonts {
  static getDefaultCollection(): CloudFontCollection;
  /**
   * If the user has reserved font families in the default
   * collection, this method ensures that the relevant fonts
   * are up to date and registered. This is called during
   * application startup.
   */
  static installReservedFamilies(): void;
  /**
   * Returns true if the user has reserved the specified font family
   */
  static isReservedFamily(p0: CloudFontFamily): boolean;
  /**
   * Adds a font family to the user's reserved list. Reserving
   * a font family causes that family to be loaded and registered
   * during application startup so that it is always available for the
   * user to use by family name. The font will also be updated
   * automatically as updates are published (when the local
   * cache is updated by the cloud font connector). Note that
   * only families from the default collection can be reserved.
   */
  static addReservedFamily(p0: CloudFontFamily): void;
  /**
   * Removes a font family from the user's reserved list.
   * This method has no effect if the family is not reserved.
   */
  static removeReservedFamily(p0: CloudFontFamily): void;
}
declare type JavaType_ca_cgjennings_graphics_cloudfonts_CloudFonts = CloudFonts;

/**
 * The connector used to implement `CloudFonts#getDefaultCollection()`.
 */
declare class DefaultCloudFontConnector {
  constructor();
  constructor(p0: string, p1: string, p2: string, p3: string);
  getIdentifier(): string;
  getUrlForFontPath(p0: string): JavaObject<"java.net.URL">;
  getUrlForMetadata(): JavaObject<"java.net.URL">;
  getUrlForMetadataVersion(): JavaObject<"java.net.URL">;
  getLocalCacheRoot(): JavaObject<"java.io.File">;
  createFontCollection(): CloudFontCollection;
}
declare type JavaType_ca_cgjennings_graphics_cloudfonts_DefaultCloudFontConnector = DefaultCloudFontConnector;

