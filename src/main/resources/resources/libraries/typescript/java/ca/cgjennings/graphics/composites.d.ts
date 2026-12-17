// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * An abstract base class for composites that support compositing (A)RGB image
 * data. Concrete subclasses must implement `#createContext` to return a
 * concrete subclass of `AbstractCompositeContext`. Concrete subclasses
 * will transparently take advantage of multiple CPUs to increase performance.
 */
declare class AbstractARGBComposite {
  constructor();
  constructor(p0: number);
  derive(p0: number): AbstractARGBComposite;
  getAlpha(): number;
  /**
   * Blends one image directly into another using this composite. If
   * `destination` is `null`, a new compatible image will be
   * created. If the source image is not in a format supported format, a copy
   * of the image, suitably converted, will be used. This will also be done
   * for a non-`null` destination in an unsupported format; in this case
   * the converted destination is returned rather than the one passed to the
   * method.
   */
  compose(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number, p3: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  createContext(p0: JavaObject<"java.awt.image.ColorModel">, p1: JavaObject<"java.awt.image.ColorModel">, p2: JavaObject<"java.awt.RenderingHints">): AbstractCompositeContext;
}
declare type JavaType_ca_cgjennings_graphics_composites_AbstractARGBComposite = AbstractARGBComposite;

/**
 * This abstract implementation of `CompositeContext` is designed to
 * handle RGB/ARGB data. Subclasses must implement the abstract general case
 * method, and may optionally override other methods to provide special case
 * code for use when the `VALUE_ALPHA_INTERPOLATION_SPEED` hint is set
 * and/or the source and destination both have 4 bands (ARGB). The context will
 * transparently make use of multiple CPUs to increase compositing performance,
 * so subclasses must ensure that their implementations of `compose`
 * methods can be called concurrently from multiple threads.
 */
declare class AbstractCompositeContext {
  constructor(p0: number, p1: JavaObject<"java.awt.image.ColorModel">, p2: JavaObject<"java.awt.image.ColorModel">, p3: JavaObject<"java.awt.RenderingHints">);
  compose(p0: JavaObject<"java.awt.image.Raster">, p1: JavaObject<"java.awt.image.Raster">, p2: JavaObject<"java.awt.image.WritableRaster">): void;
  dispose(): void;
}
declare type JavaType_ca_cgjennings_graphics_composites_AbstractCompositeContext = AbstractCompositeContext;

/**
 * Composites that have similar effects to the layer blending modes in popular
 * paint programs. This class itself is an abstract superclass of such
 * composites; it provides concrete implementations for several common modes as
 * immutable static members.
 * 
 * <p>
 * <b>Note:</b> Because this extends `AbstractARGBComposite`, it only
 * supports 32-bit integer (A)RGB colour models. To avoid potential problems, do
 * not apply this composite directly to a screen, printer, or other arbitrary
 * graphics context. Instead, create a temporary image in `TYPE_INT_RGB`
 * or `TYPE_INT_ARGB` mode, composite into this image, and then draw the
 * image to the destination.
 */
declare class BlendMode {
  constructor();
  constructor(p0: number);
  /**
   * `Normal` mixes the source and destination using the weighted
   * average `source/alpha + destination/(1-alpha)`. `Normal` is
   * identical to the `AlphaComposite.SrcOver` composite. It is included
   * here for completeness.
   */
  static readonly Normal: JavaObject<"java.awt.AlphaComposite">;
  /**
   * For each channel, `Lighten` chooses the lighter of the source and
   * destination values.
   */
  static readonly Lighten: BlendMode;
  /**
   * For each channel, `Darken` chooses the darker of the source and
   * destination values.
   */
  static readonly Darken: BlendMode;
  /**
   * For each channel, `Add` takes the sum of the of the source and
   * destination values. The result is always lighter unless the destination
   * is white or the source is black. `Add` is sometimes called
   * <i>Linear Dodge</i>.
   */
  static readonly Add: BlendMode;
  /**
   * `LinearDodge` is the same as `#Add`.
   */
  static readonly LinearDodge: BlendMode;
  /**
   * For each channel, `Subtract` subtracts the source value from the
   * destination value.
   */
  static readonly Subtract: BlendMode;
  /**
   * For each channel, `Difference` takes the absolute value of the
   * difference of the source and destination values.
   */
  static readonly Difference: BlendMode;
  /**
   * `Exclusion` produces an effect similar to `#Difference`, but
   * lower in contrast.
   */
  static readonly Exclusion: BlendMode;
  /**
   * `Negation` produces a similar effect to `#Difference`, but
   * the values are inverted so that the destination becomes lighter rather
   * than darker.
   */
  static readonly Negation: BlendMode;
  /**
   * For each channel, `Multiply` takes the product of the of the source
   * and destination values. The result is always darker unless the
   * destination is black.
   */
  static readonly Multiply: BlendMode;
  /**
   * For each channel, `Screen` takes the inverse product of the source
   * and destination values. The result is always lighter unless the
   * destination is white. Visually, the effect is comparable to projecting
   * one photographic slide over another.
   */
  static readonly Screen: BlendMode;
  /**
   * For each channel, `Burn` decreases the brightness of the
   * destination relative to the brightness of the source.
   */
  static readonly Burn: BlendMode;
  /**
   * For each channel, `ColorBurn` decreases the contrast of the
   * destination relative to the brightness of the source.
   */
  static readonly ColorBurn: BlendMode;
  /**
   * For each channel, `LinearBurn` darkens the destination by
   * increasing the contrast relative to the source.
   */
  static readonly LinearBurn: BlendMode;
  /**
   * For each channel, `Dodge` increases the brightness of the
   * destination relative to the brightness of the source.
   */
  static readonly Dodge: BlendMode;
  /**
   * For each channel, `ColorDodge` brightens the destination by
   * decreasing the contrast relative to the source.
   */
  static readonly ColorDodge: BlendMode;
  /**
   * For each channel, `Overlay` either multiplies or screens the
   * values, depending on the destination. The effect is to retain shadows
   * from the destination while taking on colour from the source.
   */
  static readonly Overlay: BlendMode;
  /**
   * For each channel, `HardLight` either multiplies or screens the
   * values, depending on the source value. Visually, the effect is similar to
   * shining a hard spotlight over the destination.
   */
  static readonly HardLight: BlendMode;
  /**
   * For each channel, `SoftLight` either dodges or burns the values,
   * depending on the source value. Visually, the effect is similar to shining
   * a diffuse spotlight over the destination.
   */
  static readonly SoftLight: BlendMode;
  /**
   * For each channel, `LinearLight` either dodges or burns the values
   * by adjusting brightness, depending on the source value. Visually, the
   * effect is similar to shining a diffuse spotlight over the destination.
   */
  static readonly LinearLight: BlendMode;
  /**
   * For each channel, `PinLight` may replace the destination value with
   * the source value. When the source value is light, the darker of the
   * source and destination is selected. When the source value is dark, the
   * lighter of the source and destination is selected.
   */
  static readonly PinLight: BlendMode;
  /**
   * For each channel, `VividLight` either dodges or burns the values by
   * adjusting contrast, depending on the source value. Visually, the effect
   * is similar to shining a diffuse spotlight over the destination.
   */
  static readonly VividLight: BlendMode;
  /**
   * For each channel, `HardMix` drives the value to either be fully off
   * or fully on depending on the sum of the source and destination values.
   * Thus, each pixel will be one of black, red, green, blue, yellow, cyan,
   * magenta, or white.
   */
  static readonly HardMix: BlendMode;
  /**
   * `Reflect` lightens the destination based on the source using a
   * non-linear function. It is useful for adding shine or highlights to the
   * destination.
   */
  static readonly Reflect: BlendMode;
  /**
   * `Glow` has the same effect as `#Reflect`, but is used when
   * the source and destination are reversed.
   */
  static readonly Glow: BlendMode;
  /**
   * `Hue` mixes the hue of the source pixel but keeps the saturation
   * and brightness of the destination.
   */
  static readonly Hue: BlendMode;
  /**
   * `Saturation` mixes the saturation of the source pixel but keeps the
   * hue and brightness of the destination.
   */
  static readonly Saturation: BlendMode;
  /**
   * `Color` mixes the hue and saturation of the source pixel but keeps
   * the brightness of the destination.
   */
  static readonly Color: BlendMode;
  /**
   * `Luminosity` mixes the brightness of the source pixel but keeps the
   * hue and saturation of the destination.
   */
  static readonly Luminosity: BlendMode;
}
declare type JavaType_ca_cgjennings_graphics_composites_BlendMode = BlendMode;

/**
 * Blends the source into the destination using both an overall and per-channel
 * alpha values.
 */
declare class MaskComposite {
  constructor();
  constructor(p0: number, p1: number, p2: number);
  constructor(p0: number, p1: number, p2: number, p3: number);
  createContext(p0: JavaObject<"java.awt.image.ColorModel">, p1: JavaObject<"java.awt.image.ColorModel">, p2: JavaObject<"java.awt.RenderingHints">): AbstractCompositeContext;
}
declare type JavaType_ca_cgjennings_graphics_composites_MaskComposite = MaskComposite;

