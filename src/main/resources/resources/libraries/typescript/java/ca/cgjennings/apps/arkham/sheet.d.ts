// Generated from Strange Eons JavaDoc. Do not edit.

declare class CharacterSheet {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_sheet_CharacterSheet = CharacterSheet;

declare class ComponentFace {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_sheet_ComponentFace = ComponentFace;

/**
 * Collapses the set of possible finish options into a collection of simple
 * choices for users to choose from.
 */
declare class FinishStyle {
  static values(): FinishStyle[];
  static valueOf(p0: string): FinishStyle;
  /**
   * Cut rounded corners if
   * {@linkplain Sheet#getCornerRadius() specified by the sheet}, otherwise
   * this is the same as `SQUARE`.
   */
  static readonly ROUND: FinishStyle;
  /**
   * Use square corners with no bleed margin.
   */
  static readonly SQUARE: FinishStyle;
  /**
   * Include a bleed margin.
   */
  static readonly MARGIN: FinishStyle;
  /**
   * Applies this setting to a sheet. If a bleed margin is requested, applies
   * the default preview bleed margin size.
   */
  applyTo(p0: Sheet): void;
  /**
   * Applies this setting to a sheet. If a bleed margin is requested, applies
   * the the specified margin size.
   */
  applyTo(p0: Sheet, p1: number): void;
  /**
   * Returns the suggested user bleed margin for this setting.
   */
  getSuggestedBleedMargin(): number;
  /**
   * Convert this to a
   * {@linkplain Settings#set(java.lang.String, java.lang.String) setting value}.
   */
  toSetting(): string;
  /**
   * Convert a {@linkplain Settings#get(java.lang.String) setting value} to a
   * finish style, returning a default value if the setting key is missing or
   * malformed. The setting is decoded by matching against the declared
   * constant name, ignoring case leading/trailing space.
   */
  static fromSetting(p0: string): FinishStyle;
  /**
   * Given a sheet, converts its user bleed margin into a matching finish
   * style.
   */
  static fromSheet(p0: Sheet): FinishStyle;
  /**
   * Returns an icon representing this style.
   */
  getIcon(): JavaObject<"javax.swing.Icon">;
  /**
   * Applies the default style for image previews to the sheet.
   */
  static applyPreviewStyleToSheet(p0: Sheet): void;
  /**
   * Updates user settings with a new finish style for image previews.
   */
  setAsPreviewStyle(): void;
  /**
   * Returns the current finish style for image previews from user settings.
   */
  static getPreviewStyle(): FinishStyle;
  /**
   * Returns a localized description of the finish.
   */
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_sheet_FinishStyle = FinishStyle;

/**
 * Draws the front and back face of markers (tokens).
 */
declare class MarkerSheet {
  constructor(p0: JavaObject<"ca.cgjennings.apps.arkham.component.Marker">, p1: boolean);
  getPrintDimensions(): PrintDimensions;
  getBleedMargin(): number;
  isTransparent(): boolean;
  isVariableSize(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_sheet_MarkerSheet = MarkerSheet;

/**
 * An enumeration of the possible types of embedded markers. An embedded marker
 * is a marker that is represented by one of the sheets for a game component. An
 * embedded marker is closely related to the sheets for the rest of the
 * component, but is not the primary content represented by those sheets. A
 * typical example is a game component for a player character which includes
 * sheets for the character statistics along with a separate sheet for a
 * character marker used to indicate the character's location on a board. It is
 * easier for the user to design both together since the same character portrait
 * will probably be used on both the character sheet and the marker.
 * 
 * <p>
 * Embedded tokens are unique in that they consist of a single sheet, but when
 * printed (or when decks are generated that include them) that single sheet may
 * be replicated automatically to create a double-sided token. When a sheet has
 * a non-`null` `MarkerStyle`, this both declares that the sheet
 * represents an embedded marker and determines how it is copied for print
 * layouts.
 */
declare class MarkerStyle {
  static values(): MarkerStyle[];
  static valueOf(p0: string): MarkerStyle;
  /**
   * No second side will be generated for this embedded marker.
   */
  static readonly ONE_SIDED: MarkerStyle;
  /**
   * A back side that is identical to the front side will be generated.
   */
  static readonly COPIED: MarkerStyle;
  /**
   * A back side that is a mirror image of the front side will be generated.
   */
  static readonly MIRRORED: MarkerStyle;
}
declare type JavaType_ca_cgjennings_apps_arkham_sheet_MarkerStyle = MarkerStyle;

/**
 * An immutable representation of the printed size of a sheet,
 * measured in points.
 */
declare class PrintDimensions {
  /**
   * Creates a new print dimensions instance with the specified width and
   * height (in points).
   */
  constructor(p0: number, p1: number);
  /**
   * Creates a new print dimensions instance based on a source image
   * (typically, a rendering of a `Sheet`).
   */
  constructor(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number, p3: number);
  /**
   * Returns the width of the printed item, in points.
   */
  getWidth(): number;
  /**
   * Returns the height of the printed item, in points.
   */
  getHeight(): number;
  /**
   * Returns the width of the printed item, in a specific unit.
   */
  getWidthInUnit(p0: number): number;
  /**
   * Returns the height of the printed item, in a specific unit.
   */
  getHeightInUnit(p0: number): number;
  /**
   * Returns `true` if `obj` is a print dimensions instance that
   * represents the same printed size as this instance.
   */
  equals(p0: JavaObject<"java.lang.Object">): boolean;
  /**
   * Returns `true` if `other` represents the same printed size as
   * this.
   */
  equals(p0: PrintDimensions): boolean;
  hashCode(): number;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_sheet_PrintDimensions = PrintDimensions;

/**
 * An enumeration of generic use cases for a requested rendering. When a caller
 * wants to request that a sheet (or an item in a deck) be drawn, it must also
 * provide this hint to describe how it intends to use the requested result. The
 * hint will be used to choose the most appropriate combination of rendering
 * algorithms.
 * 
 * <p>
 * Note that if you are implementing a `Sheet`, you do not generally have
 * to be concerned with this value as the framework will respond to the hint for
 * you.
 */
declare class RenderTarget {
  static values(): RenderTarget[];
  static valueOf(p0: string): RenderTarget;
  /**
   * Indicates that the purpose of the rendering is to create a preview image,
   * and furthermore that completing the rendering quickly is more important
   * than image quality. This can be useful in specific situations, such as
   * creating a thumbnail image. In more general contexts, it indicates that
   * the user's system is not capable of adequate performance at the regular
   * `#PREVIEW` target level. As a general guideline, you should aim for
   * adequate performance on systems that are at least two years old when this
   * target is active.
   */
  static readonly FAST_PREVIEW: RenderTarget;
  /**
   * Indicates that the purpose of the rendering is to create a preview image.
   * This target strikes a balance between speed and quality. As a general
   * guideline, you should aim for adequate performance on systems that are
   * less than two years old when this target is active.
   */
  static readonly PREVIEW: RenderTarget;
  /**
   * Indicates that the purpose of the rendering is to create a standalone
   * image (typically at high resolution) suitable for use in other
   * applications. This target favours quality without regard to speed.
   */
  static readonly EXPORT: RenderTarget;
  /**
   * Indicates that the purpose of the rendering is to render a printed image.
   * This target favours quality without regard to speed.
   */
  static readonly PRINT: RenderTarget;
  /**
   * Applies suitable rendering hints to the graphics context for this target.
   * This will apply a default set of hints that is suitable for most
   * applications. Some renderers may choose to further customize the graphics
   * context.
   */
  applyTo(p0: JavaObject<"java.awt.Graphics2D">): void;
  /**
   * Returns an appropriate `AffineTransformOp` interpolation type for
   * this target.
   */
  getTransformInterpolationType(): number;
  /**
   * Returns a scaled version of the source image. The image will be scaled
   * using
   * int, int, boolean, java.lang.Object, java.lang.Object)
   * using appropriate hint values for the target type. If either the width or
   * height is less than 1, a value of 1 will be used for that dimension since
   * images cannot have a 0 width or height.
   */
  resample(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a version of the image that is scaled up or down from the source
   * image by the requested scaling factor. If the size of the scaled image
   * matches a previously cached result, then the cached result will be
   * returned. If the scale is 1, then the source image will be returned.
   */
  resample(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_ca_cgjennings_apps_arkham_sheet_RenderTarget = RenderTarget;

/**
 * A cache that stores a pre-scaled version of a source image. This can be used
 * to draw static images on a sheet. Example use:
 * 
 * 
 * <p>
 * Drawing an image via a scale cache can produce nicer results than drawing the
 * image directly via `g.drawImage` in a scaled graphics context,
 * particularly when the image must be scaled to less than half its true size.
 */
declare class ScaleCache {
  /**
   * Creates a scale cache. The source image is assumed to have the same
   * resolution as the template image.
   */
  constructor(p0: JavaObject<"java.awt.image.BufferedImage">);
  /**
   * Creates a scale cache. The source image may have a different resolution
   * than the template image. The specified width and height define the size
   * that image should be drawn at on the template image. For example, if you
   * have an image `im` that is 300 ppi, but the template image is 150
   * ppi, then you would use:<br>
   * `new ScaleCache( im, im.getWidth()/2, im.getHeight()/2 )`.
   */
  constructor(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number);
  /**
   * Returns a version of the image that is scaled to the requested size. If
   * the dimensions of the original source image are used, the source image is
   * returned. If the dimensions match a previously cached value, then the
   * cached image is returned. Otherwise, a new, scaled image will be created
   * and returned on the fly.
   */
  getScaledImage(p0: RenderTarget, p1: number, p2: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a version of the image that is scaled up or down from the source
   * image by the requested scaling factor. If the size of the scaled image
   * matches a previously cached result, then the cached result will be
   * returned. If the scale is 1, then the source image will be returned.
   */
  getScaledImage(p0: RenderTarget, p1: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Draws the image onto a sheet at the specified location.
   */
  draw(p0: JavaObject<"java.awt.Graphics2D">, p1: Sheet, p2: RenderTarget, p3: number, p4: number): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_sheet_ScaleCache = ScaleCache;

/**
 * An abstract base class for objects that paint one face (side) of a
 * `GameComponent`.Subclasses must provide a <i>template key</i>
 * before the sheet can be used. This is normally {@linkplain #Sheet(ca.cgjennings.apps.arkham.component.GameComponent, java.lang.String) provided during construction}, but sheets with more complex initialization
 * may delay this step and call
 * `#initializeTemplate(java.lang.String) initializeTemplate` later to set
 * the key.
 * 
 * <p>
 * Sheets maintain an internal image buffer that is used when painting. This
 * buffer is only guaranteed to be valid while the face is being painted, and
 * then only after you call either `#createGraphics() createGraphics` to
 * get a graphics context for the image buffer, or
 * `#getDestinationBuffer() getDestinationBuffer` to access it as a
 * `BufferedImage`.
 * 
 * <p>
 * This class provides a number of helper methods for drawing tasks that are
 * commonly needed when drawing components, such as drawing text within
 * rectangular regions of the face null (`#drawTitle(java.awt.Graphics2D, java.lang.String, java.awt.Rectangle, java.awt.Font, float, int) drawTitle`,
 * `#fitTitle(java.awt.Graphics2D, java.lang.String, java.awt.Rectangle, java.awt.Font, float, int) fitTitle`
 * `#drawOutlinedTitle(java.awt.Graphics2D, java.lang.String, java.awt.Rectangle, java.awt.Font, float, float, java.awt.Paint, java.awt.Paint, int, boolean) drawOutlinedTitle`,
 * `#drawRotatedTitle(java.awt.Graphics2D, java.lang.String, java.awt.Rectangle, java.awt.Font, float, int, int) drawRotatedTitle`),
 * performing custom handling of expansion symbols
 * (`#getExpansionSymbol getExpansionSymbol`, `#parseExpansionList parseExpansionList`),
 * and setting up markup text boxes null (`#doStandardRendererInitialization doStandardRendererInitialization`,
 * `#setNamesForRenderer setNamesForRenderer`).
 */
declare class Sheet {
  /**
   * The name of the function called in an on-paint script. If the game
   * component associated with this sheet has a setting key whose name equals
   * the value of `ScriptMonkey#ON_PAINT_EVENT_KEY`, then the value of
   * that key will be executed as script code and then the function with this
   * name ("onPaint") will be called. The function is passed a graphics
   * context for the sheet image buffer, a reference to the game component,
   * and a reference to this sheet.
   */
  static readonly ON_PAINT_EVENT_METHOD: string;
  /**
   * Creates a component face for a game component. Concrete subclasses must
   * call `#initializeTemplate` at some point in their constructor.
   */
  constructor(p0: JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">);
  /**
   * Creates a component face for a game component that will use a template
   * image defined by the value of the `templateKey` setting. Note that
   * the sheet is not required to actually use the template image. For
   * example, the actual template image that gets drawn may be selected from
   * one of several different images depending on settings in the associated
   * game component.
   */
  constructor(p0: JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">, p1: string);
  /**
   * If this sheet represents an embedded marker, returns the layout style of
   * the marker. For regular sheets, this method returns `null`. (The
   * base class returns `null`.)
   */
  getMarkerStyle(): MarkerStyle;
  /**
   * Sets whether the sheet is rendered in prototype mode, with a white
   * background and only text and shapes (no images). This feature is called
   * "ink saver" in the UI.
   */
  setPrototypeRenderingModeEnabled(p0: boolean): void;
  /**
   * Returns whether prototype rendering mode is enabled. This feature is
   * called "ink saver" in the UI.
   */
  isPrototypeRenderingModeEnabled(): boolean;
  /**
   * Returns an image of the sheet content. The caller must not modify the
   * contents of the returned image, as the image may be reused to speed up
   * subsequent paint requests. (If you need to modify the returned image,
   * {@linkplain ImageUtilities#copy(java.awt.image.BufferedImage) use a copy}.)
   * 
   * <p>
   * If the sheet needs to be redrawn to satisfy the request, this method will
   * call `#paintSheet` to allow the subclass to paint the
   * component-specific content. It will then execute the game component's on
   * paint event handler (`ScriptMonkey#ON_PAINT_EVENT_KEY`), if any,
   * and perform default expansion symbol drawing before returning the image.
   * 
   * <p>
   * The resolution parameter determines the resolution of the result, in
   * pixels per inch. If -1, the resolution will be the default resolution for
   * the card, which is equal to `#getTemplateResolution()` multiplied
   * by `#getSuggestedUpsampleFactor()`.
   */
  paint(p0: RenderTarget, p1: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Calling this method sets an internal flag allowing the template image to
   * be used for bleed margin synthesis. This can improve the quality of the
   * synthesized margin since the synthesized material will not include text
   * and other painted content. However, some card designs modify the template
   * on the fly: for example, with tinting or by substituting different
   * graphics based on a user selection. Since this would result in a
   * glaringly wrong bleed margin and Strange Eons cannot know if this may
   * occur, it will not use the template unless explicitly told that this is
   * safe by calling this method.
   */
  allowTemplateUseInBleedSynthesis(): void;
  /**
   * Returns whether the sheet is allowed to synthesize a bleed margin when
   * the designed margin is less than the user-requested margin. The base
   * class returns true.
   */
  isMarginSynthesisAllowed(): boolean;
  static DEBUG_BLEED_MARGIN: boolean;
  static DEBUG_UNSAFE_AREA: boolean;
  static DEBUG_PORTRAIT_REGION: boolean;
  /**
   * Sets the ideal bleed margin for this sheet, in points. The possible
   * values and their effects are:
   * 
   * <table>
   * <tr><th>`marginInPoints` <th>Effect</tr>
   * <tr><td>`>  0` <td>Include a bleed margin of this width. If the
   * designed bleed margin is too small, missing content will be synthesized
   * using a simple algorithm. If the designed bleed margin is larger, the
   * extra material will be cropped off.</tr>
   * <tr><td>`=  0` <td>Do not include a bleed margin. If there is a
   * designed bleed margin, it will be cropped off.</tr>
   * <tr><td>`= -1` <td>Do not include a bleed margin. If the sheet has
   * a positive corner radius, the final sheet image will "cut" the card
   * corners.
   * </table>
   * 
   * <p>
   * The sheet will attempt to honour the requested margin. Values of 0 and -1
   * are always rendered exactly. In some cases where the requested size is
   * larger than the designed bleed margin, it is not possible to synthesize a
   * reasonable bleed margin. In such cases, the actual bleed margin will be
   * limited to the designed bleed margin width. The true margin width can be
   * obtained by calling `#getRenderedBleedMargin()`.
   * 
   * <p>
   * The recommended standard margin is 9 points, as this is compatible with
   * virtually all commercial printers.
   */
  setUserBleedMargin(p0: number): void;
  /**
   * Returns the ideal bleed margin for this sheet, in points. Refer to
   * `#setUserBleedMargin(double)` for a description of the possible
   * return values and their implications.
   */
  getUserBleedMargin(): number;
  /**
   * Returns the actual bleed margin width that will be rendered for this
   * sheet. This may be less than the user bleed margin. The returned value is
   * always a physical width; if the user margin is negative, this will return
   * zero.
   */
  getRenderedBleedMargin(): number;
  /**
   * Renders the sheet image, including any designed bleed margin. If there is
   * no designed bleed margin and `synthesizeBleedMargin` is true, a 9
   * point false margin will be synthesized (if the sheet image is
   * compatible).
   */
  paint(p0: RenderTarget, p1: number, p2: boolean): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Marks this face as out of date. When any part of a component that is
   * drawn by this face changes, the component must call this method to
   * indicate that the sheet needs to be redrawn to reflect the changes.
   */
  markChanged(): void;
  /**
   * Returns `true` if the sheet is currently marked as out of date.
   */
  hasChanged(): boolean;
  /**
   * Returns the game component that this sheet was created for.
   */
  getGameComponent(): JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">;
  /**
   * Returns `true` if the sheets for this card are transparent. The
   * base class returns `false`; subclasses that want to create
   * non-rectangular card faces must override this method. When this method
   * returns `true`, the framework guarantees the following:
   * <ol>
   * <li> the image buffer used for drawing will have an alpha channel (that
   * is, it will keep track of how opaque each pixel is)
   * <li> the image buffer used for drawing will be completely transparent
   * (alpha = 0) at the start of each call to `#paint`
   * </ol>
   */
  isTransparent(): boolean;
  /**
   * Returns `true` if the sheets created by this card can vary in size.
   * Subclasses that wish to create variably-sized sheets must override this
   * method to return `true`.
   * 
   * <p>
   * Typically a variably-sized sheet is also transparent. When this is the
   * case, and the sheet image has one or more edges that are completely
   * transparent after `#paint` returns, then the transparent edges will
   * be trimmed from the outside of the sheet and the size adjusted
   * accordingly. Alternatively (or additionally), the size can be altered by
   * replacing the template image at the start of painting.
   */
  isVariableSize(): boolean;
  /**
   * Returns the name of the settings key that will be used for the default
   * expansion painting mechanism.
   */
  getExpansionSymbolKey(): string;
  /**
   * Returns a hint describing how this sheet should behave when snapped in a
   * deck. The default is `CARD`, meaning that the sheet behaves like
   * one face of a playing card.
   */
  getDeckSnappingHint(): JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet.DeckSnappingHint">;
  /**
   * Returns the size of the bleed margin around the component edge that should be
   * cropped off, measured in points. This bleed margin allows for slight misalignment
   * when cutting the component from a larger sheet of paper. The bleed margin will be the same on
   * all sides. The height and width of the component after cutting will be less than the original
   * by twice this margin. If `#hasCropMarks()` returns `true`, then the automatic crop marks
   * will be moved toward the inside of this component by an amount equal to the bleed margin.
   * 
   * <p>
   * The base class looks up the setting <i>templateKey</i>`-bleed-margin` to determine the bleed margin,
   * defaulting to 0 if none is defined.
   * 
   * <p>
   * In the example below, the actual component to be cut and kept is indicated by
   * the blank area, while the X'd area indicates the bleed margin. Component
   * content covers the entire area, including the bleed margin, but nothing
   * important should appear in the bleed margin or within a distance about
   * the same size as the bleed margin on the component interior.
   * 
   * 
   * 
   * <p>
   * By default, this method returns 0, meaning that the design includes no
   * bleed margin. If the bleed margin is 0, Strange Eons will attempt to synthesize
   * bleed margin graphics, with varying results. Note that Strange Eons will not synthesize a bleed margin
   * for transparent sheet images (i.e., if `#isTransparent()` is true).
   */
  getBleedMargin(): number;
  /**
   * Returns the radius that should be used to round the corners of the
   * component, measured in points. This allows you to specify how the corners
   * of the component will be rounded when the trimmed edge style is selected.
   * The default is a radius of 0, meaning there is no rounding.
   */
  getCornerRadius(): number;
  /**
   * Sets the corner radius used to round corners of the component, measured
   * in points. Subclasses can use this instead of overriding
   * `#getCornerRadius()` and design tools can use this to help
   * developers find the right radius for their design.
   */
  setCornerRadius(p0: number): void;
  /**
   * Returns true if this sheet should have automatic crop and fold marks
   * added when printed or placed in a deck. If this method returns
   * `true`, then crop marks will be created automatically around the
   * edges of the face; the bleed margin of these marks is determined by
   * `#getRenderedBleedMargin()`. In certain circumstances, some of
   * these crop marks will be converted automatically into fold marks.
   * Typically, this happens when the front and back face of a card are
   * snapped next to each other such that folding along the line indicated by
   * the crop mark would produce a complete two-sided card.
   * 
   * <p>
   * The base class implementation returns `true`.
   */
  hasCropMarks(): boolean;
  /**
   * Returns `true` if this sheet should have special fold marks added
   * when printed.When this returns `true` one or more fold marks will
   * be shown at locations determined by `#getFoldMarks`. This can be
   * used to produce complex 3D components that require assembly before use.
   * 
   * <p>
   * Note that the fold marks produced by this method are completely
   * independent of the marks that are sometimes generated automatically from
   * crop marks (see `#hasCropMarks()`).
   * 
   * <p>
   * The base class returns `false`.
   */
  hasFoldMarks(): boolean;
  /**
   * Returns an array that describes the extra fold marks that should appear
   * on this face when it is placed in a deck. This method is only called if
   * `#hasFoldMarks` returns `true`. It should return an array of
   * double values. Each fold mark to be added by the deck is described by a
   * sequence of four doubles in the array. The first pair is the location of
   * a start point for the fold mark (in x, y order). The location is relative
   * to the width and height of the face, so for example the pair (0.5, 0)
   * would start a fold mark in the center of the top edge. The second pair is
   * a unit vector that describes the direction that the fold mark should
   * extend from the start point. (Recall that a unit vector is a vector of
   * length one, that is, sqrt(x<sup>2</sup>+y<sup>2</sup>) == 1.)
   * <p>
   * Fold marks typically come in pairs, one on each side of the face. For
   * example, the following fold mark array would indicate the face should be
   * folded in half along the vertical axis by placing fold marks at the
   * centers of the top and bottom edges:
   * 
   * 
   * <p>
   * The base class returns `null`.
   */
  getFoldMarks(): number[];
  /**
   * Return the printed size of the sheet, measured in points. The returned
   * size will account for the current bleed margin settings.
   * 
   * <p>
   * The base class implementation is only valid for fixed-size sheets.
   * Variable-sized sheets must override this method to return the correct
   * size.
   */
  getPrintDimensions(): PrintDimensions;
  /**
   * Returns the setting key that defines the template image for this face.
   */
  getTemplateKey(): string;
  /**
   * Returns the template image; this will be the image determined by the
   * template key unless the image was changed by calling
   * `#replaceTemplateImage`.
   */
  getTemplateImage(): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns the width of the template image used by this sheet.
   */
  getTemplateWidth(): number;
  /**
   * Returns the height of the template image used by this sheet.
   */
  getTemplateHeight(): number;
  /**
   * Returns the base resolution of the template image, in pixels per inch
   * (ppi). The base resolution is determined from the value of the
   * `<i>templateKey</i>-dpi` key. If this key is not defined, the
   * resolution defaults to 150 ppi. The template resolution, together with
   * the its width and height, determine the physical size of the template
   * image. Unless the sheet is variably-sized, this is also the physical size
   * of the sheet as a whole.
   */
  getTemplateResolution(): number;
  /**
   * Returns the current scaling factor; this is the ratio of the resolution
   * the sheet is being painted at to the template resolution. If called when
   * the sheet is not being painted, it returns the value that was used during
   * the last paint request.
   */
  getScalingFactor(): number;
  /**
   * Returns the resolution that the sheet is being painted at, in pixels per
   * inch.If called when the sheet is not being painted, returns the value
   * that was active during the last paint request.
   */
  getPaintingResolution(): number;
  /**
   * Returns a suggested scaling factor to use when previewing the image
   * onscreen. Typically, this is equal to 1, but some components with small
   * text size and/or small to medium template resolution will set this to a
   * higher value to make onscreen previews more legible.
   */
  getSuggestedUpsampleFactor(): number;
  /**
   * Creates a graphics context that can be used to draw this sheet. The
   * context will be scaled for the current resolution and set up
   * appropriately for the current rendering target. This is a convenience
   * method equivalent to calling `createGraphics( null, true, true )`.
   * 
   * <p>
   * <b>Safe only when painting</b>
   */
  createGraphics(): JavaObject<"java.awt.Graphics2D">;
  /**
   * This method creates a graphics context for drawing sheet graphics. If the
   * `bufferSource` is `null`, then the returned graphics context
   * will draw to this sheet's internal sheet image buffer. Alternatively,
   * passing in a `BufferedImage` of your choice will create a graphics
   * context for that image as if by calling
   * `bufferSource.createGraphics()`, and then apply scaling and hints
   * as described below. This allows you to create intermediate images as part
   * of the rendering process.
   * 
   * <p>
   * If `scaleForResolution` is `true`, the graphics context will
   * be scaled so that 1 unit in the context is equal to 1 pixel in the
   * template image. This assumes that the passed-in image has been scaled
   * according to the upsample factor. (The internal sheet image buffer is
   * always correctly scaled, as will an image obtained by calling
   * `#createTemporaryImage(int, int, boolean)`.) If the context is not
   * scaled now, it can be scaled later by calling `#applyContextScale`.
   * 
   * <p>
   * If `applyHints` is `true`, then the graphics context's
   * rendering settings will be initialized for the active target as if by
   * calling `#applyContextHints`.
   * 
   * <p>
   * The caller is responsible for disposing of the returned graphics context.
   * To ensure that the context is always disposed of properly, the drawing
   * code should be placed in a `try` block, and `dispose()`
   * called in the `finally` clause, e.g.:
   * 
   * 
   * <p>
   * <b>Safe only when painting</b>
   */
  createGraphics(p0: JavaObject<"java.awt.image.BufferedImage">, p1: boolean, p2: boolean): JavaObject<"java.awt.Graphics2D">;
  /**
   * Creates a new temporary image to use while painting a sheet face. This
   * can be used to hold intermediate results while processing or to cache
   * results to speed up future drawing. The width and height are specified
   * relative to the template image. The dimensions of the actual image will
   * be scaled for the current drawing resolution. (To get a suitable graphics
   * context for the image, use
   * `createGraphics( tempImage, true, true )`.) Passing 0 for either
   * the width or height is equivalent to using `getTemplateWidth()` or
   * `getTemplateHeight()`, respectively.
   * 
   * <p>
   * <b>Safe only when painting</b>
   */
  createTemporaryImage(p0: number, p1: number, p2: boolean): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a hint value to help manage partial rendering caches.
   * Sophisticated sheet implementations can speed up the rendering of complex
   * areas by rendering once to a buffer and then using this buffer to paint
   * results on subsequent calls. This buffer can become out of date in two
   * ways: if the relevant game component attributes change, or if the
   * requested target or resolution change. This method tests the second
   * condition: during a call to `#paint`, if this method returns
   * `true` then the target or resolution have changed since the last
   * call.
   * 
   * <p>
   * <b>Safe only when painting</b>
   */
  isCachedTemporaryImageInvalid(): boolean;
  /**
   * Releases cached resources used in sheet drawing, freeing up memory for
   * other purposes.
   */
  freeCachedResources(): void;
  static doStandardRendererInitialization(p0: JavaObject<"ca.cgjennings.layout.MarkupRenderer">): void;
  static setNamesForRenderer(p0: JavaObject<"ca.cgjennings.layout.MarkupRenderer">, p1: string, p2: string, p3: string): void;
  /**
   * Draws a magenta outline of the specified rectangle if layout debugging
   * has been enabled. If the rectangle is `null` or has an area of
   * zero, a warning will be logged and nothing will be drawn.
   */
  drawRegionBox(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"java.awt.Rectangle">): void;
  /**
   * Constant for left alignment of text when using the drawing helper
   * methods.
   */
  static readonly ALIGN_LEFT: number;
  /**
   * Constant for center alignment of text when using the drawing helper
   * methods.
   */
  static readonly ALIGN_CENTER: number;
  /**
   * Constant for right alignment of text when using the drawing helper
   * methods.
   */
  static readonly ALIGN_RIGHT: number;
  /**
   * Constant for alignment of text to normal reading order: left if the game
   * language is written left-to-right, and right otherwise.
   */
  static readonly ALIGN_LEADING: number;
  /**
   * Constant for alignment of text to reverse reading order: right if the
   * game language is written left-to-right, and left otherwise.
   */
  static readonly ALIGN_TRAILING: number;
  /**
   * Draws text within a region. The text will be centered vertically in the
   * region. The horizontal alignment is determined by the alignment
   * parameter, which can be any of `Sheet#ALIGN_LEFT`,
   * `Sheet#ALIGN_CENTER`, `Sheet#ALIGN_RIGHT`,
   * `Sheet#ALIGN_LEADING`, or `Sheet#ALIGN_TRAILING`. The text is
   * drawn as a single line and it does not interpret markup tags.
   */
  drawTitle(p0: JavaObject<"java.awt.Graphics2D">, p1: string, p2: JavaObject<"java.awt.Rectangle">, p3: JavaObject<"java.awt.Font">, p4: number, p5: number): void;
  /**
   * A helper function that can be called from custom portrait painting code
   * to draw the portrait debug box, if enabled.
   */
  static drawPortraitBox(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"java.awt.geom.Rectangle2D">, p2: JavaObject<"ca.cgjennings.apps.arkham.component.Portrait">): void;
  /**
   * A helper function that can be called from custom portrait painting code
   * to draw the portrait debug box, if enabled. This version can be used by
   * any portrait painting code, even if it does not use a `Portrait`
   * instance.
   */
  static drawPortraitBox(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"java.awt.geom.Rectangle2D">, p2: JavaObject<"java.awt.image.BufferedImage">, p3: number, p4: number, p5: number, p6: number): void;
  /**
   * Draws text within a region; if the text is wider than the region, it will
   * be scaled down to fit. The text will be centered vertically and the
   * horizontal alignment is determined by the alignment parameter, which can
   * be any of `Sheet#ALIGN_LEFT`,
   * `Sheet#ALIGN_CENTER`, `Sheet#ALIGN_RIGHT`,
   * `Sheet#ALIGN_LEADING`, or `Sheet#ALIGN_TRAILING`. The text is
   * drawn as a single line and it does not interpret markup tags.
   */
  fitTitle(p0: JavaObject<"java.awt.Graphics2D">, p1: string, p2: JavaObject<"java.awt.Rectangle">, p3: JavaObject<"java.awt.Font">, p4: number, p5: number): void;
  /**
   * Draws text within a region. The text is drawn as if by `#fitTitle`,
   * but each glyph (drawn character) will be outlined. The text is drawn as a
   * single line and it does not interpret markup tags.
   */
  drawOutlinedTitle(p0: JavaObject<"java.awt.Graphics2D">, p1: string, p2: JavaObject<"java.awt.Rectangle">, p3: JavaObject<"java.awt.Font">, p4: number, p5: number, p6: JavaObject<"java.awt.Paint">, p7: JavaObject<"java.awt.Paint">, p8: number, p9: boolean): void;
  /**
   * Constant to rotate text 0 degrees when drawn with
   * `#drawRotatedTitle`.
   */
  static readonly ROTATE_NONE: number;
  /**
   * Constant to rotate text 90 degrees when drawn with
   * `#drawRotatedTitle`.
   */
  static readonly ROTATE_LEFT: number;
  /**
   * Constant to rotate text 180 degrees when drawn with
   * `#drawRotatedTitle`.
   */
  static readonly ROTATE_UPSIDE_DOWN: number;
  /**
   * Constant to rotate text 270 degrees when drawn with
   * `#drawRotatedTitle`.
   */
  static readonly ROTATE_RIGHT: number;
  /**
   * Draws text within a region. The text is drawn as if by `#fitTitle`,
   * but the text is rotated the specified number of 90 degree anticlockwise
   * turns. The constants
   * `#ROTATE_NONE`, `#ROTATE_LEFT`, `#ROTATE_RIGHT`, and
   * `#ROTATE_UPSIDE_DOWN` may also be used to specify an orientation.
   * The text is drawn as a single line and it does not interpret markup tags.
   * The interpretation of alignment is rotated along with the text. For
   * example, if the text is rotated left, then a left alignment will align
   * the text to the bottom of the region.
   */
  drawRotatedTitle(p0: JavaObject<"java.awt.Graphics2D">, p1: string, p2: JavaObject<"java.awt.Rectangle">, p3: JavaObject<"java.awt.Font">, p4: number, p5: number, p6: number): void;
  /**
   * Draws a title string centered within the specified rectangle.
   */
  centerTitle(p0: JavaObject<"java.awt.Graphics2D">, p1: string, p2: JavaObject<"java.awt.Rectangle">, p3: JavaObject<"java.awt.Font">, p4: number, p5: boolean): void;
  /**
   * Returns the symbol to be painted on cards for an expansion. If the
   * expansion requested is `null`, then `null` is returned.
   * 
   * <p>
   * If the variant string is `null` or indicates boolean `false`,
   * then the expansion's 0th symbol is returned. If it indicates boolean
   * `true`, then the expansion's 1st symbol is returned. Otherwise, the
   * string is interpreted as an integer indicating the index of the symbol to
   * return. If the string is invalid, the 0th symbol is used.
   * 
   * Several versions of the image registered with the `Expansion` may
   * be maintained. Each such version is optimized for drawing at a certain
   * size (in effect, each version is best for a different sheet resolution).
   * Which version is returned will be determined by the `targetWidth`
   * parameter. If possible, the returned image's width will be between
   * `targetWidth` and `2 * targetWidth`. Typically, you should
   * request a target width equal to the width of the region in which the
   * symbol is painted, multiplied by `#getScalingFactor()`.
   */
  static getExpansionSymbol(p0: JavaObject<"gamedata.Expansion">, p1: string, p2: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Given a list of expansion codes separated by commas (the format used to
   * set expansion icons in a game component's private settings), return an
   * array of the expansions represented by the codes. Any undefined
   * expansions will appear as `null` values in the array. If
   * settingValue is null or empty, this method returns null.
   */
  static parseExpansionList(p0: string): JavaObject<"gamedata.Expansion">[];
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_sheet_Sheet = Sheet;

/**
 * This filter shifts the hue of each pixel by a fixed amount, sets the
 * saturation to a fixed value, and scales the brightness. An optional
 * brightness adjustment factor allows compensation for darker images to allow a
 * greater dynamic range.
 */
declare class ShiftHReplaceSBFilter {
  constructor();
  constructor(p0: number, p1: number, p2: number);
  setFactors(p0: number, p1: number, p2: number): void;
  filter(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  filterPixels(p0: number[], p1: number, p2: number): void;
  getBrightAdjust(): number;
  setBrightAdjust(p0: number): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_sheet_ShiftHReplaceSBFilter = ShiftHReplaceSBFilter;

/**
 * Standard rendering hints, used for various `RenderTarget`s.
 */
declare class StandardHints {
  /**
   * For testing and experimentation. Resets all hints to their default
   * values.
   */
  static reset(): void;
  /**
   * For testing and experimentation. Changes a hint for all render targets or
   * the specified target.
   */
  static ["set"](p0: JavaObject<"java.lang.Object">, p1: JavaObject<"java.lang.Object">, p2: RenderTarget): void;
  /**
   * For testing and experimentation. Changes a hint for all render targets or
   * the specified target. Uses reflection to specify keys and values from
   * strings, which do not have to include the KEY_ or VALUE_ prefix.
   * 
   * <p>
   * Example script use:
   */
  static ["set"](p0: string, p1: string): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_sheet_StandardHints = StandardHints;

/**
 * A component face that simply draws the template image. This is useful for
 * plain card backs that never change.
 */
declare class UndecoratedCardBack {
  constructor(p0: JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">, p1: string);
  constructor(p0: JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">, p1: string, p2: number);
  constructor(p0: JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">, p1: string, p2: number, p3: number);
  getBleedMargin(): number;
}
declare type JavaType_ca_cgjennings_apps_arkham_sheet_UndecoratedCardBack = UndecoratedCardBack;

