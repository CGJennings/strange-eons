// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * An abstract base class for filters that perform convolutions. Concrete
 * subclasses are responsible for supplying the convolution kernel(s) by
 * implementing `#getKernels()`. (Separable convolutions can be
 * implemented by returning a pair of kernels.)
 * 
 * <p>
 * Additional methods modify the behaviour of the convolution. They have default
 * implementations that return the following values:
 * 
 * <p>
 * `#getEdgeHandling()` determines how input pixels that fall off the edge
 * of the source image are handled. The base class returns
 * `EdgeHandling#REPEAT`.
 * 
 * <p>
 * `#isAlphaPremultiplied()` determines whether the alpha channel is
 * premultiplied. The default is `true`. Subclasses may choose to override
 * this if they are calling the
 * {@linkplain #filter(int[], int[], int, int) integer array} filtering method
 * with pixel data that is already premultiplied.
 * 
 * <p>
 * `#isAlphaFiltered()` determines whether the alpha channel is retained
 * after filtering. The default is `true`. If `false`, the alpha
 * channel will be completely opaque after filtering.
 * 
 * <p>
 * <b>In-place filtering:</b> Unless otherwise noted, filters based on this
 * class support in-place filtering (the source and destination images can be
 * the same).
 */
declare class AbstractConvolver {
  constructor();
  /**
   * Returns the edge handling mode used by the convolution.
   */
  getEdgeHandling(): EdgeHandling;
  /**
   * Returns `true` if images with an alpha channel will automatically
   * be converted to a premultiplied format during the convolution, and
   * converted back afterward.
   */
  isAlphaPremultiplied(): boolean;
  /**
   * Returns `true` if the alpha channel is filtered. If this returns
   * `false`, the alpha channel is set to 255. For more complex channel
   * value manipulation, see `ChannelSwapFilter`.
   */
  isAlphaFiltered(): boolean;
  filter(p0: number[], p1: number[], p2: number, p3: number): number[];
}
declare type JavaType_ca_cgjennings_graphics_filters_AbstractConvolver = AbstractConvolver;

/**
 * An abstract base class for filters that apply a transfer function to the red,
 * green, and blue channels to produce a result. The alpha channel is not
 * affected.
 * 
 * <p>
 * Subclasses must implement `#f` to compute the specific function to be
 * applied to the channels, and must call `#functionChanged()` whenever
 * the filter settings change in a way that affects the output of `f`.
 * 
 * <p>
 * The transfer function `f` is passed values between 0 and 1 inclusive,
 * representing the brightness of the red, green, or blue channels for a given
 * sample (pixel). The transfer function then returns new values representing
 * how the input value should change as a result of applying the filter. As a
 * simple example, the following transfer function would brighten images by 10
 * percent:
 * 
 * 
 * <p>
 * <b>In-place filtering:</b> This class supports in-place filtering (the source
 * and destination images may be the same).
 */
declare class AbstractFunctionFilter {
  constructor();
  /**
   * Subclasses must implement this method to define the transfer function
   * used by the filter. The function must return a valid result for any input
   * between 0 and 1, inclusive. The value returned is normally also in this
   * range, but this is not required. (Out of range values will be clamped to
   * the nearest in-range value.)
   */
  f(p0: number): number;
  filterPixels(p0: number[], p1: number, p2: number): void;
}
declare type JavaType_ca_cgjennings_graphics_filters_AbstractFunctionFilter = AbstractFunctionFilter;

/**
 * An abstract base class for filtering images. While `BufferedImageOp`s
 * are generally designed to operate on images that use any storage format or
 * colour model, `AbstractImageFilter` is optimized to work with 32-bit
 * ARGB image data (`BufferedImage.TYPE_INT_ARGB`). Images stored in other
 * formats will typically be converted to and from ARGB data as necessary. This
 * greatly simplifies the task of writing an image filter, though at the cost of
 * conversion (when required).
 * 
 * <p>
 * This base class provides default implementations for many methods of
 * `BufferedImageOp`. These default implementations are suitable for any
 * operation that does not change the shape or size of the image. Most concrete
 * filters will not subclass this base class directly, but will instead subclass
 * one of `AbstractPixelwiseFilter`,
 * `AbstractRowwiseFilter`, or `AbstractImagewiseFilter`.
 * 
 * <p>
 * <b>Performance note:</b> As a side effect of automatic conversion, image
 * types other than `TYPE_INT_ARGB` and `TYPE_INT_RGB` will become
 * <i>unmanaged images</i> as a result of the filtering process. Unmanaged
 * images cannot be hardware accelerated, and thus are typically much slower to
 * draw. The best way to maximize performance is to ensure that all images are
 * in one of the optimal formats. If you are unsure about a particular image,
 * use `ImageUtilities#ensureIntRGBFormat(java.awt.image.BufferedImage)`.
 */
declare class AbstractImageFilter {
  constructor();
  /**
   * Inherits the contract of the overridden method.
   */
  createCompatibleDestImage(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.ColorModel">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * The base implementation returns the bounds of the image in image space;
   * that is, the rectangle defined by
   * `0, 0, source.getWidth(), source.getHeight()`.
   */
  getBounds2D(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.geom.Rectangle2D">;
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * The base implementation returns a copy of the original point.
   */
  getPoint2D(p0: JavaObject<"java.awt.geom.Point2D">, p1: JavaObject<"java.awt.geom.Point2D">): JavaObject<"java.awt.geom.Point2D">;
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * The base implementation returns `null`.
   */
  getRenderingHints(): JavaObject<"java.awt.RenderingHints">;
  /**
   * Clamps an input pixel value to the range 0..255.
   */
  static clampBoth(p0: number): number;
  /**
   * Clamps an input pixel value to a maximum of 255.
   */
  static clamp(p0: number): number;
  /**
   * Clamps an integer value to the range low..high inclusive.
   */
  static clamp(p0: number, p1: number, p2: number): number;
  /**
   * Clamps an input pixel value to a maximum of 255, converting it from float
   * to int in the process.
   */
  static clamp(p0: number): number;
  /**
   * Returns the alpha component of a packed ARGB pixel as a float value
   * between 0 and 1. This value is equivalent to the following calculation,
   * (though possibly more efficient):
   */
  static fA(p0: number): number;
  /**
   * Returns the red component of a packed ARGB pixel as a float value between
   * 0 and 1. This value is equivalent to the following calculation, (though
   * possibly more efficient):
   */
  static fR(p0: number): number;
  /**
   * Returns the green component of a packed ARGB pixel as a float value
   * between 0 and 1. This value is equivalent to the following calculation,
   * (though possibly more efficient):
   */
  static fG(p0: number): number;
  /**
   * Returns the blue component of a packed ARGB pixel as a float value
   * between 0 and 1. This value is equivalent to the following calculation,
   * (though possibly more efficient):
   */
  static fB(p0: number): number;
  /**
   * Converts a floating point alpha value between 0 and 1 to a packed ARGB
   * alpha value. (The value is clamped to the range 0..255 and shifted left
   * 24 bits.)
   */
  static iA(p0: number): number;
  /**
   * Converts a floating point red value between 0 and 1 to a packed ARGB red
   * value. (The value is clamped to the range 0..255 and shifted left 16
   * bits.)
   */
  static iR(p0: number): number;
  /**
   * Converts a floating point green value between 0 and 1 to a packed ARGB
   * green value. (The value is clamped to the range 0..255 and shifted left 8
   * bits.)
   */
  static iG(p0: number): number;
  /**
   * Converts a floating point blue value between 0 and 1 to a packed ARGB
   * blue value. (The value is clamped to the range 0..255.)
   */
  static iB(p0: number): number;
  /**
   * Fetches pixel data from an image in ARGB format. The data are converted
   * from the source format, if required.
   */
  static getARGB(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number, p3: number, p4: number, p5: number[]): number[];
  /**
   * Stores ARGB pixel data in an image. The data are converted into the
   * destination format, if required. This method may perform parallel
   * processing.
   */
  static setARGB(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number, p3: number, p4: number, p5: number[]): void;
  /**
   * Stores the ARGB pixel data for an entire image in an array. The data are
   * converted from the source format, if required. This method may perform
   * the copying in parallel depending on image size.
   */
  static getARGB(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number[]): number[];
  /**
   * Replaces the data in an image with pixel values from an array. The data
   * are converted into the destination format, if required. This method may
   * perform the copying in parallel depending on image size.
   */
  static setARGB(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number[]): void;
}
declare type JavaType_ca_cgjennings_graphics_filters_AbstractImageFilter = AbstractImageFilter;

/**
 * An abstract base class for image filters that require access to the entire
 * image at once when processing. Filters of this type produce images of the
 * same dimensions as the original.
 * 
 * <p>
 * It is assumed that pixels will only be read from the source image and written
 * to the destination image. That is, that pixel values depend only on
 * combinations of the source pixels and not on previously computed destination
 * pixels. This allows filtering to be accelerated automatically by generating
 * blocks of destination pixels in parallel. A filter that does not meet these
 * criteria may return a value of 0 from `#workFactor()` to disable the
 * automatic acceleration mechanism.
 */
declare class AbstractImagewiseFilter {
  constructor();
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * This implementation will call `#filterPixels` to perform the actual
   * filtering.
   */
  filter(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Applies the filter to ARGB pixel data stored in an array. This method can
   * be used during the internal processing of other filters.
   */
  filter(p0: number[], p1: number[], p2: number, p3: number): number[];
}
declare type JavaType_ca_cgjennings_graphics_filters_AbstractImagewiseFilter = AbstractImagewiseFilter;

/**
 * An abstract superclass for filters that work on a pixel-by-pixel basis, where
 * the new value of a given pixel is independent of every other pixel and the
 * location of the pixel in the image. For efficiency, the filtering method is
 * called with arrays of ARGB values to filter rather than being called once for
 * each pixel.
 * 
 * <p>
 * <b>In-place filtering:</b> Unless otherwise noted, filters based on this
 * class support in-place filtering (the source and destination images can be
 * the same).
 * 
 * <p>
 * <b>Note:</b> Concrete subclasses may override `#filter` in order to
 * perform setup or cleanup steps before or after filtering begins, but should
 * call the superclass to execute the filter. The superclass will automatically
 * perform filtering in parallel on systems with multiple CPUs, and may also use
 * other techniques to accelerate filtering.
 */
declare class AbstractPixelwiseFilter {
  constructor();
  filter(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Filters an array of raw pixel data in place. This allows other filters
   * that operate on arrays of pixel data to make use of the filter as part of
   * their internal processing without the need to write data into a temporary
   * image. Like the standard `#filter` method, this method will
   * automatically perform filtering in parallel when appropriate.
   */
  filter(p0: number[]): void;
  /**
   * This method is called with a block of ARGB values to be filtered.
   * Subclasses must override this method to implement the actual filtering
   * algorithm by replacing each pixel value in the range
   * `argb[start] ... argb[end-1]` with the filtered value.
   */
  filterPixels(p0: number[], p1: number, p2: number): void;
  /**
   * Returns the result of applying the filter to a single ARGB pixel value.
   * 
   * <p>
   * The base class implementation creates a singleton array containing the
   * pixel value and passes this to `#filterPixels`, returning the
   * result. Subclasses may wish override this to provide a more efficient
   * implementation.
   */
  filterPixel(p0: number): number;
}
declare type JavaType_ca_cgjennings_graphics_filters_AbstractPixelwiseFilter = AbstractPixelwiseFilter;

/**
 * An abstract superclass for filters that work on a row-by-row basis. It is
 * similar to `AbstractPixelwiseFilter` but it guarantees that an entire
 * row is filtered at a time and it provides the current y-index.
 */
declare class AbstractRowwiseFilter {
  constructor();
  filter(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * This method is called with a block of ARGB values to be filtered.
   * Subclasses should override this method to implement the actual filtering
   * algorithm, replacing each pixel in the supplied array with its filtered
   * value.
   */
  filterPixels(p0: number, p1: number[]): void;
}
declare type JavaType_ca_cgjennings_graphics_filters_AbstractRowwiseFilter = AbstractRowwiseFilter;

/**
 * An abstract base class for `TintingFilter`s.
 */
declare class AbstractTintingFilter {
  constructor();
  constructor(p0: number, p1: number, p2: number);
  getHFactor(): number;
  getSFactor(): number;
  getBFactor(): number;
  setHFactor(p0: number): void;
  setSFactor(p0: number): void;
  setBFactor(p0: number): void;
  /**
   * Sets the hue, saturation, and brightness factors to use for tinting.
   * <p>
   * Implementation Note: if saturation or brightness are less than 0, they
   * are clamped to 0. Values over 1 are not clamped. If your subclass
   * requires that saturation or brightness are clamped at 1, override this
   * method to do so, then call the super implementation.
   */
  setFactors(p0: number, p1: number, p2: number): void;
  isIdentity(): boolean;
}
declare type JavaType_ca_cgjennings_graphics_filters_AbstractTintingFilter = AbstractTintingFilter;

/**
 * An image filter that inverts the alpha channel of a source image: transparent
 * areas will become solid and vice-versa. The RGB values of the pixels are
 * unaffected.
 * 
 * <p>
 * <b>In-place filtering:</b> This class supports in-place filtering (the source
 * and destination images may be the same).
 */
declare class AlphaInversionFilter {
  constructor();
  filterPixels(p0: number[], p1: number, p2: number): void;
}
declare type JavaType_ca_cgjennings_graphics_filters_AlphaInversionFilter = AlphaInversionFilter;

/**
 * A filter that increases the overall opacity of an image. The effect is
 * similar to painting the source image overtop of itself a number of times
 * equal to the filter strength.
 * 
 * <p>
 * <b>In-place filtering:</b> This class supports in-place filtering (the source
 * and destination images may be the same).
 */
declare class AlphaStrengthenFilter {
  constructor();
  constructor(p0: number);
  getStrengthFactor(): number;
  /**
   * Sets the strength of the effect. A strength of zero will result in the
   * filter having no effect. Higher values will result in translucent pixels
   * becoming successively more opaque, although completely transparent pixels
   * (alpha == 0) are never affected.
   */
  setStrengthFactor(p0: number): void;
  filter(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  filterPixels(p0: number[], p1: number, p2: number): void;
  filterPixel(p0: number): number;
}
declare type JavaType_ca_cgjennings_graphics_filters_AlphaStrengthenFilter = AlphaStrengthenFilter;

/**
 * An image filter that applies a bloom effect to images. Bloom adds bright,
 * blurry fringes around the bright areas of an image.
 * 
 * <p>
 * <b>In-place filtering:</b> This class supports in-place filtering (the source
 * and destination images can be the same).
 */
declare class BloomFilter {
  constructor();
  /**
   * Returns the strength of the bloom effect, between 0 and 1.
   */
  getStrength(): number;
  /**
   * Sets the strength of the bloom effect. The bloom strength must be between
   * 0 and 1 inclusive. The higher the value, the brighter the glow caused by
   * the bloom.
   */
  setStrength(p0: number): void;
  /**
   * Returns the brightness threshold for applying bloom effect. This is a
   * value between 0 and 1 that defines the minimum brightness of a pixel
   * before the bloom effect will show through.
   */
  getThreshold(): number;
  /**
   * Sets the brightness threshold for applying bloom effect. This is a value
   * between 0 and 1 that defines the minimum brightness of a pixel before the
   * bloom effect will show through. For pixels above the threshold, the
   * strength of the bloom effect is proportional to the amount that the
   * brightness exceeds the threshold.
   */
  setThreshold(p0: number): void;
  /**
   * Applies the bloom filter to an image, storing the result in the specified
   * destination.
   */
  filter(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_ca_cgjennings_graphics_filters_BloomFilter = BloomFilter;

/**
 * A filter that performs a fast box blur operation. The operation is equivalent
 * to convolving with a kernel where each element has a value equal to the
 * inverse of the kernel size (a box blur).
 * 
 * <p>
 * An option is provided to repeat the blurring process in-place. Successive box
 * blurs approximate the effect of a `GaussianBlurFilter`, but require
 * significantly less time as long as the number of iterations is small.
 * 
 * <p>
 * The filter allows setting separate vertical and horizontal radii. The radii
 * define the width and height of a rectangle (box) that determines the extent
 * of the blur effect. The value of each pixel after filtering is determined by
 * centering the pixel within the box and then computing the average value of
 * all of the pixels within the box. By setting different values for the
 * horizontal and vertical radius, it is possible to achieve various special
 * effects, such as simulated motion blur.
 * 
 * <p>
 * <b>In-place filtering:</b> This class supports in-place filtering (the source
 * and destination images can be the same).
 */
declare class BlurFilter {
  /**
   * Creates a blur filter with a radius of 3.
   */
  constructor();
  /**
   * Creates a blur filter with equal horizontal and vertical radii.
   */
  constructor(p0: number, p1: number);
  /**
   * Creates a blur filter with the specified radii.
   */
  constructor(p0: number, p1: number, p2: number);
  /**
   * Sets the number of times that the blurring operation should be repeated.
   * (The number of iterations may be 0, in which case no blurring will
   * actually occur.) Repeated blurring will produce successively closer
   * approximations of a Gaussian blur (but typically requires much less
   * time).
   */
  setIterations(p0: number): void;
  /**
   * Returns the number of times that the blurring operation will be repeated
   * during filtering. This value may be 0, but cannot be negative.
   */
  getIterations(): number;
  /**
   * Sets the horizontal radius of the blur effect. The filter box will have a
   * width of twice this radius, plus one.
   */
  setHorizontalRadius(p0: number): void;
  /**
   * Returns the current horizontal blur radius.
   */
  getHorizontalRadius(): number;
  /**
   * Sets the vertical radius of the blur effect. The filter box will have a
   * height of twice this radius, plus one.
   */
  setVerticalRadius(p0: number): void;
  /**
   * Returns the current vertical blur radius.
   */
  getVerticalRadius(): number;
  /**
   * Sets the blur radius of the filter. This is a convenience method that
   * sets both the horizontal and vertical radii to the same value.
   */
  setRadius(p0: number): void;
  /**
   * Sets whether pixel data will be processed with a premultiplied alpha
   * channel. Setting this to `true` (the default) can avoid a common
   * artifact that appears when transparent pixels are a very different colour
   * than surrounding translucent or opaque pixels. The artifact manifests as
   * a fringe of the non-matching colour(s) around the edges of the
   * non-transparent parts of the image. Although premultiplication avoids
   * this artifact, it also increases processing time and decreases colour
   * accuracy.
   */
  setPremultiplied(p0: boolean): void;
  /**
   * Returns `true` if automatic premultiplication is enabled (the
   * default).
   */
  isPremultiplied(): boolean;
  /**
   * Blurs the source image and places the result in a destination image. The
   * destination image may be `null`, in which case a compatible image
   * is created automatically. It may also be the source image, in which case
   * the original image data is replaced by the result.
   */
  filter(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_ca_cgjennings_graphics_filters_BlurFilter = BlurFilter;

/**
 * An image filter that adjusts the brightness and contrast of an image. The
 * brightness and contrast adjustments are specified as values in the range -1
 * to +1 (inclusive). A value of 0 indicates no change, while values greater or
 * less than 0 increase or decrease (respectively) the brightness or contrast.
 * 
 * <p>
 * <b>In-place filtering:</b> This class supports in-place filtering (the source
 * and destination images may be the same).
 */
declare class BrightnessContrastFilter {
  /**
   * Creates a new filter with default brightness and contrast settings of 0,
   * resulting in no change.
   */
  constructor();
  /**
   * Creates a new filter with the requested brightness and contrast
   * adjustments.
   */
  constructor(p0: number, p1: number);
  /**
   * Returns the current brightness adjustment setting, between -1 and 1
   * inclusive.
   */
  getBrightness(): number;
  /**
   * Sets the current brightness adjustment setting, between -1 and 1
   * inclusive. A value of 0 results in no brightness change, while negative
   * and positive values decrease and increase brightness, respectively.
   */
  setBrightness(p0: number): void;
  /**
   * Returns the current contrast adjustment setting, between -1 and 1
   * inclusive.
   */
  getContrast(): number;
  /**
   * Sets the current contrast adjustment setting, between -1 and 1 inclusive.
   * A value of 0 results in no contrast change, while negative and positive
   * values decrease and increase contrast, respectively.
   */
  setContrast(p0: number): void;
  /**
   * A transfer function for the current brightness and contrast settings. See
   * `AbstractFunctionFilter#f(double)`.
   */
  f(p0: number): number;
}
declare type JavaType_ca_cgjennings_graphics_filters_BrightnessContrastFilter = BrightnessContrastFilter;

/**
 * A image filter that applies a function to each channel. The function takes a
 * value between 0 and 1 for a pixel's channel value, and returns a value
 * between 0 and 1 for the output value. The returned value is clamped to lie in
 * the allowed range, if necessary. That is, if the function returns a value
 * less than 0, it is clamped to 0. Likewise, if it returns a value greater than
 * 1, it is clamped to 1.
 * 
 * <p>
 * <b>In-place filtering:</b> This class supports in-place filtering (the source
 * and destination images may be the same).
 */
declare class ChannelFunctionFilter {
  /**
   * Creates a new function filter with all channel functions set to an
   * identity function.
   */
  constructor();
  /**
   * Creates a new function filter with the specified channel functions.
   */
  constructor(p0: JavaObject<"ca.cgjennings.math.Fn">, p1: JavaObject<"ca.cgjennings.math.Fn">, p2: JavaObject<"ca.cgjennings.math.Fn">, p3: JavaObject<"ca.cgjennings.math.Fn">);
  getAlphaFunction(): JavaObject<"ca.cgjennings.math.Fn">;
  setAlphaFunction(p0: JavaObject<"ca.cgjennings.math.Fn">): void;
  getRedFunction(): JavaObject<"ca.cgjennings.math.Fn">;
  setRedFunction(p0: JavaObject<"ca.cgjennings.math.Fn">): void;
  getGreenFunction(): JavaObject<"ca.cgjennings.math.Fn">;
  setGreenFunction(p0: JavaObject<"ca.cgjennings.math.Fn">): void;
  getBlueFunction(): JavaObject<"ca.cgjennings.math.Fn">;
  setBlueFunction(p0: JavaObject<"ca.cgjennings.math.Fn">): void;
  filter(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  filterPixels(p0: number[], p1: number, p2: number): void;
}
declare type JavaType_ca_cgjennings_graphics_filters_ChannelFunctionFilter = ChannelFunctionFilter;

/**
 * A filter that allows channels in the source image to be swapped around,
 * inverted, or filled with constant values. A source is set for each channel in
 * the destination image. If the source value is between 0 and 255 (inclusive),
 * then that channel is filled with that constant value. Otherwise, the source
 * can be a special value that indicates any channel in the source image, and
 * the value of that channel in the source image will be copied to the
 * destination channel.
 * 
 * <p>
 * As an example, the following filter would set the alpha value of every
 * destination pixel to 255, and copy the red channel to all of the other
 * channels:
 * 
 * 
 * <p>
 * <b>In-place filtering:</b> This class supports in-place filtering (the source
 * and destination images may be the same).
 */
declare class ChannelSwapFilter {
  /**
   * The value 0, which indicates that the channel should be zeroed out.
   */
  static readonly ZERO: number;
  /**
   * The value 255, which indicates that the channel should set to its maximum
   * value.
   */
  static readonly FILL: number;
  /**
   * The target channel's value will be copied from the alpha channel of the
   * source.
   */
  static readonly ALPHA: number;
  /**
   * The target channel's value will be copied from the red channel of the
   * source.
   */
  static readonly RED: number;
  /**
   * The target channel's value will be copied from the green channel of the
   * source.
   */
  static readonly GREEN: number;
  /**
   * The target channel's value will be copied from the blue channel of the
   * source.
   */
  static readonly BLUE: number;
  /**
   * The target channel's value will be copied from the alpha channel of the
   * source and inverted.
   */
  static readonly ALPHA_INVERTED: number;
  /**
   * The target channel's value will be copied from the red channel of the
   * source and inverted.
   */
  static readonly RED_INVERTED: number;
  /**
   * The target channel's value will be copied from the green channel of the
   * source and inverted.
   */
  static readonly GREEN_INVERTED: number;
  /**
   * The target channel's value will be copied from the blue channel of the
   * source and inverted.
   */
  static readonly BLUE_INVERTED: number;
  /**
   * The target channel's value will be set to the brightness of the source
   * pixel as if it were converted to {@linkplain GreyscaleFilter greyscale}.
   */
  static readonly GREY: number;
  /**
   * The target channel's value will be set to the inverse of the brightness
   * of the source pixel (255-`#GREY GREY`).
   */
  static readonly GREY_INVERTED: number;
  /**
   * Creates a `ChannelSwapFilter` that copies each channel from the the
   * same channel in the source image, reproducing the original image.
   */
  constructor();
  /**
   * Creates a `ChannelSwapFilter` that copies channels from the
   * indicated source channel.
   */
  constructor(p0: number, p1: number, p2: number, p3: number);
  /**
   * Sets the channel source for all channels with a single call.
   */
  setSources(p0: number, p1: number, p2: number, p3: number): void;
  /**
   * Returns a new array containing the current channel sources for all
   * channels in the order alpha, red, green, blue.
   */
  getSources(): number[];
  /**
   * Sets the alpha source channel.
   */
  setAlphaSource(p0: number): void;
  /**
   * Sets the red source channel.
   */
  setRedSource(p0: number): void;
  /**
   * Sets the green source channel.
   */
  setGreenSource(p0: number): void;
  /**
   * Sets the blue source channel.
   */
  setBlueSource(p0: number): void;
  /**
   * Returns the alpha source channel.
   */
  getAlphaSource(): number;
  /**
   * Returns the red source channel.
   */
  getRedSource(): number;
  /**
   * Returns the green source channel.
   */
  getGreenSource(): number;
  /**
   * Returns the blue source channel.
   */
  getBlueSource(): number;
  filterPixels(p0: number[], p1: number, p2: number): void;
}
declare type JavaType_ca_cgjennings_graphics_filters_ChannelSwapFilter = ChannelSwapFilter;

/**
 * A filter that applies a checkerboard pattern to the source image by
 * multiplying the alpha channel of alternating pixels by different values.
 * pattern. This filter is intended for use with translucent images; if the
 * destination image has no alpha channel, then the filter will have no effect.
 * 
 * <p>
 * <b>In-place filtering:</b> This class supports in-place filtering (the source
 * and destination images may be the same).
 */
declare class CheckeredScreenFilter {
  /**
   * Creates a new filter with an even alpha multiplier of 0 and an odd
   * multiplier of 1. This will cause even pixels to become completely
   * transparent while odd pixels retain the same alpha value.
   */
  constructor();
  /**
   * Creates a new filter with a size of 1 and the specified even and odd
   * alpha multipliers.
   */
  constructor(p0: number, p1: number);
  /**
   * Creates a new filter with the specified size of 1 and the specified even
   * and odd alpha multipliers.
   */
  constructor(p0: number, p1: number, p2: number);
  /**
   * Returns the alpha multiplier for even squares.
   */
  getEvenAlpha(): number;
  /**
   * Sets the alpha multiplier for even squares. The existing alpha value in
   * even squares will be multiplied by this amount. Typical values are
   * between 0 and 1, but values above 1 are allowed.
   */
  setEvenAlpha(p0: number): void;
  /**
   * Returns the alpha multiplier for odd squares.
   */
  getOddAlpha(): number;
  /**
   * Sets the alpha multiplier for odd squares. The existing alpha value in
   * odd squares will be multiplied by this amount. Typical values are between
   * 0 and 1, but values above 1 are allowed.
   */
  setOddAlpha(p0: number): void;
  /**
   * Returns the size of the checkered squares, in pixels.
   */
  getCheckSize(): number;
  /**
   * Sets the size of the checkered squares, in pixels.
   */
  setCheckSize(p0: number): void;
  createCompatibleDestImage(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.ColorModel">): JavaObject<"java.awt.image.BufferedImage">;
  filterPixels(p0: number, p1: number[]): void;
}
declare type JavaType_ca_cgjennings_graphics_filters_CheckeredScreenFilter = CheckeredScreenFilter;

/**
 * Sets every pixel in an image to a single ARGB value. The new value is not
 * mixed or painted onto the destination image, but set explicitly. To apply a
 * solid color without disturbing the alpha channel, use a
 * `ColorOverlayFilter`.
 * 
 * <p>
 * <b>In-place filtering:</b> This class supports in-place filtering (the source
 * and destination images may be the same).
 */
declare class ClearFilter {
  /**
   * Creates a filter that fills in 0x00000000.
   */
  constructor();
  /**
   * Creates a filter that fills in the specified ARGB value.
   */
  constructor(p0: number);
  /**
   * Creates a filter that uses the ARGB value specified by a `Color`
   * instance.
   */
  constructor(p0: JavaObject<"java.awt.Color">);
  /**
   * Returns the current fill colour as an ARGB value. This can be converted
   * to a `Color`, if required, using code like the following:
   * `new Color( this.getColorRGB(), true )`.
   */
  getColorRGB(): number;
  /**
   * Sets the current fill colour from an ARGB value.
   */
  setColorRGB(p0: number): void;
  filterPixels(p0: number[], p1: number, p2: number): void;
}
declare type JavaType_ca_cgjennings_graphics_filters_ClearFilter = ClearFilter;

/**
 * A filter that creates an identical copy of the source image.
 * 
 * <p>
 * <b>In-place filtering:</b> This class supports in-place filtering (the source
 * and destination images may be the same).
 */
declare class CloneFilter {
  constructor();
  filterPixels(p0: number[], p1: number, p2: number): void;
}
declare type JavaType_ca_cgjennings_graphics_filters_CloneFilter = CloneFilter;

/**
 * Sets every pixel to a common RGB value without modifying the alpha channel.
 * Where the alpha channel uses transparency to define a shape, the effect of
 * this filter is to overlay the shape with a solid colour. To simply set every
 * pixel to a single value, overwriting the alpha value, use a
 * `ClearFilter` instead. For more complex channel mixing and swapping of
 * channels, see `ChannelSwapFilter`.
 * 
 * <p>
 * <b>In-place filtering:</b> This class supports in-place filtering (the source
 * and destination images may be the same).
 */
declare class ColorOverlayFilter {
  constructor();
  constructor(p0: number);
  constructor(p0: number, p1: boolean);
  /**
   * Sets the colour to overlay as a packed integer RGB value.
   */
  setColorRGB(p0: number): void;
  /**
   * Returns the colour to overlay as a packed RGB value.
   */
  getColorRGB(): number;
  /**
   * Sets the colour to overlay from a `Color` object.
   */
  setColor(p0: JavaObject<"java.awt.Color">): void;
  /**
   * Returns the colour to overlay as a `Color` object. If the colour
   * was set from a colour object, this is not guaranteed to be the same
   * instance.
   */
  getColor(): JavaObject<"java.awt.Color">;
  /**
   * Sets whether the alpha channel will be inverted. The default is
   * `false`, so that the overlay is applied to the interior of the
   * shape(s) defined by the alpha channel. If set to `true`, the effect
   * is to apply the overlay to the exterior of that shape.
   */
  setAlphaInverted(p0: boolean): void;
  /**
   * Returns `true` if the alpha channel values will be inverted,
   * changing the shape from the exterior to the interior of the original
   * shape.
   */
  isAlphaInverted(): boolean;
  filterPixels(p0: number[], p1: number, p2: number): void;
  filterPixel(p0: number): number;
}
declare type JavaType_ca_cgjennings_graphics_filters_ColorOverlayFilter = ColorOverlayFilter;

/**
 * A filter that can apply multiple `AbstractPixelwiseFilter`s in
 * sequence. Using this filter to combine multiple filters is faster than
 * applying each filter in sequence because it avoids the overhead of unpacking
 * and repacking the image data multiple times.
 * 
 * <p>
 * <b>In-place filtering:</b> This class supports in-place filtering (the source
 * and destination images may be the same).
 */
declare class CompoundPixelwiseFilter {
  /**
   * Creates a new compound filter with an empty filter list. If the list is
   * not changed, this filter will have the same effect as a
   * `CloneFilter`.
   */
  constructor();
  /**
   * Creates a new compound filter with the specified filter list.
   */
  constructor(...p0: AbstractPixelwiseFilter[]);
  /**
   * Returns a copy of the filter list as an array.
   */
  getFilters(): AbstractPixelwiseFilter[];
  /**
   * Sets the filters to be applied by this compound filter.
   */
  setFilters(...p0: AbstractPixelwiseFilter[]): void;
  /**
   * Appends a new filter to the current filter list, replacing the existing
   * list.
   */
  appendFilter(p0: AbstractPixelwiseFilter): void;
  /**
   * Returns the filter at the specified index in the list of filters.
   */
  getFilter(p0: number): AbstractPixelwiseFilter;
  /**
   * Returns the number of filters that will be applied by this compound
   * filter.
   */
  getSize(): number;
  filterPixels(p0: number[], p1: number, p2: number): void;
}
declare type JavaType_ca_cgjennings_graphics_filters_CompoundPixelwiseFilter = CompoundPixelwiseFilter;

/**
 * Performs an image convolution on an image. This is similar to
 * `ConvolveOp`, with two key differences:
 * <ol>
 * <li> This class offers more complex options for handling image edges.
 * <li> This class makes use of the acceleration framework provided by the
 * `AbstractImageFilter` framework. Note that `ConvolveOp` may also
 * provide acceleration; typically this is GPU-based acceleration for small
 * kernel sizes. (Which implementation is faster will depend on a number of
 * platform-specific factors.)
 * </ol>
 * 
 * <p>
 * <b>In-place filtering:</b> Unless otherwise noted, filters based on this
 * class support in-place filtering (the source and destination images can be
 * the same).
 */
declare class ConvolveFilter {
  /**
   * Creates a new convolve filter set with a simple blur filter.
   */
  constructor();
  /**
   * Creates a new convolve filter. This is a convenience that creates a new
   * `Kernel` with the specified width, height, and matrix values. The
   * kernel matrix will not be normalized; if the elements of the kernel do
   * not sum to 1, the brightness of the destination image will be changed by
   * the filter.
   */
  constructor(p0: number, p1: number, ...p2: number[]);
  /**
   * Creates a new convolve filter. This is a convenience that creates a new
   * `Kernel` with the specified width, height, and matrix values.
   */
  constructor(p0: boolean, p1: number, p2: number, ...p3: number[]);
  /**
   * Creates a new convolve filter with the specified kernel.
   */
  constructor(p0: JavaObject<"java.awt.image.Kernel">);
  /**
   * Returns the convolution kernel.
   */
  getKernel(): JavaObject<"java.awt.image.Kernel">;
  /**
   * Sets the convolution kernel.
   */
  setKernel(p0: JavaObject<"java.awt.image.Kernel">): void;
  /**
   * Sets the convolution kernel. This is a convenience that creates a new
   * `Kernel` with the specified width, height, and matrix values.
   */
  setKernel(p0: boolean, p1: number, p2: number, ...p3: number[]): void;
  /**
   * Sets the edge handling mode. The edge handling mode determines the
   * stand-in pixel values used for pixels at the edge of the image, where
   * part of the kernel would lie outside of the source image.
   */
  setEdgeHandling(p0: EdgeHandling): void;
  /**
   * Returns the current edge handling mode.
   */
  getEdgeHandling(): EdgeHandling;
}
declare type JavaType_ca_cgjennings_graphics_filters_ConvolveFilter = ConvolveFilter;

/**
 * A filter which inverts the brightness each pixel without affecting the
 * colour. One effective use of this filter is to convert an image that was
 * designed to look good against a light background into one that looks
 * good against a dark background, or vice-versa.
 * 
 * <p>
 * <b>In-place filtering:</b> This class supports in-place filtering (the source
 * and destination image may be the same).
 */
declare class DarkMagicFilter {
  constructor();
  filterPixels(p0: number[], p1: number, p2: number): void;
}
declare type JavaType_ca_cgjennings_graphics_filters_DarkMagicFilter = DarkMagicFilter;

/**
 * An enumeration of the options for handling off-image source pixels. When a
 * filter needs to refer (conceptually) to a pixel that lies outside of the
 * actual image data, the edge handling mode describes what value that pixel
 * will be treated as having.
 */
declare class EdgeHandling {
  static values(): EdgeHandling[];
  static valueOf(p0: string): EdgeHandling;
  /**
   * When a pixel value in the output image cannot be determined without
   * referring to an off-image pixel, the output pixel will be zero (a black
   * pixel, with alpha=0 if the destination image has an alpha channel).
   */
  static readonly ZERO: EdgeHandling;
  /**
   * Treat off-edge pixels as equivalent to the pixel value at the edge of the
   * image.
   */
  static readonly REPEAT: EdgeHandling;
  /**
   * Treat the image as if it were on an infinite plane tiled with the image
   * in all directions. (This can also be thought of as wrapping the image
   * around to the opposite edge or mapping it to the surface of a torus.)
   */
  static readonly WRAP: EdgeHandling;
}
declare type JavaType_ca_cgjennings_graphics_filters_EdgeHandling = EdgeHandling;

/**
 * Applies a gamma correction function to the source image. The alpha channel is
 * unaffected. Gamma correction adjusts images to account for the property of
 * the human visual system that it is more sensitive to the shadows in an image
 * than it is to the highlights.
 * 
 * <p>
 * This filter can also be used to recolour an image by first
 * {@linkplain ImageUtilities#desaturate(java.awt.image.BufferedImage) converting}
 * it to {@linkplain GreyscaleFilter greyscale} and then applying a gamma
 * correction in the direction of the desired colour. A gamma correction value
 * of 1 results in no change to the affected channel; values greater than 1
 * increase the values in the channel and values less than 1 decrease the values
 * in the channel and therefore also increase the relative amount of the
 * channel's colour complement:
 * 
 * 
 * <p>
 * For example, the following gamma correction values will approximate a sepia
 * tone effect: R=1.5, G=1, B=0.5.
 */
declare class GammaCorrectionFilter {
  constructor();
  constructor(p0: number);
  constructor(p0: number, p1: number, p2: number);
  setGamma(p0: number, p1: number, p2: number): void;
  getRedGamma(): number;
  setRedGamma(p0: number): void;
  getGreenGamma(): number;
  setGreenGamma(p0: number): void;
  getBlueGamma(): number;
  setBlueGamma(p0: number): void;
  static createGammaLookupTable(p0: number, p1: number): number[];
  filterPixels(p0: number[], p1: number, p2: number): void;
}
declare type JavaType_ca_cgjennings_graphics_filters_GammaCorrectionFilter = GammaCorrectionFilter;

/**
 * A filter that applies a Gaussian blur to the source image.
 * 
 * <p>
 * <b>In-place filtering:</b> Unless otherwise noted, filters based on this
 * class support in-place filtering (the source and destination images can be
 * the same).
 */
declare class GaussianBlurFilter {
  /**
   * Creates a filter with a 1-pixel blur radius.
   */
  constructor();
  /**
   * Creates a filter with the specified blur radius.
   */
  constructor(p0: number);
  /**
   * Sets the radius of the blur effect.
   */
  setRadius(p0: number): void;
  /**
   * Returns the current blur radius.
   */
  getRadius(): number;
}
declare type JavaType_ca_cgjennings_graphics_filters_GaussianBlurFilter = GaussianBlurFilter;

/**
 * A filter that applies a glow effect around the edge defined by the
 * non-transparent parts of an image.
 * 
 * <p>
 * If either the number of blurring iterations or the effect strength is zero,
 * the glow effect will not be visible.
 */
declare class GlowFilter {
  /**
   * Creates a new glow filter with a yellow-white glow, width of 2, blur
   * radius of 4, 1 iteration, strength of 2, and an outer glow.
   */
  constructor();
  /**
   * Creates a new glow filter.
   */
  constructor(p0: number, p1: number, p2: boolean, p3: number);
  /**
   * Creates a new glow filter.
   */
  constructor(p0: JavaObject<"java.awt.Color">, p1: number, p2: boolean, p3: number);
  /**
   * Creates a new glow filter.
   */
  constructor(p0: number, p1: number, p2: number, p3: number, p4: boolean, p5: number);
  /**
   * Creates a new glow filter.
   */
  constructor(p0: JavaObject<"java.awt.Color">, p1: number, p2: number, p3: number, p4: boolean, p5: number);
  /**
   * Returns the current glow colour as an ARGB integer value.
   */
  getColorRGB(): number;
  /**
   * Sets the current glow colour using an ARGB integer.
   */
  setColorRGB(p0: number): void;
  /**
   * Returns the current glow colour as an ARGB integer value.
   */
  getColor(): JavaObject<"java.awt.Color">;
  /**
   * Sets the current glow colour using a `Color` instance.
   */
  setColor(p0: JavaObject<"java.awt.Color">): void;
  /**
   * Sets the blurring radius of the glow effect.
   */
  setBlurRadius(p0: number): void;
  /**
   * Returns the radius of the blurring applied to the glow effect.
   */
  getBlurRadius(): number;
  /**
   * Sets the blurring radius of the glow effect.
   */
  setDistance(p0: number): void;
  /**
   * Returns the radius of the blurring applied to the glow effect.
   */
  getDistance(): number;
  /**
   * The size of glow, exclusive of blurring.
   */
  setWidth(p0: number): void;
  /**
   * Returns the glow size, exclusive of blurring.
   */
  getWidth(): number;
  /**
   * Returns `true` if the filter will produce an outer glow, or
   * `false` if the filter will produce an inner glow.
   */
  isOuterGlow(): boolean;
  /**
   * Sets the type of glow effect to grow inward from the edge, outward from
   * the edge, or both.
   */
  setOuterGlow(p0: boolean): void;
  /**
   * Returns the strength of the glow effect. Higher values produce a more
   * intense glow.
   */
  getStrength(): number;
  /**
   * Sets the strength of the glow effect. Any non-negative value is valid,
   * but typical values are in the range 1 to 8. Higher values will produce a
   * more intense (less translucent) glow.
   */
  setStrength(p0: number): void;
  /**
   * Sets the number of blurring iterations that will be applied to the glow
   * effect. This value may be 0, but cannot be negative. The default is one;
   * higher values will produce a smoother glow effect but will also increase
   * the extent of the glow.
   */
  setIterations(p0: number): void;
  /**
   * Returns the number of blurring iterations that will be applied to the
   * glow effect. This value may be 0, but cannot be negative.
   */
  getIterations(): number;
  /**
   * Sets whether the original image will be included in the output. If
   * `true`, the glow effect will be combined with the original image.
   */
  setSourceImagePainted(p0: boolean): void;
  /**
   * Returns `true` if the original source image appears in the
   * destination.
   */
  isSourceImagePainted(): boolean;
  filter(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_ca_cgjennings_graphics_filters_GlowFilter = GlowFilter;

/**
 * A filter that converts images to greyscale, completely desaturating the
 * colours.
 * 
 * <p>
 * <b>In-place filtering:</b> This class supports in-place filtering (the source
 * and destination image may be the same).
 */
declare class GreyscaleFilter {
  constructor();
  filterPixels(p0: number[], p1: number, p2: number): void;
}
declare type JavaType_ca_cgjennings_graphics_filters_GreyscaleFilter = GreyscaleFilter;

/**
 * An image filter that inverts the pixel values of the source image, producing
 * a negative image. The alpha channel is unaffected. For more fine-grained
 * control over which channels are affected, use a `ChannelSwapFilter`
 * instead. Or, to invert just the alpha channel, use an
 * `AlphaInversionFilter`.
 * 
 * <p>
 * <b>In-place filtering:</b> This class supports in-place filtering (the source
 * and destination images may be the same).
 */
declare class InversionFilter {
  constructor();
  filterPixels(p0: number[], p1: number, p2: number): void;
}
declare type JavaType_ca_cgjennings_graphics_filters_InversionFilter = InversionFilter;

/**
 * This filter adds or removes space around the outside of an image. The pixel
 * values of added space depend on the `EdgeHandling` mode.
 * 
 * <p>
 * <b>In-place filtering:</b> This class <b>does not</b> support in-place
 * filtering (the source and destination images must be different).
 */
declare class MarginFilter {
  constructor();
  constructor(p0: number, p1: number, p2: number, p3: number);
  setMargin(p0: JavaObject<"java.awt.Insets">): void;
  getMargin(): JavaObject<"java.awt.Insets">;
  getBottomMargin(): number;
  setBottomMargin(p0: number): void;
  getLeftMargin(): number;
  setLeftMargin(p0: number): void;
  getRightMargin(): number;
  setRightMargin(p0: number): void;
  getTopMargin(): number;
  setTopMargin(p0: number): void;
  /**
   * Sets the edge handling mode to one of REPEAT, WRAP, or ZERO. The edge
   * handling mode is used to create stand-in pixel values for pixels at the
   * edge of the image, where part of the kernel would lie outside of the
   * image.
   */
  setEdgeHandling(p0: EdgeHandling): void;
  /**
   * Returns the current edge handling mode.
   */
  getEdgeHandling(): EdgeHandling;
  filter(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_ca_cgjennings_graphics_filters_MarginFilter = MarginFilter;

/**
 * A filter that simulates oil painting. The filter takes two parameters, smear
 * radius and a number of colour levels. The smear radius determines the size of
 * the "paint daubs", and the levels setting controls the amount of colour
 * variation allowed within a daub. Note that setting the number of levels to a
 * value greater than 2<sup>smearRadius</sup> will not produce a noticeable
 * difference in the result.
 * 
 * <p>
 * <b>In-place filtering:</b> This class supports in-place filtering (the source
 * and destination image may be the same).
 */
declare class OilPaintingFilter {
  constructor();
  constructor(p0: number, p1: number);
  /**
   * Returns the number of channel levels to use.
   */
  getLevels(): number;
  /**
   * Sets the number of channel levels to use. The greater the number of
   * levels, the more varied the image can be within a given smear radius.
   */
  setLevels(p0: number): void;
  /**
   * Returns the number of rows and columns of pixel data around each source
   * pixel are used to compute the destination pixel.
   */
  getSmearRadius(): number;
  /**
   * Sets the number of rows and columns of pixel data around each source
   * pixel that are used to compute the destination pixel.
   */
  setSmearRadius(p0: number): void;
}
declare type JavaType_ca_cgjennings_graphics_filters_OilPaintingFilter = OilPaintingFilter;

/**
 * An image filter that upscales images to twice their original size. As it uses
 * an algorithm optimized for small or low-resolution images, it often produces
 * better results than standard sampling algorithms on icons and pixel art.
 * 
 * <p>
 * <b>In-place filtering:</b> This class <b>does not</b> support in-place
 * filtering (the source and destination images must be different). Moreover the
 * destination must be of exactly double the width and height of the source.
 */
declare class PixelArtUpscalingFilter {
  constructor();
  getBounds2D(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.geom.Rectangle2D">;
  getPoint2D(p0: JavaObject<"java.awt.geom.Point2D">, p1: JavaObject<"java.awt.geom.Point2D">): JavaObject<"java.awt.geom.Point2D">;
  createCompatibleDestImage(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.ColorModel">): JavaObject<"java.awt.image.BufferedImage">;
  filter(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_ca_cgjennings_graphics_filters_PixelArtUpscalingFilter = PixelArtUpscalingFilter;

/**
 * A tinting filter that replaces the hue and saturation of every pixel with
 * fixed values, and scales the brightness. This tinting filter is useful when
 * the image to be tinted is a template drawn in a single colour, possibly with
 * variations in brightness. Typically the colour used is pure red; the
 * following filter shows one way to convert an existing image to this format:
 * 
 * 
 * <p>
 * <b>In-place filtering:</b> This class supports in-place filtering (the source
 * and destination image may be the same).
 */
declare class ReplaceHueSaturationFilter {
  constructor();
  constructor(p0: number, p1: number, p2: number);
  setFactors(p0: number, p1: number, p2: number): void;
  filterPixels(p0: number[], p1: number, p2: number): void;
}
declare type JavaType_ca_cgjennings_graphics_filters_ReplaceHueSaturationFilter = ReplaceHueSaturationFilter;

/**
 * A filter that sharpens the input image.
 * 
 * <p>
 * <b>In-place filtering:</b> This class allows in-place filtering (the source
 * and destination images can be the same).
 */
declare class SharpenFilter {
  /**
   * Creates a new sharpening filter with a sharpening factor of 1.
   */
  constructor();
  /**
   * Creates a new sharpening filter with the specified sharpening factor.
   */
  constructor(p0: number);
  /**
   * Returns a factor representing the amount of sharpening that will be
   * applied by this filter.
   */
  getSharpeningFactor(): number;
  /**
   * Sets the sharpening factor. Higher values increase the sharpening effect.
   * Lower values produce a less pronounced sharpening effect. A value of zero
   * will reproduce the original image (some pixel values may change slightly
   * due to rounding and conversion errors). The default is factor is one.
   */
  setSharpeningFactor(p0: number): void;
}
declare type JavaType_ca_cgjennings_graphics_filters_SharpenFilter = SharpenFilter;

/**
 * Set the alpha channel of an image using the pixels of another image as a
 * stencil. The same effect can be achieved with a composite, but the filter is
 * optimized for the case where the stencil image will be reused multiple times.
 * 
 * <p>
 * <b>In-place filtering:</b> This class supports in-place filtering (the source
 * and destination images may be the same).
 */
declare class StencilFilter {
  /**
   * Creates a new filter with a transparent empty 1 pixel by 1 pixel image as
   * the stencil.
   */
  constructor();
  /**
   * Creates a new stencil filter with the specified stencil image.
   */
  constructor(p0: JavaObject<"java.awt.image.BufferedImage">);
  /**
   * Sets the stencil to the specified image. The image's alpha channel data
   * is copied, so modifications made to the source image after this method
   * returns will not affect the behaviour of the stencil.
   */
  setStencil(p0: JavaObject<"java.awt.image.BufferedImage">): void;
  /**
   * Sets whether the stencil is applied in alpha replace mode, in which the
   * output image's alpha channel is copied unmodified from the stencil image.
   * This is the default. The alternative, when this is set to `false`,
   * is that the alpha values from the source and stencil image are blended by
   * multiplying them together.
   */
  setAlphaReplaceMode(p0: boolean): void;
  /**
   * Returns whether the stencil's alpha values are copied over
   * (`true`), or blended with the source image (`false`).
   */
  isAlphaReplaceMode(): boolean;
  filter(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  filterPixels(p0: number, p1: number[]): void;
}
declare type JavaType_ca_cgjennings_graphics_filters_StencilFilter = StencilFilter;

/**
 * An image filter that strokes the outline of the image shape. The stroke
 * width, colour, and the side of the image edge which is stroked can all be
 * configured by the filter user.
 * 
 * <p>
 * <b>In-place filtering:</b> This filter does not support in-place filtering
 * (the source and destination must be different).
 */
declare class StrokeFilter {
  /**
   * Creates a new stroke filter that strokes with a 4 pixel wide black pen
   * along the outside of the image shape.
   */
  constructor();
  /**
   * Creates a new stroke filter that strokes with the specified width and
   * colour along the outside edge of the image shape.
   */
  constructor(p0: number, p1: number);
  /**
   * Creates a new stroke filter that strokes with the specified width and
   * colour along the outside edge of the image shape.
   */
  constructor(p0: JavaObject<"java.awt.Color">, p1: number);
  /**
   * Creates a new stroke filter that strokes with the specified width and
   * colour along the specified edge of the image shape.
   */
  constructor(p0: JavaObject<"java.awt.Color">, p1: number, p2: JavaObject<"ca.cgjennings.graphics.filters.StrokeFilter.Position">);
  /**
   * Creates a new stroke filter that strokes with the specified width and
   * colour along the specified edge of the image shape.
   */
  constructor(p0: number, p1: number, p2: JavaObject<"ca.cgjennings.graphics.filters.StrokeFilter.Position">);
  /**
   * Returns the position of the stroke relative to the edges in the image.
   */
  getPosition(): JavaObject<"ca.cgjennings.graphics.filters.StrokeFilter.Position">;
  /**
   * Sets the position of the stroke relative the edges in the image.
   */
  setPosition(p0: JavaObject<"ca.cgjennings.graphics.filters.StrokeFilter.Position">): void;
  /**
   * Sets the width of the stroke effect, in pixels.
   */
  setWidth(p0: number): void;
  /**
   * Returns the width of the stroke effect, in pixels.
   */
  getWidth(): number;
  /**
   * Sets the stroke colour using an ARGB value.
   */
  setColorRGB(p0: number): void;
  /**
   * Returns the stroke colour as an ARGB value.
   */
  getColorRGB(): number;
  /**
   * Sets the stroke colour.
   */
  setColor(p0: JavaObject<"java.awt.Color">): void;
  /**
   * Returns the stroke colour as a `Color` instance.
   */
  getColor(): JavaObject<"java.awt.Color">;
  /**
   * Sets whether the pen shape is rounded.
   */
  setRoundedPen(p0: boolean): void;
  /**
   * Returns whether the pen shape is rounded.
   */
  isRoundedPen(): boolean;
  filter(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_ca_cgjennings_graphics_filters_StrokeFilter = StrokeFilter;

/**
 * An image filter that replaces one ARGB value with another. The substitution
 * only occurs when the input value is an exact match. Typically, this is used
 * to replace a "magic" or "key" value, for example, when a source image uses a
 * special value to indicate pixels that should be transparent.
 * 
 * <p>
 * <b>In-place filtering:</b> This filter supports in-place filtering (the
 * source and destination may be the same).
 */
declare class SubstitutionFilter {
  /**
   * Creates a new filter that substitutes pixels with value 0xffff00ff with
   * the value 0x00000000.
   */
  constructor();
  /**
   * Creates a new filter that substitutes pixels as specified.
   */
  constructor(p0: number, p1: number);
  /**
   * Returns the target value.
   */
  getTarget(): number;
  /**
   * Sets the target pixel value to match.
   */
  setTarget(p0: number): void;
  /**
   * Returns the replacement value.
   */
  getReplacement(): number;
  /**
   * Sets the replacement value.
   */
  setReplacement(p0: number): void;
  /**
   * Sets the amount of error tolerance allowed when matching pixels. The
   * error value of any pixel is the distance between the tuples formed by the
   * channel values of the target value and the pixel being considered. The
   * default tolerance is 0, meaning that the pixel values must match exactly.
   */
  setErrorTolerance(p0: number): void;
  /**
   * Returns the amount of error tolerance allowed when matching pixels.
   */
  getErrorTolerance(): number;
  /**
   * Returns `true` if the substitute colour is blended with the
   * original colour according to the distance from the target colour. This
   * has no effect if the error tolerance is 0.
   */
  isBlendedWithOriginal(): boolean;
  /**
   * Sets whether the substitute colour is blended with the target colour in
   * proportion to a pixel's distance from the colour to match. This has no
   * effect if the error tolerance is 0.
   */
  setBlendedWithOriginal(p0: boolean): void;
  filterPixels(p0: number[], p1: number, p2: number): void;
}
declare type JavaType_ca_cgjennings_graphics_filters_SubstitutionFilter = SubstitutionFilter;

/**
 * A tint cache applies a `TintFilter` to an image. It caches its most
 * recent result, and if a tinted image is requested with the same parameters it
 * returns the cached version instead of reapplying the filter.
 */
declare class TintCache {
  constructor(p0: TintingFilter);
  constructor(p0: TintingFilter, p1: JavaObject<"java.awt.image.BufferedImage">);
  /**
   * Returns a tinted version of the current image, using a cached result if
   * possible.
   */
  getTintedImage(): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns the filter invoked by this cache.
   */
  getFilter(): TintingFilter;
  /**
   * Returns the current source image.
   */
  getImage(): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Update the source image to use for tinting. If `im` is different
   * from the current image, it replaces the current image and invalidates the
   * cache.
   */
  setImage(p0: JavaObject<"java.awt.image.BufferedImage">): void;
  /**
   * Indirectly set the adjustment factors of the filter. This is a
   * convenience. It does not matter if you set the factors directly on the
   * filter or through this method.
   */
  setFactors(p0: number, p1: number, p2: number): void;
  getHFactor(): number;
  getSFactor(): number;
  getBFactor(): number;
  isIdentity(): boolean;
}
declare type JavaType_ca_cgjennings_graphics_filters_TintCache = TintCache;

/**
 * A basic, general purpose card tinting filter. It shifts hue, and scales
 * saturation and brightness of the pixels in the source image.
 * 
 * <p>
 * <b>In-place filtering:</b> This class supports in-place filtering (the source
 * and destination image may be the same).
 */
declare class TintFilter {
  constructor();
  constructor(p0: number, p1: number, p2: number);
  setFactors(p0: number, p1: number, p2: number): void;
  adjustColor(p0: number): number;
  filterPixels(p0: number[], p1: number, p2: number): void;
  isIdentity(): boolean;
}
declare type JavaType_ca_cgjennings_graphics_filters_TintFilter = TintFilter;

/**
 * An interface implemented by filters that filter an image by adjusting them in
 * the HSB colour space. Classes that implement this interface can be used with
 * a `TintCache` to optimize performance when a tinted image is drawn
 * repeatedly with infrequent factor changes.
 */
declare interface TintingFilter {
  /**
   * Returns the hue adjustment factor.
   */
  getHFactor(): number;
  /**
   * Returns the saturation adjustment factor.
   */
  getSFactor(): number;
  /**
   * Returns the brightness adjustment factor.
   */
  getBFactor(): number;
  /**
   * Sets the factors that will be used during tinting. The exact effect
   * depends on the particular filter.
   */
  setFactors(p0: number, p1: number, p2: number): void;
  /**
   * Returns `true` if applying this filter would have no effect. This
   * can be used as an optimization hint.
   */
  isIdentity(): boolean;
  /**
   * Apply the filter to `source`, storing the result in `dest`.
   */
  filter(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_ca_cgjennings_graphics_filters_TintingFilter = TintingFilter;

/**
 * This filter changes the colour of every pixel to an HSB colour value, but
 * leaves the alpha value untouched.
 */
declare class TintOverlayFilter {
  constructor();
  constructor(p0: number, p1: number, p2: number);
  setFactors(p0: number, p1: number, p2: number): void;
  filterPixels(p0: number[], p1: number, p2: number): void;
  isIdentity(): boolean;
}
declare type JavaType_ca_cgjennings_graphics_filters_TintOverlayFilter = TintOverlayFilter;

/**
 * Automatically crops an image by trimming off edges that fail to satisfy a
 * test. The test is specified by a <i>mask</i> and a <i>condition</i>. Edges
 * are tested one row or column at a time, starting at the image edges and
 * working towards the image center. Each row or column is checked for any pixel
 * whose ARGB value fails to satisfy the statement
 * `pixelARGB & mask == condition`. Once any pixel in a row or column
 * fails to satisfy the test, trimming along that edge stops.
 * 
 * <p>
 * <table border=0>
 * <caption>Some example <i>mask</i> and <i>condition</i> values</caption>
 * <tr><th>Mask</th>       <th>Condition</th>  <th>Effect</th></tr>
 * <tr><td>`0xff000000 `</td> <td>`0x00000000 `</td>
 * <td>Trim transparent (alpha=0) edges</td></tr>
 * <tr><td>`0xffffffff `</td> <td>`0xffffffff `</td>
 * <td>Trim solid white edges</td></tr>
 * <tr><td>`0xffffffff `</td> <td>`0xff000000 `</td>
 * <td>Trim solid black edges</td></tr>
 * <tr><td>`0x00ffffff `</td> <td>`0x00RRGGBB `</td>
 * <td>Trim edges with colour RRGGBB, ignoring transparency</td></tr>
 * </table>
 * 
 * <p>
 * Since the purpose of this filter is to resize an image in a way that cannot
 * be known before the filter is applied, it behaves differently from a typical
 * filter. The destination image parameter is always ignored. If the trimmed
 * image is smaller than the source image, a new image is created at the trimmed
 * size and returned. If no trimming is required, the source image is returned
 * unchanged.
 * 
 * <p>
 * <b>In-place filtering:</b> This filter may or may not be applied in place;
 * see previous paragraph.
 */
declare class TrimFilter {
  /**
   * Creates a new filter that trims fully transparent edges off of images.
   * That is, with a mask of `0xff000000` and a condition of
   * `0xff000000`.
   */
  constructor();
  /**
   * Creates a new trim filter with the specified mask and condition.
   */
  constructor(p0: number, p1: number);
  /**
   * Filters the image, returning an image with trimmable edges cropped off.
   * The destination image is ignored, as described in the
   * {@linkplain TrimFilter class description}. If the trim operation would
   * result in an empty image, the filter returns `null`.
   */
  filter(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_ca_cgjennings_graphics_filters_TrimFilter = TrimFilter;

/**
 * The `Tuning` class contains tuning hints that help the image processing
 * system decide between multiple algorithms when performing certain operations.
 * A default tuning profile is built in, but more accurate tuning values can be
 * determined for a particular platform by calling `#update`. This should
 * only be done when no image processing is currently taking place. Tuning
 * profiles can be read to and from a file to avoid having to call
 * `update` for each application run.
 */
declare class Tuning {
  static SET_INT_ARGB: number;
  static SET_INT_RGB: number;
  static SET_INT_OTHER: number;
  static GET_INT_ARGB: number;
  static GET_INT_RGB: number;
  static GET_INT_OTHER: number;
  static PER_ROW: number;
  static PER_IMAGE: number;
  static GROW_ROWS: number;
  static PREMUL: number;
  static FLIP: number;
  /**
   * Copies the tuning parameter values into a set of Properties. Tuning
   * parameters will be added using a key consisting of "IMGOP_ACCEL_"
   * followed by the tuning parameter name. This can be used to save the
   * tuning parameters instead of running update
   */
  static write(p0: JavaObject<"java.util.Properties">): void;
  /**
   * Sets the tuning parameters using previously written properties.
   */
  static read(p0: JavaObject<"java.util.Properties">): void;
  /**
   * Updates the tuning parameters with platform-specific data by running a
   * sequence of test operations. The accuracy parameter allows you to trade
   * speed for accuracy. Lower values will allow the tests to complete more
   * quickly and use fewer resources. Higher values will obtain more accurate
   * results.
   */
  static update(p0: number, p1: boolean): void;
  static main(p0: string[]): void;
}
declare type JavaType_ca_cgjennings_graphics_filters_Tuning = Tuning;

/**
 * This filter performs 90 degree rotations and horizontal or vertical flips on
 * an image.
 * 
 * <p>
 * <b>In-place filtering:</b> This class <b>does not</b> support in-place
 * filtering (the source and destination images must be different).
 */
declare class TurnAndFlipFilter {
  /**
   * Neither turned nor flipped: this value simply copies the source image.
   */
  static readonly TURN_0: number;
  /**
   * Rotate 90 degrees anticlockwise.
   */
  static readonly TURN_90_LEFT: number;
  /**
   * Rotate 180 degrees.
   */
  static readonly TURN_180: number;
  /**
   * Rotate 90 degrees clockwise.
   */
  static readonly TURN_90_RIGHT: number;
  /**
   * Flip horizontally without turning.
   */
  static readonly TURN_0_FLIP_HORZ: number;
  /**
   * Rotate 90 degrees anticlockwise and flip horizontally.
   */
  static readonly TURN_90_LEFT_FLIP_HORZ: number;
  /**
   * Rotate 180 degrees and flip horizontally. .
   */
  static readonly TURN_180_FLIP_HORZ: number;
  /**
   * Rotate 90 degrees clockwise and flip horizontally.
   */
  static readonly TURN_90_RIGHT_FLIP_HORZ: number;
  /**
   * Flip vertically without turning (same as `TURN_180_FLIP`).
   */
  static readonly TURN_0_FLIP_VERT: number;
  /**
   * Rotate 90 degrees anticlockwise and flip vertically (same as
   * `TURN_90_RIGHT_FLIP_HORZ`).
   */
  static readonly TURN_90_LEFT_FLIP_VERT: number;
  /**
   * Rotate 180 degrees and flip vertically (same as `TURN_0_FLIP`).
   */
  static readonly TURN_180_FLIP_VERT: number;
  /**
   * Rotate 90 degrees clockwise and flip vertically (same as
   * `TURN_90_LEFT_FLIP_HORZ`).
   */
  static readonly TURN_90_RIGHT_FLIP_VERT: number;
  /**
   * Flip both axes without turning (same as `TURN_180`).
   */
  static readonly TURN_0_FLIP_BOTH: number;
  /**
   * Rotate 90 degrees anticlockwise and flip both axes (same as
   * `TURN_90_RIGHT`).
   */
  static readonly TURN_90_LEFT_FLIP_BOTH: number;
  /**
   * Rotate 180 degrees and flip both axes (same as `TURN_0`).
   */
  static readonly TURN_180_FLIP_BOTH: number;
  /**
   * Rotate 90 degrees clockwise and flip both axes (same as
   * `TURN_90_LEFT`).
   */
  static readonly TURN_90_RIGHT_FLIP_BOTH: number;
  /**
   * Creates a new filter that is initially set to the
   * `#TURN_0_FLIP_HORZ` orientation.
   */
  constructor();
  /**
   * Creates a new filter that is initially set to the specified orientation.
   */
  constructor(p0: number);
  /**
   * Returns the current orientation setting that describes how output images
   * should be turned and flipped relative to input images.
   */
  getOrientation(): number;
  /**
   * Sets the orientation of output images relative to source images.
   */
  setOrientation(p0: number): void;
  createCompatibleDestImage(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.ColorModel">): JavaObject<"java.awt.image.BufferedImage">;
  getBounds2D(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.geom.Rectangle2D">;
  filter(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_ca_cgjennings_graphics_filters_TurnAndFlipFilter = TurnAndFlipFilter;

