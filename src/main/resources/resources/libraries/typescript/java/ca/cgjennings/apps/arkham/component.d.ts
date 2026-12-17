// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * Provides default implementations for the `GameComponent` interface.
 */
declare class AbstractGameComponent {
  constructor();
  getName(): string;
  /**
   * Sets the name of the component. If the new name is different from the
   * existing name, and there are sheets installed, then any sheets which are
   * not subclasses of `UndecoratedCardBack` will be marked as changed.
   * In addition, the component is marked as having unsaved changes. To change
   * this behaviour, you can override this method; see `#setNameImpl`.
   */
  setName(p0: string): void;
  clone(): AbstractGameComponent;
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * This base class implementation returns `#getName()`.
   */
  getFullName(): string;
  getComment(): string;
  /**
   * Sets the design rationale comment associated with this component. If the
   * comment is different from the existing comment, then
   * `#markUnsavedChanges()`.
   */
  setComment(p0: string): void;
  /**
   * Set all game component data to a neutral, blank state. Marks all
   * sheets as changed, as well as marking the component unsaved.
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * The base class implementation will clear the name and comments,
   * mark the sheets changed, clear any set expansion, and mark the
   * component unsaved.
   */
  clearAll(): void;
  setSheets(p0: JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">[]): void;
  getSheets(): JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">[];
  createDefaultSheets(): JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">[];
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * The base class implementation will provide suitable localized titles for
   * most cases. It is designed to handle any number of alternating front and
   * back faces, with one exception. If there are exactly three sheets, then
   * it assumes that the third sheet is a token related to the first two.
   */
  getSheetTitles(): string[];
  markChanged(p0: number): void;
  hasChanged(): boolean;
  markUnsavedChanges(): void;
  hasUnsavedChanges(): boolean;
  markSaved(): void;
  getSettings(): JavaObject<"resources.Settings">;
  isDeckLayoutSupported(): boolean;
  coreCheck(): void;
  /**
   * Given a string from a game component that may contain markup or other
   * special coding, return a copy of the string containing plain text with
   * all coding removed and newlines converted to spaces. Useful for printing
   * a display name.
   */
  static filterComponentText(p0: string): string;
  /**
   * Given a portrait image key name (without the "-portrait-template"),
   * return the appropriate portrait image.
   */
  getDefaultPortrait(p0: string): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns the largest scaling factor that, when multiplied by the given
   * image size, ensures that the image will match the ideal size in at least
   * one dimension. The image will either match the ideal size in the other
   * dimension, or else be larger than the other ideal dimension. If the image
   * is opaque, the result is the scaling factor to obtain the smallest image
   * with the same aspect ratio that would completely cover the ideal image
   * area.
   */
  static idealScaleForImage(p0: number, p1: number, p2: number, p3: number): number;
  computeMinimumScaleForImage(p0: JavaObject<"java.awt.image.BufferedImage">, p1: string): number;
  computeIdealScaleForImage(p0: JavaObject<"java.awt.image.BufferedImage">, p1: string): number;
  /**
   * Returns a bitmap image for a user-supplied path. The path may name a
   * local file or be any of the special URL paths supported by
   * `StrangeImage`. If the path points to a vector image (and vector
   * support is installed), then the image will be converted to a bitmap
   * automatically, at a size and resolution based on
   */
  static imagePathToImage(p0: string): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_ca_cgjennings_apps_arkham_component_AbstractGameComponent = AbstractGameComponent;

/**
 * An abstract base class for `Portrait` implementations. This base class
 * implements the `Point2D`-based pan methods in terms of `setPanX`,
 * `setPanY`, `getPanX`, and `getPanY`. It also returns a
 * default set of portrait features supporting source-changing, panning, and
 * scaling, but not rotation. Accordingly, it provides dummy implementations of
 * the rotation getter/setter methods that enforce an immutable angle of 0
 * degrees. It provides a no-op implementation of `#installDefault()`. It
 * implements `#getClipStencil()` to return `null`, but it provides
 * some static helper methods for subclasses that wish to provide
 * non-`null` stencils.
 */
declare class AbstractPortrait {
  constructor();
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * The base class calls `#setPanX` and `#setPanY` using the x
   * and y values stored in `pan`.
   */
  setPan(p0: JavaObject<"java.awt.geom.Point2D">): void;
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * The base class calls `#getPanX` and `#getPanY` to obtain x
   * and y values to store in the destination point.
   */
  getPan(p0: JavaObject<"java.awt.geom.Point2D">): JavaObject<"java.awt.geom.Point2D">;
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * The base class always returns 0 since the abstract portrait does not
   * support rotation by default.
   */
  getRotation(): number;
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * The base class does nothing since the abstract portrait does not support
   * rotation by default.
   */
  setRotation(p0: number): void;
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * The base class returns `Portrait#STANDARD_PORTRAIT_FEATURES`,
   * indicating that it supports all features except rotation.
   */
  getFeatures(): JavaObject<"java.util.EnumSet">;
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * The base class returns `null`, indicating that the portrait area is
   * unobscured.
   */
  getClipStencil(): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns an image suitable for use with `#getClipStencil()`. This
   * method is best used when a sheet's template image has a translucent
   * "hole" that defines the shape of the portrait area. (The portrait is
   * drawn, and then the template is drawn overtop.) It returns the subimage
   * of the template image covered by the given region.
   * 
   * <p>
   * If an image other than the sheet's template image is used, and that image
   * is not the same size as the template image, then the coordinates of the
   * supplied rectangle must be adjusted accordingly.
   * 
   * <p>
   * If the resulting image would have no transparent or translucent pixels
   * (that is, if every pixel would have an alpha value of 255), then this
   * method returns `null`. This is consistent with how `null` is
   * interpreted when it is returned from `#getClipStencil()`, because
   * if the subimage is completely opaque then the portrait is presumably
   * being drawn over the template rather than under it.
   */
  static createStencil(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.Rectangle">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Creates an image suitable for use with `#getClipStencil()`. This
   * method obtains an image and rectangle from settings values and then calls
   * `#createStencil(java.awt.image.BufferedImage, java.awt.Rectangle)`
   * to create the stencil image.
   */
  static createStencil(p0: JavaObject<"resources.Settings">, p1: string, p2: string): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Loads a user-supplied image. This method is similar to
   * `StrangeImage#get`, but it will automatically convert vector images
   * to bitmaps. The size of the bitmap is chosen to be suitable for the
   * specified portrait region.
   */
  static getImageFromIdentifier(p0: string, p1: JavaObject<"java.awt.Dimension">): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_ca_cgjennings_apps_arkham_component_AbstractPortrait = AbstractPortrait;

/**
 * Provides access to the game component metadata stored in modern game
 * component files. Depending on the version of Strange Eons that wrote the
 * file, different levels of metadata will be available. You can determine which
 * level of metadata is supported by calling `#getMetadataVersion()`. The
 * following table lists the metadata available for each possible version
 * (higher version numbers include all of the data available from lower version
 * numbers):
 * <dl>
 * <dt>Version -1
 * <dd>No metadata available.
 * <dt>Version 1
 * <dd>Class name, component name, deck layout support.
 * <dt>Version 2
 * <dd>Build number, DIY script resource.
 * </dl>
 */
declare class ComponentMetadata {
  /**
   * Creates a new `ComponentMetadata` instance that reads metadata from
   * the specified file, if available. If there is an error while reading the
   * metadata, the resulting object will be identical to that of a file that
   * does not contain metadata.
   */
  constructor(p0: JavaObject<"java.io.File">);
  /**
   * Returns the version of the metadata available from the file. Older
   * components that have no metadata will return -1. If the actual version of
   * the metadata in the file is greater than the version understood by this
   * class, the version number is capped at the version understood by this
   * class.
   */
  getMetadataVersion(): number;
  /**
   * Returns the build number of the version of Strange Eons that this file
   * was written from, or -1 if there is no metadata or the metadata version
   * is less than 2.
   */
  getBuildNumber(): number;
  /**
   * Returns the `Class` instance that the game component is an instance
   * of. Returns `null` if the component has no metadata.
   */
  getComponentClass(): JavaObject<"java.lang.Class">;
  /**
   * Returns the name of the class that the game component is an instance of.
   * Returns `null` if the component has no metadata.
   */
  getComponentClassName(): string;
  /**
   * Returns the name of the component, as would be returned by calling
   * `GameComponent#getFullName()` on the actual component.
   */
  getName(): string;
  /**
   * Returns `true` if the component has metadata and can be included in
   * a deck. Most components can be included in a deck, but some can't,
   * including case books and other decks.
   */
  isDeckLayoutSupported(): boolean;
  /**
   * Returns the resource identifier of the script file used to create the
   * component, if it is a DIY component and uses a script. Returns
   * `null` if the metadata version is less than 2 or the component is
   * not a script-based DIY component.
   */
  getDIYScriptResource(): string;
  /**
   * Writes metadata for a component at the head of a component stream.
   */
  static writeMetadataToStream(p0: JavaObject<"ca.cgjennings.io.SEObjectOutputStream">, p1: GameComponent): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_component_ComponentMetadata = ComponentMetadata;

/**
 * A default implementation of the `Portrait` interface that creates a
 * key-based portrait similar to that provided by the `DIY` system. This
 * implementation can be used with components that have up to 32 faces.
 * 
 * <p>
 * Note: Compiled (non-DIY) game components that use this class must take
 * care to implement cloning correctly. `DefaultPortrait` cannot
 * implement `Cloneable` because of the complexities of cloning
 * linked portraits. Instead, the game component must implement a
 * `clone` method that correctly creates deep copies of its portraits.
 * Otherwise, the portrait will end up shared between the original and the clone.
 * Adjustments in the original will affect the clone when it is redrawn.
 * A simple solution is to implement the game component's `clone` method
 * to return `ca.cgjennings.util.SerialClone.clone(this)`.
 */
declare class DefaultPortrait {
  /**
   * The maximum index of a component's sheets that a default portrait can be
   * drawn on.
   */
  static readonly MAXIMUM_SHEET_INDEX: number;
  /**
   * Creates a default portrait instance that does not support rotation. This
   * is a cover for `DefaultPortrait( gc, key, false )`.
   */
  constructor(p0: GameComponent, p1: string);
  /**
   * Creates a default portrait instance for a game component.
   */
  constructor(p0: GameComponent, p1: string, p2: boolean);
  /**
   * Creates a default portrait instance for a game component.
   */
  constructor(p0: GameComponent, p1: string, p2: JavaObject<"java.util.EnumSet">);
  /**
   * Creates a default portrait instance that is a linked to another portrait,
   * called its parent. The portrait will start with the same features as its
   * parent except for the
   * SOURCE
   * feature.
   * 
   * <p>
   * <b>Note:</b> Be careful not to confuse this with
   * `#DefaultPortrait(java.lang.String, ca.cgjennings.apps.arkham.component.DefaultPortrait)`
   * which takes arguments of the same type, but in the opposite order.
   */
  constructor(p0: DefaultPortrait, p1: string);
  /**
   * Creates a default portrait that replaces an existing portrait by
   * switching to a new base key. This can be used to convert old component
   * files when a component's base key name changes. It is normally used in a
   * component's `onRead` function (for DIY components) or
   * `readObject` method (for compiled code).
   * 
   * <p>
   * <b>Note:</b> Be careful not to confuse this with
   * `#DefaultPortrait(ca.cgjennings.apps.arkham.component.DefaultPortrait, java.lang.String)`
   * which takes arguments of the same type, but in the opposite order.
   */
  constructor(p0: string, p1: DefaultPortrait);
  /**
   * Returns the portrait that this portrait is linked to, or `null`.
   */
  getParent(): DefaultPortrait;
  /**
   * Returns any portraits that are linked to this portrait as a list.
   */
  getChildren(): JavaObject<"java.util.List">;
  /**
   * Returns the game component that this portrait is associated with.
   */
  getGameComponent(): GameComponent;
  /**
   * Returns the base setting key that this portrait uses.
   */
  getBaseKey(): string;
  /**
   * Sets the sheets to be updated when the portrait is modified. This is a
   * convenience method that sets the faces from a bit mask instead of an
   * array. Setting bit <i>n</i> of the bitmap indicates that face <i>n</i>
   * of the component should be updated when the portrait changes. (That is,
   * that the portrait appears on that face.)
   * 
   * <p>
   * Example `bitmap` values:<br>
   * 0 : do not redraw any faces automatically<br>
   * 1 : front face only (this is the value of `1 << 0`)<br>
   * 2 : back face only<br>
   * 3 : front and back faces (this is the value of
   * `(1 << 0)|(1 << 1)`)<br>
   * 4 : update only the third face (this is the value of
   * `1 << 2`)<br>
   * -1 : update all faces
   */
  setFacesToUpdate(p0: number): void;
  /**
   * Sets the sheets that need to be redrawn when the portrait settings
   * change. When the portrait is adjusted, the faces that use the portrait
   * must be redrawn to reflect the adjustment. By default, every face of the
   * component will be updated. Unless every face actually displays the
   * portrait in question, this slows down the application needlessly. This
   * method allows you specify which faces need to be redrawn. To use it, pass
   * an array of integers in which each integer is the index of one of the
   * component's faces (0 for the first face, 1 for the second, and so on).
   */
  setFacesToUpdate(p0: number[]): void;
  /**
   * Returns an array of the indices of the faces on which this portrait will
   * appear. This allows the portrait instance to avoid redrawing faces that
   * the portrait does not appear on.
   */
  getFacesToUpdate(): number[];
  /**
   * Returns the set of portrait features supported by the portrait.
   */
  getFeatures(): JavaObject<"java.util.EnumSet">;
  /**
   * Installs the default portrait, if it is not already set. The default
   * portrait is determined by looking up the base key with the suffix
   * `-portrait-template` appended. The value of this key must be a path
   * relative to the resources folder that identifies an image file. If the
   * key is not defined, then the value `portraits/misc-portrait.jp2`
   * will be used, but this should only be used as a placeholder during
   * development. By default, the pan position will be set to (0,0) and the
   * scale and rotation will be set as if for any other portrait installed by
   * calling `#setSource`. The default panning and scale values (for the
   * default image only) can be overridden by keys with the suffix
   * `-portrait-panx`, `-portrait-pany`, and
   * `-portrait-scale`. The default rotation (if enabled, and for both
   * the default image and images set by `#setSource`), can be set via
   * the key suffix `-portrait-rotation`. (See
   * `#computeDefaultImageRotation`.)
   */
  installDefault(): void;
  setSource(p0: string): void;
  setImage(p0: string, p1: JavaObject<"java.awt.image.BufferedImage">): void;
  getSource(): string;
  getImage(): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Sets the synthetic edge limit ratio for the portrait. When set to a
   * non-zero value, the portrait image will be extended in every direction
   * using mirrored copies of the original image. The amount that each edge is
   * extended depends on the limit ratio. A value of 1 extends the image by
   * one full image copy on each side, while values between 0 and 1 extend the
   * image proportionally. For example, a value of 0.1 would extend the image
   * by one tenth of an image on each side. The default edge limit is 0,
   * meaning that no edges will be synthesized.
   * 
   * <p>
   * The effect of a non-zero limit is similar to creating a
   * synthetic bleed margin on a sheet.
   * 
   * <p>
   * This feature may be particularly useful for designs that:
   * <ol>
   * <li> include a designed (not synthetic) bleed margin;
   * <li> have a portrait area that overlaps this bleed margin; and
   * <li> want to provide a way for users to easily extend a portrait into the
   * bleed margin without sacrificing composition.
   * </ol>
   */
  setSyntheticEdgeLimit(p0: number): void;
  /**
   * Returns the current synthetic edge limit ratio.
   */
  getSyntheticEdgeLimit(): number;
  getPan(p0: JavaObject<"java.awt.geom.Point2D">): JavaObject<"java.awt.geom.Point2D">;
  setPan(p0: JavaObject<"java.awt.geom.Point2D">): void;
  getPanX(): number;
  getPanY(): number;
  setPanX(p0: number): void;
  setPanY(p0: number): void;
  getScale(): number;
  setScale(p0: number): void;
  setRotation(p0: number): void;
  getRotation(): number;
  /**
   * Copies the basic state of this portrait to another portrait:
   * the scale, pan, and rotation values, and the source image.
   */
  copyStateTo(p0: DefaultPortrait): void;
  /**
   * Sets whether this portrait should use the minimum fit scale when
   * computing a default scale value for an image. When `false`, the
   * default scale value is selected so that the {@linkplain ImageUtilities#idealCoveringScaleForImage entire portrait clip region is covered}, even if that means part of the
   * portrait won't be visible. When `true`, the default scale value is
   * selected so that the {@linkplain ImageUtilities#idealCoveringScaleForImage entire image just fits within the clip region}, even if that means that
   * part of the clip region will not be covered by the portrait. The default
   * setting is `false` (cover the entire clip region).
   * 
   * <p>
   * <b>Note:</b> This is normally called at most once, just after the
   * portrait is first created.
   */
  setScaleUsesMinimum(p0: boolean): void;
  /**
   * Returns whether the default portrait scale will cover the entire clip
   * region or fit the portrait within the clip region. See
   * `#setScaleUsesMinimum` for details.
   */
  getScaleUsesMinimum(): boolean;
  /**
   * Sets whether the portrait is clipped to the clip region. The default is
   * `true`. When `false` the clip region is only used to
   * determine a portrait image's default size.
   * 
   * <p>
   * <b>Note:</b> This is normally called at most once, just after the
   * portrait is first created.
   */
  setClipping(p0: boolean): void;
  /**
   * Returns `true` if the portrait will be clipped to the clip region.
   * See `#setClipping` for details.
   */
  getClipping(): boolean;
  /**
   * Returns the size of the bounding rectangle of the area that the portrait
   * is drawn in on the component sheet, in the coordinate system of the
   * sheet's template. This may return `null` if this value is unknown
   * or inapplicable, in which case some features of the portrait panel will
   * not be available.
   */
  getClipDimensions(): JavaObject<"java.awt.Dimension">;
  getClipStencil(): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Sets an explicit clip stencil for this portrait. Setting an explicit clip
   * stencil permanently overrides the default clip stencil mechanism. Once an
   * explicit stencil is set, `#getClipStencil()` will return the most
   * recently set stencil. The stencil can be removed by explicitly setting it
   * to `null`.
   * 
   * <p>
   * <b>Note:</b> The explicit clip stencil is <i>not</i> serialized when the
   * portrait is written to a save file. You will need to ensure that the
   * stencil is set both when the component is first created and when it is
   * read form a save file. In DIY components, a convenient way to do this is
   * to set the stencil in the appropriate painter creation function.
   */
  setClipStencil(p0: JavaObject<"java.awt.image.BufferedImage">): void;
  /**
   * Sets whether the portrait clip region will be filled with solid white
   * before painting the portrait. If set, the portrait clip region will be
   * filled in with solid white before painting the portrait. This is usually
   * turned off when the user is expected to use portraits that have
   * transparency because the portrait is painted over a background
   * illustration.
   * 
   * <p>
   * <b>Note:</b> This is normally called at most once, just after the
   * portrait is first created.
   */
  setBackgroundFilled(p0: boolean): void;
  /**
   * Returns `true` if portrait areas will be filled with solid white
   * before painting the portrait. See `#setBackgroundFilled(boolean)` for details.
   */
  isBackgroundFilled(): boolean;
  /**
   * Paints the portrait image on a graphics context provided by a
   * `Sheet`.
   */
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"ca.cgjennings.apps.arkham.sheet.RenderTarget">): void;
  /**
   * Returns a default pan value for an image. This is the initial pan value
   * used when the image source changes. The base class always returns (0,0).
   */
  computeDefaultImagePan(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.geom.Point2D">;
  /**
   * Returns a default scale value for an image. This is the initial scale
   * value used when the image source changes. The scale is determined based
   * on the `portrait-clip-region` for the provided portrait key.
   */
  computeDefaultImageScale(p0: JavaObject<"java.awt.image.BufferedImage">): number;
  /**
   * Returns a default rotation value for an image. This is the initial
   * rotation used when the image source changes.
   * 
   * <p>
   * The base class implementation uses the following procedure: If the
   * portrait does not include the rotation feature, 0 is always returned.
   * Otherwise, if a key equal to the base key with the suffix
   * `-default-rotation` is defined and can be parsed as a double value,
   * then that value is returned. If the key does not exist or cannot be
   * parsed, 0 is returned.
   */
  computeDefaultImageRotation(p0: JavaObject<"java.awt.image.BufferedImage">): number;
}
declare type JavaType_ca_cgjennings_apps_arkham_component_DefaultPortrait = DefaultPortrait;

/**
 * This is a special exception that may be thrown while a component is being
 * read from a stream. It indicates that the file is corrupt or damaged in some
 * way that it cannot be completely recovered, but that as much of the file as
 * could be salvaged has been written to a new component that has been saved as
 * a temporary file. This exception is caught by
 * `ResourceKit#getGameComponentFromStream` and it will automatically
 * substitute the component from the supplied temporary file.
 */
declare class FileRecoveryException {
  /**
   * Creates a new exception that allows recovery from the supplied temporary
   * file.
   */
  constructor(p0: JavaObject<"java.io.File">, p1: string, p2: string, p3: string);
  /**
   * Returns the file to use to replace the component that was being read when
   * the exception was thrown.
   */
  getTempFile(): JavaObject<"java.io.File">;
  getTitle(): string;
  getSuccessMessage(): string;
  getFailureMessage(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_component_FileRecoveryException = FileRecoveryException;

/**
 * This interface defines common methods for all supported types of
 * "components": paper gaming elements that may consist of one or more faces
 * (sides). Concrete custom component implementations will typically be
 * subclasses of `AbstractGameComponent`.
 */
declare interface GameComponent {
  /**
   * Returns the standard class map name that describes this component. For a
   * compiled component this is the fully qualified name of the class. For a
   * standard DIY component, it is `diy:` followed by the resource path
   * of the script file. If the component was created from a `script:`
   * class map entry, that will not be returned. The name of the true
   * underlying type that was ultimately created by the script is returned
   * instead.
   */
  getClassName(): string;
  /**
   * Returns the name of this component. This is not the name of the component
   * type, but the name of the specific component. For example, a component
   * that represents a game item would return the name of the item.
   */
  getName(): string;
  /**
   * Returns the "full name" of this component. Typically this is the same as
   * `#getName`, but `#getName` may optionally return a shorter
   * name. For example, a component that represents a human character might
   * return the character's first name from `#getName` and their full
   * name from this method.
   */
  getFullName(): string;
  /**
   * Returns the design rationale comments associated with this component. If
   * there are no comments, it should return an empty string.
   */
  getComment(): string;
  /**
   * Returns a `Settings` instance that will return this component's
   * private settings. A component's private settings are saved along with the
   * component when it is written to a file. This can be used to override the
   * default settings for component (which are determined by the the shared
   * game settings for the game associated with the component) as a way to
   * "hack" existing component designs. It can also be used by the component
   * itself to store arbitrary information. DIY components
   * generally use the component's private settings to store the current
   * user-configurable state of the component.
   * 
   * <p>
   * Note that setting the key with the name `Game#GAME_SETTING_KEY`
   * ("game") will change the parent scope of the private settings to the
   * relevant game's settings for that game whose
   * code matches the new value. (The initial value of this key is normally
   * set on the component's half using the game code specified in the
   * component's class map entry.)
   */
  getSettings(): JavaObject<"resources.Settings">;
  /**
   * Sets this component's content to an empty state. Typically, this is
   * called from an editor when the user wishes to erase their work and start
   * over.
   */
  clearAll(): void;
  /**
   * Returns the sheets attached to this component to draw its faces, or
   * `null` if no sheets are attached. The returned array is owned by
   * the game component and must not be modified.
   */
  getSheets(): JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">[];
  /**
   * Sets the sheets that are attached to this component to draw its faces.
   * Once set, the array is owned by the component and must not be modified.
   */
  setSheets(p0: JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">[]): void;
  /**
   * Creates a set of default sheets that are compatible with this component
   * and associates them with the component as if by calling
   * `#setSheets`. As with `#getSheets`, the returned sheets are
   * owned by the component and must not be modified.
   */
  createDefaultSheets(): JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">[];
  /**
   * Returns human-readable names for the sheets used by this component. A
   * typical result would be something like
   * `["Front Face", "Back Face"]`, localized for the user interface
   * language.
   * 
   * <p>
   * Implementations should assume that the titles are for the same kinds and
   * number of sheets that are returned by `#createDefaultSheets()`. (In
   * other words, if a user of this class decides to use their own sheet
   * implementations, you are not responsible for ensuring the sheet titles
   * are accurate.)
   * 
   * <p>
   * <b>Note:</b> The returned sheet name may be shared with any number of
   * callers. The values must be considered read-only unless otherwise stated
   * by the subclass documentation.
   */
  getSheetTitles(): string[];
  /**
   * Creates an editor capable of modifying this component.
   */
  createDefaultEditor(): JavaObject<"ca.cgjennings.apps.arkham.AbstractGameComponentEditor">;
  /**
   * Called to signal that changes have been made that require the
   * `i`the sheet to be redrawn. This is typically not called directly.
   * Instead, calling a method like "`setName`" should check if the name
   * being set is actually different, and if so then call this method for each
   * sheet that may have changed as a result. Plug-ins that customize an
   * existing component may also call this method as needed to reflect new
   * features that they have added.
   * 
   * <p>
   * Implementations of this method will typically call the
   * `Sheet#markChanged()` method of the relevant sheet (unless the
   * sheet set is `null`), set a flag for use by `#hasChanged()`,
   * and then call `#markUnsavedChanges()`.
   */
  markChanged(p0: number): void;
  /**
   * Returns `true` if this component has been modified since the last
   * call to `hasChanged()`.
   */
  hasChanged(): boolean;
  /**
   * Returns the value of this component's unsaved changes flag.
   */
  hasUnsavedChanges(): boolean;
  /**
   * This method sets the component's unsaved changes flag. It is typically
   * called from `#markChanged`.
   */
  markUnsavedChanges(): void;
  /**
   * This method is called by the component's editor when the the component is
   * saved to clear the component's unsaved changes flag.
   */
  markSaved(): void;
  /**
   * Returns `true` if components of this type can be placed in a deck.
   * Typically, only components that don't have faces return `false`.
   * (Decks themselves, for example, cannot be placed inside other decks.)
   */
  isDeckLayoutSupported(): boolean;
  /**
   * Returns a deep copy of this game component. The default clone
   * implementation provided by `super.clone()` will return a
   * <i>shallow</i> copy of the object. This will correctly clone all of this
   * instance's fields that have primitive types. It is then up to you to
   * clone any object fields where the field is not of an immutable type.
   * Images used to store portraits, although not technically immutable, are
   * treated as immutable by Strange Eons. So long as you also follow this
   * convention, you can save memory by sharing the shallow copy of the image.
   * 
   * <p>
   * <b>Debugging tip:</b> One operation that makes use of the `clone()`
   * method is the <b>Spin Off</b> command. If you apply this command, make
   * changes to the copied component, redraw the original component, and
   * notice that changes in the copy have carried over to the original, then
   * you are using a shallow copy rather than a deep copy. (That is, you are
   * sharing a reference to the same mutable object rather than making a copy
   * of the mutable object during the cloning.)
   */
  clone(): GameComponent;
  /**
   * Checks if all required libraries and extensions are installed. If a
   * required library is not install This method is called when the component
   * is read from a file, and possibly at other times
   * 
   * <p>
   * This can safely be implemented as an empty method. However, implementing
   * it correctly improves the user experience since they can be notified of
   * which plug-ins they need to install to correctly use the component. In
   * the case of a required but not installed library, the library can
   * actually be downloaded and installed on demand and the component can then
   * be successfully opened.
   */
  coreCheck(): void;
  /**
   * Returns the `ConversionSession` created when the component type no
   * longer handles the component. This method is called after a component is
   * read from file. Should return `null` when no conversion is needed.
   */
  createUpgradeConversionTrigger(): JavaObject<"ca.cgjennings.apps.arkham.component.conversion.UpgradeConversionTrigger">;
  /**
   * Called on a component that is being converted into another component
   * type. Based on the conversion strategy, the old component may modify the
   * new component directly, or modify the conversion context, or do nothing.
   * This method is called before calling
   * `#convertTo(GameComponent, ConversionContext)` on the target, and
   * before any automatic conversion steps.
   */
  convertFrom(p0: JavaObject<"ca.cgjennings.apps.arkham.component.conversion.ConversionSession">): void;
  /**
   * Called on the replacement component when converting a component to
   * another component type. Based on the conversion strategy, the new
   * component may modify itself directly, or modify the conversion context,
   * or do nothing. This method is called after calling
   * `#convertFrom(GameComponent, ConversionContext)` on the source, but
   * before any automatic conversion steps.
   */
  convertTo(p0: JavaObject<"ca.cgjennings.apps.arkham.component.conversion.ConversionSession">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_component_GameComponent = GameComponent;

/**
 * The `GameComponent` used to create generic markers and tokens.
 */
declare class Marker {
  constructor();
  clearAll(): void;
  createDefaultSheets(): JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">[];
  createDefaultEditor(): JavaObject<"ca.cgjennings.apps.arkham.AbstractGameComponentEditor">;
  getStencil(): JavaObject<"java.awt.image.BufferedImage">;
  getStencilKey(): string;
  /**
   * Returns the bleed margin for this marker, which is determined by the
   * current silhouette.
   */
  getBleedMargin(): number;
  setSilhouette(p0: JavaObject<"gamedata.Silhouette">): void;
  getFrontText(): string;
  setFrontText(p0: string): void;
  getBackText(): string;
  setBackText(p0: string): void;
  getPortraitCount(): number;
  getPortrait(p0: number): Portrait;
  computeIdealScaleForImage(p0: JavaObject<"java.awt.image.BufferedImage">, p1: string): number;
}
declare type JavaType_ca_cgjennings_apps_arkham_component_Marker = Marker;

/**
 * A portrait is a user-supplied image that is part of a game component, such as
 * a character portrait on a character card. Portraits are obtained using the
 * `PortraitProvider` interface implemented by components that support
 * them. Note that a component may implement that interface yet not actually
 * have any portraits (by returning 0 from
 * `PortraitProvider#getPortraitCount()`).
 */
declare interface Portrait {
  /**
   * Sets the image used by the portrait.The value of `resource` is an
   * identifier such as a local path to an image file or a URL. Either
   * `null` or an empty string is a special identifier that requests a
   * default image that depends on the component and portrait number.
   * <p>
   * When a new portrait is set, the scale, pan, and rotation values will be
   * changed to suit the new image. If you wish to keep these fixed, you must
   * store these values in temporary variables before setting them image, and
   * then restore them once this method returns.
   * <p>
   * If an image cannot be obtained from `resource` (for example, if the
   * file it names does not exist or is invalid), then a special error image
   * is substituted.
   */
  setSource(p0: string): void;
  /**
   * Returns the identifier for the image being used by this portrait. See the
   * description of `#setSource(java.lang.String)` for details.
   */
  getSource(): string;
  /**
   * Returns the image being used by this portrait. The original image is
   * returned, rather than a copy, in order to conserve resources. However, it
   * is important that this image not be modified in any way as it may be
   * shared between several objects.
   */
  getImage(): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Explicitly sets the image used by this portrait. The source for the
   * portrait will be set to reported source, but no attempt will be made to
   * load the portrait from this source. Instead, the given image will be used
   * as if it was the image loaded from the reported source. This is sometimes
   * useful when you want to copy an image to a new component but you do not
   * know if the source location is actually available on this system.
   */
  setImage(p0: string, p1: JavaObject<"java.awt.image.BufferedImage">): void;
  /**
   * Returns the scale of the portrait. A scale of 1 means that the portrait
   * is being used at the default size chosen by the component.
   */
  getScale(): number;
  /**
   * Sets the scale factor applied to the default size chosen by the
   * component. Note that for many component types, the default size just fits
   * in the available space, so that a value less than 1 will show blank space
   * at one or more edges of the portrait area.
   */
  setScale(p0: number): void;
  /**
   * Returns the horizontal pan value. A value of 0 places the image at its
   * default location within the portrait area. The units are pixels in the
   * component's template image.
   */
  getPanX(): number;
  /**
   * Sets the horizontal pan value.
   */
  setPanX(p0: number): void;
  /**
   * Returns the vertical pan value. A value of 0 places the image at its
   * default location within the portrait area. The units are pixels in the
   * component's template image.
   */
  getPanY(): number;
  /**
   * Sets the vertical pan value.
   */
  setPanY(p0: number): void;
  /**
   * Sets the pan value from a reference point.
   */
  setPan(p0: JavaObject<"java.awt.geom.Point2D">): void;
  /**
   * Returns the pan value as a `Point2D`. The pan values will be stored
   * in `dest`; if `null`, a new point object will be allocated
   * and returned.
   */
  getPan(p0: JavaObject<"java.awt.geom.Point2D">): JavaObject<"java.awt.geom.Point2D">;
  /**
   * Returns the rotation angle for the portrait image. The default rotation
   * is usually 0, but it differs by component. Positive angles turn in the
   * anti-clockwise direction, while negative angles turn in the clockwise
   * direction.
   */
  getRotation(): number;
  /**
   * Sets the rotation angle for the portrait image.
   */
  setRotation(p0: number): void;
  /**
   * Requests that this portrait be set to use a default portrait image.
   */
  installDefault(): void;
  /**
   * Returns the size of the bounding rectangle of the area that the portrait
   * is drawn within on the component sheet, in the coordinate system of the
   * sheet's template image.
   * 
   * <p>
   * <b>Note:</b> The value returned by this method is intended for use in
   * creating sample composites for the user to manipulate when adjusting the
   * portrait. It usually, but may not, reflect the dimensions used internally
   * by the portrait when drawing or calculating a default portrait scale.
   */
  getClipDimensions(): JavaObject<"java.awt.Dimension">;
  /**
   * Optionally returns an image that describes how the portrait will "show
   * through" surrounding card features. The image's alpha channel is taken to
   * represent a mask for the features that appear over the portrait area. For
   * example, pixels with an alpha of 0 will show the portrait image only, and
   * pixels with an alpha of 255 will show part of a sheet feature that
   * obscures the underlying portrait. In other words, the alpha channel
   * describes the shape of the portrait. If the portrait is simply an
   * unobscured rectangle (that is, nothing is drawn overtop of it), this
   * method can simply return `null`.
   * 
   * <p>
   * <b>Note:</b> The value returned by this method is not guaranteed to be
   * accurate and should not be relied on.
   */
  getClipStencil(): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a set of the features supported by this portrait.
   */
  getFeatures(): JavaObject<"java.util.EnumSet">;
  /**
   * A predefined feature set that includes all of the features except
   * rotation.
   */
  readonly STANDARD_PORTRAIT_FEATURES: JavaObject<"java.util.EnumSet">;
  /**
   * A predefined feature set that includes all of the features except
   * rotation.
   */
  readonly ROTATABLE_PORTRAIT_FEATURES: JavaObject<"java.util.EnumSet">;
}
declare type JavaType_ca_cgjennings_apps_arkham_component_Portrait = Portrait;

/**
 * This interface is implemented by game components that include (or may
 * include) `Portrait`s: images that can be configured by the user and
 * which appear on the component's sheets.
 */
declare interface PortraitProvider {
  /**
   * Returns a `Portrait` that can be used to manipulate one of the
   * portrait images used by a component. A component may use more than one
   * portrait. The value of `index` indicates which portrait is desired,
   * and must be be between 0 and `#getPortraitCount()`-1 (inclusive).
   */
  getPortrait(p0: number): Portrait;
  /**
   * Returns the number of portraits available from this provider. The number
   * of portraits should remain fixed over the lifetime of a provider.
   */
  getPortraitCount(): number;
}
declare type JavaType_ca_cgjennings_apps_arkham_component_PortraitProvider = PortraitProvider;

