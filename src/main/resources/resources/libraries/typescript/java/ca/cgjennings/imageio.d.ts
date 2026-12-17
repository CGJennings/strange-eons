// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * A panel that can be used to configure an `ImageWriteParam`'s
 * compression method, compression quality, and progressive scan options.
 */
declare class IIOWritePanel {
  /**
   * A property fired when the image write parameters change.
   */
  static readonly PARAMETERS_PROPERTY: string;
  /**
   * Creates a new panel for configuring image writing options. Options that
   * allow choosing a compression mode will be hidden.
   */
  constructor();
  /**
   * Creates a new panel for configuring image writing options.
   */
  constructor(p0: boolean);
  /**
   * Sets the write param instance to be edited by this panel.
   */
  setImageWriteParam(p0: JavaObject<"javax.imageio.ImageWriteParam">): void;
  /**
   * Returns the edited write param.
   */
  getImageWriteParam(): JavaObject<"javax.imageio.ImageWriteParam">;
  /**
   * If compression is supported and the quality can be modified, sets the
   * compression quality.
   */
  setCompressionQuality(p0: number): void;
  /**
   * Returns the current compression quality as a value from 0 to 1.
   */
  getCompressionQuality(): number;
  /**
   * If the progressive scan option can be modified, sets the progressive scan
   * option.
   */
  setProgressiveScanEnabled(p0: boolean): void;
  /**
   * Returns `true` if the progressive scan option is selected.
   */
  isProgressiveScanEnabled(): boolean;
  /**
   * If the compression option can be modified, sets the compression option.
   */
  setCompressionEnabled(p0: boolean): void;
  /**
   * Returns `true` if the compression option is selcted.
   */
  isCompressionScanEnabled(): boolean;
  /**
   * If multiple compression methods are supported, sets the compression
   * method. If the name is invalid, selects a default method.
   */
  setCompressionMethod(p0: string): void;
  /**
   * Returns the name of the selected compression method.
   */
  getCompressionMethod(): string;
  /**
   * Returns a (possible empty) array of the names of the available
   * compression methods.
   */
  getCompressionMethods(): string[];
  /**
   * Use this panel to configure the features of an image writer. The writers
   * `IOWriteParam` will replace the one currently being edited, if any.
   */
  configureWriter(p0: SimpleImageWriter): void;
  loadDefaults(p0: string): void;
  saveDefaults(p0: string): void;
}
declare type JavaType_ca_cgjennings_imageio_IIOWritePanel = IIOWritePanel;

/**
 * A layer in a multilayer image.
 */
declare class ImageLayer {
  constructor(p0: JavaObject<"java.awt.image.BufferedImage">);
  constructor(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number);
  constructor(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number, p3: number);
  constructor(p0: JavaObject<"java.awt.image.BufferedImage">, p1: number, p2: number, p3: number, p4: JavaObject<"ca.cgjennings.imageio.ImageLayer.BlendingMode">);
  getX(): number;
  getY(): number;
  getImage(): JavaObject<"java.awt.image.BufferedImage">;
  getAlpha(): number;
  setX(p0: number): void;
  setY(p0: number): void;
  setImage(p0: JavaObject<"java.awt.image.BufferedImage">): void;
  setAlpha(p0: number): void;
  getBlendMode(): JavaObject<"ca.cgjennings.imageio.ImageLayer.BlendingMode">;
  setBlendMode(p0: JavaObject<"ca.cgjennings.imageio.ImageLayer.BlendingMode">): void;
  getWidth(): number;
  getHeight(): number;
  getLocation(): JavaObject<"java.awt.Point">;
  setLocation(p0: JavaObject<"java.awt.Point">): void;
  getRectangle(): JavaObject<"java.awt.Rectangle">;
  getSize(): JavaObject<"java.awt.Dimension">;
  paint(p0: JavaObject<"java.awt.Graphics2D">): void;
  createStyledImage(): JavaObject<"java.awt.image.BufferedImage">;
  isVisible(): boolean;
  setVisible(p0: boolean): void;
}
declare type JavaType_ca_cgjennings_imageio_ImageLayer = ImageLayer;

/**
 * Minimal reader for PSD format image files. The individual layers are made
 * available as `ImageLayer` objects.
 */
