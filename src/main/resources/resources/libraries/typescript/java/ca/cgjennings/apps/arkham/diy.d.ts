// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * A scriptable `GameComponent`. A DIY component delegates key
 * functionality to an object that implements the `Handler` interface.
 * This object is typically derived from script code, and so terms like "script"
 * and "script function" will be used throughout this document to refer to the
 * parts of the component that are implemented by the `Handler` proxy, but
 * it should be understood that compiled code can also subclass DIY and provide
 * its own `Handler` instance.
 * 
 * <a name='locked'><b>Restricted Properties:</b></a>
 * Several properties of DIY components are <i>restricted</i>. Attempts to
 * change a restricted property except from your script's `create` or
 * `onRead` functions will cause an `IllegalStateException` to be
 * thrown. Restricted properties control the component's basic structure and
 * features, such as the number of faces it consists of. These properties cannot
 * be changed dynamically: they are normally set within the component's
 * `create` script function and never changed again. To allow cards to
 * evolve over time, they can also be changed within the script's `onRead`
 * function. So for example, a component that starts with no portrait could
 * later add one by checking for the previous version in the `onRead`
 * function (see `#setVersion`), and if found, defining a portrait key
 * (see `#setPortraitKey`).
 */
declare class DIY {
  /**
   * Creates a new DIY component that will call into the given handler. If the
   * game code represents a registered game, the new component's settings will
   * inherit from the settings for that game. If the `debug` flag is set
   * to `true`, then a breakpoint will be set at the start of handler
   * script.
   */
  constructor(p0: string, p1: string, p2: boolean);
  /**
   * This helper method can be called to create a new component for testing
   * purposes using just a `Handler` implementation. (This method is
   * called by the `testDIYScript()` function in the `diy` script
   * library.) Note that if you save a test instance, the saved file will not
   * open correctly since the component will not know what script file to load
   * to recreate the handler.
   */
  static createTestInstance(p0: Handler, p1: string): DIY;
  getClassName(): string;
  /**
   * Returns the resource name used to create a `Handler` for this
   * component, or `null` if the component was created directly from a
   * `Handler` instance. Typically the resource used to create a handler
   * is a script file, but it can also be the name of a class on the class
   * path that implements the `Handler` interface.
   */
  getHandlerScript(): string;
  /**
   * Returns an extension name that can be reported to the user as the plug-in
   * required for this component to load correctly.
   */
  getExtensionName(): string;
  /**
   * Sets the name of an extension to report to the user if the script
   * required by this component cannot be found.
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setExtensionName(p0: string): void;
  /**
   * Returns the version number of this component. The version number is
   * stored in the component's save file and can be used to transparently
   * upgrade components saved from older versions of the component's handler
   * script.
   */
  getVersion(): number;
  /**
   * Sets the version number of this component. The version number should be
   * when the component is created. When a new, incompatible version of the
   * script is released, the next higher version number can be set. Then, in
   * the component's `Handler#onRead` function, check for older versions
   * and upgrade the component as necessary (for example, assign default
   * values to any new settings used by the component).
   * 
   * <p>
   * <b>Note:</b> The version numbers are integers; although you can assign a
   * value like 1.1 from a script file, all decimal digits will be dropped.
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setVersion(p0: number): void;
  getCardVersion(): number;
  setCardVersion(p0: number): void;
  /**
   * Returns the `FaceStyle` used by this card.
   */
  getFaceStyle(): JavaObject<"ca.cgjennings.apps.arkham.diy.DIY.FaceStyle">;
  /**
   * Sets the `FaceStyle` used by this card. The face style controls the
   * number and style of the faces presented by this component.
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setFaceStyle(p0: JavaObject<"ca.cgjennings.apps.arkham.diy.DIY.FaceStyle">): void;
  /**
   * Returns the template key for the front face of this component. This is
   * equivalent to `getTemplateKey( 0 )`.
   */
  getFrontTemplateKey(): string;
  /**
   * Sets the template key for the front face of this component. This is
   * equivalent to `setTemplate( 0, frontTemplateKey )`.
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setFrontTemplateKey(p0: string): void;
  /**
   * Returns the template key for the back face of this component. This is
   * equivalent to `getTemplateKey( 1 )`.
   */
  getBackTemplateKey(): string;
  /**
   * Sets the template key for the back face of this component. This is
   * equivalent to `setTemplate( 1, backTemplateKey )`.
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setBackTemplateKey(p0: string): void;
  /**
   * Returns the base template key name for the face with the given index.
   */
  getTemplateKey(p0: number): string;
  /**
   * Sets the template key for the face with the given index. The template key
   * is the base name for a collection of setting keys that define the
   * properties of the template for that face, including its size and
   * background image. The following setting keys are derived from the base
   * key name:
   * 
   * <dl>
   * <dt><i>templateKey</i>-template
   * <dd>the resource file that contains the image
   * <dt><i>templateKey</i>-ppi
   * <dd>if defined, the resolution of the template image in pixels per inch
   * (2.54cm) (default is <tt>150</tt>); the suffix -dpi can also be used
   * <dt><i>templateKey</i>-expsym-region
   * <dd>if defined, the region where the expansion symbol is drawn (default
   * is no expansion symbol)
   * <dt><i>templateKey</i>-expsym-invert
   * <dd>if defined, the default index of the variant style to use for the
   * expansion symbol (default is 0)
   * <dt><i>templateKey</i>-upsample
   * <dd>the upsample factor for previews (default is <tt>1.0</tt>); this is a
   * multiplier for the card resolution to be used when previewing the
   * component; it is sometimes useful for small templates that use small text
   * (6 points or so)
   * </dl>
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setTemplateKey(p0: number, p1: string): void;
  /**
   * Sets a custom title for the sheet with the specified index. Sheet titles
   * are used to describe the purpose of each sheet in the user interface.
   * Typical sheet titles include "Front Face", "Back Face", and "Marker"
   * (localized for the interface language). If you do not set any custom
   * titles, then the titles for this component's sheets will be generated
   * automatically based on the `FaceStyle`.
   * 
   * <p>
   * If the title that you set begins with an '@' character, then the sheet's
   * true title will be
   * {@linkplain Language#string(java.lang.String) looked up} using the active
   * user interface language
   * {@linkplain #getSheetTitles() whenever the titles are requested}. This
   * allows you to set a custom sheet title once (during `onCreate`) and
   * yet get a correctly localized title when the resulting component is saved
   * and later reopened using a different language setting.
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setSheetTitle(p0: number, p1: string): void;
  /**
   * Returns a copy of the human-readable names of the sheets used by this
   * component. A typical result would be something like
   * `["Front Face", "Back Face"]`, localized for the user interface
   * language. Note that, since this returns a copy of the current titles,
   * changing the values of the returned array will have no effect on the
   * titles used by this component. To change a sheet title, you must instead
   * call `#setSheetTitle(int, java.lang.String)`.
   * 
   * <p>
   * If no custom sheet titles have ever been set on this component, then this
   * will return an array of default titles based on the face style.
   */
  getSheetTitles(): string[];
  /**
   * Returns the bleed margin for this component, in points.
   */
  getBleedMargin(): number;
  /**
   * Sets the size of the bleed margin for this component, in points. This can
   * be set if the component's template images include a bleed margin as part
   * of their design so that Strange Eons will take this into account when
   * rendering sheets with bleed margins enabled. This will affect all of the
   * component's faces (sheets). (The default is 0, meaning there is no bleed
   * margin included in the design.)
   * 
   * <p>
   * If no bleed margin is set using this method, each sheet will use a bleed
   * margin set by the setting key
   * <i>templateKey</i>`-bleed-margin`, or 0 if the key is not set.
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setBleedMargin(p0: number): void;
  /**
   * Returns the corner radius for this component, in points.
   */
  getCornerRadius(): number;
  /**
   * Sets the radius for rounding the corners of this component, in points.
   * This will affect all of the component's faces (sheets). (The default is
   * 0, leaving the corners sharp.)
   * 
   * <p>
   * If no corner radius is set using this method, each sheet will use a
   * separate radius set by the setting key
   * <i>templateKey</i>`-corner-radius`, or 0 if the key is not set.
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setCornerRadius(p0: number): void;
  /**
   * Returns the high resolution image substitution mode for this component.
   */
  getHighResolutionSubstitutionMode(): JavaObject<"ca.cgjennings.apps.arkham.diy.DIY.HighResolutionMode">;
  /**
   * Sets the high resolution image substitution mode used by the component.
   * When substitution is active, certain image drawing methods defined on
   * `DIYSheet` will automatically replace a standard resolution image
   * with a resolution version. This setting is normally only changed
   * using this method for testing purposes.
   */
  setHighResolutionSubstitutionMode(p0: JavaObject<"ca.cgjennings.apps.arkham.diy.DIY.HighResolutionMode">): void;
  /**
   * Returns a copy of the custom fold mark array for the specified component
   * face, or `null` if the face has no custom fold marks.
   */
  getCustomFoldMarks(p0: number): number[];
  /**
   * Sets an array of custom fold marks to be used by this component. For more
   * information on custom fold marks, see `Sheet#getFoldMarks()`.
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setCustomFoldMarks(p0: number, p1: number[]): void;
  /**
   * Returns `true` if the component's sheet uses translucent pixels.
   */
  getTransparentFaces(): boolean;
  /**
   * This flag must be set if the card faces require support for translucent
   * pixels; for example, if the faces have a nonrectangular shape.
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setTransparentFaces(p0: boolean): void;
  /**
   * Returns `true` if the card faces can change in size.
   */
  getVariableSizedFaces(): boolean;
  /**
   * Sets whether faces can change in size. If `true`, then transparent
   * faces will also automatically be enabled. When this option is enabled,
   * sheets have their edges trimmed of transparent pixels before being
   * returned. The easiest way to implement variably-sized faces is to use a
   * template image that matches the largest possible size that is desired; if
   * no maximum size is known ahead of time, you must replace the template
   * image with an appropriately sized template at the start of each rendering
   * pass.
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setVariableSizedFaces(p0: boolean): void;
  /**
   * Returns the deck snapping hint for the component. The deck snapping hint
   * defines the default snapping behaviour for the component when it is
   * placed in a deck editor.
   */
  getDeckSnappingHint(): JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet.DeckSnappingHint">;
  /**
   * Sets the default deck snapping behaviour when the component is placed in
   * a deck editor.
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setDeckSnappingHint(p0: JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet.DeckSnappingHint">): void;
  /**
   * Returns the base key name that controls the default portrait handling
   * system. Note that this key will be ignored if custom portrait handling is
   * enabled.
   */
  getPortraitKey(): string;
  /**
   * Sets the base portrait key for this component. The base portrait key is
   * used to compose a group of setting keys that control the built-in
   * portrait manager. The key will be `null` if custom portrait
   * handling is enabled, and trying to set the key to non-`null` value
   * while custom portrait handling is enabled will result in an
   * `IllegalStateException` being thrown. When custom portrait handling
   * is disabled, setting the key to `null` will disable portraits for
   * the component (`#getPortraitCount()` will return 0). If the key is
   * non-`null`, then the following keys will be referred to when
   * setting up the portrait system:
   * <dl>
   * <dt><i>x</i>-portrait-template
   * <dd>the resource file that contains the default portrait image
   * <dt><i>x</i>-portrait-clip-region
   * <dd>this is the region where the portrait will be drawn on the card
   * <dt><i>x</i>-portrait-scale
   * <dd>if defined, sets the scale for the default portrait; otherwise the
   * scale is determined automatically to fit the portrait in the clip region
   * (a scale of 1 = 100%)
   * <dt><i>x</i>-portrait-panx
   * <dd>if defined, the horizontal pan of the default portrait (default is 0)
   * <dt><i>x</i>-portrait-pany
   * <dd>if defined, the vertical pan of the default portrait (default is 0)
   * </dl>
   * 
   * <p>
   * If the face style is `FaceStyle#CARD_AND_MARKER`, then an
   * additional group of setting keys is used to determine the clip region,
   * and the scale and position of the default portrait on the marker (the
   * default portrait image will be the same).
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setPortraitKey(p0: string): void;
  /**
   * Returns `true` if portrait areas will be filled with solid white
   * before painting the portrait.
   */
  isPortraitBackgroundFilled(): boolean;
  /**
   * If set, the portrait clip region will be filled in with solid white
   * before painting the portrait. This is usually turned off when the user is
   * expected to use portraits that have transparency because the portrait is
   * painted over a background illustration.
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setPortraitBackgroundFilled(p0: boolean): void;
  /**
   * Returns `true` if the minimum portrait scale is used for newly
   * installed portrait images.
   */
  getPortraitScaleUsesMinimum(): boolean;
  /**
   * Sets how the portrait's initial scale is determined. If `false`,
   * the default, the initial scale is the smallest scale that completely
   * covers the portrait's clip region. If `true`, then the initial
   * scale will be the smallest scale that causes either the top and bottom
   * edge of the image or the left and right edge of the image to touch the
   * corresponding edges of the clipping region.
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setPortraitScaleUsesMinimum(p0: boolean): void;
  /**
   * Returns `true` if the portrait is clipped to the clip region when
   * drawn with `DIYSheet#paintPortrait(java.awt.Graphics2D)`.
   */
  getPortraitClipping(): boolean;
  /**
   * Sets whether the portrait is clipped. If `true` (the default), then
   * no part of the portrait image that lies outside of the clip region will
   * be drawn when `DIYSheet#paintPortrait(java.awt.Graphics2D)` is used
   * to draw the portrait. If `false`, then the portrait can "escape"
   * from the clip region and draw over any surrounding content. When set to
   * `false`, the minimum scaling option is often also set.
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setPortraitClipping(p0: boolean): void;
  /**
   * Sets an explicit clip stencil for this component's portrait. A portrait's
   * clip stencil is used by the portrait adjustment panel to show which parts
   * of the portrait will be occluded by other parts of the component. An
   * explicit clip stencil overrides the default mechanism for creating a clip
   * stencil (described below). The provided image should be the same size as
   * the clip rectangle. The image's alpha channel should match the
   * translucency of any graphics drawn over the portrait region.
   * Alternatively, the stencil can be set to `null` to indicate that
   * the portrait is not occluded.
   * 
   * <p>
   * If no clip stencil is set, a default mechanism will be used to create
   * one. This mechanism assumes that the portrait is either drawn underneath
   * the template image for the sheet with index 0, or else not occluded. The
   * stencil will be based on the subimage of the template image that is
   * covered by the clipping region. If all of the pixels in this subimage are
   * fully opaque, then the portrait is assumed to be drawn over the template
   * and not occluded by other graphics. Otherwise, it is assumed that the
   * template is drawn over the portrait and the subimage's alpha channel will
   * be used to create the stencil.
   * 
   * <p>
   * In the interest of efficiency, the portrait panel caches the clip stencil
   * rather than requesting it repeatedly. If the clip region or stencil image
   * change during editing, you must call the portrait panel's
   * `PortraitPanel#updatePanel()` method to cause it to adjust for the
   * stencil and clip values.
   * 
   * <p>
   * <b>Note:</b> Explicit clip stencils are not saved with the component, but
   * must be restored when the component is read from a file. A simple way to
   * handle this is to set the clip stencil in `createInterface`, as
   * this is called whether the component is new or being read from a file.
   * 
   * <p>
   * If the component uses custom portrait handling, calling this method will
   * throw an `IllegalStateException`. However, if you use
   * `DefaultPortrait`s in your custom handling, you can change the clip
   * stencil using `DefaultPortrait#setClipStencil`.
   */
  setPortraitClipStencil(p0: JavaObject<"java.awt.image.BufferedImage">): void;
  /**
   * Sets an explicit clip stencil region for this component's portrait. The
   * clip stencil region is the area that the editor's portrait panel
   * considers to be the ideal area covered by the portrait. Normally, this is
   * the same as the portrait clip region. If a design uses transparent
   * portraits drawn over a background, however, one might wish to set the
   * clip stencil smaller than the true clipping region so that the default
   * portrait scale still lets some of the background show through. In this
   * case, you can set the this value to the true clipping region so that the
   * portrait panel's portrait area has the correct shape.
   * 
   * <p>
   * <b>Note:</b> Explicit clip stencil regions are not saved with the
   * component, but must be restored when the component is read from a file. A
   * simple way to handle this is to set the region in
   * `createInterface`, as this is called whether the component is new
   * or being read from a file.
   * 
   * <p>
   * If the component uses custom portrait handling, calling this method will
   * throw an `IllegalStateException`.
   */
  setPortraitClipStencilRegion(p0: JavaObject<"java.awt.Rectangle">): void;
  /**
   * Returns `true` if marker portrait areas will be filled with solid
   * white before painting the marker portrait.
   */
  isMarkerBackgroundFilled(): boolean;
  /**
   * If set, the marker portrait clip region will be filled in with solid
   * white before painting the portrait on the marker.
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setMarkerBackgroundFilled(p0: boolean): void;
  /**
   * Returns `true` if the minimum portrait scale is used on the marker
   * for newly installed portrait images.
   */
  getMarkerScaleUsesMinimum(): boolean;
  /**
   * Sets how the portrait's initial scale is determined for the marker
   * portrait.
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setMarkerScaleUsesMinimum(p0: boolean): void;
  /**
   * Returns `true` if the marker portrait is clipped to the clip region
   * when drawn with
   * `DIYSheet#paintMarkerPortrait(java.awt.Graphics2D)`.
   */
  getMarkerClipping(): boolean;
  /**
   * Sets whether the marker portrait is clipped. If `true` (the
   * default), then no part of the portrait image that lies outside of the
   * clip region will be drawn when
   * `DIYSheet#paintMarkerPortrait(java.awt.Graphics2D)` is used to draw
   * the portrait. If `false`, then the portrait can "escape" from the
   * clip region and draw over any surrounding content.
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setMarkerClipping(p0: boolean): void;
  /**
   * Sets an explicit clip stencil for the marker of a
   * `FaceStyle#CARD_AND_MARKER` component. This is essentially the same
   * as setting a portrait clip stencil except that it applies to the portrait
   * on the marker rather than the main portrait. Refer to that method for a
   * detailed explanation of how the clip stencil works. The only major
   * difference is that when the default mechanism for creating a stencil is
   * used, this will use the template image for the sheet with index 2 rather
   * than the sheet with index 0.
   */
  setMarkerClipStencil(p0: JavaObject<"java.awt.image.BufferedImage">): void;
  /**
   * Sets an explicit clip stencil region for this component's marker
   * portrait. See `#setPortraitClipStencilRegion` for information about
   * clip stencil regions.
   */
  setMarkerClipStencilRegion(p0: JavaObject<"java.awt.Rectangle">): void;
  /**
   * Returns the marker style for the marker sheet of a
   * `FaceStyle#CARD_AND_MARKER` component. This style determines how a
   * back face for the marker is generated.
   */
  getMarkerStyle(): JavaObject<"ca.cgjennings.apps.arkham.sheet.MarkerStyle">;
  /**
   * Sets the marker style for the marker sheet of a
   * `FaceStyle#CARD_AND_MARKER` component. This style determines how a
   * back face for the marker is generated.
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setMarkerStyle(p0: JavaObject<"ca.cgjennings.apps.arkham.sheet.MarkerStyle">): void;
  /**
   * Returns `true` if this component is providing its own
   * `Portrait`s through script code.
   * 
   * <p>
   * <b>Note:</b> The somewhat awkward name is to allow scripts to access this
   * value using the automatically generated getter
   * `customPortraitHandling`.
   */
  isCustomPortraitHandling(): boolean;
  /**
   * Sets whether this component's script will provide its own portrait
   * handling code or whether the built-in portrait management system will be
   * used. The default is `false` (use the built-in system), which is
   * suitable in most cases. If set to `true`, the component script must
   * define functions to implement the `PortraitProvider` interface, and
   * the component will delegate to these functions when its own
   * `#getPortraitCount()` and `#getPortrait(int)` methods are
   * called.
   * 
   * <p>
   * <b>This is a <a href='#locked'>restricted property</a>.</b>
   */
  setCustomPortraitHandling(p0: boolean): void;
  /**
   * Returns the number of portraits provided by this component. If custom
   * portrait handling is enabled, then this returns the number of portraits
   * reported by the script's `getPortraitCount` function. Otherwise, it
   * returns 0 if no portrait key is set, 1 if a portrait key is set, or 2 if
   * a portrait key is set <i>and</i> the face style is
   * `CARD_AND_MARKER`.
   */
  getPortraitCount(): number;
  /**
   * Returns the specified `Portrait`. If custom portrait handling is
   * enabled, then this calls the script's `getPortrait` function to
   * retrieve the portrait to return. Otherwise it will return a built-in
   * portrait implementation: if no portrait key is set, then no portraits are
   * available. Otherwise, the built-in portrait can be fetched using an index
   * of 0. If the face style is `FaceStyle#CARD_AND_MARKER`, then the
   * marker portrait can be fetched using an index of 1. Note that the marker
   * portrait uses the same image as the main portrait, but has its own scale
   * and pan values.
   */
  getPortrait(p0: number): JavaObject<"ca.cgjennings.apps.arkham.component.Portrait">;
  /**
   * Returns the portrait source identifier. This is equivalent to
   * `getPortrait(0).getSource()`.
   */
  getPortraitSource(): string;
  /**
   * Sets the portrait source. This is equivalent to
   * `getPortrait(0).setSource(source)`.
   */
  setPortraitSource(p0: string): void;
  /**
   * Returns the current portrait image as a bitmap. This is equivalent to
   * `getPortrait(0).getImage()`.
   */
  getPortraitImage(): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns the horizontal position of the portrait. This is equivalent to
   * `getPortrait(0).getPanX()`.
   */
  getPortraitPanX(): number;
  /**
   * Sets the horizontal position of the portrait. This is equivalent to
   * `getPortrait(0).setPanX(x)`.
   */
  setPortraitPanX(p0: number): void;
  /**
   * Returns the vertical position of the portrait. This is equivalent to
   * `getPortrait(0).getPanY()`.
   */
  getPortraitPanY(): number;
  /**
   * Sets the vertical position of the portrait. This is equivalent to
   * `getPortrait(0).setPanY(y)`.
   */
  setPortraitPanY(p0: number): void;
  /**
   * Returns the scale factor of the portrait. This is equivalent to
   * `getPortrait(0).getScale()`.
   */
  getPortraitScale(): number;
  /**
   * Sets the scale factor of the portrait. This is equivalent to
   * `getPortrait(0).setScale(factor)`.
   */
  setPortraitScale(p0: number): void;
  /**
   * Clears the component by setting the name and comments to empty strings,
   * resetting the expansion symbol key, marking all sheets as changed, and
   * calling the handler scripts `onClear` function to clear the
   * component elements defined by the script.
   */
  clearAll(): void;
  /**
   * Creates a set of sheets to draw the faces for this component and sets
   * them as the current sheet set. The number and type of sheet is determined
   * by the component's `FaceStyle`.
   * 
   * Inherits the contract of the overridden method.
   */
  createDefaultSheets(): JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">[];
  /**
   * Creates a `DIYEditor` with this component set as the game component
   * for editing.
   */
  createDefaultEditor(): DIYEditor;
  /**
   * Determine the ideal default scale for a portrait image so that the image
   * completely covers the clip region.
   */
  computeIdealScaleForImage(p0: JavaObject<"java.awt.image.BufferedImage">, p1: string): number;
  /**
   * Determine the ideal default scale for a portrait image so that the image
   * just touches the clip edges in one dimension.
   * 
   * <p>
   * This is overridden to use the portrait key to determine the clip region.
   */
  computeMinimumScaleForImage(p0: JavaObject<"java.awt.image.BufferedImage">, p1: string): number;
  /**
   * Returns the name field used to hold the name of the component. May be
   * `null`.
   */
  getNameField(): JavaObject<"javax.swing.text.JTextComponent">;
  /**
   * Sets the field that contains the component's name. If set, edits in this
   * field will automatically update the component's name, and the component's
   * name will be copied to the field when copying the component state to the
   * editor. Leave this set to `null` if you would like to handle
   * editing the name yourself (for example, if you want separate given and
   * family name fields).
   */
  setNameField(p0: JavaObject<"javax.swing.text.JTextComponent">): void;
  /**
   * Calls the script's `onClear` function. This should not be called
   * directly; instead, call `#clearAll`.
   * 
   * Exceptions thrown by the script function will be caught and reported in
   * the script console.
   * 
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * Subclasses may override this function to implement a DIY component as a
   * subclass of DIY. In order to do this, <b>all</b> of the methods that make
   * up the `Handler` interface <b>must</b> be overridden, except those
   * in `PortraitProvider`.
   */
  onClear(p0: DIY): void;
  /**
   * Calls the script's `create` function. This should not be called
   * directly.
   * 
   * Exceptions thrown by the script function will be caught and reported in
   * the script console.
   * 
   * <p>
   * Subclasses may override this function to implement a DIY component as a
   * subclass of DIY. In order to do this, <b>all</b> of the methods that make
   * up the `Handler` interface <b>must</b> be overridden, except those
   * in `PortraitProvider`.
   */
  create(p0: DIY): void;
  /**
   * Calls the script's `createInterface` function. This should not be
   * called directly.
   * 
   * Exceptions thrown by the script function will be caught and reported in
   * the script console.
   * 
   * <p>
   * Subclasses may override this function to implement a DIY component as a
   * subclass of DIY. In order to do this, <b>all</b> of the methods that make
   * up the `Handler` interface <b>must</b> be overridden, except those
   * in `PortraitProvider`.
   */
  createInterface(p0: DIY, p1: DIYEditor): void;
  /**
   * Calls the script's `createFrontPainter` function. This should not
   * be called directly.
   * 
   * Exceptions thrown by the script function will be caught and reported in
   * the script console.
   * 
   * <p>
   * Subclasses may override this function to implement a DIY component as a
   * subclass of DIY. In order to do this, <b>all</b> of the methods that make
   * up the `Handler` interface <b>must</b> be overridden, except those
   * in `PortraitProvider`.
   */
  createFrontPainter(p0: DIY, p1: DIYSheet): void;
  /**
   * Calls the script's `createBackPainter` function. This should not be
   * called directly.
   * 
   * Exceptions thrown by the script function will be caught and reported in
   * the script console.
   * 
   * <p>
   * Subclasses may override this function to implement a DIY component as a
   * subclass of DIY. In order to do this, <b>all</b> of the methods that make
   * up the `Handler` interface <b>must</b> be overridden, except those
   * in `PortraitProvider`.
   */
  createBackPainter(p0: DIY, p1: DIYSheet): void;
  /**
   * Calls the script's `paintFront` function. This should not be called
   * directly.
   * 
   * Exceptions thrown by the script function will be caught and reported in
   * the script console.
   * 
   * <p>
   * Subclasses may override this function to implement a DIY component as a
   * subclass of DIY. In order to do this, <b>all</b> of the methods that make
   * up the `Handler` interface <b>must</b> be overridden, except those
   * in `PortraitProvider`.
   */
  paintFront(p0: JavaObject<"java.awt.Graphics2D">, p1: DIY, p2: DIYSheet): void;
  /**
   * Calls the script's `paintBack` function. This should not be called
   * directly.
   * 
   * Exceptions thrown by the script function will be caught and reported in
   * the script console.
   * 
   * <p>
   * Subclasses may override this function to implement a DIY component as a
   * subclass of DIY. In order to do this, <b>all</b> of the methods that make
   * up the `Handler` interface <b>must</b> be overridden, except those
   * in `PortraitProvider`.
   */
  paintBack(p0: JavaObject<"java.awt.Graphics2D">, p1: DIY, p2: DIYSheet): void;
  /**
   * Calls the script's `onRead` function. This should not be called
   * directly.
   * 
   * Exceptions thrown by the script function will be caught and reported in
   * the script console.
   * 
   * <p>
   * Subclasses may override this function to implement a DIY component as a
   * subclass of DIY. In order to do this, <b>all</b> of the methods that make
   * up the `Handler` interface <b>must</b> be overridden, except those
   * in `PortraitProvider`.
   */
  onRead(p0: DIY, p1: JavaObject<"java.io.ObjectInputStream">): void;
  /**
   * Calls the script's `onWrite` function. This should not be called
   * directly.
   * 
   * Exceptions thrown by the script function will be caught and reported in
   * the script console.
   * 
   * <p>
   * Subclasses may override this function to implement a DIY component as a
   * subclass of DIY. In order to do this, <b>all</b> of the methods that make
   * up the `Handler` interface <b>must</b> be overridden, except those
   * in `PortraitProvider`.
   */
  onWrite(p0: DIY, p1: JavaObject<"java.io.ObjectOutputStream">): void;
  /**
   * Returns a string describing the component, including the handler script
   * name and face style.
   */
  toString(): string;
  clone(): DIY;
  /**
   * This method can be called by DIY components that have been updated to use
   * the style of property names introduced along with support for $-notation.
   * It automatically converts old "x-" style property names to the new naming
   * style. (For example, <tt>x-my-setting</tt> becomes <tt>MySetting</tt>.)
   */
  upgradeOldPropertyNames(): void;
  createUpgradeConversionTrigger(): JavaObject<"ca.cgjennings.apps.arkham.component.conversion.UpgradeConversionTrigger">;
  convertFrom(p0: JavaObject<"ca.cgjennings.apps.arkham.component.conversion.ConversionSession">): void;
  convertTo(p0: JavaObject<"ca.cgjennings.apps.arkham.component.conversion.ConversionSession">): void;
  /**
   * This method can be called by the DIY component if it wants to initiate
   * conversion to another component type during `onRead`. The new type
   * is assumed to belong to the same extension. If this is not the case, use
   * `#convertToComponentType(String, String)` instead.
   */
  convertToComponentType(p0: string): void;
  /**
   * This method can be called by the DIY component if it wants to initiate
   * conversion to another component type during `onRead`.
   */
  convertToComponentType(p0: string, p1: string, p2: string): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_diy_DIY = DIY;

/**
 * The game component editor used to edit scriptable `DIY` components.
 */
declare class DIYEditor {
  constructor(p0: DIY);
  constructor();
  /**
   * Sets whether test mode is enabled. When enabled, the editor will never
   * indicate that it has unsaved changes and neither the
   * SAVE nor SAVE_AS commands
   * will be considered applicable. The `diy` scripting library's
   * `testDIYScript()` function will call this method to enable test
   * mode on the editor it creates.
   */
  setTestModeEnabled(p0: boolean): void;
  /**
   * Returns `true` if test mode is enabled.
   */
  isTestModeEnabled(): boolean;
  populateFieldsFromComponent(): void;
  /**
   * Removes all editor tabs that were added using script code via the
   * `uilayout` library's `AbstractContainer.addToEditor` method.
   */
  removeCustomTabs(): void;
  replaceEditedComponent(p0: DIY): void;
  /**
   * Returns the portrait panel for the component's built-in portrait. If
   * there is no built-in portrait, returns `null`.
   */
  getPortraitPanel(): JavaObject<"ca.cgjennings.apps.arkham.PortraitPanel">;
  /**
   * Returns the portrait panel for the component's built-in marker portrait.
   * If there is no built-in marker portrait, returns `null`.
   */
  getMarkerPanel(): JavaObject<"ca.cgjennings.apps.arkham.PortraitPanel">;
  /**
   * Returns the tabbed pane that component editing panels are placed in.
   */
  getTabbedPane(): JavaObject<"javax.swing.JTabbedPane">;
  /**
   * Returns the sheet viewer that is displaying the face with the specified
   * index.
   */
  getSheetViewer(p0: number): JavaObject<"ca.cgjennings.apps.arkham.SheetViewer">;
  hasUnsavedChanges(): boolean;
  isCommandApplicable(p0: JavaObject<"ca.cgjennings.apps.arkham.commands.AbstractCommand">): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_diy_DIYEditor = DIYEditor;

/**
 * The `Sheet` implementation used by DIY components.
 */
declare class DIYSheet {
  /**
   * Creates a new sheet for a DIY component. A sheet is not normally created
   * directly, but is instead created by calling
   * `DIY#createDefaultSheets()`. Unlike most sheets, a `DIYSheet`
   * does not contain the sheet painting code itself, but instead defers
   * painting to the component it was created for.
   */
  constructor(p0: DIY, p1: string, p2: number);
  /**
   * Returns the index of this sheet. This can be used to differentiate which
   * face to drawn when the component has more than two faces. Even-numbered
   * sheets are drawn by calling `DIY#paintFront`, while odd-numbered
   * sheets are drawn by calling `DIY#paintBack`.
   */
  getSheetIndex(): number;
  /**
   * Returns the currently requested target when called while the sheet is
   * being drawn. When called at any other time, returns the target of the
   * most recent render request.
   */
  getRenderTarget(): JavaObject<"ca.cgjennings.apps.arkham.sheet.RenderTarget">;
  /**
   * This method can be called from a painting function to set rendering hints
   * on a graphics context. (These are normally set automatically on the
   * graphics context passed to the painter.)
   */
  applyContextHints(p0: JavaObject<"java.awt.Graphics2D">): void;
  /**
   * Returns `true` if the current or most recent rendering was being
   * done in high resolution mode. To return `true`, one of the
   * following statements must hold:
   * <ol>
   * <li> the high resolution substitution mode is set to `FORCE`, or
   * <li> the high resolution substitution mode is set to `ENABLE`, the
   * render target is either `PRINT` or `EXPORT`, and the
   * requested resolution is greater than the resolution of the template
   * image.
   * </ol>
   * 
   * <p>
   * When this method returns `true`, painting methods should use the
   * highest resolution source images available.
   */
  isHighResolutionRendering(): boolean;
  /**
   * Paints an image at its normal size at the specified location. This method
   * will perform automatic high resolution image substitution if there is a
   * key with same name as `imageKey` but with `"-hires"`
   * appended.
   */
  paintImage(p0: JavaObject<"java.awt.Graphics2D">, p1: string, p2: number, p3: number): void;
  /**
   * Paints an image at a location and size that are taken from a region
   * setting. This method will perform automatic high resolution image
   * substitution if there is a key with same name as `imageKey` but
   * with `"-hires"` appended.
   */
  paintImage(p0: JavaObject<"java.awt.Graphics2D">, p1: string, p2: string): void;
  /**
   * Paints an image at a location and size that are taken from a region
   * setting. The image resource is determined from the value of
   * <tt>sharedKey</tt>, while the region is obtained by concatenating
   * <tt>"-region"</tt> to the shared key name. This method will perform
   * automatic high resolution image substitution if there is a key with same
   * name as `sharedKey` but with `"-hires"` appended.
   */
  paintImage(p0: JavaObject<"java.awt.Graphics2D">, p1: string): void;
  /**
   * Paints an image at the specified location and size. This method will
   * perform automatic high resolution image substitution if there is a key
   * with same name as `imageKey` but with `"-hires"` appended.
   */
  paintImage(p0: JavaObject<"java.awt.Graphics2D">, p1: string, p2: number, p3: number, p4: number, p5: number): void;
  /**
   * Paints a numbered image at a location and size that are taken from a
   * region setting. This is similar to
   * {@linkplain #paintImage(java.awt.Graphics2D, java.lang.String) painting an image with a shared key},
   * but the image to paint is determined using
   * int). The
   * image resource is determined from the value of
   * <tt>sharedKey</tt> and <tt>number</tt>, while the region is obtained by
   * concatenating <tt>"-region"</tt> to the shared key name. This method will
   * perform automatic high resolution image substitution if there is a key
   * with same name as `sharedKey` but with `"-hires"` appended.
   */
  paintNumberedImage(p0: JavaObject<"java.awt.Graphics2D">, p1: string, p2: number): void;
  /**
   * Paints an image at the specified location and size.
   */
  paintImage(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"java.awt.image.BufferedImage">, p2: string): void;
  /**
   * Paints an image at the specified location and size.
   */
  paintImage(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"java.awt.image.BufferedImage">, p2: JavaObject<"java.awt.Rectangle">): void;
  /**
   * Paints the card template image that was set when the card was created.
   * This method can perform automatic high resolution image substitution if
   * there is a key with same name as the template key but with
   * `"-hires"` appended.
   */
  paintTemplateImage(p0: JavaObject<"java.awt.Graphics2D">): void;
  paintPortrait(p0: JavaObject<"java.awt.Graphics2D">): void;
  /**
   * Paints the portrait within the marker clip region for components with the
   * `DIY.FaceStyle#CARD_AND_MARKER` face style.
   */
  paintMarkerPortrait(p0: JavaObject<"java.awt.Graphics2D">): void;
  isTransparent(): boolean;
  isVariableSize(): boolean;
  getDeckSnappingHint(): JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet.DeckSnappingHint">;
  getBleedMargin(): number;
  getFoldMarks(): number[];
  hasFoldMarks(): boolean;
  getPrintDimensions(): JavaObject<"ca.cgjennings.apps.arkham.sheet.PrintDimensions">;
  getMarkerStyle(): JavaObject<"ca.cgjennings.apps.arkham.sheet.MarkerStyle">;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_diy_DIYSheet = DIYSheet;

/**
 * This adapter interface acts as the bridge between a Strange Eons game
 * component and a DIY script. The DIY script is expected to implement these
 * functions.
 * 
 * <p>
 * <b>Note:</b> As of Strange Eons 3.0, this interface extends the
 * `PortraitProvider` interface. However, scripts do not have to implement
 * functions for that interface unless they perform their own portrait handling.
 */
declare interface Handler {
  /**
   * Called when the DIY component is first created. This is used to set up
   * the component's basic features (face style, base key, etc.). This method
   * and
   * `#onRead(ca.cgjennings.apps.arkham.diy.DIY, java.io.ObjectInputStream) onRead`
   * are the only places where these values can be changed without throwing an
   * exception.
   */
  create(p0: DIY): void;
  /**
   * Called to create a user interface that can edit the component.
   */
  createInterface(p0: DIY, p1: DIYEditor): void;
  /**
   * Called to set up any objects needed to paint the component's front
   * face(s).
   */
  createFrontPainter(p0: DIY, p1: DIYSheet): void;
  /**
   * Called to set up any objects needed to paint the component's back
   * face(s).
   */
  createBackPainter(p0: DIY, p1: DIYSheet): void;
  /**
   * Called to paint content on the component's front face(s).
   */
  paintFront(p0: JavaObject<"java.awt.Graphics2D">, p1: DIY, p2: DIYSheet): void;
  /**
   * Called to paint content on the component's back face(s).
   */
  paintBack(p0: JavaObject<"java.awt.Graphics2D">, p1: DIY, p2: DIYSheet): void;
  /**
   * Called when the user wants to reset the component to a blank state.
   */
  onClear(p0: DIY): void;
  /**
   * Called when the component is being read from a file, after all regular
   * content has been loaded.
   */
  onRead(p0: DIY, p1: JavaObject<"java.io.ObjectInputStream">): void;
  /**
   * Called when the component is being written to a file, after all regular
   * content has been saved.
   */
  onWrite(p0: DIY, p1: JavaObject<"java.io.ObjectOutputStream">): void;
  getPortraitCount(): number;
  getPortrait(p0: number): JavaObject<"ca.cgjennings.apps.arkham.component.Portrait">;
}
declare type JavaType_ca_cgjennings_apps_arkham_diy_Handler = Handler;

/**
 * A list item is an item that can be placed in a list or combo box control in a
 * DIY component's user interface. A list item will display one label for the
 * user, but use a different string for the setting that the item is bound to in
 * the DIY component. One use for this is to easily create components that
 * support multiple languages: the localized text can be used for the label, and
 * a unique internal value used for the setting value. In order to be displayed
 * correctly, the list or combo box must use a `ListItemRenderer` to
 * render the list items. (Lists and combo boxes created using the
 * `uicontrols` library will use this renderer.)
 */
declare class ListItem {
  /**
   * Creates a new list item with the given label and setting representation,
   * but no icon.
   */
  constructor(p0: string, p1: JavaObject<"java.lang.Object">);
  /**
   * Creates a new list item with the given label, setting representation, and
   * icon.
   */
  constructor(p0: string, p1: JavaObject<"java.lang.Object">, p2: JavaObject<"javax.swing.Icon">);
  /**
   * Sets the object used to produce the item's label for the user. The label
   * text will consist of the object's string representation. If the item is
   * already being displayed in a list, the list will not reflect this change
   * until it is next repainted.
   */
  setLabelObject(p0: JavaObject<"java.lang.Object">): void;
  /**
   * Returns the object used to produce the item's label for the user.
   */
  getLabelObject(): JavaObject<"java.lang.Object">;
  /**
   * Returns the text to display to the user for this list item. The base
   * class returns the string value of the label object.
   */
  getLabel(): string;
  /**
   * Returns this item's icon, or `null` if it doesn't have an icon.
   */
  getIcon(): JavaObject<"javax.swing.Icon">;
  /**
   * Sets the item's icon. Note that if the item is displayed in a list, the
   * list will not reflect the change until it is next repainted.
   */
  setIcon(p0: JavaObject<"javax.swing.Icon">): void;
  /**
   * Returns a string representation of the item. The string representation of
   * a list item is its setting value.
   */
  toString(): string;
  /**
   * Returns `true` if another object's string representation is equal
   * to this item's setting value.
   */
  equals(p0: JavaObject<"java.lang.Object">): boolean;
  /**
   * Returns a hash code for this list item. The hash code will be equal to
   * the hash code of the setting value.
   */
  hashCode(): number;
}
declare type JavaType_ca_cgjennings_apps_arkham_diy_ListItem = ListItem;

/**
 * A cell renderer for lists and combo boxes that correctly displays
 * `ListItem`s.
 */
declare class ListItemRenderer {
  /**
   * Creates a new list item renderer. Instead of creating a new renderer for
   * each list or combo box, it is recommend that you use `#getShared()`
   * to obtain a shared instance.
   */
  constructor();
  /**
   * Returns a component that can be used to paint the representation of the
   * list item.
   */
  getListCellRendererComponent(p0: JavaObject<"javax.swing.JList">, p1: JavaObject<"java.lang.Object">, p2: number, p3: boolean, p4: boolean): JavaObject<"java.awt.Component">;
  /**
   * Returns a shared list item renderer that can be used instead of creating
   * a new renderer for each control.
   */
  static getShared(): ListItemRenderer;
}
declare type JavaType_ca_cgjennings_apps_arkham_diy_ListItemRenderer = ListItemRenderer;

/**
 * A `JCheckBox` that implements the `SettingBackedControl`
 * interface.
 */
declare class SBCheckBox {
  /**
   * Create a new setting-backed check box.
   */
  constructor(p0: string, p1: boolean);
  /**
   * Cover for `SBCheckBox((text, false )`.
   */
  constructor(p0: string);
  fromSetting(p0: string): void;
  toSetting(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_diy_SBCheckBox = SBCheckBox;

/**
 * A `JComboBox` that implements the `SettingBackedControl`
 * interface.
 */
declare class SBDropDown {
  constructor(p0: JavaObject<"java.lang.Object">[], p1: string[]);
  fromSetting(p0: string): void;
  getPreferredSize(): JavaObject<"java.awt.Dimension">;
  toSetting(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_diy_SBDropDown = SBDropDown;

/**
 * An integer-valued spinner that implements the `SettingBackedControl`
 * interface.
 */
declare class SBIntSpinner {
  constructor(p0: number, p1: number, p2: number);
  fromSetting(p0: string): void;
  toSetting(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_diy_SBIntSpinner = SBIntSpinner;

/**
 * A `JTextField` that implements the `SettingBackedControl`
 * interface.
 */
declare class SBTextField {
  constructor();
  constructor(p0: number);
  fromSetting(p0: string): void;
  toSetting(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_diy_SBTextField = SBTextField;

/**
 * Implemented by user interface controls that can convert their state to and
 * from settings key values automatically.
 */
declare interface SettingBackedControl {
  /**
   * Initialize this control from a setting value.
   */
  fromSetting(p0: string): void;
  /**
   * Return this control's state as a setting value.
   */
  toSetting(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_diy_SettingBackedControl = SettingBackedControl;

/**
 * This class is an adapter for creating `AbstractVerbalDesignSupport`s
 * for DIY components. Instead of having to create a subclass that calls a super
 * constructor with arguments, you simply provide a function that does the work
 * of
 * java.lang.StringBuilder).
 * 
 * <p>
 * To add verbal design support to a component, create an instance of this class
 * supplied your design analysis function and use the editor's
 * `AbstractGameComponentEditor#setDesignSupport` method to install it in
 * the editor:
 */
declare class VerbalDesignSupportAdapter {
  /**
   * Creates a new adapter that consults with the specified analyzer function.
   */
  constructor(p0: JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">, p1: JavaObject<"ca.cgjennings.apps.arkham.diy.VerbalDesignSupportAdapter.DesignAnalyzer">);
}
declare type JavaType_ca_cgjennings_apps_arkham_diy_VerbalDesignSupportAdapter = VerbalDesignSupportAdapter;

