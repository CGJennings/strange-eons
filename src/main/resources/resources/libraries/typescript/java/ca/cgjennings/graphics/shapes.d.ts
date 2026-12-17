// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * An abstract base class for creating vector images. Described algorithmically,
 * pure vector images can be scaled to arbitrary sizes without losing definition
 * and becoming blocky as bitmap images do.
 * 
 * <p>
 * Concrete subclasses must set the protected members `#tx`,
 * `#ty`, `#iw`, and `#ih` to appropriate values and implement
 * the `#render(java.awt.Graphics2D)` method.
 */
declare class AbstractVectorImage {
  /**
   * Returns the width of the image in an unspecified unit. Typically this
   * reflects the "natural" size of the image in the unit used by the
   * designer.
   */
  getWidth(): number;
  /**
   * Returns the height of the image in an unspecified unit. Typically this
   * reflects the "natural" size of the image in the unit used by the
   * designer.
   */
  getHeight(): number;
  /**
   * Paints the image at the specified location in the provided graphics
   * context.
   */
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: number, p2: number): void;
  /**
   * Paints the image at the specified location and size in the user
   * coordinates of the provided graphics context. If the `fitToSize`
   * parameter is `true`, then the aspect ratio of the vector image will
   * be maintained. If the aspect ratio of the vector image does not match the
   * specified width and height, then the vector image will be scaled to just
   * fit within the specified size, and centered over the drawing area.
   */
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: number, p2: number, p3: number, p4: number, p5: boolean): void;
  /**
   * Paints the image to cover the specified rectangle in the user coordinates
   * of the provided graphics context. If the `fitToSize` parameter is
   * `true`, then the aspect ratio of the vector image will be
   * maintained. If the aspect ratio of the vector image does not match the
   * specified width and height, then the vector image will be scaled to just
   * fit within the specified size, and centered over the drawing area.
   */
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"java.awt.geom.Rectangle2D">, p2: boolean): void;
  /**
   * Creates a bitmap image from the vector image at the specified resolution,
   * assuming that the image width and height are measured in points.
   */
  createRasterImage(p0: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Creates a bitmap image from the vector image with the specified width and
   * height (in pixels). If the `fitToSize` parameter is `true`,
   * then the aspect ratio of the vector image will be maintained. If the
   * aspect ratio of the vector image does not match the specified width and
   * height, then the vector image will be scaled to just fit within the
   * specified size, and centered over the drawing area.
   */
  createRasterImage(p0: number, p1: number, p2: boolean): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_ca_cgjennings_graphics_shapes_AbstractVectorImage = AbstractVectorImage;

/**
 * Utility methods for shapes and the paths that delineate them.
 */
declare class ShapeUtilities {
  /**
   * The default flatness for flattening path iterators; equal to 1.
   */
  static readonly DEFAULT_FLATNESS: number;
  /**
   * The default limit for flattening path iterators; equal to 10.
   */
  static readonly DEFAULT_LIMIT: number;
  /**
   * Measures the length of a shape's outline by flattening its path to a
   * sequence of line segments. Jumps caused by moving to another point
   * without creating a line or curve are not counted.
   */
  static pathLength(p0: JavaObject<"java.awt.Shape">): number;
  /**
   * Measures the length of a shape's outline by flattening its path to a
   * sequence of line segments. Jumps caused by moving to another point
   * without creating a line or curve are not counted.
   */
  static pathLength(p0: JavaObject<"java.awt.Shape">, p1: number): number;
  /**
   * Measures the length of a shape's outline by flattening its path to a
   * sequence of line segments. Jumps caused by moving to another point
   * without creating a line or curve are not counted.
   */
  static pathLength(p0: JavaObject<"java.awt.Shape">, p1: number, p2: number): number;
  /**
   * Returns a `Shape` that is the union of the two shape parameters:
   * all areas that are part of either shape will be in the returned shape.
   * Neither of original shapes will be modified.
   */
  static add(p0: JavaObject<"java.awt.Shape">, p1: JavaObject<"java.awt.Shape">): JavaObject<"java.awt.geom.Area">;
  /**
   * Returns a `Shape` that is the difference of the two shape
   * parameters: the result is the `lhs` shape with any parts that
   * overlap the `rhs` removed. Neither of original shapes will be
   * modified.
   */
  static subtract(p0: JavaObject<"java.awt.Shape">, p1: JavaObject<"java.awt.Shape">): JavaObject<"java.awt.geom.Area">;
  /**
   * Returns a `Shape` that is the intersection of the two shape
   * parameters: only areas that are part both shapes will be in the returned
   * shape. Neither of original shapes will be modified.
   */
  static intersect(p0: JavaObject<"java.awt.Shape">, p1: JavaObject<"java.awt.Shape">): JavaObject<"java.awt.geom.Area">;
  /**
   * Returns a `Shape` that is the exclusive or of the two shape
   * parameters: areas in one shape or the other will be included in the
   * returned shape, excluding areas that are present in both. This is
   * equivalent to `union(lhs,subtract(lhs,rhs))`. Neither of original
   * shapes will be modified.
   */
  static exclusiveOr(p0: JavaObject<"java.awt.Shape">, p1: JavaObject<"java.awt.Shape">): JavaObject<"java.awt.geom.Area">;
}
declare type JavaType_ca_cgjennings_graphics_shapes_ShapeUtilities = ShapeUtilities;

/**
 * A vector image that consists of a rectangular region within another vector
 * image.
 */
declare class SubregionVectorImage {
  /**
   * Creates a new vector image that consists of a rectangular subregion of a
   * source vector image.
   */
  constructor(p0: AbstractVectorImage, p1: number, p2: number, p3: number, p4: number);
  /**
   * Creates a new vector image that consists of a rectangular subregion of a
   * source vector image.
   */
  constructor(p0: AbstractVectorImage, p1: JavaObject<"java.awt.geom.Rectangle2D">);
  /**
   * Returns the source image that this image is a subregion of.
   */
  getSourceImage(): AbstractVectorImage;
}
declare type JavaType_ca_cgjennings_graphics_shapes_SubregionVectorImage = SubregionVectorImage;

/**
 * A vector image whose content is loaded from an SVG source file. Most SVG 1.1
 * files should be compatible; scripting and animation are not supported since
 * the `VectorImage` class represents a static image rather than a
 * dynamic, interactive object.
 * 
 * <p>
 * This class requires that the
 * SVG_IMAGE_SUPPORT core component be
 * installed, as that plug-in contains support code necessary to render the SVG
 * content. If that library is not installed, but the `SVGVectorImage`
 * constructor is called from the event dispatch thread (EDT), then the user
 * will be given the opportunity to immediately download and install the missing
 * component. If the user chooses not to, or if the constructor is called from a
 * thread other than the EDT, then a
 * MissingCoreComponentException
 * exception will be thrown from the constructor.
 */
declare class SVGVectorImage {
  /**
   * Creates a vector image from SVG content stored in a file.
   */
  constructor(p0: JavaObject<"java.io.File">);
  /**
   * Creates a vector image from SVG content stored at a URL.
   */
  constructor(p0: JavaObject<"java.net.URL">);
  /**
   * Returns `true` if the SVG core library is installed. Note that it
   * is not required to call this before attempting to create an SVG image. If
   * possible, the SVG core will be loaded on demand (see the class
   * description for details).
   */
  static isSupported(): boolean;
}
declare type JavaType_ca_cgjennings_graphics_shapes_SVGVectorImage = SVGVectorImage;

/**
 * An icon that is drawn from a `VectorImage`.
 */
declare class VectorIcon {
  constructor(p0: JavaObject<"java.net.URL">);
  constructor(p0: JavaObject<"java.net.URL">, p1: number, p2: number);
  constructor(p0: JavaObject<"java.net.URL">, p1: number, p2: number, p3: boolean);
  constructor(p0: VectorImage, p1: number, p2: number, p3: boolean);
  paintIcon(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"java.awt.Graphics">, p2: number, p3: number): void;
  /**
   * Returns the width of this icon. This is the width occupied by the icon in
   * an interface layout.
   */
  getIconWidth(): number;
  /**
   * Sets the width of this icon. This is the width occupied by the icon in an
   * interface layout.
   */
  setIconWidth(p0: number): void;
  /**
   * Returns the height of this icon. This is the height occupied by the icon
   * in an interface layout.
   */
  getIconHeight(): number;
  /**
   * Sets the height of this icon. This is the height occupied by the icon in
   * an interface layout.
   */
  setIconHeight(p0: number): void;
  /**
   * Returns `true` if the image's aspect ratio will be maintained by
   * fitting it within the icon width and height.
   */
  isImageFittingEnabled(): boolean;
  /**
   * Sets whether the image's aspect ratio will be maintained by fitting it
   * within the icon width and height.
   */
  setImageFittingEnabled(p0: boolean): void;
  /**
   * Returns the vector image painted by this icon.
   */
  getImage(): VectorImage;
  /**
   * Returns a new vector icon for the same image as this icon, but with a
   * different icon size. A new icon is always returned, even if the new size
   * is equal to this icon's size.
   */
  derive(p0: number, p1: number): VectorIcon;
  toString(): string;
}
declare type JavaType_ca_cgjennings_graphics_shapes_VectorIcon = VectorIcon;

/**
 * Interface implemented by classes that represent vector images. Described
 * algorithmically, pure vector images can be scaled to arbitrary sizes without
 * losing definition and becoming blocky as bitmap images do.
 */
declare interface VectorImage {
  /**
   * Returns the width of the image in an unspecified unit. Typically this
   * reflects the "natural" size of the image in the unit used by the
   * designer.
   */
  getWidth(): number;
  /**
   * Returns the height of the image in an unspecified unit. Typically this
   * reflects the "natural" size of the image in the unit used by the
   * designer.
   */
  getHeight(): number;
  /**
   * Paints the image at the specified location in the user coordinates of the
   * provided graphics context.
   */
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: number, p2: number): void;
  /**
   * Paints the image at the specified location and size in the user
   * coordinates of the provided graphics context. If the `fitToSize`
   * parameter is `true`, then the aspect ratio of the vector image will
   * be maintained. If the aspect ratio of the vector image does not match the
   * specified width and height, then the vector image will be scaled to just
   * fit within the specified size, and centered over the drawing area.
   */
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: number, p2: number, p3: number, p4: number, p5: boolean): void;
  /**
   * Paints the image to cover the specified rectangle in the user coordinates
   * of the provided graphics context. If the `fitToSize` parameter is
   * `true`, then the aspect ratio of the vector image will be
   * maintained. If the aspect ratio of the vector image does not match the
   * specified width and height, then the vector image will be scaled to just
   * fit within the specified size, and centered over the drawing area.
   */
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"java.awt.geom.Rectangle2D">, p2: boolean): void;
  /**
   * Creates a raster image from the vector image at the specified resolution,
   * assuming that the image width and height are measured in points.
   */
  createRasterImage(p0: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Creates a raster image from the vector image with the specified width and
   * height (in pixels). If the `fitToSize` parameter is `true`,
   * then the aspect ratio of the vector image will be maintained. If the
   * aspect ratio of the vector image does not match the specified width and
   * height, then the vector image will be scaled to just fit within the
   * specified size, and centered over the drawing area.
   */
  createRasterImage(p0: number, p1: number, p2: boolean): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_ca_cgjennings_graphics_shapes_VectorImage = VectorImage;

