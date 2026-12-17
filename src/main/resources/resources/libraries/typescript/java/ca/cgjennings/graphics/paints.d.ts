// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * Paints shapes with a pattern of checkered boxes in two colours.
 */
declare class CheckeredPaint {
  constructor();
  constructor(p0: number);
  constructor(p0: JavaObject<"java.awt.Color">, p1: JavaObject<"java.awt.Color">);
  constructor(p0: number, p1: JavaObject<"java.awt.Color">, p2: JavaObject<"java.awt.Color">);
  createContext(p0: JavaObject<"java.awt.image.ColorModel">, p1: JavaObject<"java.awt.Rectangle">, p2: JavaObject<"java.awt.geom.Rectangle2D">, p3: JavaObject<"java.awt.geom.AffineTransform">, p4: JavaObject<"java.awt.RenderingHints">): JavaObject<"java.awt.PaintContext">;
  getTransparency(): number;
  getBoxSize(): number;
  getColor1(): JavaObject<"java.awt.Color">;
  getColor2(): JavaObject<"java.awt.Color">;
}
declare type JavaType_ca_cgjennings_graphics_paints_CheckeredPaint = CheckeredPaint;

