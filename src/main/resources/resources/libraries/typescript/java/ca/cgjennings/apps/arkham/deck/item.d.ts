// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * An abstract base class for items that can be turned and flipped.
 */
declare class AbstractFlippableItem {
  constructor();
  setOrientation(p0: number): void;
  getOrientation(): number;
  turnLeft(): void;
  turnRight(): void;
  flip(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_AbstractFlippableItem = AbstractFlippableItem;

/**
 * A base implementation of a non-resizeable, non-flippable page item.
 */
declare class AbstractItem {
  constructor();
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"ca.cgjennings.apps.arkham.sheet.RenderTarget">, p2: number): void;
  prepareToPaint(p0: JavaObject<"ca.cgjennings.apps.arkham.sheet.RenderTarget">, p1: number): void;
  getWidth(): number;
  getHeight(): number;
  setPage(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.Page">): void;
  getPage(): JavaObject<"ca.cgjennings.apps.arkham.deck.Page">;
  getRectangle(): JavaObject<"java.awt.geom.Rectangle2D.Double">;
  getOutline(): JavaObject<"java.awt.Shape">;
  hitTest(p0: JavaObject<"java.awt.geom.Point2D">): boolean;
  /**
   * Inherits the contract of the overridden method.
   * <p>
   * Concrete subclasses should create an array of handles on demand and cache
   * them in the `dragHandles` field in order to ensure that handles are
   * not shared between copies of the item. Example:
   */
  getDragHandles(): DragHandle[];
  getSnapClass(): JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem.SnapClass">;
  setSnapClass(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem.SnapClass">): void;
  getClassesSnappedTo(): JavaObject<"java.util.EnumSet">;
  setClassesSnappedTo(p0: JavaObject<"java.util.EnumSet">): void;
  getSnapTarget(): JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem.SnapTarget">;
  setSnapTarget(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem.SnapTarget">): void;
  getThumbnailIcon(): JavaObject<"javax.swing.Icon">;
  getX(): number;
  getY(): number;
  setX(p0: number): void;
  setY(p0: number): void;
  setLocation(p0: number, p1: number): void;
  setLocation(p0: JavaObject<"java.awt.geom.Point2D">): void;
  getLocation(): JavaObject<"java.awt.geom.Point2D">;
  isSelectionLocked(): boolean;
  setSelectionLocked(p0: boolean): void;
  getFoldMarks(): number[];
  isBleedMarginMarked(): boolean;
  getBleedMargin(): number;
  getOrientation(): number;
  isHorizontal(): boolean;
  isVertical(): boolean;
  isMirrored(): boolean;
  isTurned0DegreesFrom(p0: PageItem): boolean;
  isTurned180DegreesFrom(p0: PageItem): boolean;
  isTurned90DegreesFrom(p0: PageItem): boolean;
  getGroup(): Group;
  setGroup(p0: Group): void;
  hasExteriorHandles(): boolean;
  customizePopupMenu(p0: JavaObject<"javax.swing.JPopupMenu">, p1: PageItem[], p2: boolean): void;
  clone(): PageItem;
  putClientProperty(p0: string, p1: string): void;
  getClientProperty(p0: string): string;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_AbstractItem = AbstractItem;

/**
 * An item whose visual representation is generated from a bitmap. The bitmap
 * may or may not be re-rendered to suit the resolution. To create an rendered
 * item subclass, you must override
 * `#renderImage(ca.cgjennings.apps.arkham.sheet.RenderTarget, double)` to
 * provide an appropriate image when required. If a change to the item state
 * requires that the image be re-rendered, you must call
 * `#clearCachedImages()` and then `#itemChanged()` so that the
 * image will be updated on the next paint. (For example, an item that displays
 * an image from a file would call this if the user selected a new file.)
 * 
 * <p>
 * By default, rendered items will transparently use a MIP map technique to
 * cache results for different zoom levels in a page view. The MIP map cache
 * works by rendering the image at a high resolution and then creating scaled
 * versions (that is, scaling down the initial high resolution rendering rather
 * than re-rendering the image for each resolution). The pre-scaled images
 * improve image quality and drawing performance at common view scales. You can
 * disable this cache (see `#setMipMapCacheEnabled(boolean)`), but be
 * aware that you will then be asked to re-render the image every time the view
 * scale changes unless you implement your own caching method.
 */
declare class AbstractRenderedItem {
  /**
   * Creates a new rendered item.
   */
  constructor();
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"ca.cgjennings.apps.arkham.sheet.RenderTarget">, p2: number): void;
  prepareToPaint(p0: JavaObject<"ca.cgjennings.apps.arkham.sheet.RenderTarget">, p1: number): void;
  /**
   * Return the width of this item. The result is corrected for the item's
   * current orientation. Subclasses should override `#getUprightWidth`
   * to provide the item's width in its upright orientation.
   */
  getWidth(): number;
  /**
   * Return the height of this item. The result is corrected for the item's
   * current orientation. Subclasses should override `#getUprightWidth`
   * to provide the item's hright in its upright orientation.
   */
  getHeight(): number;
  getThumbnailIcon(): JavaObject<"javax.swing.Icon">;
  /**
   * Clear any cached image data held by this object. The base class clears
   * any cached oriented results and the MIP map cache (if enabled).
   * Subclasses should override this (calling `super.clearCachedImages`)
   * if the `#renderImage` implementation caches results.
   */
  clearCachedImages(): void;
  clone(): PageItem;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_AbstractRenderedItem = AbstractRenderedItem;

/**
 * An abstract base class for implementing a `StylePanel` as a
 * `JPanel`.
 */
declare class AbstractStylePanel {
  constructor();
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * This implementation returns `this`; the style editing controls
   * should be children of this `JPanel`.
   */
  getPanelComponent(): JavaObject<"java.awt.Component">;
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * This implementation will handle the editor callback for you; when the
   * user edits the style information you need only call
   * `#styleChanged()`.
   */
  setCallback(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.StylePanel.StyleEditorCallback">): void;
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * This implementation assumes that the panel implements the `Style`
   * subclass that it edits. (So, if this extends
   * `AbstractStylePanel<MyStyle>` then it also implements
   * `MyStyle`.) It populates the specified capture by simply capturing
   * this panel instance (so the panel's getter methods for the style will be
   * called to obtain the panel state). If this panel does not implement the
   * style interface, an exception will be thrown at runtime.
   */
  populateCaptureFromPanel(p0: StyleCapture): void;
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * This implementation assumes that the panel implements the `Style`
   * subclass that it edits. (So, if this extends
   * `AbstractStylePanel<MyStyle>` then it also implements
   * `MyStyle`.) It populates the panel by simply applying the capture
   * to the panel (so the panel's setter methods for the style will be invoked
   * accordingly). If this panel does not implement the style interface, an
   * exception will be thrown at runtime.
   */
  populatePanelFromCapture(p0: StyleCapture): void;
  getPanelGroup(): number;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_AbstractStylePanel = AbstractStylePanel;

/**
 * Implemented by page items that can include a bleed margin.
 */
declare interface BleedMarginStyle {
  /**
   * Returns the finish style set on this item, or null if the deck default
   * style should be used.
   */
  getFinishStyle(): JavaObject<"ca.cgjennings.apps.arkham.sheet.FinishStyle">;
  /**
   * Sets the edge finish style to use for this item, or null if the deck
   * default option should be used.
   */
  setFinishStyle(p0: JavaObject<"ca.cgjennings.apps.arkham.sheet.FinishStyle">): void;
  /**
   * Returns the bleed margin width to use when the relevant finish option is
   * selected.
   */
  getBleedMarginWidth(): number;
  /**
   * Sets the bleed margin width to use when the relevant finish option is
   * selected.
   */
  setBleedMarginWidth(p0: number): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_BleedMarginStyle = BleedMarginStyle;

/**
 * The style panel for face edge finishing options.
 */
declare class BleedMarginStylePanel {
  /**
   * Creates new form BleedMarginStylePanel
   */
  constructor();
  getTitle(): string;
  getFinishStyle(): JavaObject<"ca.cgjennings.apps.arkham.sheet.FinishStyle">;
  setFinishStyle(p0: JavaObject<"ca.cgjennings.apps.arkham.sheet.FinishStyle">): void;
  getBleedMarginWidth(): number;
  setBleedMarginWidth(p0: number): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_BleedMarginStylePanel = BleedMarginStylePanel;

/**
 * A page item representing one face of a game component.
 */
declare class CardFace {
  /**
   * Create a `CardFace` for use in a deck.
   */
  constructor(p0: JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">, p1: string, p2: number);
  /**
   * Create a `CardFace` that can be used on a temporary deck. Temporary
   * decks cannot be saved but can be printed.
   */
  constructor(p0: string, p1: JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">, p2: number);
  getFinishStyle(): JavaObject<"ca.cgjennings.apps.arkham.sheet.FinishStyle">;
  setFinishStyle(p0: JavaObject<"ca.cgjennings.apps.arkham.sheet.FinishStyle">): void;
  getBleedMarginWidth(): number;
  setBleedMarginWidth(p0: number): void;
  getFoldMarks(): number[];
  isBleedMarginMarked(): boolean;
  getBleedMargin(): number;
  getName(): string;
  getSheetIndex(): number;
  getSheet(): JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">;
  getPath(): string;
  setPath(p0: string): void;
  /**
   * Clears cached representation of the card face. The next time it is drawn,
   * the sheet will be asked to redraw it from the component instance linked
   * with the sheet. This is not suitable if the linked component needs to
   * change (for example, if the file that the component is stored in is
   * overwritten with a new component). In this case, see
   * `#refresh(ca.cgjennings.apps.arkham.component.GameComponent)`.
   */
  refresh(): boolean;
  /**
   * Allows for optimized updates when the same component occurs many times in
   * the same deck. The component passed in as a replacement must have a valid
   * set of sheets in place.
   */
  refresh(p0: JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">): boolean;
  beginEditing(): void;
  customizePopupMenu(p0: JavaObject<"javax.swing.JPopupMenu">, p1: PageItem[], p2: boolean): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_CardFace = CardFace;

/**
 * An page item representing a quadratic parametric curve segment.
 */
declare class Curve {
  constructor();
  getThumbnailIcon(): JavaObject<"javax.swing.ImageIcon">;
  getControlPoint(): JavaObject<"java.awt.geom.Point2D.Double">;
  setControlPoint(p0: JavaObject<"java.awt.geom.Point2D">): void;
  getCX(): number;
  getCY(): number;
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"ca.cgjennings.apps.arkham.sheet.RenderTarget">, p2: number): void;
  getOutline(): JavaObject<"java.awt.Shape">;
  getDragHandles(): DragHandle[];
  hasExteriorHandles(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_Curve = Curve;

/**
 * Resizable, customizable tiles that can be placed in a deck.
 */
declare class CustomTile {
  constructor(p0: string, p1: number);
  getThumbnailIcon(): JavaObject<"javax.swing.Icon">;
  setIdentifier(p0: string): void;
  /**
   * The placeholder identifier that acts as the default for new custom tiles.
   */
  static readonly PLACEHOLDER_IDENTIFIER: string;
  beginEditing(): void;
  getDragHandles(): DragHandle[];
  setBleedMarginMarked(p0: boolean): void;
  isBleedMarginMarked(): boolean;
  getBleedMargin(): number;
  setBleedMargin(p0: number): void;
  setSize(p0: number, p1: number): void;
  /**
   * Returns the opacity (alpha) for the tile.
   */
  getOpacity(): number;
  /**
   * Set the opacity (alpha) of the tile.
   */
  setOpacity(p0: number): void;
  getOutlineColor(): JavaObject<"java.awt.Color">;
  setOutlineColor(p0: JavaObject<"java.awt.Color">): void;
  getOutlineWidth(): number;
  setOutlineWidth(p0: number): void;
  getOutlineDashPattern(): DashPattern;
  setOutlineDashPattern(p0: DashPattern): void;
  getOutlineJoin(): LineJoin;
  setOutlineJoin(p0: LineJoin): void;
  setOutlineCap(p0: LineCap): void;
  getOutlineCap(): LineCap;
  setX(p0: number): void;
  setY(p0: number): void;
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"ca.cgjennings.apps.arkham.sheet.RenderTarget">, p2: number): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_CustomTile = CustomTile;

/**
 * The standard dash patterns available to draw paths and outlines.
 */
declare class DashPattern {
  static values(): DashPattern[];
  static valueOf(p0: string): DashPattern;
  static readonly SOLID: DashPattern;
  static readonly DASHED_LARGE: DashPattern;
  static readonly DASHED_MEDIUM: DashPattern;
  static readonly DASHED: DashPattern;
  static readonly DOTTED: DashPattern;
  static readonly DASH_DOT: DashPattern;
  static readonly DASH_DOT_DOT: DashPattern;
  static readonly DASH_DASH_DOT: DashPattern;
  static readonly LDASH_DASH: DashPattern;
  static readonly DASH_DASH_DOT_DOT: DashPattern;
  static readonly LDASH_DOT_DASH_DOT: DashPattern;
  static readonly LDASH_DOT_DOT_DOT: DashPattern;
  /**
   * Returns an array of dash segment lengths suitable for representing this
   * dash pattern at the specified stroke width. The lengths of the dash
   * segments will be padded to account for a line end cap length of half the
   * stroke width (on each end of a stroke).
   */
  createDashArray(p0: number): number[];
  /**
   * Returns an array of dash segment lengths suitable for representing this
   * dash pattern at the specified stroke width.
   */
  createDashArray(p0: number, p1: number): number[];
  /**
   * Applies a model and renderer to a combo box so that the combo box can be
   * used to select a dash pattern.
   */
  static createSelector(p0: JavaObject<"javax.swing.JComboBox">): JavaObject<"javax.swing.JComboBox">;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_DashPattern = DashPattern;

/**
 * A page item that depends on an external file to recreate its content.
 */
declare interface DependentPageItem {
  /**
   * Returns the path to the external data source.
   */
  getPath(): string;
  /**
   * Set the path the external data source.
   */
  setPath(p0: string): void;
  /**
   * Indicates to the item that it should recreate its content because the
   * external file has changed. This method should return `true` if the
   * item is updated successfully, or `false` if the item could not be
   * updated, typically because the new item is incompatible with the old one.
   */
  refresh(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_DependentPageItem = DependentPageItem;

/**
 * A handle that can be attached to a component and that the user can drag to
 * modify the item in some way.
 */
declare class DragHandle {
  constructor(p0: PageItem);
  paintHandle(p0: JavaObject<"java.awt.Graphics2D">): void;
  paintDragState(p0: JavaObject<"java.awt.Graphics2D">): void;
  /**
   * Returns `true` if a point is over this handle. When this method
   * returns `true`, dragging the mouse would begin a drag operation.
   */
  hitTest(p0: JavaObject<"java.awt.geom.Point2D">): boolean;
  /**
   * Returns the cursor to use when the pointer is over this handle.
   * <p>
   * `DragHandle` returns the default cursor.
   */
  getCursor(): JavaObject<"java.awt.Cursor">;
  beginDrag(p0: JavaObject<"java.awt.geom.Point2D">, p1: JavaObject<"java.awt.event.MouseEvent">): void;
  drag(p0: JavaObject<"java.awt.geom.Point2D">, p1: JavaObject<"java.awt.event.MouseEvent">): void;
  handleMovedDuringDrag(): boolean;
  endDrag(): void;
  cancelDrag(): void;
  getOwner(): PageItem;
  isDragging(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_DragHandle = DragHandle;

/**
 * Implemented by cards that can be edited. If the card needs to take control of
 * the page's interface during editing, it must call `setEditingCard` to
 * set the edited card to this when it begins editing, and call it again with
 * `null` when it is finished.
 * <p>
 * Typically, a page will call an editable item's `#beginEditing` method
 * when the item is double-clicked.
 */
declare interface EditablePageItem {
  beginEditing(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_EditablePageItem = EditablePageItem;

/**
 * Implemented by deck cards that allow themselves to be rotated in 90 degree
 * increments and mirrored.
 */
declare interface FlippablePageItem {
  setOrientation(p0: number): void;
  turnLeft(): void;
  turnRight(): void;
  flip(): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_FlippablePageItem = FlippablePageItem;

/**
 * A grouping of `PageItem`s that are selected and unselected as a unit.
 */
declare interface Group {
  addToSelection(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.Deck">): void;
  removeFromSelection(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.Deck">): void;
  add(p0: PageItem): void;
  remove(p0: PageItem): void;
  clear(): void;
  contains(p0: PageItem): boolean;
  iterator(): JavaObject<"java.util.Iterator">;
  getRectangle(): JavaObject<"java.awt.geom.Rectangle2D.Double">;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_Group = Group;

/**
 * An page item representing a straight line segment.
 */
declare class Line {
  static readonly DEFAULT_LINE_WIDTH: number;
  static readonly DEFAULT_LINE_COLOR: JavaObject<"java.awt.Color">;
  static readonly DEFAULT_LINE_CAP: number;
  static readonly DEFAULT_LINE_JOIN: number;
  static readonly DEFAULT_DASH_PATTERN: DashPattern;
  constructor();
  getThumbnailIcon(): JavaObject<"javax.swing.ImageIcon">;
  setName(p0: string): void;
  getName(): string;
  getLineColor(): JavaObject<"java.awt.Color">;
  setLineColor(p0: JavaObject<"java.awt.Color">): void;
  getLineCap(): LineCap;
  setLineCap(p0: LineCap): void;
  getLineJoin(): LineJoin;
  setLineJoin(p0: LineJoin): void;
  setLineWidth(p0: number): void;
  getLineDashPattern(): DashPattern;
  setLineDashPattern(p0: DashPattern): void;
  isShadowed(): boolean;
  setShadowed(p0: boolean): void;
  getX2(): number;
  getY2(): number;
  getRectangle(): JavaObject<"java.awt.geom.Rectangle2D.Double">;
  setSize(p0: number, p1: number): void;
  getWidth(): number;
  getHeight(): number;
  getStartPoint(): JavaObject<"java.awt.geom.Point2D.Double">;
  getEndPoint(): JavaObject<"java.awt.geom.Point2D.Double">;
  setStartPoint(p0: JavaObject<"java.awt.geom.Point2D">): void;
  setEndPoint(p0: JavaObject<"java.awt.geom.Point2D">): void;
  getLineWidth(): number;
  getDragHandles(): DragHandle[];
  getOutline(): JavaObject<"java.awt.Shape">;
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"ca.cgjennings.apps.arkham.sheet.RenderTarget">, p2: number): void;
  paintFast(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"java.awt.geom.Line2D.Double">, p2: JavaObject<"ca.cgjennings.apps.arkham.sheet.RenderTarget">, p3: number): void;
  clone(): PageItem;
  hasExteriorHandles(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_Line = Line;

/**
 * An enumeration of the line end cap styles.
 */
declare class LineCap {
  static values(): LineCap[];
  static valueOf(p0: string): LineCap;
  /**
   * Ends unclosed subpaths and dash segments with no added decoration.
   */
  static readonly BUTT: LineCap;
  /**
   * Ends unclosed subpaths and dash segments with a round decoration that has
   * a radius equal to half of the width of the pen.
   */
  static readonly ROUND: LineCap;
  /**
   * Ends unclosed subpaths and dash segments with a square projection that
   * extends beyond the end of the segment to a distance equal to half of the
   * line width.
   */
  static readonly SQUARE: LineCap;
  getIcon(): JavaObject<"javax.swing.Icon">;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_LineCap = LineCap;

/**
 * A control for selecting a line cap value.
 */
declare class LineCapSelector {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_LineCapSelector = LineCapSelector;

/**
 * An enumeration of the available line join styles used when drawing a path,
 * such as when outlining a shape.
 */
declare class LineJoin {
  static values(): LineJoin[];
  static valueOf(p0: string): LineJoin;
  /**
   * Joins path segments by connecting the outer corners of their wide
   * outlines with a straight segment.
   */
  static readonly BEVEL: LineJoin;
  /**
   * Joins path segments by extending their outside edges until they meet.
   */
  static readonly MITER: LineJoin;
  /**
   * Joins path segments by rounding off the corner at a radius of half the
   * line width.
   */
  static readonly ROUND: LineJoin;
  getIcon(): JavaObject<"javax.swing.Icon">;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_LineJoin = LineJoin;

/**
 * A control for selecting a line join value.
 */
declare class LineJoinSelector {
  constructor();
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_LineJoinSelector = LineJoinSelector;

/**
 * Implemented by page items that include a styled border.
 */
declare interface LineStyle {
  /**
   * Returns the color used to draw the border.
   */
  getLineColor(): JavaObject<"java.awt.Color">;
  /**
   * Returns the width, in points, of the line.
   */
  getLineWidth(): number;
  /**
   * Returns the dash pattern used to draw the line.
   */
  getLineDashPattern(): DashPattern;
  /**
   * Sets the color used to draw the line.
   */
  setLineColor(p0: JavaObject<"java.awt.Color">): void;
  /**
   * Sets the width, in points, of the line.
   */
  setLineWidth(p0: number): void;
  /**
   * Sets the dash pattern used to draw the line.
   */
  setLineDashPattern(p0: DashPattern): void;
  /**
   * Sets the line cap style used on line ends.
   */
  setLineCap(p0: LineCap): void;
  /**
   * Returns the line cap style used on line ends.
   */
  getLineCap(): LineCap;
  /**
   * Sets the line join style used for paths containing multiple line or curve
   * segments.
   */
  setLineJoin(p0: LineJoin): void;
  getLineJoin(): LineJoin;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_LineStyle = LineStyle;

/**
 * Interface implemented by items that support a opacity change.
 */
declare interface OpacityStyle {
  /**
   * Sets the opacity for the item to the specified value, which must be
   * between 0 (completely transparent) and 1 (completely opaque). This
   * affects the opacity of the item: if the item contains parts with an
   * opacity other than 1, then their effective opacity will be adjusted
   * proportionally.
   */
  setOpacity(p0: number): void;
  /**
   * Returns the opacity value of the item.
   */
  getOpacity(): number;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_OpacityStyle = OpacityStyle;

/**
 * A tile with a static outline. This class is used to instantiate tile set
 * entries for tiles with outlines. It provides methods similar to
 * `OutlineStyle`, but it does not actually implement that interface, so
 * the outline cannot be configured through the `StyleEditor`.
 */
declare class OutlinedTile {
  /**
   * Creates a new outlined tile.
   */
  constructor(p0: string, p1: string, p2: number);
  /**
   * Returns the color used to draw the outline.
   */
  getOutlineColor(): JavaObject<"java.awt.Color">;
  /**
   * Sets the color used to draw the outline.
   */
  setOutlineColor(p0: JavaObject<"java.awt.Color">): void;
  /**
   * Returns the width, in points, of the outline.
   */
  getOutlineWidth(): number;
  /**
   * Sets the color used to draw the outline.
   */
  setOutlineWidth(p0: number): void;
  /**
   * Returns the dash pattern used to draw the outline.
   */
  getOutlineDashPattern(): DashPattern;
  /**
   * Sets the dash pattern used to draw the outline.
   */
  setOutlineDashPattern(p0: DashPattern): void;
  /**
   * Returns the method used to join the line segments that make up the
   * outline.
   */
  getOutlineJoin(): LineJoin;
  /**
   * Sets the method used to join the line segments that make up the outline.
   */
  setOutlineJoin(p0: LineJoin): void;
  /**
   * Sets the line cap style used on outline ends.
   */
  setOutlineCap(p0: LineCap): void;
  /**
   * Returns the line cap style used on outline ends.
   */
  getOutlineCap(): LineCap;
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"ca.cgjennings.apps.arkham.sheet.RenderTarget">, p2: number): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_OutlinedTile = OutlinedTile;

/**
 * Implemented by page items that consist of a shape that can have an outline.
 */
declare interface OutlineStyle {
  /**
   * Returns the color used to draw the outline.
   */
  getOutlineColor(): JavaObject<"java.awt.Color">;
  /**
   * Sets the color used to draw the outline.
   */
  setOutlineColor(p0: JavaObject<"java.awt.Color">): void;
  /**
   * Returns the width, in points, of the outline.
   */
  getOutlineWidth(): number;
  /**
   * Sets the width, in points, of the outline.
   */
  setOutlineWidth(p0: number): void;
  /**
   * Returns the dash pattern used to draw the outline.
   */
  getOutlineDashPattern(): DashPattern;
  /**
   * Sets the dash pattern used to draw the outline.
   */
  setOutlineDashPattern(p0: DashPattern): void;
  /**
   * Returns the line cap style used on outline ends.
   */
  getOutlineCap(): LineCap;
  /**
   * Sets the line cap style used on outline ends.
   */
  setOutlineCap(p0: LineCap): void;
  /**
   * Returns the method used to join the line segments that make up the
   * outline.
   */
  getOutlineJoin(): LineJoin;
  /**
   * Sets the method used to join the line segments that make up the outline.
   */
  setOutlineJoin(p0: LineJoin): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_OutlineStyle = OutlineStyle;

/**
 * An item that can be placed in a deck.
 */
declare interface PageItem {
  /**
   * The orientation of flippable cards that are not turned or mirrored.
   */
  readonly ORIENT_UPRIGHT: number;
  /**
   * The orientation of flippable cards that are turned 90 degrees
   * counter-clockwise.
   */
  readonly ORIENT_TURN_LEFT: number;
  /**
   * The orientation of flippable cards that are turned 180 degrees.
   */
  readonly ORIENT_UPSIDEDOWN: number;
  /**
   * The orientation of flippable cards that are turned 90 degrees clockwise.
   */
  readonly ORIENT_TURN_RIGHT: number;
  /**
   * The orientation of flippable cards that are mirror imaged.
   */
  readonly ORIENT_MIRROR_UPRIGHT: number;
  /**
   * The orientation of flippable cards that are turned 90 degrees
   * counter-clockwise and mirror imaged.
   */
  readonly ORIENT_MIRROR_TURN_LEFT: number;
  /**
   * The orientation of flippable cards that are turned 180 and mirror imaged.
   */
  readonly ORIENT_MIRROR_UPSIDEDOWN: number;
  /**
   * The orientation of flippable cards that are turned 90 degrees clockwise
   * and mirror imaged.
   */
  readonly ORIENT_MIRROR_TURN_RIGHT: number;
  /**
   * Returns a new page item, using this item as a template. The new item
   * should generally be a deep copy, not sharing any objects with the
   * original unless those objects are immutable. The deck editor absolutely
   * relies on this method being implemented correctly! (For example,
   * drag-and-drop and clipboard operations use clones to create copies of
   * existing items.)
   */
  clone(): PageItem;
  /**
   * Return an array of the relative positions and directions of extra fold
   * marks for this item. These fold marks are in addition to any fold marks
   * that are generated automatically based on the juxtaposition of
   * `CardFace` items. They are <i>intraitem</i> fold marks that are
   * added along the edges of some objects. For example, foldable tome leaves
   * always have a fold mark along their spine, which runs vertically down the
   * centre of the face.
   * 
   * <p>
   * The returned array consists of two points for each mark in
   * (x1,y1),(x2,y2) order. (x1,y1) is a point relative to the width and
   * height of the card, e.g. 0.5, 0 is the center of the top edge. (x2,y2) is
   * a <b>unit vector</b> that indicates the direction of the line that should
   * be drawn from the first point. (This means that the direction of the fold
   * mark line will be the same as that of the line segment from (0,0) to (x2,
   * y2) and that `Math.sqrt( x2*x2 + y2*y2 ) = 1`.
   * 
   * <p>
   * Returns `null` if there are no extra fold marks for this sheet.
   */
  getFoldMarks(): number[];
  /**
   * Return the width of this item, in points.
   */
  getWidth(): number;
  /**
   * Return the height of this item, in points.
   */
  getHeight(): number;
  /**
   * Return the user-friendly short name of this item.
   */
  getName(): string;
  /**
   * Return an the item's current orientation. If the item does not implement
   * `FlippablePageItem`, it should always return
   * `FlippablePageItem#ORIENT_UPRIGHT`.
   */
  getOrientation(): number;
  /**
   * Return the page that owns this item, or `null` if it has no parent.
   */
  getPage(): JavaObject<"ca.cgjennings.apps.arkham.deck.Page">;
  /**
   * Return a rectangle of the bounds of this item.
   */
  getRectangle(): JavaObject<"java.awt.geom.Rectangle2D.Double">;
  /**
   * Return a `Shape` that corresponds to the outline of this item. In
   * the simplest case, this can return the same result as
   * `#getRectangle()`. If precise geometry is available for the item,
   * then this should return a more accurate bounding shape.
   */
  getOutline(): JavaObject<"java.awt.Shape">;
  /**
   * Returns an array of the custom `DragHandle`s for this item. If the
   * item has no handles, returns `null`.
   */
  getDragHandles(): DragHandle[];
  /**
   * Get the class this item counts as for snapping.
   */
  getSnapClass(): JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem.SnapClass">;
  /**
   * Set the class this item counts as for snapping.
   */
  setSnapClass(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem.SnapClass">): void;
  /**
   * Get the set of classes this card snaps against. The item will only snap
   * to the kinds of objects that are included in this class.
   */
  getClassesSnappedTo(): JavaObject<"java.util.EnumSet">;
  /**
   * Set the set of classes this card snaps against.
   */
  setClassesSnappedTo(p0: JavaObject<"java.util.EnumSet">): void;
  /**
   * Get the snap target rule for this item.
   */
  getSnapTarget(): JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem.SnapTarget">;
  /**
   * Set the snap target rule for this item.
   */
  setSnapTarget(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem.SnapTarget">): void;
  /**
   * Returns a small representative icon for this item. The icon should be
   * `ICON_SIZE` pixels wide and high.
   */
  getThumbnailIcon(): JavaObject<"javax.swing.Icon">;
  readonly ICON_SIZE: number;
  /**
   * Returns the current x-position of this card.
   */
  getX(): number;
  /**
   * Returns the current y-position of this card.
   */
  getY(): number;
  /**
   * Returns `true` if this item should have crop marks added to it. The
   * crop marks will be placed `#getBleedMargin()` points from the ends
   * of each edge.
   */
  isBleedMarginMarked(): boolean;
  /**
   * Returns the bleed margin used for any automatic crop marks, in points.
   */
  getBleedMargin(): number;
  /**
   * Returns `true` if `point` is inside the visible bounds of
   * this object.
   */
  hitTest(p0: JavaObject<"java.awt.geom.Point2D">): boolean;
  /**
   * Returns `true` if this is in a horizontal orientation (turned 90
   * degrees from normal). If this is not a `FlippablePageItem`, it must
   * return `false`.
   */
  isHorizontal(): boolean;
  /**
   * Returns `true` if card is in a vertical orientation. If this is not
   * a `FlippablePageItem`, it must return `true`.
   */
  isVertical(): boolean;
  /**
   * Returns `true` if this item is mirror-imaged. If this is not a
   * `FlippablePageItem`, it must return `false`.
   */
  isMirrored(): boolean;
  /**
   * Returns `true` if this item has the same orientation rotation as
   * another item.
   */
  isTurned0DegreesFrom(p0: PageItem): boolean;
  /**
   * Returns true if this item's orientation is turned 180 degrees relative to
   * another item.
   */
  isTurned180DegreesFrom(p0: PageItem): boolean;
  /**
   * Returns true if this item's orientation is turned 90 degrees relative to
   * another item.
   */
  isTurned90DegreesFrom(p0: PageItem): boolean;
  /**
   * Paint this item at its current location. The graphics context will be
   * scaled so that 1 unit represents 1 point. The resolution hint is a
   * suggestion as to the resolution the item should be rendered at if it must
   * be converted to a bitmap before being drawn. It may or may not represent
   * the actual resolution of the output target.
   */
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"ca.cgjennings.apps.arkham.sheet.RenderTarget">, p2: number): void;
  /**
   * Update any cached representations needed to paint this item at the
   * specified settings. It is not required that this be called prior to
   * calling `#paint`. Rather, the intent is that if this method returns
   * without throwing any exceptions (such as `OutOfMemoryError`), then
   * a call to `#paint` with the same settings is also
   * <i>expected</i> to succeed. Thus, this method may be called prior to
   * rendering at high resolution and if it throws an
   * `OutOfMemoryError`, the application can attempt to recover by
   * freeing up resources before trying to paint again.
   * 
   * <p>
   * If this `PageItem` does not require rendering to a buffer, then
   * this method may do nothing.
   */
  prepareToPaint(p0: JavaObject<"ca.cgjennings.apps.arkham.sheet.RenderTarget">, p1: number): void;
  /**
   * Set the page which is the parent of this card, or `null` to clear
   * its parent. The `Page` class will set the parent automatically when
   * a card is added or removed from it.
   */
  setPage(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.Page">): void;
  /**
   * Set the x-location of this item.
   */
  setX(p0: number): void;
  /**
   * Set the y-location of this item.
   */
  setY(p0: number): void;
  /**
   * Set the location of this item.
   */
  setLocation(p0: number, p1: number): void;
  /**
   * Set the location of this item.
   */
  setLocation(p0: JavaObject<"java.awt.geom.Point2D">): void;
  /**
   * Returns the location of this item as a `Point2D`.
   */
  getLocation(): JavaObject<"java.awt.geom.Point2D">;
  /**
   * Set the state of the item's selection lock. Locked items cannot be
   * selected or dragged.
   */
  setSelectionLocked(p0: boolean): void;
  /**
   * Returns `true` if this item is locked against selection.
   */
  isSelectionLocked(): boolean;
  /**
   * Allows a page item the opportunity to customize the popup menu before it
   * is displayed. When a popup menu is constructed for a page view, the items
   * in the selection will be offered the opportunity to customize the menu.
   * Generally, only the last item (if any) makes any changes.
   */
  customizePopupMenu(p0: JavaObject<"javax.swing.JPopupMenu">, p1: PageItem[], p2: boolean): void;
  /**
   * Returns the `Group` that this item belongs to, or `null`.
   */
  getGroup(): Group;
  /**
   * Sets the `Group` for this item. This should not be called directly,
   * but rather the item should be added to a group using
   * `Group#add(ca.cgjennings.apps.arkham.deck.item.PageItem)`.
   */
  setGroup(p0: Group): void;
  /**
   * Returns `true` if this item has one or more drag handles that may
   * lie outside of the item's bounding box. The editor normally only tests
   * handles that lie within the bounding box to see if the user has pointed
   * at them; if this method returns `true` then the item's handles are
   * always tested.
   */
  hasExteriorHandles(): boolean;
  /**
   * Sets a client property on this page item. Client properties can be used
   * by plug-ins to tag page items with plug-in specific data. Client
   * properties are saved as part a deck save file. To delete a client
   * property, use this method to set its value to `null`.
   */
  putClientProperty(p0: string, p1: string): void;
  /**
   * Returns the value of a client property of this page item, or `null`
   * if the property is not defined.
   */
  getClientProperty(p0: string): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_PageItem = PageItem;

/**
 * A factory class that creates rendering attributes that are suitable for
 * particular `Style`s. Using the factory ensures that rendering effects
 * will be consistent for all `PageItem`s.
 */
declare class RenderingAttributeFactory {
  /**
   * Create a stroke for drawing lines and other path elements.
   */
  static createLineStroke(p0: LineStyle): JavaObject<"java.awt.Stroke">;
  /**
   * Create a stroke for drawing shape outlines.
   */
  static createOutlineStroke(p0: OutlineStyle): JavaObject<"java.awt.Stroke">;
  /**
   * Create a stroke from the specified drawing attributes.
   */
  static createStroke(p0: number, p1: LineCap, p2: LineJoin, p3: DashPattern): JavaObject<"java.awt.Stroke">;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_RenderingAttributeFactory = RenderingAttributeFactory;

/**
 * A tile that can be rotated to an arbitrary angle.
 */
declare class RotatableTile {
  constructor(p0: string, p1: string, p2: number);
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"ca.cgjennings.apps.arkham.sheet.RenderTarget">, p2: number): void;
  getOutline(): JavaObject<"java.awt.Shape">;
  getDragHandles(): DragHandle[];
  clone(): PageItem;
  getRotation(): number;
  setRotation(p0: number): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_RotatableTile = RotatableTile;

/**
 * Interface implemented by items that support a drop shadow.
 */
declare interface ShadowStyle {
  /**
   * Returns `true` if a drop shadow is enabled.
   */
  isShadowed(): boolean;
  /**
   * Sets whether the drop shadow are enabled.
   */
  setShadowed(p0: boolean): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_ShadowStyle = ShadowStyle;

/**
 * Interface implemented by filled shapes.
 */
declare interface ShapeStyle {
  /**
   * Returns the fill colour used when painting the item.
   */
  getFillColor(): JavaObject<"java.awt.Color">;
  /**
   * Sets the fill colour used when painting the item.
   */
  setFillColor(p0: JavaObject<"java.awt.Color">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_ShapeStyle = ShapeStyle;

/**
 * A basic implementation of the group interface for storing selection groups.
 */
declare class SimpleGroup {
  constructor();
  constructor(p0: JavaObject<"java.util.Collection">);
  constructor(p0: PageItem[]);
  addToSelection(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.Deck">): void;
  removeFromSelection(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.Deck">): void;
  add(p0: PageItem): void;
  remove(p0: PageItem): void;
  clear(): void;
  contains(p0: PageItem): boolean;
  iterator(): JavaObject<"java.util.Iterator">;
  getRectangle(): JavaObject<"java.awt.geom.Rectangle2D.Double">;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_SimpleGroup = SimpleGroup;

/**
 * Implemented by items that can be resized.
 */
declare interface SizablePageItem {
  /**
   * Set the new size of this item, in points.
   */
  setSize(p0: number, p1: number): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_SizablePageItem = SizablePageItem;

/**
 * This is a marker interface extended by all interfaces for getting or setting
 * a type of style information. Each `Style` subinterface defines a
 * collection of getters and setters that together are used to control the
 * parameters of that style. For example, the `LineStyle` defines getters
 * and setters for the line width, colour, dash pattern, and so on.
 * 
 * <p>
 * No two styles can share a common method name. For example, the
 * `OutlineStyle` also defines a style dealing with lines (outlines of
 * objects), but it uses distinct method names so that an item (or group of
 * items) can implement both styles.
 * 
 * <p>
 * The style information for one or more `PageItem`s can be read and
 * written between different classes that have one or more `Style`
 * interface(s) in common using a `StyleCapture`. This allows you to, for
 * example, capture the style of one object and then apply it to other objects.
 * 
 * <p>
 * To add a new kind of editable page item style that can be edited by the user,
 * you must define both a `Style` subinterface the defines the getters and
 * setters needed to modify the style and a `StylePanel` class that
 * provides the interface controls to edit the style. The framework will take
 * care of the rest: if a page item is selected that implements your
 * `Style`, then the user will have the option to edit the item's style
 * and a suitable interface control will be created using
 * `StylePanelFactory`.
 */
declare interface Style {
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_Style = Style;

/**
 * The minimal interface implemented by objects that can apply a `Style`
 * to other objects.
 */
declare interface StyleApplicator {
  /**
   * Applies style properties to the specified object by calling appropriate
   * setters defined in a `Style` subinterface. If the object does not
   * implement any `Style` interface, then this will have no effect. An
   * applicator is not required to set every style property supported by the
   * object, or to affect all objects that implement the same styles equally.
   */
  apply(p0: JavaObject<"java.lang.Object">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_StyleApplicator = StyleApplicator;

/**
 * A style capture can collect a composite of the styles of one or more items,
 * and can optionally apply those styles to another set of items.
 */
declare class StyleCapture {
  /**
   * Creates a new, empty style capture.
   */
  constructor();
  /**
   * Creates a new style capture whose initial state is a capture of the
   * specified items.
   */
  constructor(p0: PageItem);
  /**
   * Creates a new style capture whose initial state is a capture of the
   * specified items.
   */
  constructor(...p0: PageItem[]);
  /**
   * Creates a new style capture whose initial state is a capture of the
   * specified items.
   */
  constructor(p0: JavaObject<"java.util.Collection">);
  /**
   * Captures style information from the specified object (typically a
   * `PageItem`) and merges it with the existing capture.
   */
  capture(p0: JavaObject<"java.lang.Object">): number;
  /**
   * Applies the properties in this capture to the given object. This is done
   * by calling the setters on the page item with names and signatures that
   * match the captured properties.
   */
  apply(p0: JavaObject<"java.lang.Object">): void;
  /**
   * Returns a set of the style classes that have been captured. For example,
   * to test if the set contains a opacity, you could use the following code:
   */
  getCapturedStyles(): JavaObject<"java.util.Set">;
  /**
   * Returns `true` if the specified style has been captured.
   */
  isStyleInCapture(p0: JavaObject<"java.lang.Class">): boolean;
  /**
   * As styles are captured from more than one item, if two items share a
   * common style but the properties of that style are different, then only
   * the most recently added item's style will be reflected. The capture is
   * said to have a conflict for that style.
   */
  isStyleInConflict(p0: JavaObject<"java.lang.Class">): boolean;
  /**
   * Returns a `Property` instance representing the captured property
   * with the given name, or `null` if the property has not been
   * captured.
   */
  getProperty(p0: string): JavaObject<"ca.cgjennings.apps.arkham.deck.item.StyleCapture.Property">;
  /**
   * Sets the value of a property. If the property is already defined, its
   * value will be replaced (possibly creating a conflict for the style). This
   * method is used primarily to define a capture that represents a set of
   * style defaults.
   */
  setProperty(p0: JavaObject<"java.lang.Class">, p1: string, p2: JavaObject<"java.lang.Object">): void;
  /**
   * Returns the number of style properties in this capture.
   */
  size(): number;
  /**
   * Returns an iterator over the captured properties.
   */
  iterator(): JavaObject<"java.util.Iterator">;
  /**
   * Clears the captured information, resetting this capture to an empty
   * state.
   */
  clear(): void;
  /**
   * Returns a string containing debugging information about this capture. The
   * returned string will include all of the captured interfaces and all of
   * the captured properties and their values.
   */
  toString(): string;
  /**
   * Copies this style capture to the global style clipboard. The properties
   * of the captured style classes in this capture will replace the properties
   * of the same classes in the capture.
   */
  copy(): void;
  /**
   * Applies the styles in the global style clipboard to the specified
   * objects. If no styles have been copied into the global style clipboard,
   * this method does nothing.
   */
  static paste(...p0: JavaObject<"java.lang.Object">[]): void;
  /**
   * Returns `true` if the global style clipboard contains style
   * information.
   */
  static canPaste(): boolean;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_StyleCapture = StyleCapture;

/**
 * An editor dialog for the styles of one or more page items in a deck.
 */
declare class StyleEditor {
  /**
   * Creates new style editor.
   */
  constructor(p0: JavaObject<"java.awt.Frame">, p1: boolean);
  initializeForSelection(p0: PageItem[]): void;
  /**
   * Returns `true` if the specified selection of items contains at
   * least one item with editable style information.
   */
  static selectionHasStyledItems(p0: PageItem[]): boolean;
  handleOKAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  handleCancelAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_StyleEditor = StyleEditor;

/**
 * A style panel is an interface component that allows the user to edit a
 * `Style`. The dialog for editing an item's style is built by creating a
 * style panel for each of the style interfaces that the item implements.
 */
declare interface StylePanel {
  /**
   * Returns a localized title that describes the style edited by this panel.
   */
  getTitle(): string;
  /**
   * Returns the component (typically a `JPanel`) that contains the
   * controls used to edit the style.
   */
  getPanelComponent(): JavaObject<"java.awt.Component">;
  /**
   * Copies the current state of a capture into the controls on this panel.
   */
  populatePanelFromCapture(p0: StyleCapture): void;
  /**
   * Copies the current state of the panel controls into a capture.
   */
  populateCaptureFromPanel(p0: StyleCapture): void;
  /**
   * Returns the group that his panel belongs to. The group number determines
   * the order that the style panels are presented in.
   */
  getPanelGroup(): number;
  /**
   * The style editor that has created this panel will call this method with a
   * callback instance. The instance should be used to notify the editor that
   * the style information in the panel has changed by calling the
   * `StyleEditorCallback#styleChanged()` method. Style panels should
   * gracefully handle the case where a callback is not set in case the panel
   * is used for other purposes.
   */
  setCallback(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.StylePanel.StyleEditorCallback">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_StylePanel = StylePanel;

/**
 * A factory for creating the panels that are used to edit page item
 * `Style`s.
 */
declare class StylePanelFactory {
  static createStylePanel(p0: JavaObject<"java.lang.Class">): StylePanel;
  static registerClass(p0: JavaObject<"java.lang.Class">, p1: JavaObject<"java.lang.Class">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_StylePanelFactory = StylePanelFactory;

/**
 * A text box is a rectangular page item that displays formatted markup text.
 */
declare class TextBox {
  /**
   * Creates a new, empty text box that can be placed in a deck. The initial
   * size of the box is 72 pt by 72 pt.
   */
  constructor();
  /**
   * Creates a new text box with the specified text and initial size (measured
   * in points).
   */
  constructor(p0: string, p1: number, p2: number);
  getFillColor(): JavaObject<"java.awt.Color">;
  setFillColor(p0: JavaObject<"java.awt.Color">): void;
  getText(): string;
  setText(p0: string): void;
  getThumbnailIcon(): JavaObject<"javax.swing.Icon">;
  getDragHandles(): DragHandle[];
  clone(): PageItem;
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"ca.cgjennings.apps.arkham.sheet.RenderTarget">, p2: number): void;
  clearCachedImages(): void;
  getName(): string;
  setSize(p0: number, p1: number): void;
  getShrink(): boolean;
  setShrink(p0: boolean): void;
  setX(p0: number): void;
  setY(p0: number): void;
  getOutlineColor(): JavaObject<"java.awt.Color">;
  setOutlineColor(p0: JavaObject<"java.awt.Color">): void;
  getOutlineWidth(): number;
  setOutlineWidth(p0: number): void;
  getOutlineDashPattern(): DashPattern;
  setOutlineDashPattern(p0: DashPattern): void;
  getOutlineJoin(): LineJoin;
  setOutlineJoin(p0: LineJoin): void;
  setOutlineCap(p0: LineCap): void;
  getOutlineCap(): LineCap;
  static cancelActiveEditor(): void;
  beginEditing(): void;
  customizePopupMenu(p0: JavaObject<"javax.swing.JPopupMenu">, p1: PageItem[], p2: boolean): void;
  isTextJustified(): boolean;
  setTextJustified(p0: boolean): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_TextBox = TextBox;

/**
 * Edits the text on text boxes in a deck. This class is public in order to
 * cross a package barrier. You should not need to instantiate this class.
 */
declare class TextBoxEditor {
  keyPressed(p0: JavaObject<"java.awt.event.KeyEvent">): void;
  keyReleased(p0: JavaObject<"java.awt.event.KeyEvent">): void;
  keyTyped(p0: JavaObject<"java.awt.event.KeyEvent">): void;
  setText(p0: string): void;
  getText(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_TextBoxEditor = TextBoxEditor;

/**
 * The base class for tiles, which are static bitmap graphics that can be placed
 * in a deck.
 */
declare class Tile {
  /**
   * Creates a new tile.
   */
  constructor(p0: string, p1: string, p2: number);
  /**
   * Sets the user-friendly tile name.
   */
  setName(p0: string): void;
  getName(): string;
  setIdentifier(p0: string): void;
  getIdentifier(): string;
  setOrientation(p0: number): void;
  clearCachedImages(): void;
  setResolution(p0: number): void;
  getResolution(): number;
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"ca.cgjennings.apps.arkham.sheet.RenderTarget">, p2: number): void;
  getDPI(): number;
  setDPI(p0: number): void;
  /**
   * Returns `true` if the tile can be painted as a simple outline when
   * drawing a low quality preview.
   */
  isFastOutlineAllowed(): boolean;
  /**
   * Sets whether the tile can be painted as a simple outline when drawing at
   * low quality. Typically, only items in the TILE tile class will set this
   * to `true`.
   */
  setFastOutlineAllowed(p0: boolean): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_Tile = Tile;

/**
 * Interface implemented by scripted tiles in tile sets.
 */
declare interface TileProvider {
  /**
   * Creates an new image and paints the current tile content on it.
   */
  createTileImage(p0: Tile): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_TileProvider = TileProvider;

/**
 * The tuck box item is used to create tuck boxes (or other fold-up boxes). It
 * also supports the registration of `TuckBox.BoxSizer`s, which assist the
 * user in creating boxes of the right size for a particular application.
 */
declare class TuckBox {
  /**
   * Registers a new sizer, adding it to the set of standard box sizing
   * helpers. If `sizer` has already been added, nothing happens.
   * Otherwise, the new sizer is added to the set of helpers that is returned
   * by `#getBoxSizers()`.
   */
  static registerBoxSizer(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.TuckBox.BoxSizer">): void;
  /**
   * Returns a copy of the current set of standard box sizers as an array.
   */
  static getBoxSizers(): JavaObject<"ca.cgjennings.apps.arkham.deck.item.TuckBox.BoxSizer">[];
  constructor();
  getName(): string;
  getHeight(): number;
  getWidth(): number;
  getThumbnailIcon(): JavaObject<"javax.swing.Icon">;
  setDimensions(p0: number, p1: number, p2: number): void;
  getDimensions(): number[];
  setBoxType(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.TuckBox.BoxType">): void;
  getBoxType(): JavaObject<"ca.cgjennings.apps.arkham.deck.item.TuckBox.BoxType">;
  paint(p0: JavaObject<"java.awt.Graphics2D">, p1: JavaObject<"ca.cgjennings.apps.arkham.sheet.RenderTarget">, p2: number): void;
  beginEditing(): void;
  setLineThickness(p0: number): void;
  getLineThickness(): number;
  isThumbNotched(): boolean;
  setThumbNotched(p0: boolean): void;
  getInteriorFill(): JavaObject<"java.awt.Color">;
  setInteriorFill(p0: JavaObject<"java.awt.Color">): void;
  getExteriorFill(): JavaObject<"java.awt.Color">;
  setExteriorFill(p0: JavaObject<"java.awt.Color">): void;
  getLineColor(): JavaObject<"java.awt.Color">;
  setLineColour(p0: JavaObject<"java.awt.Color">): void;
  hasRoundedSideFlaps(): boolean;
  setRoundedSideFlaps(p0: boolean): void;
  hasHingeCut(): boolean;
  setHingeCut(p0: boolean): void;
  getFoldColour(): JavaObject<"java.awt.Color">;
  setFoldColour(p0: JavaObject<"java.awt.Color">): void;
  hasFoldLines(): boolean;
  setFoldLines(p0: boolean): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_TuckBox = TuckBox;

/**
 * A style implemented by items that can have a custom, user-defined bleed
 * margin.
 */
declare interface UserBleedMarginStyle {
  /**
   * Returns `true` if the bleed margin should be drawn (as crop marks).
   */
  isBleedMarginMarked(): boolean;
  /**
   * Sets whether the user bleed margin is drawn (as crop marks).
   */
  setBleedMarginMarked(p0: boolean): void;
  /**
   * Returns the size of the user-defined bleed margin, in points.
   */
  getBleedMargin(): number;
  /**
   * Sets the size of the user-defined bleed margin, in points. If the
   * specified value is more half of the greater of the width or height of the
   * item, then the value will be silently reduced to this maximum.
   */
  setBleedMargin(p0: number): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_item_UserBleedMarginStyle = UserBleedMarginStyle;

