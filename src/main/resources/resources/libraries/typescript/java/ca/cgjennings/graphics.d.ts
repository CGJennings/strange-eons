// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * A base class for graphics contexts that wrap an existing context to
 * selectively modify their behaviour. Subclasses must override any methods they
 * wish to manipulate, as well as implement the `#createImpl` method.
 */
declare class AbstractGraphics2DAdapter {
  constructor(p0: JavaObject<"java.awt.Graphics2D">);
  drawImage(p0: JavaObject<"java.awt.Image">, p1: JavaObject<"java.awt.geom.AffineTransform">, p2: JavaObject<"java.awt.image.ImageObserver">): boolean;
  drawImage(p0: JavaObject<"java.awt.Image">, p1: number, p2: number, p3: JavaObject<"java.awt.image.ImageObserver">): boolean;
  drawImage(p0: JavaObject<"java.awt.Image">, p1: number, p2: number, p3: number, p4: number, p5: JavaObject<"java.awt.image.ImageObserver">): boolean;
  drawImage(p0: JavaObject<"java.awt.Image">, p1: number, p2: number, p3: JavaObject<"java.awt.Color">, p4: JavaObject<"java.awt.image.ImageObserver">): boolean;
  drawImage(p0: JavaObject<"java.awt.Image">, p1: number, p2: number, p3: number, p4: number, p5: JavaObject<"java.awt.Color">, p6: JavaObject<"java.awt.image.ImageObserver">): boolean;
  drawImage(p0: JavaObject<"java.awt.Image">, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: number, p9: JavaObject<"java.awt.image.ImageObserver">): boolean;
  drawImage(p0: JavaObject<"java.awt.Image">, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: number, p9: JavaObject<"java.awt.Color">, p10: JavaObject<"java.awt.image.ImageObserver">): boolean;
  drawImage(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.BufferedImageOp">, p2: number, p3: number): void;
  drawRenderedImage(p0: JavaObject<"java.awt.image.RenderedImage">, p1: JavaObject<"java.awt.geom.AffineTransform">): void;
  drawRenderableImage(p0: JavaObject<"java.awt.image.renderable.RenderableImage">, p1: JavaObject<"java.awt.geom.AffineTransform">): void;
  drawString(p0: string, p1: number, p2: number): void;
  drawString(p0: string, p1: number, p2: number): void;
  drawString(p0: JavaObject<"java.text.AttributedCharacterIterator">, p1: number, p2: number): void;
  drawString(p0: JavaObject<"java.text.AttributedCharacterIterator">, p1: number, p2: number): void;
  drawBytes(p0: number[], p1: number, p2: number, p3: number, p4: number): void;
  drawChars(p0: number[], p1: number, p2: number, p3: number, p4: number): void;
  drawGlyphVector(p0: JavaObject<"java.awt.font.GlyphVector">, p1: number, p2: number): void;
  draw(p0: JavaObject<"java.awt.Shape">): void;
  fill(p0: JavaObject<"java.awt.Shape">): void;
  hit(p0: JavaObject<"java.awt.Rectangle">, p1: JavaObject<"java.awt.Shape">, p2: boolean): boolean;
  hitClip(p0: number, p1: number, p2: number, p3: number): boolean;
  getDeviceConfiguration(): JavaObject<"java.awt.GraphicsConfiguration">;
  setComposite(p0: JavaObject<"java.awt.Composite">): void;
  setPaint(p0: JavaObject<"java.awt.Paint">): void;
  setStroke(p0: JavaObject<"java.awt.Stroke">): void;
  setRenderingHint(p0: JavaObject<"java.awt.RenderingHints.Key">, p1: JavaObject<"java.lang.Object">): void;
  getRenderingHint(p0: JavaObject<"java.awt.RenderingHints.Key">): JavaObject<"java.lang.Object">;
  setRenderingHints(p0: JavaObject<"java.util.Map">): void;
  addRenderingHints(p0: JavaObject<"java.util.Map">): void;
  getRenderingHints(): JavaObject<"java.awt.RenderingHints">;
  translate(p0: number, p1: number): void;
  translate(p0: number, p1: number): void;
  rotate(p0: number): void;
  rotate(p0: number, p1: number, p2: number): void;
  scale(p0: number, p1: number): void;
  shear(p0: number, p1: number): void;
  transform(p0: JavaObject<"java.awt.geom.AffineTransform">): void;
  setTransform(p0: JavaObject<"java.awt.geom.AffineTransform">): void;
  getTransform(): JavaObject<"java.awt.geom.AffineTransform">;
  getPaint(): JavaObject<"java.awt.Paint">;
  getComposite(): JavaObject<"java.awt.Composite">;
  setBackground(p0: JavaObject<"java.awt.Color">): void;
  getBackground(): JavaObject<"java.awt.Color">;
  getStroke(): JavaObject<"java.awt.Stroke">;
  clip(p0: JavaObject<"java.awt.Shape">): void;
  getFontRenderContext(): JavaObject<"java.awt.font.FontRenderContext">;
  create(): JavaObject<"java.awt.Graphics2D">;
  getColor(): JavaObject<"java.awt.Color">;
  setColor(p0: JavaObject<"java.awt.Color">): void;
  setPaintMode(): void;
  setXORMode(p0: JavaObject<"java.awt.Color">): void;
  getFont(): JavaObject<"java.awt.Font">;
  setFont(p0: JavaObject<"java.awt.Font">): void;
  getFontMetrics(p0: JavaObject<"java.awt.Font">): JavaObject<"java.awt.FontMetrics">;
  getFontMetrics(): JavaObject<"java.awt.FontMetrics">;
  getClipBounds(): JavaObject<"java.awt.Rectangle">;
  getClipBounds(p0: JavaObject<"java.awt.Rectangle">): JavaObject<"java.awt.Rectangle">;
  clipRect(p0: number, p1: number, p2: number, p3: number): void;
  setClip(p0: number, p1: number, p2: number, p3: number): void;
  getClip(): JavaObject<"java.awt.Shape">;
  setClip(p0: JavaObject<"java.awt.Shape">): void;
  copyArea(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
  drawLine(p0: number, p1: number, p2: number, p3: number): void;
  drawRect(p0: number, p1: number, p2: number, p3: number): void;
  fillRect(p0: number, p1: number, p2: number, p3: number): void;
  clearRect(p0: number, p1: number, p2: number, p3: number): void;
  drawRoundRect(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
  fillRoundRect(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
  drawOval(p0: number, p1: number, p2: number, p3: number): void;
  fillOval(p0: number, p1: number, p2: number, p3: number): void;
  drawArc(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
  fillArc(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
  drawPolyline(p0: number[], p1: number[], p2: number): void;
  fillPolygon(p0: JavaObject<"java.awt.Polygon">): void;
  drawPolygon(p0: JavaObject<"java.awt.Polygon">): void;
  drawPolygon(p0: number[], p1: number[], p2: number): void;
  fillPolygon(p0: number[], p1: number[], p2: number): void;
  dispose(): void;
}
declare type JavaType_ca_cgjennings_graphics_AbstractGraphics2DAdapter = AbstractGraphics2DAdapter;

/**
 * A multi-resolution image that modifies an existing multi-resolution source
 * image by applying effects such as image filters.
 */
declare class FilteredMultiResolutionImage {
  constructor(p0: JavaObject<"java.awt.image.MultiResolutionImage">);
  /**
   * Returns the source image from which filtered images are derived.
   */
  getSourceImage(): JavaObject<"java.awt.image.MultiResolutionImage">;
  getBaseImage(): JavaObject<"java.awt.Image">;
  /**
   * Applies this image's effect to a source image. Subclasses must
   * implement the specific effect that they wish to achieve.
   */
  applyFilter(p0: JavaObject<"java.awt.Image">): JavaObject<"java.awt.Image">;
  getResolutionVariant(p0: number, p1: number): JavaObject<"java.awt.Image">;
  getResolutionVariants(): JavaObject<"java.util.List">;
}
declare type JavaType_ca_cgjennings_graphics_FilteredMultiResolutionImage = FilteredMultiResolutionImage;

/**
 * An image histogram contains information about the distribution of channel
 * values in an image.
 */
declare class Histogram {
  /**
   * A mask value to include the blue channel in the histogram.
   */
  static readonly BLUE: number;
  /**
   * A mask value to include the green channel in the histogram.
   */
  static readonly GREEN: number;
  /**
   * A mask value to include the red channel in the histogram.
   */
  static readonly RED: number;
  /**
   * A mask value to include the alpha channel in the histogram.
   */
  static readonly ALPHA: number;
  /**
   * Creates a new, empty histogram. The histogram will not be valid unit it
   * has measured one or more image samples. The histogram will measure the
   * red, green, and blue channels and ignore pixels with an alpha value of
   * zero.
   */
  constructor();
  /**
   * Returns `true` if pixels with an alpha of zero will not be included
   * in the histogram.
   */
  isZeroAlphaIgnored(): boolean;
  /**
   * Sets whether pixels with an alpha value of zero should be ignored.
   * Ignored pixels are not counted in the histogram statistics.
   */
  setZeroAlphaIgnored(p0: boolean): void;
  /**
   * Returns the channel mask for the histogram.
   */
  getChannelMask(): number;
  /**
   * Sets the channel mask for the histogram. The channel mask determines
   * which channels of the image will be included in the histogram count. For
   * a given pixel, the level measured by the histogram will be the mean of
   * the channels included by the mask. The mask value is a bitwise-or of some
   * combination of `#RED`, `#GREEN`, `#BLUE`, and
   * `#ALPHA`. At least one channel must be specified by the mask.
   */
  setChannelMask(p0: number): void;
  /**
   * Measures the samples in an image and incorporates them into the histogram
   * statistics. All channels indicated by the `channelMask` will be
   * averaged together to determine the histogram bucket.
   */
  measure(p0: JavaObject<"java.awt.image.BufferedImage">): void;
  /**
   * Measures the samples in an array of pixel data and incorporates them into
   * the histogram statistics. All channels indicated by the
   * `channelMask` will be averaged together to determine the histogram
   * bucket.
   */
  measure(p0: number[]): void;
  /**
   * Resets the histogram statistics.
   */
  reset(): void;
  /**
   * Returns the number of samples counted for the given level.
   */
  getCountForLevel(p0: number): number;
  /**
   * Returns the relative number of samples counted for the given level.
   */
  getRelativeCountForLevel(p0: number): number;
  /**
   * Returns the maximum count for any level.
   */
  getMaximumCount(): number;
  /**
   * Returns the total number of samples that have been measured.
   */
  getSampleCount(): number;
  /**
   * A utility method that creates an image of the histogram for an image,
   * averaging the red, green, and blue channels together.
   */
  static createHistogramImage(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * A utility method that creates an image of the histogram for an image,
   * showing separate red, green, and blue channels.
   */
  static createRGBHistogramImage(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_ca_cgjennings_graphics_Histogram = Histogram;

/**
 * Gathers basic statistics about an image, including the minimum, maximum, and
 * mean of each channel.
 */
declare class ImageStatistics {
  /**
   * Creates a new instance. Call `#analyze` to fill in the statistic
   * fields.
   */
  constructor();
  /**
   * Creates a new instance and fills in the statistic fields from the
   * specified image.
   */
  constructor(p0: JavaObject<"java.awt.image.BufferedImage">);
  alphaMin: number;
  alphaMax: number;
  alphaMean: number;
  redMin: number;
  redMax: number;
  redMean: number;
  greenMin: number;
  greenMax: number;
  greenMean: number;
  blueMin: number;
  blueMax: number;
  blueMean: number;
  greyMin: number;
  greyMax: number;
  greyMean: number;
  /**
   * Analyzes the image, filling in the statistic fields with the results.
   */
  analyze(p0: JavaObject<"java.awt.image.BufferedImage">): void;
}
declare type JavaType_ca_cgjennings_graphics_ImageStatistics = ImageStatistics;

/**
 * Utility methods for creating and converting images, icons, and other
 * graphics. The functionality includes: creating and converting images in
 * certain common formats (particularly the integer (A)RGB formats that the
 * filters in the graphics filters package are optimized for), converting icons
 * to images, adjusting the size of icons, and applying common filter effects to
 * icon images, creating custom `Cursor`s, applying common filters to
 * images, copying images, and adjusting the margins of images (padding,
 * trimming, centreing), computing the ideal scale for an image to fit it within
 * or over a given area, and resampling (resizing) images at high quality.
 */
declare class ImageUtilities {
  /**
   * Creates a new image the same size as `im` which is in either
   * <tt>TYPE_INT_RGB</tt> or <tt>TYPE_INT_ARGB</tt> format depending on
   * whether
   * <tt>im</tt> is opaque.
   */
  static createCompatibleIntRGBFormat(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Creates a new image with the specified size which is in either
   * <tt>TYPE_INT_RGB</tt> or <tt>TYPE_INT_ARGB</tt> format depending on
   * whether
   * <tt>im</tt> is opaque.
   */
  static createCompatibleIntRGBFormat(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Creates a new image the same size as `im` which is in
   * <tt>TYPE_INT_ARGB</tt> format.
   */
  static createCompatibleIntARGBFormat(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * If <tt>im</tt> is not in an integer (A)RGB format, returns a new,
   * equivalent image in an integer RGB format. If <tt>im</tt> is already in
   * an integer RGB format, returns the original image.
   */
  static ensureIntRGBFormat(p0: JavaObject<"java.awt.Image">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a version of an image that includes an alpha channel. If the
   * source image has an alpha channel, it is returned. Otherwise, a copy is
   * returned.
   */
  static ensureImageHasAlphaChannel(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * If <tt>im</tt> does not use the specified pixel format, an equivalent
   * image in that format is returned. If <tt>im</tt> is already in the
   * specified format, it is returned unchanged.
   */
  static ensureImageHasType(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a version of an image that is in an integer (A)RGB format. If the
   * source includes an alpha channel, the returned image will use a
   * premultiplied image type.
   */
  static ensurePremultipliedFormat(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Defines a new custom cursor for use with the default `Toolkit`,
   * based on the specified image.
   */
  static createCustomCursor(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number): JavaObject<"java.awt.Cursor">;
  /**
   * Defines a new custom cursor for use with a `Toolkit`, based on the
   * specified image.
   */
  static createCustomCursor(p0: JavaObject<"java.awt.Toolkit">, p1: JavaObject<"java.awt.image.BufferedImage">, p2: number, p3: number, p4: string): JavaObject<"java.awt.Cursor">;
  /**
   * Returns a `BufferedImage` that is equivalent to a specified
   * `Image`. If the image is already a `BufferedImage`, it is
   * returned unmodified. Otherwise, a new `BufferedImage` will be
   * created and the contents of the image copied into it. If necessary, the
   * method will wait until the image has finished downloading.
   */
  static imageToBufferedImage(p0: JavaObject<"java.awt.Image">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Creates an icon from `image` that is constrained to `size` by
   * `size` pixels.
   * 
   * <p>
   * The returned icon is guaranteed to be a `ThemedIcon`.
   */
  static createIconForSize(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number): JavaObject<"javax.swing.Icon">;
  /**
   * Ensures that the supplied icon has the specified size. If the source icon
   * is `null`, `null` is returned. Otherwise, if the icon has the
   * correct dimensions it is returned. If not, but the icon is a
   * `ThemedIcon`, then a new icon is derived from it. Finally, if
   * no other case applies, an image of the icon will be converted into an
   * icon of the requested size.
   */
  static ensureIconHasSize(p0: JavaObject<"javax.swing.Icon">, p1: number): JavaObject<"javax.swing.Icon">;
  /**
   * Returns the visual content of an icon as an image. If possible, the image
   * will be obtained directly from the icon instance without creating a new
   * image. Note that the size of the image may not match the size of the icon.
   */
  static iconToImage(p0: JavaObject<"javax.swing.Icon">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a disabled version of an icon.
   */
  static createDisabledIcon(p0: JavaObject<"javax.swing.Icon">): JavaObject<"javax.swing.Icon">;
  /**
   * Returns a disabled version of an image.
   */
  static createDisabledImage(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a ghosted version of an icon. Ghosted icons are similar to the
   * original icon, but with every other pixel made transparent in a
   * checkerboard pattern.
   */
  static createGhostedIcon(p0: JavaObject<"javax.swing.Icon">): JavaObject<"javax.swing.Icon">;
  /**
   * Returns a greyscale version of an icon.
   */
  static createDesaturatedIcon(p0: JavaObject<"javax.swing.Icon">): JavaObject<"javax.swing.Icon">;
  /**
   * Returns a greyscale version of an image.
   */
  static desaturate(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a copy of the source image with the colour values inverted.
   * (Black pixels become white, red pixels become cyan, and so on.)
   */
  static invert(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Resample an image by a scaling factor, at a high level of quality.
   */
  static resample(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number): JavaObject<"java.awt.image.BufferedImage">;
  static resample(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: boolean, p3: JavaObject<"java.lang.Object">, p4: JavaObject<"java.lang.Object">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Resample an image to a specified size, at a high level of quality.
   */
  static resample(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Resample an image. If `multipass` is `true`, then the method
   * <i>may</i> split the resampling into multiple passes in order to increase
   * the quality of the result. The quality of the interpolation is also
   * controlled by the hint values, which must be one of the
   * `RenderingHints.VALUE_INTERPOLATION_*` values, or else
   * `null`. (If a hint is `null`, a slow area-averaging algorithm
   * will be used.) The hints determine the type of interpolation used at each
   * stage; the final pass hint is always used exactly once (unless the image
   * is already the requested size). The intermediate hint is used for all
   * other passes, if any. The following table shows some suggested
   * combinations of values, in order from fastest/lowest quality to
   * slowest/highest quality:
   * <table>
   * <caption>Suggested resampling combinations</caption>
   * <tr><th>multipass<th>finalPassHint<th>intermediateHint</tr>
   * <tr><td>`false`<td>VALUE_INTERPOLATION_NEAREST_NEIGHBOUR<td>`null`
   * (ignored)</tr>
   * <tr><td>`true`
   * <td>VALUE_INTERPOLATION_BILINEAR<td>VALUE_INTERPOLATION_BILINEAR</tr>
   * <tr><td>`true`
   * <td>VALUE_INTERPOLATION_BILINEAR<td>VALUE_INTERPOLATION_BICUBIC</tr>
   * <tr><td>`true`
   * <td>VALUE_INTERPOLATION_BICUBIC<td>VALUE_INTERPOLATION_BICUBIC</tr>
   * </table>
   */
  static resample(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number, p3: boolean, p4: JavaObject<"java.lang.Object">, p5: JavaObject<"java.lang.Object">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns the largest scaling factor that, when multiplied by the given
   * image size, ensures that the image will match the ideal size in at least
   * one dimension. The image will either match the ideal size in the other
   * dimension, or else be larger than the other ideal dimension. If the image
   * is opaque, the result is the scaling factor needed to obtain the smallest
   * image with the same aspect ratio that would completely cover the ideal
   * image area.
   */
  static idealCoveringScaleForImage(p0: number, p1: number, p2: number, p3: number): number;
  /**
   * Returns the largest scaling factor that, when multiplied by the given
   * image size, ensures that the image will match the ideal size in at least
   * one dimension. The image will either match the ideal size in the other
   * dimension, or else be larger than the other ideal dimension. If the image
   * is opaque, the result is the scaling factor to obtain the smallest image
   * with the same aspect ratio that would completely cover the ideal image
   * area.
   */
  static idealCoveringScaleForImage(p0: number, p1: number, p2: number, p3: number): number;
  /**
   * Returns the largest scaling factor that, when multiplied by the given
   * image size, ensures that the image will match the ideal size in at least
   * one dimension. The image will either match the ideal size in the other
   * dimension, or else be larger than the other ideal dimension. If the image
   * is opaque, the result is the scaling factor to obtain the smallest image
   * with the same aspect ratio that would completely cover the ideal image
   * area.
   */
  static idealCoveringScaleForImage(p0: number, p1: number, p2: number, p3: number): number;
  /**
   * Returns the smallest scaling factor that, when multiplied by the given
   * image size, ensures that the image will match the ideal size in at least
   * one dimension and will not be larger than the ideal size in the other
   * dimension.
   */
  static idealBoundingScaleForImage(p0: number, p1: number, p2: number, p3: number): number;
  /**
   * Returns the smallest scaling factor that, when multiplied by the given
   * image size, ensures that the image will match the ideal size in at least
   * one dimension and will not be larger than the ideal size in the other
   * dimension.
   */
  static idealBoundingScaleForImage(p0: number, p1: number, p2: number, p3: number): number;
  /**
   * Returns the smallest scaling factor that, when multiplied by the given
   * image size, ensures that the image will match the ideal size in at least
   * one dimension and will not be larger than the ideal size in the other
   * dimension. The result is the largest image that fits within the ideal
   * image dimensions without exceeding them, even though there may be extra
   * space around the image on one dimension.
   */
  static idealBoundingScaleForImage(p0: number, p1: number, p2: number, p3: number): number;
  /**
   * Returns a copy of the image.
   */
  static copy(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns an image that centres a source image over a new image of a given
   * size.
   */
  static center(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns an image that is identical to a source image except that it is
   * padded by blank pixels around the outside. The returned image is always
   * of type `TYPE_INT_ARGB`. Margins can be negative, in which case
   * rows or columns are removed from the outside of the image. If the margins
   * are such that the width or height becomes less than 1, a blank 1 by 1
   * pixel image is returned. If the margin is 0 on all sides and the image
   * type is suitable, the source image is returned.
   */
  static pad(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number, p3: number, p4: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Create a trimmed version of the source image that excludes fully
   * transparent (alpha=0) rows and columns around the image's edges. If there
   * are no such rows or columns, returns the original image. If the entire
   * image is fully transparent, returns a 1x1 transparent image.
   */
  static trim(p0: JavaObject<"java.awt.image.BufferedImage">): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a mirrored version of the source image. If neither parameter is
   * `true`, the original image is returned. Otherwise, a copy is
   * returned that is flipped horizontally and/or vertically.
   */
  static flip(p0: JavaObject<"java.awt.image.BufferedImage">, p1: boolean, p2: boolean): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Draws a series of images overtop of each other. The images are drawn in
   * the reverse order of the parameters; that is, the first parameter will be
   * drawn overtop of the second, the second over the third and so forth. The
   * images will be drawn directly onto the last image in the list. If this is
   * `null`, a new image will be created with a width and height equal
   * to the maximum width and maximum height of all of the other images. The
   * last image in the last (possibly newly created if it was `null`) is
   * returned from the method.
   */
  static merge(...p0: JavaObject<"java.awt.image.BufferedImage">[]): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Return a version of this image with an overall transparency change.
   * Pixels with an opacity of 1 (that is, 100%) in the source image will have
   * the specified opacity in the destination image; other pixels with have a
   * new opacity equal to their current opacity times the specified value. For
   * example, if the specified opacity is 0.5, and the source pixel has
   * opacity 0.5, its opacity in the output image will be 0.25.
   */
  static alphaComposite(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns `true` if every pixel in this image is fully opaque. If the
   * image has no alpha channel, then `true` is returned immediately.
   * Otherwise, the image is checked pixel-by-pixel.
   */
  static isOpaque(p0: JavaObject<"java.awt.image.BufferedImage">): boolean;
  /**
   * Waits for an image to load.
   * Generic `Image` instances, such as those obtained from the
   * `Toolkit` are designed to load in
   * the background. As a result, certain methods may return wrong or
   * temporary values. This method ensures that a target image is fully
   * loaded (or failed to load) before returning.
   * Note that `BufferedImage`s never load in the background.
   * If passed a `BufferedImage` this method returns immediately.
   */
  static waitForImage(p0: JavaObject<"java.awt.Image">): JavaObject<"java.awt.Image">;
}
declare type JavaType_ca_cgjennings_graphics_ImageUtilities = ImageUtilities;

/**
 * An image loaded from a resource URL that can support multiple resolutions.
 * Multiple source images may be provided using the familiar @Nx notation, and
 * the best version for the drawing context will be used automatically. For
 * example, you could provide resource files named `reload.png`,
 * `reload@2x.png`, and `reload@3x.png`, and when drawn to a
 * graphics context the most appropriate version will be selected automatically.
 * Missing images will be filled in by scaling from an image that is available.
 * The following "@Nx" values are currently supported: "@1.25x", "@1.5x",
 * "@1.75x", "@2x", "@2.25x", "@2.5x", "@3x", "@3.5x", "@4x", "@8x", "@16x"
 */
declare class MultiResolutionImageResource {
  constructor(p0: string);
  /**
   * Returns the resource path used to create this image.
   */
  getResource(): string;
  /**
   * Sets whether the image should assume that the image will be requested at
   * certain fixed scales repeatedly. This default is to assume that this is
   * true. For example, this assumption is true when the image will be painted
   * to a UI that is being scaled on a high DPI display, since the image will
   * be requested repeatedly at the fixed DPI scaling factor.
   * 
   * <p>
   * When a scale is requested for which no "@Nx" variant exists, an
   * alternative image that does exist will be chosen instead. When this
   * property is true, the alternative image will be scaled to the exact size
   * that the variant image would be <em>if it existed</em>, and this
   * pre-scaled image may be retained to speed up future requests for the same
   * image. Setting this to false may reduce the memory footprint of this
   * instance at the possible cost of slower and/or lower quality results when
   * rendering the image.
   */
  setFixedScaleAssumed(p0: boolean): void;
  isFixedScaleAssumed(): boolean;
  getBaseImage(): JavaObject<"java.awt.image.BufferedImage">;
  getResolutionVariant(p0: number, p1: number): JavaObject<"java.awt.image.BufferedImage">;
  getResolutionVariants(): JavaObject<"java.util.List">;
  /**
   * Returns a string description of this image, for debugging purposes.
   */
  toString(): string;
}
declare type JavaType_ca_cgjennings_graphics_MultiResolutionImageResource = MultiResolutionImageResource;

/**
 * A graphics context that selectively renders different classes of content for
 * speed or prototyping purposes. For example, it could be set to draw only text
 * to save the ink that would be spent printing background graphics.
 */
declare class PrototypingGraphics2D {
  /**
   * Creates a new prototyping graphics context with default options: text and
   * shapes are drawn, but images are not.
   */
  constructor(p0: JavaObject<"java.awt.Graphics2D">);
  /**
   * Creates a new prototyping graphics context that selectively renders the
   * specified elements.
   */
  constructor(p0: JavaObject<"java.awt.Graphics2D">, p1: boolean, p2: boolean, p3: boolean, p4: boolean, p5: boolean);
  /**
   * Returns the graphics instance that this wraps. This can be used to ensure
   * that some content is always rendered.
   */
  getUnrestrictedGraphics(): JavaObject<"java.awt.Graphics2D">;
  drawImage(p0: JavaObject<"java.awt.Image">, p1: JavaObject<"java.awt.geom.AffineTransform">, p2: JavaObject<"java.awt.image.ImageObserver">): boolean;
  drawImage(p0: JavaObject<"java.awt.Image">, p1: number, p2: number, p3: JavaObject<"java.awt.image.ImageObserver">): boolean;
  drawImage(p0: JavaObject<"java.awt.Image">, p1: number, p2: number, p3: number, p4: number, p5: JavaObject<"java.awt.image.ImageObserver">): boolean;
  drawImage(p0: JavaObject<"java.awt.Image">, p1: number, p2: number, p3: JavaObject<"java.awt.Color">, p4: JavaObject<"java.awt.image.ImageObserver">): boolean;
  drawImage(p0: JavaObject<"java.awt.Image">, p1: number, p2: number, p3: number, p4: number, p5: JavaObject<"java.awt.Color">, p6: JavaObject<"java.awt.image.ImageObserver">): boolean;
  drawImage(p0: JavaObject<"java.awt.Image">, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: number, p9: JavaObject<"java.awt.image.ImageObserver">): boolean;
  drawImage(p0: JavaObject<"java.awt.Image">, p1: number, p2: number, p3: number, p4: number, p5: number, p6: number, p7: number, p8: number, p9: JavaObject<"java.awt.Color">, p10: JavaObject<"java.awt.image.ImageObserver">): boolean;
  drawImage(p0: JavaObject<"java.awt.image.BufferedImage">, p1: JavaObject<"java.awt.image.BufferedImageOp">, p2: number, p3: number): void;
  drawRenderedImage(p0: JavaObject<"java.awt.image.RenderedImage">, p1: JavaObject<"java.awt.geom.AffineTransform">): void;
  drawRenderableImage(p0: JavaObject<"java.awt.image.renderable.RenderableImage">, p1: JavaObject<"java.awt.geom.AffineTransform">): void;
  drawString(p0: string, p1: number, p2: number): void;
  drawString(p0: string, p1: number, p2: number): void;
  drawString(p0: JavaObject<"java.text.AttributedCharacterIterator">, p1: number, p2: number): void;
  drawString(p0: JavaObject<"java.text.AttributedCharacterIterator">, p1: number, p2: number): void;
  drawBytes(p0: number[], p1: number, p2: number, p3: number, p4: number): void;
  drawChars(p0: number[], p1: number, p2: number, p3: number, p4: number): void;
  drawGlyphVector(p0: JavaObject<"java.awt.font.GlyphVector">, p1: number, p2: number): void;
  draw(p0: JavaObject<"java.awt.Shape">): void;
  fill(p0: JavaObject<"java.awt.Shape">): void;
  drawLine(p0: number, p1: number, p2: number, p3: number): void;
  drawRect(p0: number, p1: number, p2: number, p3: number): void;
  fillRect(p0: number, p1: number, p2: number, p3: number): void;
  clearRect(p0: number, p1: number, p2: number, p3: number): void;
  drawRoundRect(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
  fillRoundRect(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
  drawOval(p0: number, p1: number, p2: number, p3: number): void;
  fillOval(p0: number, p1: number, p2: number, p3: number): void;
  drawArc(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
  fillArc(p0: number, p1: number, p2: number, p3: number, p4: number, p5: number): void;
  drawPolyline(p0: number[], p1: number[], p2: number): void;
  fillPolygon(p0: JavaObject<"java.awt.Polygon">): void;
  drawPolygon(p0: JavaObject<"java.awt.Polygon">): void;
  drawPolygon(p0: number[], p1: number[], p2: number): void;
  fillPolygon(p0: number[], p1: number[], p2: number): void;
  toString(): string;
}
declare type JavaType_ca_cgjennings_graphics_PrototypingGraphics2D = PrototypingGraphics2D;

