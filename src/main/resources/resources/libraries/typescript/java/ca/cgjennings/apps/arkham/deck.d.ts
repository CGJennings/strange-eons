// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * Dialog for creating and editing custom paper sizes.
 */
declare class CustomPaperDialog {
  /**
   * Creates a new custom paper dialog.
   */
  constructor(p0: JavaObject<"java.awt.Component">, p1: PaperProperties, p2: boolean);
  handleOKAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  handleCancelAction(p0: JavaObject<"java.awt.event.ActionEvent">): void;
  showDialog(): PaperProperties;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_CustomPaperDialog = CustomPaperDialog;

/**
 * A deck of game component sheets, organized into pages for printing.
 */
declare class Deck {
  /**
   * Creates a new, empty deck using the default paper size.
   */
  constructor();
  /**
   * Returns a new deck editor for this deck. A {@linkplain #coreCheck() core check} will be performed using the value of the <tt>cores</tt>
   * private setting, if any.
   */
  createDefaultEditor(): DeckEditor;
  beginCompoundEdit(): void;
  endCompoundEdit(): void;
  /**
   * Return the number of pages in this deck.
   */
  getPageCount(): number;
  /**
   * Adds a `PropertyChangeListener` to the deck. The listener is
   * registered for all properties. The same listener object may be added more
   * than once, and will be called as many times as it is added. If
   * `listener` is null, no exception is thrown and no action is taken.
   */
  addPropertyChangeListener(p0: JavaObject<"java.beans.PropertyChangeListener">): void;
  /**
   * Removes a `PropertyChangeListener` from the deck. This removes a
   * listener that was registered for all properties. If the listener was
   * added more than once, it will be notified one less time after being
   * removed. If the listener is `null`, or was never added, no
   * exception is thrown and no action is taken.
   */
  removePropertyChangeListener(p0: JavaObject<"java.beans.PropertyChangeListener">): void;
  /**
   * A property change that is fired with the page number when a page is
   * added.
   */
  static readonly PROPERTY_PAGE_ADDED: string;
  /**
   * A property change that is fired with the page number when a page is
   * removed.
   */
  static readonly PROPERTY_PAGE_REMOVED: string;
  /**
   * A property change that is fired with the old and new page numbers when
   * the page order changes.
   */
  static readonly PROPERTY_PAGE_REORDERED: string;
  /**
   * Adds a new page to the end of this deck.
   */
  addNewPage(): Page;
  /**
   * Adds a new page which will have the given page index. The newly created
   * page will be made the active page and returned.
   */
  addNewPage(p0: number): Page;
  /**
   * Removes the page at the specified page index.
   */
  removePage(p0: number): void;
  /**
   * Returns the page with the specified index.
   */
  getPage(p0: number): Page;
  /**
   * The maximum size for any dimension in a page format that is allowed in a
   * deck. It is equal to 7200 points (100 inches, 8<sup>1</sup>/<sub>3</sub>
   * feet, or 2.54 metres).
   */
  static readonly MAX_PAPER_SIZE: number;
  /**
   * Returns the page that containing the currently selected page items, or
   * `null` if there is no selection.
   */
  getSelectionPage(): Page;
  /**
   * Unselects all currently selected page items, if any.
   */
  clearSelection(): void;
  /**
   * Adds a page item to the current selection. If the new item is on a
   * different page than the existing selection, the current selection is
   * cleared first.
   */
  addToSelection(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">): void;
  /**
   * Removes a page item from the current selection. Has no effect if the item
   * is not selected.
   */
  removeFromSelection(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">): void;
  /**
   * Invert the set of selected page items on the page where the selection
   * occurs. If there is no selection, all cards on the active page are
   * selected.
   */
  invertSelection(): void;
  /**
   * Stores the current selection in a numbered memory cell. There are
   * guaranteed to be at least 10 general purpose cells available to the user.
   */
  storeSelectionInNumberedGroup(p0: number): void;
  /**
   * Selects the specified numbered group. Numbered groups store selections in
   * numbered memory cells as an aid to the user.
   */
  selectNumberedGroup(p0: number): void;
  /**
   * Returns the number of items in the selection stored in the specified
   * group.
   */
  getSelectionGroupSize(p0: number): number;
  /**
   * Selects a single page item, clearing any existing selection.
   */
  setSelection(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">): void;
  /**
   * Returns the members of the current selection as a possibly empty array.
   */
  getSelection(): JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">[];
  /**
   * Returns the number of currently selected cards.
   */
  getSelectionSize(): number;
  /**
   * Returns `true` if the specified item is currently selected.
   */
  isSelected(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">): boolean;
  /**
   * Deletes the items in the current selection.
   */
  deleteSelection(): void;
  selectAll(p0: Page): void;
  turnSelectionLeft(): void;
  turnSelectionRight(): void;
  flipSelection(): void;
  moveSelectionToFront(): void;
  moveSelectionToBack(): void;
  nudgeSelection(p0: number, p1: number): void;
  /**
   * Group the selection into a single unit.
   */
  groupSelection(): void;
  /**
   * Break any groups in the selection.
   */
  ungroupSelection(): void;
  getSelectionRectangle(): JavaObject<"java.awt.geom.Rectangle2D.Double">;
  reorderPage(p0: number, p1: number): void;
  /**
   * The number of a selection group that is automatically populated with the
   * previous selection when the selection is cleared. This allows the
   * previous selection to be easily restored. This is the last group, and so
   * is equal to `NUM_SELECTION_GROUPS-1`.
   */
  static readonly RESELECT_GROUP: number;
  /**
   * The number of selection groups available for use with
   * `#storeSelectionInNumberedGroup(int)`. This is guaranteed to be at
   * least 10.
   */
  static readonly NUM_SELECTION_GROUPS: number;
  clone(): Deck;
  /**
   * Returns whether publisher's marks are displayed for the deck.
   */
  getPublishersMarksEnabled(): boolean;
  /**
   * Sets whether publisher's marks are displayed for the deck.
   */
  setPublishersMarksEnabled(p0: boolean): void;
  /**
   * Returns the width of publisher's marks when displayed for editing.
   */
  getPublishersMarkWidth(): number;
  /**
   * Sets the width of publisher's marks when displayed for editing.
   */
  setPublishersMarkWidth(p0: number): void;
  /**
   * Returns the width of publisher's marks when printed.
   */
  getPublishersMarkPrintWidth(): number;
  /**
   * Sets the width of publisher's marks when printed.
   */
  setPublishersMarkPrintWidth(p0: number): void;
  /**
   * Returns the length of publisher's marks.
   */
  getPublishersMarkLength(): number;
  /**
   * Sets the length of publisher's marks when displayed for editing.
   */
  setPublishersMarkLength(p0: number): void;
  /**
   * Returns the size of the gap between deck objects and their publisher's
   * marks.
   */
  getPublishersMarkDistance(): number;
  /**
   * Sets the size of the gap between deck objects and their publisher's
   * marks.
   */
  setPublishersMarkDistance(p0: number): void;
  /**
   * Sets a hint value that is saved with the deck in order to assist with
   * locating linked files (such as game components used in the deck).
   */
  setSaveFileHint(p0: JavaObject<"java.io.File">): void;
  setName(p0: string): void;
  getName(): string;
  getFullName(): string;
  hasChanged(): boolean;
  hasUnsavedChanges(): boolean;
  clearAll(): void;
  /**
   * Returns an empty array, since decks do not have rendered sheets.
   */
  getSheetTitles(): string[];
  /**
   * This is not a valid operation for a `Deck`. Throws
   * `UnsupportedOperationException`.
   */
  getSheets(): JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">[];
  /**
   * This is not a valid operation for a `Deck`. Throws
   * `UnsupportedOperationException`.
   */
  setSheets(p0: JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">[]): void;
  /**
   * This is not a valid operation for a `Deck`. Throws
   * `UnsupportedOperationException`.
   */
  createDefaultSheets(): JavaObject<"ca.cgjennings.apps.arkham.sheet.Sheet">[];
  markSaved(): void;
  markUnsavedChanges(): void;
  markChanged(p0: number): void;
  /**
   * Changes the active page. The active page is the default target for
   * commands that affect a particular page. When the deck is shown in a deck
   * editor, the currently visible page and the active page are typically
   * synchronized.
   */
  setActivePage(p0: Page): void;
  /**
   * Returns the active page.
   */
  getActivePage(): Page;
  /**
   * Cuts the current selection, if any. The selection is removed from the
   * deck and placed on the clipboard.
   */
  cut(): void;
  /**
   * Copies the current selection to the clipboard.
   */
  copy(): void;
  /**
   * Pastes a previously copied selection from the clipboard.
   */
  paste(): void;
  /**
   * Moves the selection so that it is centered over the point (x, y) (in
   * document space).
   */
  centerSelectionOver(p0: number, p1: number): void;
  /**
   * Returns whether the clipboard used for deck objects is empty. If empty,
   * {@linkplain #paste() pasting} will have no effect. The deck object
   * clipboard is shared by all decks in the current instance of the
   * application.
   */
  static isDeckClipboardEmpty(): boolean;
  /**
   * Sets the paper format for pages in this deck. If page splitting is
   * disabled, then this will also be the physical paper size for printing.
   * When creating large objects, such as game boards, this will typically be
   * set to a format matching the size of the physical object.
   */
  setPaperProperties(p0: PaperProperties): void;
  /**
   * Returns the paper format for pages in this deck.
   */
  getPaperProperties(): PaperProperties;
  /**
   * Sets the printed page format for the deck. If page splitting is enabled,
   * then pages in the deck will be split into tiles sized for paper with this
   * physical size. This value will be ignored unless page splitting is
   * enabled.
   */
  setPrinterPaperProperties(p0: PaperProperties): void;
  /**
   * Returns the paper properties of the physical paper size for pages in this
   * deck. Note that this value will be ignored unless page splitting is
   * enabled.
   */
  getPrinterPaperProperties(): PaperProperties;
  /**
   * Returns a set of paper sizes that are appropriate for this deck at the
   * current time. This will include all paper sizes that are registered for
   * either all games or for the particular game associated with this deck in
   * its settings (if any).
   */
  getPaperSizes(): JavaObject<"java.util.Set">;
  /**
   * Returns a set of printer paper sizes that are appropriate for this deck
   * at the current time. This set will include all <i>physical</i> paper
   * sizes that are registered for either all games or for the particular game
   * associated with this deck in its settings (if any).
   */
  getPrinterPaperSizes(): JavaObject<"java.util.Set">;
  /**
   * Returns whether paper splitting is enabled.
   */
  isPaperSplitting(): boolean;
  /**
   * Sets whether paper splitting is enabled. When enabled, each deck page is
   * split into as many tiles as necessary to print it on one physical printer
   * page.
   */
  setPaperSplitting(p0: boolean): void;
  /**
   * Returns the size of the border that will be drawn around virtual pages
   * when page splitting is enabled.
   */
  getSplitBorder(): number;
  /**
   * Sets the size of the border that will be drawn round virtual pages, or 0
   * for no border.
   */
  setSplitBorder(p0: number): void;
  /**
   * Returns the colour of the border that is drawn around virtual pages.
   */
  getSplitBorderColor(): JavaObject<"java.awt.Color">;
  /**
   * Sets the colour of the border that is drawn around virtual pages.
   */
  setSplitBorderColor(p0: JavaObject<"java.awt.Color">): void;
  setAutoBleedMarginEnabled(p0: boolean): void;
  isAutoBleedMarginEnabled(): boolean;
  getFinishStyle(): JavaObject<"ca.cgjennings.apps.arkham.sheet.FinishStyle">;
  setFinishStyle(p0: JavaObject<"ca.cgjennings.apps.arkham.sheet.FinishStyle">): void;
  getBleedMarginWidth(): number;
  setBleedMarginWidth(p0: number): void;
  /**
   * Applies the current deck default finish options to all compatible items
   * in the deck.
   */
  applyFinishStyleToItems(): void;
  addSelectionListener(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.Deck.SelectionChangeListener">): void;
  removeSelectionListener(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.Deck.SelectionChangeListener">): void;
  getComment(): string;
  /**
   * Sets the design rationale comment text associated with this deck.
   */
  setComment(p0: string): void;
  /**
   * Returns the default item style applicator that will be used to apply a
   * style to newly added deck items. The default style applicator for a deck
   * is determined by the game
   * {@linkplain Game#setDefaultDeckStyleApplicator associated with the deck}.
   */
  getDefaultStyleApplicator(): JavaObject<"ca.cgjennings.apps.arkham.deck.item.StyleApplicator">;
  getSettings(): JavaObject<"resources.Settings">;
  isDeckLayoutSupported(): boolean;
  /**
   * Returns `true` if a given file represents a game component that can
   * be placed in a deck. For recent file format versions, this can be
   * determined without fully opening the file by
   * {@linkplain ComponentMetadata#isDeckLayoutSupported() examining its metadata}.
   * For older files, the component must first be read in. If for any reason
   * the value cannot be read from the file, `false` is returned.
   */
  static isDeckLayoutSupported(p0: JavaObject<"java.io.File">): boolean;
  /**
   * Inherits the contract of the overridden method.
   * 
   * <p>
   * For decks, the <tt>cores</tt> private setting is checked; if it it
   * exists, its value is passed to validateCoreComponents.
   */
  coreCheck(): void;
  createUpgradeConversionTrigger(): JavaObject<"ca.cgjennings.apps.arkham.component.conversion.UpgradeConversionTrigger">;
  convertFrom(p0: JavaObject<"ca.cgjennings.apps.arkham.component.conversion.ConversionSession">): void;
  convertTo(p0: JavaObject<"ca.cgjennings.apps.arkham.component.conversion.ConversionSession">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_Deck = Deck;

/**
 * A helper class used when deserializing decks to track linked files that
 * cannot be found (and the new files that replace them). As long as you use
 * ResourceKit.getGameComponentFromFile
 * to read game components, deck deserialization will be handled for you and you
 * needn't worry about this class.
 */
declare class DeckDeserializationSupport {
  /**
   * Returns the shared instance of the helper. Because it is shared, only one
   * deck can be (de)serialized at a time.
   */
  static getShared(): DeckDeserializationSupport;
  /**
   * Returns `true` if there is currently a deserialization session
   * active.
   */
  isActive(): boolean;
  /**
   * Sets the folder that will be used as a last-ditch fallback to find a
   * missing file linked to by the deck. This is typically set to the parent
   * folder of the deck file being read on the local system, if known.
   */
  setDefaultFallbackFolder(p0: JavaObject<"java.io.File">): void;
  /**
   * Returns the folder that will be used as a last-ditch fallback to find a
   * missing file linked to by the deck. May be `null`.
   */
  getDefaultFallbackFolder(): JavaObject<"java.io.File">;
  /**
   * Called from within `CardFace`s during deserialization to get a game
   * component from the face's identifier.
   */
  findGameComponent(p0: string, p1: string): JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_DeckDeserializationSupport = DeckDeserializationSupport;

/**
 * Editor for decks of cards (collections of game components laid out on pages)
 * and custom expansion boards.
 */
declare class DeckEditor {
  /**
   * Creates a new deck editor with a new, empty `Deck` attached.
   */
  constructor();
  /**
   * Creates a new deck editor for the specified `Deck`.
   */
  constructor(p0: Deck);
  /**
   * Return the deck instance the editor controls for non-interactive editing.
   */
  getDeck(): Deck;
  /**
   * Returns the active deck page, or `null`.
   */
  getActivePage(): Page;
  /**
   * Returns the page view of the currently edited page, or `null`.
   */
  getActivePageView(): PageView;
  /**
   * Creates an instance of the tile with the specified name.
   */
  createStandardTile(p0: string): JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">;
  tabbedPanesReordered(p0: JavaObject<"ca.cgjennings.ui.JReorderableTabbedPane">, p1: number, p2: number): void;
  /**
   * Selects the paper closest to the specified dimensions of those currently
   * included in the deck's paper list. This method is provided as a
   * convenience for scripts that are setting up expansion boards. (Note that
   * if the paper is for a specific game, you may need to set that game's code
   * in the deck's private settings and reload the paper list before the
   * desired size will be available.)
   */
  selectBestPaper(p0: number, p1: number): void;
  /**
   * Create a new, blank page and add it to the end of the deck.
   */
  addPage(): Page;
  addCards(p0: JavaObject<"java.lang.Object">[]): void;
  addCards(p0: JavaObject<"java.util.List">): void;
  populateFieldsFromComponent(): void;
  redrawPreview(): void;
  canPerformCommand(p0: JavaObject<"ca.cgjennings.apps.arkham.commands.AbstractCommand">): boolean;
  isCommandApplicable(p0: JavaObject<"ca.cgjennings.apps.arkham.commands.AbstractCommand">): boolean;
  performCommand(p0: JavaObject<"ca.cgjennings.apps.arkham.commands.AbstractCommand">): void;
  replaceEditedComponent(p0: Deck): void;
  save(): void;
  handleOpenRequest(p0: Deck, p1: JavaObject<"java.io.File">): void;
  /**
   * Displays a dialog that allows the user to print the deck. If the user
   * elects to proceed with the print, `#printImpl` will be called to
   * perform the actual printing.
   * 
   * <p>
   * The displayed dialog also allows the user to modify page splitting
   * options, which are used to tile large deck pages onto a smaller physical
   * page size.
   */
  print(): void;
  /**
   * Prints the content of this deck editor. If a direct print is specified,
   * then then no further deck-related options are offered first. Only the
   * platform-specific print dialog, if any, is displayed before printing
   * begins.
   */
  print(p0: boolean): void;
  print(p0: JavaObject<"java.awt.Graphics">, p1: JavaObject<"java.awt.print.PageFormat">, p2: number): number;
  setPaperProperties(p0: PaperProperties): void;
  removeCurrentPage(): void;
  setCurrentPage(p0: number): void;
  addFilesToCardList(p0: JavaObject<"java.io.File">[]): void;
  fileChanged(p0: JavaObject<"java.io.File">, p1: JavaObject<"ca.cgjennings.io.FileChangeMonitor.ChangeType">): void;
  dispose(): void;
  setGameComponent(p0: Deck): void;
  getSelectedPageIndex(): number;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_DeckEditor = DeckEditor;

/**
 * A wrapper for `Printable`s that updates the currently displayed
 * `BusyDialog`'s progress bar to reflect the currently printing page
 * index.
 */
declare class MonitoredPrintable {
  /**
   * Creates a new monitored printable that delegates printing to the
   * specified Printable.
   */
  constructor(p0: JavaObject<"java.awt.print.Printable">, p1: number);
  print(p0: JavaObject<"java.awt.Graphics">, p1: JavaObject<"java.awt.print.PageFormat">, p2: number): number;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_MonitoredPrintable = MonitoredPrintable;

/**
 * A page layout of card sheets.
 */
declare class Page {
  constructor(p0: Deck);
  /**
   * Clone a PageItem and add the clone to the page; the new clone is
   * returned.
   */
  addCardFromTemplate(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">): JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">;
  /**
   * Add a new PageItem to this page.
   */
  addCard(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">): void;
  addCard(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">, p1: boolean): void;
  moveCardToFront(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">): void;
  moveCardToBack(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">): void;
  /**
   * Centers the content on the page. Finds the bounding box of all cards,
   * determines the translation needed to center that bounding box on the
   * page, and then applies the translation to each card.
   */
  centerContent(): void;
  /**
   * Snap an item into place relative to the highest intersecting item, if
   * any.
   */
  snapCard(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">): void;
  /**
   * Snaps a group of cards into place as a unit.
   */
  snapCard(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">[]): void;
  /**
   * Return the position that cards will snap to if snapped from their current
   * position.
   */
  getSnapPosition(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">[]): JavaObject<"java.awt.geom.Point2D">;
  /**
   * Remove a card from this page.
   */
  removeCard(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">): void;
  getCard(p0: number): JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">;
  getCards(): JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">[];
  getCardCount(): number;
  getCardAtLocation(p0: JavaObject<"java.awt.geom.Point2D">): JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">;
  getAllCardsAtLocation(p0: JavaObject<"java.awt.geom.Point2D">): JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">[];
  /**
   * Returns the card with the highest Z-index that overlaps with this card,
   * or `null` if the card does not overlap with any other card.
   */
  getOverlappedCard(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">): JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">;
  getCardToSnapTo(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">, p1: JavaObject<"java.util.EnumSet">): JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">;
  clone(): Page;
  getView(): PageView;
  setView(p0: PageView): void;
  getDeck(): Deck;
  setTitle(p0: string): void;
  getTitle(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_Page = Page;

/**
 * A view of a page of cards that forms part of a deck.
 */
declare class PageView {
  /**
   * If `true`, feedback about view performance will be printed at the
   * top of the view. This is initially `true` only if the release type
   * is `DEVELOPMENT`, but it can be changed at any time.
   */
  static DEBUG_DRAW: boolean;
  /**
   * Common deck commands use this property key to determine which key they
   * should be bound to in the page view. They are commonly bound to simple
   * keys that are unsuitable for use as global accelerators, like F for Move
   * to Front.
   */
  static readonly PAGE_VIEW_ACTION_KEY: string;
  constructor();
  static readonly HIGH_DPI: number;
  static readonly MEDIUM_DPI: number;
  static readonly LOW_DPI: number;
  /**
   * Repaints the part of the view covered by an item.
   */
  repaint(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">): void;
  /**
   * Repaints the area of the view that is covered by a rectangle in the
   * document coordinate system. The area will be converted to the the view
   * coordinate system, and if part of the rectangle is currently visible in
   * the view then that part of the view will be repainted.
   */
  repaint(p0: JavaObject<"java.awt.geom.Rectangle2D.Double">): void;
  addToSelection(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">): void;
  removeFromSelection(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">): void;
  setSelection(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">): void;
  isSelected(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">): boolean;
  static readonly PAGE: JavaObject<"java.awt.Color">;
  static readonly BORDER: JavaObject<"java.awt.Color">;
  static readonly MARGIN: JavaObject<"java.awt.Color">;
  static readonly GRID: JavaObject<"java.awt.Color">;
  static readonly CROP: JavaObject<"java.awt.Color">;
  static readonly INACTIVE_HANDLE: JavaObject<"java.awt.Color">;
  static readonly ACTIVE_HANDLE: JavaObject<"java.awt.Color">;
  static readonly GRID_OUTLINE: JavaObject<"java.awt.Color">;
  static readonly SELECTION: JavaObject<"java.awt.Color">;
  static readonly SELECTION_TAIL: JavaObject<"java.awt.Color">;
  static readonly SILHOUETTE: JavaObject<"java.awt.Color">;
  static readonly SILHOUETTE_OUTLINE: JavaObject<"java.awt.Color">;
  /**
   * Adjusts the zoom level of the view by a number of "ticks", as if the user
   * had rotated a mouse wheel the specified number of steps.
   */
  adjustZoomBySteps(p0: number): void;
  /**
   * Returns the zoom factor of the view; this is a positive value where 1
   * represents 100% zoom.
   */
  getZoom(): number;
  /**
   * Changes the zoom factor to the specified level. If the zoom level is out
   * of range, it will be clamped to the nearest acceptable value.
   */
  setScale(p0: number): void;
  centerOver(p0: number, p1: number): void;
  setViewLocation(p0: number, p1: number): void;
  getViewLocation(): JavaObject<"java.awt.geom.Point2D">;
  getViewX(): number;
  getViewY(): number;
  panView(p0: number, p1: number): void;
  getPage(): Page;
  setPage(p0: Page): void;
  /**
   * Scrolls the view, if necessary, to make the specified rectangle visible.
   * There is a limit to how much the view can be scrolled, as the view
   * ensures that some edge of the page is always visible. Therefore, it is
   * possible that the object will still not be visible after this is called.
   */
  ensureVisible(p0: JavaObject<"java.awt.geom.Rectangle2D">): void;
  /**
   * Returns the position within the page for a given point in the view
   * component.
   */
  viewToDocument(p0: number, p1: number): JavaObject<"java.awt.geom.Point2D.Double">;
  /**
   * Returns a rectangle in document coordinates that covers the same area of
   * the document space as a rectangle in view coordinates covers in the view.
   */
  viewToDocument(p0: JavaObject<"java.awt.Rectangle">): JavaObject<"java.awt.geom.Rectangle2D.Double">;
  /**
   * Returns the position within the view component for a given point in the
   * page coordinates.
   */
  documentToView(p0: number, p1: number): JavaObject<"java.awt.Point">;
  /**
   * Returns a rectangle in view coordinates that covers a rectangle in
   * document coordinates. Note that the returned rectangle is not restricted
   * the visible part of the view.
   */
  documentToView(p0: JavaObject<"java.awt.geom.Rectangle2D">): JavaObject<"java.awt.Rectangle">;
  pageChangeEvent(): void;
  setOptionLabel(p0: JavaObject<"javax.swing.JLabel">): void;
  getOptionLabel(): JavaObject<"javax.swing.JLabel">;
  isEditable(): boolean;
  setEditable(p0: boolean): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_PageView = PageView;

/**
 * `PaperProperties` are immutable objects that describe the properties of
 * the paper used in a deck.
 */
declare class PaperProperties {
  /**
   * A constant that indicates the portrait orientation (in which the width is
   * the shortest dimension).
   */
  static readonly PORTRAIT: boolean;
  /**
   * A constant that indicates the landscape orientation (in which the width
   * is the longest dimension).
   */
  static readonly LANDSCAPE: boolean;
  /**
   * The maximum size for a paper dimension, in points. This is the same value
   * as `Deck#MAX_PAPER_SIZE`.
   */
  static readonly MAX_PAPER_SIZE: number;
  /**
   * Create a new paper properties object using default dimensions that match
   * the "North American Letter" paper size.
   */
  constructor();
  /**
   * Create a new paper property description. Note that the width and height
   * can be given in any order. The actual width and height dimensions will be
   * determined automatically from the orientation. The paper name is
   * localized automatically if the name begins with '@'. The localized name
   * is determined as if by `Language.string( name.substring(1) )`.
   */
  constructor(p0: string, p1: number, p2: number, p3: boolean);
  /**
   * Create a new paper property description. Note that the width and height
   * can be given in any order. The actual width and height dimensions will be
   * determined automatically from the orientation.
   */
  constructor(p0: string, p1: number, p2: number, p3: boolean, p4: number, p5: number);
  /**
   * Create a new paper property description. Note that the width and height
   * can be given in any order. The actual width and height dimensions will be
   * determined automatically from the orientation.
   */
  constructor(p0: string, p1: number, p2: number, p3: boolean, p4: number, p5: number, p6: boolean, p7: JavaObject<"gamedata.Game">);
  /**
   * Creates a paper properties object from a print media description.
   */
  constructor(p0: JavaObject<"javax.print.attribute.standard.MediaSize">, p1: boolean);
  /**
   * Creates a paper properties object from a print media description.
   */
  constructor(p0: JavaObject<"javax.print.attribute.standard.MediaSize">, p1: boolean, p2: number, p3: number);
  /**
   * Returns the name for this paper type.
   */
  getName(): string;
  /**
   * Returns the internal name for this paper type. The internal name is the
   * name that the paper was created with. This will be the same value as
   * `#getName()` unless the paper was created with a localizable
   * `@`-name.
   */
  getInternalName(): string;
  /**
   * Returns the page width in points (1/72 inch).
   */
  getPageWidth(): number;
  /**
   * Returns the page height in points (1/72 inch).
   */
  getPageHeight(): number;
  /**
   * Returns the page dimensions as an immutable `PrintDimensions`
   * instance. The dimensions will reflect the page's orientation.
   */
  getPrintDimensions(): JavaObject<"ca.cgjennings.apps.arkham.sheet.PrintDimensions">;
  /**
   * Returns the distance between grid lines, in points (1/72 inch).
   */
  getGridSeparation(): number;
  /**
   * Returns the margin around page edges, in points (1/72 inch).
   */
  getMargin(): number;
  /**
   * Returns `true` if this page uses portrait orientation. (The
   * definition of `#PORTRAIT` is such that the value returned from this
   * method and the value returned from `#getOrientation` are
   * identical.)
   */
  isPortraitOrientation(): boolean;
  /**
   * Returns `#PORTRAIT` or `#LANDSCAPE` depending on the
   * orientation. (This returns exactly the same value as
   * `#isPortraitOrientation()`).
   */
  getOrientation(): boolean;
  /**
   * Returns `true` if this describes a physical paper type; that is, if
   * it matches real-world paper sizes that might fit in a particular printer
   * model.
   */
  isPhysical(): boolean;
  /**
   * Returns the game code for the `Game` that this paper type is
   * associated with. If the paper type is not associated with a game, this
   * will be `Game#ALL_GAMES_CODE`.
   */
  getGameCode(): string;
  /**
   * Returns a `PaperProperties` with the same dimensions as this paper
   * but with the requested orientation. If the orientation matches this
   * paper's orientation, this instance is returned. Otherwise, a new instance
   * is returned with the requested orientation.
   */
  deriveOrientation(p0: boolean): PaperProperties;
  /**
   * Create a `PageFormat` object that is compatible with this
   * `PaperProperties`. `PageFormat`s are used by the printing
   * system to describe physical pages. If `applyMargins` is
   * `true`, then the imageable area of the resulting `PageFormat`
   * will be reduced to account for the margin. Otherwise, the imageable area
   * will be set to the entire page.
   */
  createCompatiblePageFormat(p0: boolean): JavaObject<"java.awt.print.PageFormat">;
  /**
   * Create an image compatible with the dimensions of this
   * `PaperProperties`. The size of the image will be determined by the
   * page size and the resolution, specified in pixels per inch. The new image
   * will be filled with solid white.
   */
  createCompatibleImage(p0: number): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns a localized description of the paper type.
   */
  toString(): string;
  /**
   * Returns `true` if another properties instance has the same
   * dimensions, orientation, grid size, margin, and name as this instance.
   */
  equals(p0: JavaObject<"java.lang.Object">): boolean;
  hashCode(): number;
  /**
   * The natural ordering of paper properties instances sorts them by their
   * string representation using the interface language's collator.
   * <p>
   * <b>Note:</b> This ordering is incompatible with the definition of
   * `#equals`.
   */
  compareTo(p0: PaperProperties): number;
  getIcon(): JavaObject<"javax.swing.Icon">;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_PaperProperties = PaperProperties;

/**
 * Organizes the available paper sizes into various sets broken down by
 * characteristics and allows registration of new paper sizes. Strange Eons
 * maintains several sets of paper sizes for different purposes. Using this
 * class you can request all of the available paper sizes that match a
 * particular description. The description is defined using a map. The map
 * contains keys for properties that you are interested in matching, and each
 * key maps to a value describing the attribute that a matching paper will have.
 * In addition to this general matching capability, some static methods are
 * provided to look up commonly used sets. The papers that match a given request
 * will be described using instances of the `PaperProperties` class.
 */
declare class PaperSets {
  /**
   * Add this key to the request map to specify whether papers should be
   * physical or virtual.
   */
  static readonly KEY_CONCRETENESS: JavaObject<"java.lang.Object">;
  /**
   * Value for papers that represent a true physical paper size, such as A4 or
   * Letter.
   */
  static readonly VALUE_CONCRETENESS_PHYSICAL: JavaObject<"java.lang.Object">;
  /**
   * Value for papers that represent a virtual paper size, like the size of a
   * board for a board game. These sizes are used to guide design rather than
   * representing the actual size of the paper that will be printed on.
   * Typically, decks that use virtual paper sizes are printed by splitting
   * the virtual paper over multiple physical pages.
   */
  static readonly VALUE_CONCRETENESS_VIRTUAL: JavaObject<"java.lang.Object">;
  /**
   * Add this key to the request map to specify whether papers from the
   * built-in, user-defined, or temporary groups should be included.
   */
  static readonly KEY_ORIGIN: JavaObject<"java.lang.Object">;
  /**
   * Value for the default paper sizes that come built into Strange Eons.
   */
  static readonly VALUE_ORIGIN_BUILT_IN: JavaObject<"java.lang.Object">;
  /**
   * Value for paper sizes that have been registered as temporary papers by
   * plug-ins.
   */
  static readonly VALUE_ORIGIN_TEMPORARY: JavaObject<"java.lang.Object">;
  /**
   * Value for paper sizes that the user has defined as custom paper sizes.
   */
  static readonly VALUE_ORIGIN_USER_DEFINED: JavaObject<"java.lang.Object">;
  /**
   * Add this key to the request map to specify whether papers should have
   * portrait or landscape orientation.
   */
  static readonly KEY_ORIENTATION: JavaObject<"java.lang.Object">;
  /**
   * Value to request paper sizes with landscape orientation (wider than they
   * are tall).
   */
  static readonly VALUE_ORIENTATION_LANDSCAPE: JavaObject<"java.lang.Object">;
  /**
   * Value to request paper sizes with portrait orientation (taller than they
   * are wide).
   */
  static readonly VALUE_ORIENTATION_PORTRAIT: JavaObject<"java.lang.Object">;
  /**
   * Add this key to the request map to specify the game to which the paper
   * belongs. The value is an instance of `Game`. If set, it will filter
   * out papers that were registered for any other game, but not papers that
   * were registered for all games. That is, the papers in the returned set
   * will either not be tied to a particular game, or will be tied to the
   * specified game. If the value is `#VALUE_DONT_CARE` (the default),
   * then all papers will match regardless of game. If the value is
   * `Game#getAllGamesInstance()`, then the papers in the returned set
   * will not be associated with a particular game.
   */
  static readonly KEY_GAME: JavaObject<"java.lang.Object">;
  /**
   * Add this key with a value of type `Number` to specify a maximum
   * size (in points). All matching papers will have both a width and a height
   * that is less than or equal to this value.
   */
  static readonly KEY_MAXIMUM_SIZE: JavaObject<"java.lang.Object">;
  /**
   * Add this key with a value of type `Number` to specify a minimum
   * size (in points). All matching papers will have both a width and a height
   * that is greater than or equal to this value.
   */
  static readonly KEY_MINIMUM_SIZE: JavaObject<"java.lang.Object">;
  /**
   * Add this key with a value of type `PaperProperties` to specify that
   * all returned papers must have a smaller area than the specified target.
   */
  static readonly KEY_SMALLER_THAN: JavaObject<"java.lang.Object">;
  /**
   * Any key can be mapped to this value to indicate that it should not be
   * considered. This is also the default if a key is not present in the map.
   */
  static readonly VALUE_DONT_CARE: JavaObject<"java.lang.Object">;
  /**
   * Returns the paper type in the specified set that most closely matches the
   * platform-dependant default paper size. If the set is `null`, the
   * set of built-in, physical papers will be used.
   */
  static getDefaultPaper(p0: JavaObject<"java.util.Set">): PaperProperties;
  /**
   * Returns the paper type most similar to the specified target of those
   * candidates in the provided set. This method will only return `null`
   * if the set of candidates is empty.
   */
  static findBestPaper(p0: PaperProperties, p1: JavaObject<"java.util.Set">): PaperProperties;
  /**
   * Returns the paper in the candidate set that is the closest match for the
   * target size and orientation. If the width is greater then the height,
   * then only a landscape paper amongst the candidates will match. Otherwise,
   * only a portrait candidate will match. If there is no paper with the
   * correct orientation, `null` is returned. Otherwise, the paper
   * closest in size with the correct orientation is returned.
   */
  static findBestPaper(p0: number, p1: number, p2: JavaObject<"java.util.Set">): PaperProperties;
  /**
   * Returns a set of all built-in papers.
   */
  static getBuiltInPapers(): JavaObject<"java.util.Set">;
  /**
   * Returns a set of all currently registered temporary papers.
   */
  static getTemporaryPapers(): JavaObject<"java.util.Set">;
  /**
   * Temporarily adds a paper size that will last until the application exits.
   * This is used by plug-ins to add special paper sizes that are only
   * relevant as long as the plug-in is installed. A common case is the
   * plug-in for a game adding virtual paper sizes to represent expansion
   * boards for the game.
   * 
   * <p>
   * There is no need to add separate portrait and landscape versions of the
   * paper size; both will be generated automatically. Moreover, it does not
   * matter if the width and height parameters are supplied in a portrait
   * configuration or a landscape configuration.
   * 
   * <p>
   * The value of `marginInPoints` determines the size of the margin,
   * which is used as a visual cue for the designer (it does not prevent the
   * placement of objects, although most printers cannot print all the way to
   * their edges). The value of `marginInPoints` may be 0 to indicate no
   * margin.
   * 
   * <p>
   * The value of `gridInPoints` determines the spacing of a set of
   * equidistant grid lines. Components that are not snapped to other
   * components will normally snap to the nearest half-grid line. Either or
   * both of these values may be less than 0, in which case default values
   * will be used. If `name` starts with an at sign (@), then the rest
   * of the string is used as an interface language key to look up a localized
   * name.
   */
  static addTemporaryPaper(p0: string, p1: number, p2: number, p3: number, p4: number, p5: boolean, p6: JavaObject<"gamedata.Game">): void;
  /**
   * Returns a set of all user-defined paper types at the time that the method
   * is called.
   */
  static getUserDefinedPapers(): JavaObject<"java.util.Set">;
  /**
   * Replaces the current set of user-defined paper types with the specified
   * set. It is strongly recommended that the specified set be of a type that
   * uses an ordered iterator, such as `LinkedHashSet`, as this will
   * determine the order that the paper types will be written in. (Ordered
   * sets are always returned by the methods in this class.)
   * 
   * <p>
   * <b>Important:</b> This set should include only the portrait <b>or</b>
   * landscape version of each paper size. Portrait and landscape pairs will
   * be generated automatically when the list is read in using
   * `#getUserDefinedPapers()`.
   */
  static setUserDefinedPapers(p0: JavaObject<"java.util.Set">): void;
  /**
   * Returns an ordered set of all of the paper types that match the specified
   * criteria. The criteria are specified as a map using the keys and values
   * defined in this class.
   */
  static getMatchingPapers(p0: JavaObject<"java.util.Map">): JavaObject<"java.util.Set">;
  /**
   * Returns a model suitable for use in combo boxes that allows selection
   * from the specified set of paper types.
   */
  static setToComboBoxModel(p0: JavaObject<"java.util.Set">): JavaObject<"javax.swing.DefaultComboBoxModel">;
  /**
   * Returns a model suitable for use in `JList`s that allows selection
   * from the specified set of paper types.
   */
  static setToListModel(p0: JavaObject<"java.util.Set">): JavaObject<"javax.swing.DefaultListModel">;
  /**
   * Creates a set of paper types that match the contents of the specified
   * list or combo box model (`ComboBoxModel` extends
   * `ListModel`).
   */
  static modelToSet(p0: JavaObject<"javax.swing.ListModel">): JavaObject<"java.util.Set">;
  /**
   * A utility method that returns a new list cell renderer suitable for
   * displaying a list of paper types. Using this method ensures consistency
   * for paper lists and combo boxes.
   */
  static createListCellRenderer(): JavaObject<"javax.swing.ListCellRenderer">;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_PaperSets = PaperSets;

/**
 * Prints large virtual pages by tiling them over multiple physical pages.
 */
declare class PaperSplitter {
  /**
   * Create a layout for splitting a virtual page over one or more physical
   * ones. If the two paper types are the same, returns a special
   * configuration that maps the two pages to each other exactly. Otherwise, a
   * layout is created as follows:
   * <p>
   * The printable area of each page is taken to be its margin. The upper-left
   * corner of the document is mapped to the upper-left margin of the first
   * page. The following pages assume that only the area within the margins
   * was printed, and adjust the page to line up that edge with the margin of
   * the next page.
   */
  constructor(p0: PaperProperties, p1: PaperProperties);
  /**
   * Returns the offset to translate the virtual graphics context by to map it
   * to a physical page.
   */
  getPrintOffsetForPage(p0: number): JavaObject<"java.awt.geom.Point2D">;
  /**
   * Given a physical page number, determine the number of the virtual page
   * being printed (assuming that they are all the same size). Essentially,
   * this is `floor(physicalPage/getPhysicalPagesPerPage())`.
   */
  getVirtualPageForPage(p0: number): number;
  /**
   * Given a physical page number in the final printed document, returns its
   * tile column.
   */
  getPhysicalColumn(p0: number): number;
  /**
   * Given a physical page number in the final printed document, returns its
   * tile row.
   */
  getPhysicalRow(p0: number): number;
  /**
   * Returns the number of columns of physical pages required for each virtual
   * page.
   */
  getPhysicalColumns(): number;
  /**
   * Returns the number of rows of physical pages required for each virtual
   * page.
   */
  getPhysicalRows(): number;
  /**
   * Returns the number of physical pages required for each virtual page.
   */
  getPhysicalPagesPerPage(): number;
  /**
   * Returns the total number of physical pages needed to print a document.
   */
  getTotalPhysicalPagesRequired(p0: number): number;
  /**
   * Returns a printable capable of printing physical pages by delegating to a
   * printable that prints virtual pages. If the virtual printable takes up
   * more than one physical page, then it will be printed multiple times using
   * different translation and clip settings to cover the matching physical
   * pages.
   */
  createPrintable(p0: JavaObject<"java.awt.print.Printable">): JavaObject<"java.awt.print.Printable">;
  /**
   * Returns the index of the last physical page that was printed using a
   * Printable instance created with
   * `#createPrintable(java.awt.print.Printable)`. This is provided
   * mainly for debugging from within the virtual printable's `print`
   * method.
   */
  getPhysicalPageBeingPrinted(): number;
  isPrintableBounded(): boolean;
  setPrintableBounded(p0: boolean): void;
  getPrintableFrameWidth(): number;
  setPrintableFrameWidth(p0: number): void;
  getPrintableFrameColor(): JavaObject<"java.awt.Color">;
  setPrintableFrameColor(p0: JavaObject<"java.awt.Color">): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_PaperSplitter = PaperSplitter;

/**
 * Creates simple PDF documents. PDF support is not built in; to use this class
 * the `core-PDFOutput.selibrary` library must be installed. (That library
 * provides a concrete implementation of the `PDFWriter` interface defined
 * in this class.) You can test whether PDF support is available by calling
 * `#isAvailable()`.
 * 
 * <p>
 * For easy PDF creation, use one of the static `#printToPDF printToPDF`
 * methods that take a `Printable` or `DeckEditor`. Alternatively,
 * call `#createPDFWriter()` to obtain a high-level interface to the PDF
 * engine.
 */
declare class PDFPrintSupport {
  /**
   * Returns `true` if PDF support is available.
   */
  static isAvailable(): boolean;
  /**
   * Prints the contents of any `Printable` object to a PDF file.
   */
  static printToPDF(p0: string, p1: JavaObject<"java.awt.print.PageFormat">, p2: JavaObject<"java.awt.print.Printable">, p3: JavaObject<"java.io.File">): void;
  /**
   * Prints the contents of any `Printable` object to a PDF file.
   */
  static printToPDF(p0: string, p1: PaperProperties, p2: JavaObject<"java.awt.print.Printable">, p3: JavaObject<"java.io.File">): void;
  /**
   * Prints a the contents of a deck to a PDF file.
   */
  static printToPDF(p0: DeckEditor, p1: JavaObject<"java.io.File">): void;
  /**
   * Returns a new instance of a `PDFWriter`.
   */
  static createPDFWriter(): JavaObject<"ca.cgjennings.apps.arkham.deck.PDFPrintSupport.PDFWriter">;
  /**
   * Returns the default output quality level for new `Configuration`s.
   */
  static getDefaultOutputQuality(): number;
  /**
   * Sets the default output quality level. This is a value between 0 and 1
   * inclusive, where higher values suggest higher quality output, generally
   * at the cost of larger file size. This is the default quality level for
   * new `Configuration`s.
   */
  static setDefaultOutputQuality(p0: number): void;
  /**
   * Sets the name of the concrete `PDFWriter` class to use.
   */
  static setImplementationClassName(p0: string): void;
  /**
   * Returns the name of the concrete `PDFWriter` class to use.
   */
  static getImplementationClassName(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_PDFPrintSupport = PDFPrintSupport;

/**
 * The palette window that displays the location and size of the selected deck
 * object(s).
 */
declare class PropertyPalette {
  /**
   * Returns the global `PropertyPalette` window.
   */
  static getShared(): PropertyPalette;
  setVisible(p0: boolean): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_PropertyPalette = PropertyPalette;

/**
 * A registry of prototype `PageItem`s for all items that appear in the
 * <b>Tools</b> tab of a deck editor. This can be used to add new tool types.
 */
declare class Tools {
  /**
   * Register a new tool to be listed in the <b>Tools</b> tab of the deck
   * editor.
   */
  static register(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">): void;
  /**
   * Removes a tool from the list of registered tools. If the prototype is not
   * registered, does nothing.
   */
  static unregister(p0: JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">): void;
  /**
   * Returns the prototypes of all currently registered tools, in order of
   * registration.
   */
  static getRegisteredTools(): JavaObject<"ca.cgjennings.apps.arkham.deck.item.PageItem">[];
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_Tools = Tools;

/**
 * This class tracks and updates the current state of deck-related view options,
 * such as whether drag handles should be shown.
 */
declare class ViewOptions {
  /**
   * Returns `true` if the handles for grabbing and manipulating aspects
   * of page items (such as size, rotation, etc.) are painted.
   */
  static isDragHandlePainted(): boolean;
  /**
   * Sets whether the handles for grabbing and manipulating aspects of page
   * items (such as size, rotation, etc.) should be painted.
   */
  static setDragHandlePainted(p0: boolean): void;
  /**
   * Returns `true` if the page margins are shown.
   */
  static isMarginPainted(): boolean;
  /**
   * Sets whether the page margins are shown.
   */
  static setMarginPainted(p0: boolean): void;
  /**
   * Returns `true` if the grid is shown.
   */
  static isGridPainted(): boolean;
  /**
   * Sets whether the page grid is shown.
   */
  static setGridPainted(p0: boolean): void;
}
declare type JavaType_ca_cgjennings_apps_arkham_deck_ViewOptions = ViewOptions;