declare class PSDImageReader {
  /**
   * Reads a PSD image from a file.
   */
  constructor(p0: JavaObject<"java.io.File">);
  /**
   * Returns the color mode used by the image file. This has no impact on the
   * format of decoded images returned by this class, which are always 8-bit
   * RGB.
   */
  getColorMode(): JavaObject<"ca.cgjennings.imageio.PSDImageReader.ColorMode">;
  /**
   * Returns the number of layers read from the image file.
   */
  getLayerCount(): number;
  /**
   * Returns the layer at the requested index. The layer's index also
   * indicates its Z-ordering in the layer stack. Higher indices are painted
   * overtop of lower indices.
   */
  getLayer(p0: number): ImageLayer;
  /**
   * Returns a composite image of all of the layers.
   */
  createComposite(): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_ca_cgjennings_imageio_PSDImageReader = PSDImageReader;

/**
 * A simple image writer writes images to output streams and files. It provides
 * a simplified mechanism for configuring basic format, compression, and
 * metadata options compared to the `imageio` library.
 * <p>
 * <b>Note:</b><br> it is important to `dispose()` of instances of this
 * class when finished with them, as many of the underlying image encoders
 * consume significant native resources.
 */
declare class SimpleImageWriter {
  /**
   * Format identifier for PNG images.
   */
  static readonly FORMAT_PNG: string;
  /**
   * Format identifier for JPEG images.
   */
  static readonly FORMAT_JPEG: string;
  /**
   * Format identifier for JPEG2000 part 1 images.
   */
  static readonly FORMAT_JPEG2000: string;
  /**
   * Format identifier for GIF89a images.
   */
  static readonly FORMAT_GIF: string;
  /**
   * Format identifier for BMP images.
   */
  static readonly FORMAT_BMP: string;
  /**
   * Creates an image writer for the PNG format using the default locale.
   */
  constructor();
  /**
   * Creates an image writer for the requested format using the default
   * locale.
   */
  constructor(p0: string);
  /**
   * Create a `SimpleImageWriter` that will produce images in the format
   * specified by `fileFormat`. The `fileFormat` parameter must
   * either be the name or file extension of a format registered with the
   * `imageio` library.
   */
  constructor(p0: string, p1: JavaObject<"java.util.Locale">);
  /**
   * Get the name of the file format this instance will write files in.
   */
  getFormat(): string;
  /**
   * Returns `true` if the file format for this writer supports
   * transparency or not.
   */
  isTransparencySupported(): boolean;
  /**
   * Returns `true` if one or more compression methods are supported.
   */
  isCompressionSupported(): boolean;
  /**
   * Returns `true` if disabling compression has any effect.
   */
  isCompressionOptional(): boolean;
  /**
   * Sets whether compression is enabled. If the compression setting cannot be
   * changed, this will have no effect.
   */
  setCompressionEnabled(p0: boolean): void;
  /**
   * Returns `true` if compression is enabled.
   */
  isCompressionEnabled(): boolean;
  /**
   * Returns an array of the supported compression methods. Most formats
   * support at most one compression method.
   */
  getCompressionTypes(): string[];
  /**
   * Sets the compression type to use. If the type is `null`, a default
   * type is selected. Otherwise, the type must be one of the types specified
   * by `#getCompressionTypes()`. Changing the compression type may
   * alter the quality descriptions and values.
   */
  setCompressionType(p0: string): void;
  /**
   * Return an array of locale-dependent descriptions of the available
   * compression quality settings. This method may return `null`, and
   * must return `null` if `#getCompressionValues()` does.
   */
  getCompressionQualityDescriptions(): string[];
  /**
   * Return an array of quality values indicating the ranges of compression
   * qualities covered by the strings returned by
   * `#getCompressionValues()`. The quality setting
   * `getCompressionQualities()[i]` covers all compression settings from
   * `getCompressionValues()[i]`, inclusive, to
   * `getCompressionValues()[i+1]`, exclusive. The only exception is for
   * `i == getCompressionQualities().length - 1`, which includes the
   * final value in the range.
   */
  getCompressionValues(): number[];
  /**
   * Return `true` if the format's compression method is lossless. A
   * lossless format does not degrade in quality when written.
   */
  isLossless(): boolean;
  /**
   * Set image compression according to one of the strings returned by
   * `#getCompressionQualityDescriptions()`. The compression level will
   * be set to the midpoint of the the `description`'s value range.
   */
  setCompressionQuality(p0: string): void;
  /**
   * Control the compression quality during image writing. If `quality`
   * is between 0 and 1 (inclusive), then a relative quality is requested,
   * with a value of 0 emphasizing maximum compression and a value of 1
   * requesting maximum image quality. (If the format is lossless, then image
   * quality is not affected.) If `quality` is less than 0, then a
   * default compression level will be selected.
   */
  setCompressionQuality(p0: number): void;
  /**
   * Returns the current compression quality.
   */
  getCompressionQuality(): number;
  /**
   * Sets whether the writer should use progressive encoding, if possible.
   * Progressive scan images can be displayed in multiple passes of increasing
   * quality.
   */
  setProgressiveScan(p0: boolean): void;
  /**
   * Returns `true` if progressive encoding is enabled.
   */
  isProgressiveScan(): boolean;
  /**
   * Returns `true` if the progressive scan setting can be changed. Some
   * formats do not support progressive scans, while other formats support it
   * inherently.
   */
  isProgressiveScanConfigurable(): boolean;
  /**
   * Set the pixels-per-inch resolution that will be written with the file's
   * metadata, if possible. The default resolution is 72 pixels per inch.
   */
  setPixelsPerInch(p0: number): void;
  /**
   * Return the resolution to be written with images, in pixels per inch.
   */
  getPixelsPerInch(): number;
  /**
   * Set image resolution that will be written with the file's metadata, if
   * possible. The resolution is specified in pixels per millimetre. As a
   * convenience, `#setPixelsPerInch(float)` is also provided.
   * <p>
   * The default resolution is 72 pixels per inch (approximately 2.8 pixels
   * per mm). Images written with the writer will specify a horizontal and
   * vertical resolution as close to this value as the file format allows.
   */
  setPixelsPerMillimetre(p0: number): void;
  /**
   * Return the resolution to be written with images, in pixels per mm. As a
   * convenience, `#getPixelsPerInch()` is also provided. Images written
   * with the writer will specify a horizontal and vertical resolution as
   * close to this value as the file format allows.
   */
  getPixelsPerMillimetre(): number;
  /**
   * Set the comment text that will be written along with files created by
   * this writer. If `comment` is `null`, the current comment is
   * cleared. The comment will be assumed to be written in the language
   * specified by this writer's locale.
   */
  setComment(p0: string): void;
  /**
   * Set the comment text that will be written along with files created by
   * this writer. If `comment` is `null`, the current comment (if
   * any) is cleared.
   */
  setComment(p0: string, p1: JavaObject<"java.util.Locale">): void;
  /**
   * Return the comment to be embedded in files written by this writer, if
   * possible. If no comment has been set, returns `null`.
   */
  getComment(): string;
  /**
   * Returns `true` if comment and resolution metadata will be written
   * to output files. Metadata writing may not be supported for all file
   * types.
   */
  isMetadataEnabled(): boolean;
  /**
   * Sets whether comment and resolution metadata should be written to output
   * files, if supported by the writer and image format.
   */
  setMetadataEnabled(p0: boolean): void;
  /**
   * Writes the image `im` to a file, creating the intermediate stream
   * and closing it on completion. If the file exists, it will be overwritten.
   */
  write(p0: JavaObject<"java.awt.Image">, p1: JavaObject<"java.io.File">): void;
  /**
   * Writes the image `im` to an output stream. The stream is left open
   * after writing.
   */
  write(p0: JavaObject<"java.awt.Image">, p1: JavaObject<"java.io.OutputStream">): void;
  /**
   * Causes resources used by this writer to be released, including native
   * resources. The result of calling any method of this writer after calling
   * `dispose()` is undefined (although the typical result would be a
   * `NullPointerException`).
   */
  dispose(): void;
  toString(): string;
  /**
   * Sets an internal encoding hint. These hints are typically used to work
   * around bugs with specific image format encoders.
   */
  setEncodingHint(p0: JavaObject<"java.lang.Object">, p1: JavaObject<"java.lang.Object">): void;
  /**
   * Registers a new image format supported for use with
   * `SimpleImageWriter`.
   */
  static registerImageFormat(p0: WritableImageFormat): void;
  /**
   * Unregisters a previously registered image format.
   */
  static unregisterImageFormat(p0: WritableImageFormat): void;
  /**
   * Returns an array of registered image formats.
   */
  static getImageFormats(): WritableImageFormat[];
}
declare type JavaType_ca_cgjennings_imageio_SimpleImageWriter = SimpleImageWriter;

/**
 * This interface describes an image format that can be used to write an image
 * to a file.
 */
declare interface WritableImageFormat {
  /**
   * Returns a short name for the format, similar to what might be found in a
   * file chooser, e.g., JPEG (*.jpg).
   */
  getName(): string;
  /**
   * A full name for the format. May be `null`.
   */
  getFullName(): string;
  /**
   * A description of the trade-offs of using the format. May be `null`.
   */
  getDescription(): string;
  /**
   * Returns the file extension for the format, e.g., jpg.
   */
  getExtension(): string;
  /**
   * Creates a simple image writer that can be used to write images in this
   * format. The image writer must be `dispose()`d of after use.
   */
  createImageWriter(): SimpleImageWriter;
}
declare type JavaType_ca_cgjennings_imageio_WritableImageFormat = WritableImageFormat;

