// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * A stroke that draws text along the stroked path, rotating the individual
 * glyphs to follow the shape of the curve.
 */
declare class TextStroke {
  /**
   * Creates a text stroke for the given text and font that will fit the text
   * to fill the entire path and use default `flatness` and
   * `limit` parameters.
   */
  constructor(p0: string, p1: JavaObject<"java.awt.Font">);
  /**
   * Creates a text stroke for the given text, font, and fitting style and use
   * default `flatness` and `limit` parameters.
   */
  constructor(p0: string, p1: JavaObject<"java.awt.Font">, p2: JavaObject<"ca.cgjennings.graphics.strokes.TextStroke.Style">);
  /**
   * Creates a text stroke for the given text and font that will fit the text
   * to fill the entire path and use default `flatness` and
   * `limit` parameters.
   */
  constructor(p0: string, p1: JavaObject<"java.awt.Font">, p2: JavaObject<"ca.cgjennings.graphics.strokes.TextStroke.Style">, p3: number, p4: number);
  /**
   * Sets whether the text will protrude out of the shape (the default) or
   * into it. When drawing text along the path, the rotation of each glyph is
   * determined by finding the right angle vector to a tangent to the curve
   * along the portion of the curve covered by the glyph. There are two such
   * right vectors: one points from the curve towards the <i>outside</i> of
   * the shape, and one points from the curve towards the <i>inside</i> of the
   * shape. When this is set to `true`, the inside vector will be
   * selected and the order in which the glyphs are drawn will be reversed.
   */
  setInsideOut(p0: boolean): void;
  /**
   * Returns `true` if the text is drawn inside-out, that is, if the
   * direction that the glyphs protrude from the path is flipped.
   */
  isInsideOut(): boolean;
  /**
   * Sets the text that will be drawn along stroked paths.
   */
  setText(p0: string): void;
  /**
   * Returns the text that will be drawn along stroked paths.
   */
  getText(): string;
  /**
   * Sets the bidi orientation of the text. Set to `true` for
   * left-to-right languages (e.g., English) and `false` for
   * right-to-left languages (e.g., Arabic). The default is `true`.
   */
  setLeftToRight(p0: boolean): void;
  /**
   * Returns `true` if the text is treated as a left-to-right language.
   */
  isLeftToRight(): boolean;
  /**
   * Sets the font used that the stroke draws text with.
   */
  setFont(p0: JavaObject<"java.awt.Font">): void;
  /**
   * Returns the font used to draw text.
   */
  getFont(): JavaObject<"java.awt.Font">;
  createStrokedShape(p0: JavaObject<"java.awt.Shape">): JavaObject<"java.awt.Shape">;
  /**
   * Returns the point at which the last call to
   * `#createStrokedShape(java.awt.Shape)` last drew a glyph.
   */
  getEndPoint(): JavaObject<"java.awt.geom.Point2D.Double">;
  /**
   * Returns the width of the current text, if it was rendered in a straight
   * line.
   */
  textWidth(): number;
}
declare type JavaType_ca_cgjennings_graphics_strokes_TextStroke = TextStroke;

