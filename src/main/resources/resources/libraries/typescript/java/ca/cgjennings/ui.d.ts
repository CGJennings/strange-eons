// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * An icon that animates through a series of images at a fixed rate. This has a
 * similar effect to setting a GIF image on an icon, without the drawbacks of
 * the GIF image format.
 */
declare class AnimatedIcon {
  /**
   * Create an AnimatedIcon using the default frame rate (approximately 16
   * fps).
   */
  constructor(p0: JavaObject<"javax.swing.JComponent">, ...p1: JavaObject<"java.awt.Image">[]);
  /**
   * Create an AnimatedIcon that will repeat endlessly.
   */
  constructor(p0: JavaObject<"javax.swing.JComponent">, p1: number, ...p2: JavaObject<"java.awt.Image">[]);
  /**
   * Create an AnimatedIcon.
   */
  constructor(p0: JavaObject<"javax.swing.JComponent">, p1: number, p2: number, ...p3: JavaObject<"java.awt.Image">[]);
  /**
   * Gets the currently displayed frame.
   */
  getCurrentFrame(): number;
  /**
   * Set the currently displayed frame.
   */
  setCurrentFrame(p0: number): void;
  /**
   * Get the cycles to complete before animation stops.
   */
  getCycles(): number;
  /**
   * Specify the number of times to repeat each animation sequence, or cycle.
   */
  setCycles(p0: number): void;
  /**
   * Gets the delay between frames, in ms.
   */
  getDelay(): number;
  /**
   * Sets the delay between frames, in ms. To set the frame rate in frames per
   * second, use `setDelay( 1000/frameRate )`.
   */
  setDelay(p0: number): void;
  /**
   * Returns the frame with the specified index.
   */
  getFrame(p0: number): JavaObject<"java.awt.Image">;
  /**
   * Returns the number of frames in the animation.
   */
  getFrameCount(): number;
  /**
   * Pause the animation.
   */
  pause(): void;
  /**
   * Continue the animation from where the animation was paused, or restart it
   * if it has completed.
   */
  play(): void;
  /**
   * Stop the animation.
   */
  stop(): void;
  /**
   * Gets the width of this icon.
   */
  getIconWidth(): number;
  /**
   * Gets the height of this icon.
   */
  getIconHeight(): number;
  /**
   * Paint the current frame
   */
  paintIcon(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"java.awt.Graphics">, p2: number, p3: number): void;
}
declare type JavaType_ca_cgjennings_ui_AnimatedIcon = AnimatedIcon;

/**
 * A border that creates an arc along two sides of the component.
 */
declare class ArcBorder {
  static readonly ARC_LEFT_TOP: number;
  static readonly ARC_TOP_RIGHT: number;
  static readonly ARC_RIGHT_BOTTOM: number;
  static readonly ARC_BOTTOM_LEFT: number;
  constructor();
  constructor(p0: number, p1: number);
  constructor(p0: number, p1: JavaObject<"java.awt.Color">, p2: number);
  constructor(p0: number, p1: number, p2: number, p3: number);
  constructor(p0: number, p1: JavaObject<"java.awt.Color">, p2: number, p3: number, p4: number);
  getArcEdges(): number;
  setArcEdges(p0: number): void;
  getArcSize(): number;
  setArcSize(p0: number): void;
  getHardening(): number;
  setHardening(p0: number): void;
  getThickness(): number;
  setThickness(p0: number): void;
  getColor(): JavaObject<"java.awt.Color">;
  setColor(p0: JavaObject<"java.awt.Color">): void;
  getBorderInsets(p0: JavaObject<"java.awt.Component">): JavaObject<"java.awt.Insets">;
  getBorderInsets(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"java.awt.Insets">): JavaObject<"java.awt.Insets">;
  paintBorder(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"java.awt.Graphics">, p2: number, p3: number, p4: number, p5: number): void;
}
declare type JavaType_ca_cgjennings_ui_ArcBorder = ArcBorder;

/**
 * An adapter for the document in the `JTextComponent` of a
 * `JComboBox` that extends the `JComboBox` to automatically
 * complete the field text using entries from the combo box list.
 */
declare class AutocompletionDocument {
  /**
   * Create a new `AutocompletionDocument` that is wrapped around the
   * existing document within a combo box. The combo box's editor must be a
   * subclass of `JTextComponent`.
   * <p>
   * The new document is not installed in the combo box, so autocompletion is
   * not started automatically. To easily create and install an adapter when
   * possible, use `#install(JComboBox)`.
   */
  constructor(p0: JavaObject<"javax.swing.JComboBox">);
  /**
   * Return the original document that is being wrapped by this adapter.
   */
  getDocument(): JavaObject<"javax.swing.text.Document">;
  /**
   * Return the `JComboBox` that this document is autocompleting.
   */
  getComboBox(): JavaObject<"javax.swing.JComboBox">;
  /**
   * Create and install an `AutocompletionDocument` on an existing
   * `JComboBox`, causing it to begin autocompleting the text field
   * content.
   */
  static install(p0: JavaObject<"javax.swing.JComboBox">): AutocompletionDocument;
  /**
   * Create and install an `AutocompletionDocument` on an existing
   * `JComboBox`, causing it to begin autocompleting the text field
   * content.
   */
  static install(p0: JavaObject<"javax.swing.JComboBox">, p1: boolean): AutocompletionDocument;
  remove(p0: number, p1: number): void;
  insertString(p0: number, p1: string, p2: JavaObject<"javax.swing.text.AttributeSet">): void;
  /**
   * Return the list order `Collator`, or `null` if none is set.
   */
  getCollator(): JavaObject<"java.text.Collator">;
  /**
   * If set to a non-`null` object, it is assumed that list elements are
   * sorted according to `collator`. A faster search algorithm can be
   * employed when looking for an autocomplete match.
   */
  setCollator(p0: JavaObject<"java.text.Collator">): void;
  getLength(): number;
  addDocumentListener(p0: JavaObject<"javax.swing.event.DocumentListener">): void;
  removeDocumentListener(p0: JavaObject<"javax.swing.event.DocumentListener">): void;
  addUndoableEditListener(p0: JavaObject<"javax.swing.event.UndoableEditListener">): void;
  removeUndoableEditListener(p0: JavaObject<"javax.swing.event.UndoableEditListener">): void;
  getProperty(p0: JavaObject<"java.lang.Object">): JavaObject<"java.lang.Object">;
  putProperty(p0: JavaObject<"java.lang.Object">, p1: JavaObject<"java.lang.Object">): void;
  getText(p0: number, p1: number): string;
  getText(p0: number, p1: number, p2: JavaObject<"javax.swing.text.Segment">): void;
  getStartPosition(): JavaObject<"javax.swing.text.Position">;
  getEndPosition(): JavaObject<"javax.swing.text.Position">;
  createPosition(p0: number): JavaObject<"javax.swing.text.Position">;
  getRootElements(): JavaObject<"javax.swing.text.Element">[];
  getDefaultRootElement(): JavaObject<"javax.swing.text.Element">;
  render(p0: JavaObject<"java.lang.Runnable">): void;
  getAutocompletion(): boolean;
  setAutocompletion(p0: boolean): void;
  isCaseSensitive(): boolean;
  setCaseSensitive(p0: boolean): void;
}
declare type JavaType_ca_cgjennings_ui_AutocompletionDocument = AutocompletionDocument;

/**
 * An icon that takes up space but paints nothing.
 */
declare class BlankIcon {
  /**
   * Creates a 16x16 blank icon.
   */
  constructor();
  /**
   * Creates a blank icon with equal width and height.
   */
  constructor(p0: number);
  /**
   * Creates a blank icon with the given width and height.
   */
  constructor(p0: number, p1: number);
  getIconHeight(): number;
  getIconWidth(): number;
  paintIcon(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"java.awt.Graphics">, p2: number, p3: number): void;
  derive(p0: number, p1: number): JavaObject<"ca.cgjennings.ui.theme.ThemedIcon">;
  disabled(): JavaObject<"ca.cgjennings.ui.theme.ThemedIcon">;
}
declare type JavaType_ca_cgjennings_ui_BlankIcon = BlankIcon;

/**
 * Shows a gradient of relative hue changes.
 */
declare class BrightnessLabel {
  constructor();
  setHue(p0: number): void;
  getHue(p0: number): number;
  paintComponent(p0: JavaObject<"java.awt.Graphics">): void;
}
declare type JavaType_ca_cgjennings_ui_BrightnessLabel = BrightnessLabel;

/**
 * Draws a border with a horizontal capsule shape, rounded on the ends and with
 * an optional thin border along the top and/or bottom.
 */
declare class CapsuleBorder {
  constructor();
  constructor(p0: number, p1: number, p2: number);
  constructor(p0: JavaObject<"java.awt.Paint">, p1: JavaObject<"java.awt.Paint">);
  constructor(p0: JavaObject<"java.awt.Paint">, p1: JavaObject<"java.awt.Paint">, p2: number, p3: number, p4: number);
  getBorderInsets(p0: JavaObject<"java.awt.Component">): JavaObject<"java.awt.Insets">;
  getBorderInsets(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"java.awt.Insets">): JavaObject<"java.awt.Insets">;
  isBorderOpaque(): boolean;
  paintBorder(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"java.awt.Graphics">, p2: number, p3: number, p4: number, p5: number): void;
  getCapWidth(): number;
  setCapWidth(p0: number): void;
  getCapPaint(): JavaObject<"java.awt.Paint">;
  setCapPaint(p0: JavaObject<"java.awt.Paint">): void;
  getBorderPaint(): JavaObject<"java.awt.Paint">;
  setBorderPaint(p0: JavaObject<"java.awt.Paint">): void;
  getTop(): number;
  setTop(p0: number): void;
  getBottom(): number;
  setBottom(p0: number): void;
}
declare type JavaType_ca_cgjennings_ui_CapsuleBorder = CapsuleBorder;

/**
 * A simple audio clip player intended to play audio cues as part of a user
 * interface. The player is intentionally transparent with respect to failure;
 * if a clip fails to load or the system does not have audio support, the player
 * will not throw an exception. This prevents surprise failures on rare systems
 * that do not have audio support, but it also means that these audio cues
 * should never be the only means of providing feedback.
 * 
 * <p>
 * New clip players are constructed by providing a reference to the audio file
 * that contains the clip to play. This is either a `File` or a
 * `URL`. The constructor also specifies whether a clip should be looped.
 * An unlooped clip will play once each time `#play()` is called. A looped
 * clip will continue to play, repeating as necessary, until it is explicitly
 * stopped.
 */
declare class ClipPlayer {
  /**
   * Create a `ClipPlayer` for an audio clip stored in a file. If the
   * clip cannot be read from the file, the player will do nothing when
   * `#play()` is called and `#isClipValid()` will return
   * `false`.
   */
  constructor(p0: JavaObject<"java.io.File">, p1: boolean);
  /**
   * Create a `ClipPlayer` for a an audio clip stored at a URL. If the
   * clip cannot be read, the player will do nothing when `#play()` is
   * called and `#isClipValid()` will return `false`.
   */
  constructor(p0: JavaObject<"java.net.URL">, p1: boolean);
  /**
   * Play the audio clip. If set to loop, the clip will continue to play until
   * `#stop()` is called. If the clip is invalid, nothing happens. If
   * the clip is already playing, it will be restarted from the beginning.
   */
  play(): void;
  /**
   * If the clip is currently playing, stop playing it. If the clip is not
   * playing or is invalid, nothing happens.
   */
  stop(): void;
  /**
   * Close the clip player, freeing the associated audio system resources.
   * Subsequent calls to `#play()` will have no effect.
   */
  close(): void;
  /**
   * Returns `true` if the clip was loaded successfully and the system
   * is able to play it.
   */
  isClipValid(): boolean;
}
declare type JavaType_ca_cgjennings_ui_ClipPlayer = ClipPlayer;

/**
 * An alternative base class for custom tree cell renderers that renders the
 * focused cell correctly under the Nimbus look and feel.
 */
declare class DefaultTreeCellRenderer {
  constructor();
  getTreeCellRendererComponent(p0: JavaObject<"javax.swing.JTree">, p1: JavaObject<"java.lang.Object">, p2: boolean, p3: boolean, p4: boolean, p5: number, p6: boolean): JavaObject<"java.awt.Component">;
}
declare type JavaType_ca_cgjennings_ui_DefaultTreeCellRenderer = DefaultTreeCellRenderer;

/**
 * A `DocumentListener` that routes all events through
 * `changedUpdate`.
 */
declare class DocumentEventAdapter {
  constructor();
  insertUpdate(p0: JavaObject<"javax.swing.event.DocumentEvent">): void;
  removeUpdate(p0: JavaObject<"javax.swing.event.DocumentEvent">): void;
  changedUpdate(p0: JavaObject<"javax.swing.event.DocumentEvent">): void;
}
declare type JavaType_ca_cgjennings_ui_DocumentEventAdapter = DocumentEventAdapter;

/**
 * A drop-in replacement for `JEditorPane` with somewhat improved painting
 * quality and performance when rendering the text/html content type.
 */
declare class EditorPane {
  /**
   * Creates a new `EditorPane`. The document model is set to
   * `null`.
   */
  constructor();
  /**
   * Creates an `EditorPane` based on a specified URL for input.
   */
  constructor(p0: JavaObject<"java.net.URL">);
  /**
   * Creates an `EditorPane` based on a string containing a URL
   * specification.
   */
  constructor(p0: string);
  /**
   * Creates an `EditorPane` that has been initialized to the given text
   * by calling the `setContentType` and `setText` methods.
   */
  constructor(p0: string, p1: string);
  addNotify(): void;
}
declare type JavaType_ca_cgjennings_ui_EditorPane = EditorPane;

/**
 * An eye dropper component that the user can drag to select any colour on the
 * screen. To discover colours that the user selects, listen for changes to the
 * `#DROPPER_COLOR_CHANGED` property.
 * 
 * <p>
 * To work, `Robot` must be available. If not available, the control will
 * be set to disabled and invisible and will do nothing when dragged. To
 * determine if the eye dropper will work beforehand, call `#isSupported`.
 */
declare class EyeDropper {
  /**
   * The name of a property that changes while the user drags the eye dropper.
   * To listen for colour changes, add a property change listener for this
   * value. The new value of the property is the `Color` under the eye
   * dropper.
   */
  static readonly DROPPER_COLOR_CHANGED: string;
  /**
   * Creates a new eye dropper. If `#isSupported()` returns `true`
   * and the component is added to a window, the user will be able to drag the
   * eye dropper icon from the panel around the display in order to select
   * colours.
   */
  constructor();
  /**
   * Returns `true` if <i>any</i> `EyeDropper` is currently being
   * used to take colour samples.
   */
  static isCurrentlySampling(): boolean;
  /**
   * Sets whether the background colour of this control should be updated to
   * reflect the colour under the eye dropper as it is dragged.
   */
  setBackgroundMatched(p0: boolean): void;
  /**
   * Returns `true` if the background colour of this control is updated
   * to reflect the colour under the eye dropper as it is dragged.
   */
  isBackgroundMatched(): boolean;
  /**
   * Returns `true` if the eye dropper is usable on this platform. If
   * this returns `false`, the control can still be added to a layout
   * but it will be disabled and invisible.
   */
  static isSupported(): boolean;
}
declare type JavaType_ca_cgjennings_ui_EyeDropper = EyeDropper;

/**
 * Creates a file filter for a specified file type. The filter takes a
 * description of the file type and a list of matching extensions and creates a
 * suitable filter for the file type and filters out files that do not match the
 * extension (folders are not filtered out, to allow navigation).
 */
declare class FileNameExtensionFilter {
  /**
   * Creates a file name filter for files that match the specified extensions.
   * The provided description will be used as part of a description of the
   * file type, but the exact description may vary by platform.
   */
  constructor(p0: string, ...p1: string[]);
  /**
   * Returns `true` if the filter accepts the file; that is, if a file
   * chooser using the filter would display the file.
   */
  accept(p0: JavaObject<"java.io.File">): boolean;
  /**
   * Returns a human-friendly description of the filter.
   */
  getDescription(): string;
  /**
   * Returns `true` if the specified extension matches one of the
   * extensions in the filter.
   */
  matches(p0: string): boolean;
  /**
   * Returns a string description of the filter for debugging purposes.
   */
  toString(): string;
}
declare type JavaType_ca_cgjennings_ui_FileNameExtensionFilter = FileNameExtensionFilter;

/**
 * An extension of `PlainDocument` that transparently filters out certain
 * characters. A set of characters is provided as a string, and the filter
 * operates as either a white list (allowing only characters in the filter
 * string) or a black list (allowing all characters except those in the filter
 * string).
 */
declare class FilteredDocument {
  /**
   * Creates a filtered document that allows all characters.
   */
  constructor();
  /**
   * Creates a filtered document that filters out the characters in the filter
   * list.
   */
  constructor(p0: string);
  /**
   * Creates a filtered document with the specified filter characters and list
   * type.
   */
  constructor(p0: string, p1: boolean);
  /**
   * Sets whether the list is treated as a white list (`true`) or black
   * list (`false`).
   */
  setWhiteList(p0: boolean): void;
  /**
   * Returns `true` if the filter characters form a white list (list of
   * the allowed characters), or `false` if they form a black list (list
   * of excluded characters).
   */
  isWhiteList(): boolean;
  /**
   * Sets the list of characters to include/exclude.
   */
  setFilteredCharacters(p0: string): void;
  /**
   * Returns the characters being filtered as a string.
   */
  getFilteredCharacters(): string;
  /**
   * Performs filtering of characters when new text is inserted into the
   * document being calling the super implementation to actually insert the
   * (filtered) text.
   */
  insertString(p0: number, p1: string, p2: JavaObject<"javax.swing.text.AttributeSet">): void;
  /**
   * Returns a new document that filters out characters that are illegal in
   * Windows, *NIX file names.
   */
  static createFileNameDocument(): JavaObject<"javax.swing.text.PlainDocument">;
  /**
   * Returns a new document that filters out characters that are illegal in
   * Windows, *NIX file paths.
   * This is identical to the filter created with `#createFileNameDocument()`,
   * but it does not filter path characters.
   */
  static createFilePathDocument(): JavaObject<"javax.swing.text.PlainDocument">;
  /**
   * Returns a new document that filters out non-digits.
   */
  static createDigitDocument(): JavaObject<"javax.swing.text.PlainDocument">;
  /**
   * Returns a new document that filters out characters that are escaped in
   * property files.
   */
  static createPropertyKeyDocument(): JavaObject<"javax.swing.text.PlainDocument">;
  /**
   * Returns a new document that converts all text to lower case.
   */
  static createLowerCaseDocument(p0: JavaObject<"java.util.Locale">): JavaObject<"javax.swing.text.PlainDocument">;
  /**
   * Returns a new document that converts all text to upper case.
   */
  static createUpperCaseDocument(p0: JavaObject<"java.util.Locale">): JavaObject<"javax.swing.text.PlainDocument">;
  /**
   * Returns a new document that accepts hex digits. Alphabetic digits are
   * converted to upper case.
   */
  static createHexDocument(): JavaObject<"javax.swing.text.PlainDocument">;
  /**
   * Returns a document that only accepts characters that can appear in a Java
   * class name. Note that the document will not prevent the initial character
   * from being a digit.
   */
  static createJavaNameDocument(): JavaObject<"javax.swing.text.PlainDocument">;
  /**
   * Returns the result of filtering a string with the document's filter. As a
   * side effect, the document content will be replaced by the filtered text.
   */
  filterString(p0: string): string;
}
declare type JavaType_ca_cgjennings_ui_FilteredDocument = FilteredDocument;

/**
 * A model for `JList`s that supports filtering. The `ListModel`
 * methods `getElementAt` and `getSize` return values appropriate
 * for the applied filter. It is recommended that you get and set the selection
 * using values rather than indices.
 */
declare class FilteredListModel {
  constructor();
  constructor(p0: JavaObject<"java.lang.Object">[]);
  constructor(p0: JavaObject<"java.util.Collection">);
  add(p0: JavaObject<"java.lang.Object">): void;
  add(p0: number, p1: JavaObject<"java.lang.Object">): void;
  /**
   * Returns the item at the <i>unfiltered</i> index.
   */
  getItem(p0: number): JavaObject<"java.lang.Object">;
  /**
   * Returns the size of the <i>unfiltered</i> list.
   */
  getItemCount(): number;
  /**
   * Removes all elements from the list.
   */
  clear(): void;
  /**
   * Returns the index of the first object equal to `o`, ignoring the
   * current filter. This is useful when the list is an index into a list of
   * objects and the indexed object must be retrieved.
   */
  getUnfilteredIndex(p0: JavaObject<"java.lang.Object">): number;
  setFilter(p0: JavaObject<"ca.cgjennings.ui.FilteredListModel.ListFilter">): void;
  static createRegexFilter(p0: string): JavaObject<"ca.cgjennings.ui.FilteredListModel.ListFilter">;
  static createStringFilter(p0: string): JavaObject<"ca.cgjennings.ui.FilteredListModel.ListFilter">;
  /**
   * This is a convenience method that attaches this model to the current
   * document of the specified search field. When the text in the document
   * changes, the text from the field will be used to create a string filter,
   * which will then be applied to the list.
   */
  linkTo(p0: JFilterField, p1: JavaObject<"javax.swing.JList">, p2: boolean): void;
  /**
   * Captures the current selection for use with `#restoreSelection(JList, List)`.
   */
  static stashSelection(p0: JavaObject<"javax.swing.JList">): JavaObject<"java.util.List">;
  /**
   * Resores a previously stashed selection. This can be used to restore the selection
   * after the filter has been updated.
   */
  static restoreSelection(p0: JavaObject<"javax.swing.JList">, p1: JavaObject<"java.util.List">): void;
  getElementAt(p0: number): JavaObject<"java.lang.Object">;
  getSize(): number;
  /**
   * A filter that accepts all items.
   */
  static readonly ACCEPT_ALL_FILTER: JavaObject<"ca.cgjennings.ui.FilteredListModel.ListFilter">;
  /**
   * Returns a filter that accepts all items, of a type matching that of the list model.
   */
  static acceptAllFilter(): JavaObject<"ca.cgjennings.ui.FilteredListModel.ListFilter">;
}
declare type JavaType_ca_cgjennings_ui_FilteredListModel = FilteredListModel;

/**
 * A tree that displays the local file system folders, and supports selection of
 * one of these folders.
 */
declare class FolderTree {
  /**
   * Named property that can be listened for to detect selection changes.
   */
  static readonly FOLDER_SELECTED: string;
  /**
   * Creates a new folder tree starting at the local file system root.
   */
  constructor();
  /**
   * Creates a new folder tree starting from the specified root folder.
   */
  constructor(p0: JavaObject<"java.io.File">);
  /**
   * Returns the file system view used to obtain platform-specific folder
   * information.
   */
  getFileSystemView(): JavaObject<"javax.swing.filechooser.FileSystemView">;
  /**
   * Adds a listener for changes to the selected folder. This is a convenience
   * that adds a property change listener for the selection property.
   */
  addSelectionListener(p0: JavaObject<"java.beans.PropertyChangeListener">): void;
  /**
   * Removes a listener for changes to the selected folder. This is a
   * convenience that removes a property change listener for the selection
   * property.
   */
  removeSelectionListener(p0: JavaObject<"java.beans.PropertyChangeListener">): void;
  /**
   * Returns the currently selected folder.
   */
  getSelectedFolder(): JavaObject<"java.io.File">;
  /**
   * Sets the currently selected folder. If the parameter is `null`, a
   * default folder is used.
   */
  setSelectedFolder(p0: JavaObject<"java.io.File">): boolean;
  /**
   * Returns a tree path for the specified file, or `null`. If there are
   * multiple tree paths that are equivalent to the specified file, there is
   * no guarantee as to which is selected.
   */
  getTreePathForFolder(p0: JavaObject<"java.io.File">): JavaObject<"javax.swing.tree.TreePath">;
  /**
   * Given a tree path to a node in the tree, returns the file represented by
   * the node.
   */
  getFolderForTreePath(p0: JavaObject<"javax.swing.tree.TreePath">): JavaObject<"java.io.File">;
  /**
   * Updates the child nodes of the specified tree path. This may be called if
   * the file structure changes.
   */
  reloadChildren(p0: JavaObject<"javax.swing.tree.TreePath">): void;
  /**
   * Finds the child with the specified name that is a child node of the given
   * tree path.
   */
  findChild(p0: JavaObject<"javax.swing.tree.TreePath">, p1: string): JavaObject<"javax.swing.tree.TreePath">;
}
declare type JavaType_ca_cgjennings_ui_FolderTree = FolderTree;

/**
 * Shows a gradient of relative hue changes.
 */
declare class HueLabel {
  constructor();
  setHue(p0: number): void;
  getHue(p0: number): number;
  paintComponent(p0: JavaObject<"java.awt.Graphics">): void;
}
declare type JavaType_ca_cgjennings_ui_HueLabel = HueLabel;

/**
 * Paints an icon on the left or right side of a component, depending on reading
 * direction. Intended to be used to add decorative icons to text fields.
 */
declare class IconBorder {
  constructor();
  constructor(p0: JavaObject<"javax.swing.Icon">);
  constructor(p0: JavaObject<"java.net.URL">);
  constructor(p0: JavaObject<"javax.swing.Icon">, p1: boolean);
  constructor(p0: JavaObject<"java.net.URL">, p1: boolean);
  getIcon(): JavaObject<"javax.swing.Icon">;
  setIcon(p0: JavaObject<"javax.swing.Icon">): void;
  isIconOnRightSide(): boolean;
  setIconOnRightSide(p0: boolean): void;
  /**
   * Assuming that a component has this border installed on it, returns
   * `true` if a point in the component's coordinate space would be over
   * the icon.
   */
  isPointOverIcon(p0: JavaObject<"javax.swing.JComponent">, p1: number, p2: number): boolean;
  /**
   * Installs this border on a component by setting a new compound border on
   * the component with the existing border on the outside and this border on
   * the inside. Returns the new compound border.
   * <p>
   * If the component has no border, this border is simply set on the
   * component without creating a compound border.
   * <p>
   * If the component is an editable combo box, the icon will be installed on
   * the editor component if it is a `JComponent`.
   */
  install(p0: JavaObject<"javax.swing.JComponent">): JavaObject<"javax.swing.border.Border">;
  /**
   * Installs this border on a component and makes the icon border clickable.
   * This behaves exactly as for calling `#install`, except that the
   * border also responds to mouse events.
   */
  installClickable(p0: JavaObject<"javax.swing.JComponent">, p1: JavaObject<"javax.swing.Icon">, p2: JavaObject<"java.awt.event.ActionListener">, p3: JavaObject<"javax.swing.JPopupMenu">): JavaObject<"javax.swing.border.Border">;
  getBorderInsets(p0: JavaObject<"java.awt.Component">): JavaObject<"java.awt.Insets">;
  getBorderInsets(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"java.awt.Insets">): JavaObject<"java.awt.Insets">;
  isBorderOpaque(): boolean;
  paintBorder(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"java.awt.Graphics">, p2: number, p3: number, p4: number, p5: number): void;
  setOuterIconMargin(p0: number): void;
  getOuterIconMargin(): number;
  setInnerIconMargin(p0: number): void;
  getInnerIconMargin(): number;
  static applyLabelBorder(p0: JavaObject<"javax.swing.JComponent">, p1: string, p2: JavaObject<"javax.swing.Icon">, p3: JavaObject<"javax.swing.Icon">, p4: JavaObject<"java.awt.event.ActionListener">, p5: JavaObject<"javax.swing.JPopupMenu">): IconBorder;
}
declare type JavaType_ca_cgjennings_ui_IconBorder = IconBorder;

/**
 * May be implemented by classes that support a standard icon in order to have
 * that icon rendered by cell renderers.
 */
declare interface IconProvider {
  getIcon(): JavaObject<"javax.swing.Icon">;
}
declare type JavaType_ca_cgjennings_ui_IconProvider = IconProvider;

/**
 * An icon row combines two or more icons into a single icon by painting them in
 * a horizontal row.
 */
declare class IconRow {
  /**
   * Creates a new icon row with a default gap size of four pixels.
   */
  constructor(...p0: JavaObject<"javax.swing.Icon">[]);
  /**
   * Creates a new icon row with the specified gap size.
   */
  constructor(p0: number, ...p1: JavaObject<"javax.swing.Icon">[]);
  paintIcon(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"java.awt.Graphics">, p2: number, p3: number): void;
  getIconWidth(): number;
  getIconHeight(): number;
}
declare type JavaType_ca_cgjennings_ui_IconRow = IconRow;

/**
 * A `JList` of `JCheckBox` items.
 */
declare class JCheckList {
  constructor();
  constructor(p0: JavaObject<"java.lang.Object">[]);
  constructor(p0: JavaObject<"javax.swing.ListModel">);
  setCheckBox(p0: number, p1: boolean): void;
  getCheckBox(p0: number): boolean;
}
declare type JavaType_ca_cgjennings_ui_JCheckList = JCheckList;

declare class JCloseableTabbedPane {
  constructor();
  constructor(p0: number);
  constructor(p0: number, p1: number);
  insertTab(p0: string, p1: JavaObject<"javax.swing.Icon">, p2: JavaObject<"java.awt.Component">, p3: string, p4: number): void;
  editTitle(p0: number): void;
  setFont(p0: JavaObject<"java.awt.Font">): void;
  setTabForeground(p0: number, p1: JavaObject<"java.awt.Color">): void;
  setTabFont(p0: number, p1: JavaObject<"java.awt.Font">): void;
  fireTabClosing(p0: number, p1: boolean): void;
  addTabClosingListener(p0: TabClosingListener): void;
  removeTabClosingListener(p0: TabClosingListener): void;
  isAutocloseEnabled(): boolean;
  setAutocloseEnabled(p0: boolean): void;
  isDirty(p0: number): boolean;
  setDirty(p0: number, p1: boolean): void;
  /**
   * Close a tab without firing an event, as long as `#isTabClosable`
   * returns `true`. This allows you to close a tab voluntarily in
   * response to a tab closing event.
   */
  closeTab(p0: number): void;
  revalidate(): void;
}
declare type JavaType_ca_cgjennings_ui_JCloseableTabbedPane = JCloseableTabbedPane;

/**
 * A user interface control that cycles through a fixed set of options. This is
 * similar to a `JSpinner`, but the selected value cannot be edited with
 * the keyboard and the control has a button-like appearance rather than a
 * field-like appearance.
 * 
 * <p>
 * The cycle control is appropriate when the user must select amongst a fixed,
 * small number of options. Two options is an ideal number, and three is
 * acceptable. More than that and it becomes awkward for the user to discover
 * the possible values.
 * 
 * <p>
 * The button uses a simple model consisting of an array of the possible
 * choices. You can listen for changes in the selected item by adding an
 * `ActionListener` as you would for other button types.
 */
declare class JCycleButton {
  /**
   * Creates a new cycle button with an empty model.
   */
  constructor();
  /**
   * Creates a new cycle button with the specified model.
   */
  constructor(p0: JavaObject<"java.lang.Object">[]);
  /**
   * Creates a new cycle button with the specified model and a matching array
   * of string values that will be used as setting proxies. The proxy values
   * are used when mapping the selected object to or from a
   * {@linkplain Settings setting value}. For example, the model could be a
   * string model with values "Female" and "Male", while the proxy setting
   * values could be "F" and "M".
   * 
   * <p>
   * <b>Note:</b> This constructor is only relevant if using the button as
   * `SettingBackedControl`.
   */
  constructor(p0: JavaObject<"java.lang.Object">[], p1: string[]);
  /**
   * Returns the index of the selected item in the model. Returns -1 if the
   * model is `null` or empty.
   */
  getSelectedIndex(): number;
  /**
   * Sets the currently selected item. If the index is beyond the last element
   * in the model, or if it is less than zero, the first element is selected
   * (if any).
   */
  setSelectedIndex(p0: number): void;
  /**
   * Sets the currently selected item. This has no effect if the supplied
   * value is not in the model.
   */
  setSelectedItem(p0: JavaObject<"java.lang.Object">): void;
  /**
   * Returns the currently selected item, as displayed on the face of the
   * button.
   */
  getSelectedItem(): JavaObject<"java.lang.Object">;
  setFont(p0: JavaObject<"java.awt.Font">): void;
  setIcon(p0: JavaObject<"javax.swing.Icon">): void;
  /**
   * Sets the model that the button cycles through. The button will make its
   * own copy of the supplied model.
   */
  setCycleModel(...p0: JavaObject<"java.lang.Object">[]): void;
  /**
   * Returns a copy of the current model.
   */
  getCycleModel(): JavaObject<"java.lang.Object">[];
  getPreferredSize(): JavaObject<"java.awt.Dimension">;
  getMinimumSize(): JavaObject<"java.awt.Dimension">;
  getSize(): JavaObject<"java.awt.Dimension">;
  /**
   * Selects the item that matches the specified setting value. If this button
   * was created with setting proxies, the index of the proxy that equals the
   * specified value will become the selected index. Otherwise, the element in
   * the model whose `toString` value matches the specified value is
   * selected.
   */
  fromSetting(p0: string): void;
  /**
   * Returns a setting value to represent the selected item. If this button
   * was created with setting proxies, the proxy for the selected item is
   * returned. Otherwise, the `toString()` value of the selected item is
   * returned.
   */
  toSetting(): string;
}
declare type JavaType_ca_cgjennings_ui_JCycleButton = JCycleButton;

/**
 * A list control for selecting one or more expansions.
 */
declare class JExpansionList {
  constructor();
  constructor(p0: JavaObject<"gamedata.Game">);
  constructor(p0: string);
  setGame(p0: JavaObject<"gamedata.Game">, p1: boolean): void;
  setGame(p0: JavaObject<"gamedata.Game">): void;
  setGame(p0: string): void;
  setGame(p0: string, p1: boolean): void;
  getGame(): JavaObject<"gamedata.Game">;
  selectAll(): void;
  getSelectedExpansionCodes(): string[];
  getSelectedExpansions(): JavaObject<"gamedata.Expansion">[];
  setSelectedExpansionCodes(p0: string[]): void;
  setSelectedExpansions(p0: JavaObject<"gamedata.Expansion">[]): void;
}
declare type JavaType_ca_cgjennings_ui_JExpansionList = JExpansionList;

/**
 * A specialized text field for choosing files and folders.
 */
declare class JFileField {
  constructor();
  showFileDialog(p0: number): string;
  setGenericFileTypeDescription(p0: string): void;
  getGenericFileTypeDescription(): string;
  setGenericFileTypeExtensions(...p0: string[]): void;
  getGenericFileTypeExtensions(): string[];
  setFileType(p0: JavaObject<"ca.cgjennings.ui.JFileField.FileType">): void;
  getFileType(): JavaObject<"ca.cgjennings.ui.JFileField.FileType">;
  /**
   * If the field contains a non-empty string, returns a `File` from the
   * field content. Otherwise, returns `null`.
   */
  getFile(): JavaObject<"java.io.File">;
}
declare type JavaType_ca_cgjennings_ui_JFileField = JFileField;

/**
 * A text field that allows users to search a list or other component.
 */
declare class JFilterField {
  constructor(p0: JavaObject<"javax.swing.text.Document">, p1: string, p2: number);
  constructor(p0: string, p1: number);
  constructor(p0: number);
  constructor(p0: string);
  constructor();
  /**
   * Filter fields use a special border that includes a search icon. If you
   * want to change the filter field's border but keep the search icon, call
   * this method with your new border. If you want to replace the border
   * completely, including the search icon, call `setBorder` instead.
   */
  setSearchBorder(p0: JavaObject<"javax.swing.border.Border">): void;
  addFilterChangedListener(p0: JavaObject<"ca.cgjennings.ui.FilteredListModel.FilterChangeListener">): void;
  removeFilterChangedListener(p0: JavaObject<"ca.cgjennings.ui.FilteredListModel.FilterChangeListener">): void;
  getFilterValue(): JavaObject<"java.lang.Object">;
}
declare type JavaType_ca_cgjennings_ui_JFilterField = JFilterField;

/**
 * A combo box that allows the selection of a game. The items in the combo are
 * instances of `Game`.
 */
declare class JGameCombo {
  constructor();
  constructor(p0: boolean);
  setAllGameIncluded(p0: boolean): void;
  isAllGameIncluded(): boolean;
  getItemAt(p0: number): JavaObject<"gamedata.Game">;
  getSelectedItem(): JavaObject<"gamedata.Game">;
  setSelectedItem(p0: JavaObject<"gamedata.Game">): void;
  setModel(p0: JavaObject<"javax.swing.ComboBoxModel">): void;
}
declare type JavaType_ca_cgjennings_ui_JGameCombo = JGameCombo;

/**
 * A dropdown list that allows lists of options to be filtered by search term or
 * by game.
 */
declare class JGameFilterField {
  constructor();
  constructor(p0: JavaObject<"gamedata.Game">[]);
  constructor(p0: JavaObject<"javax.swing.ComboBoxModel">);
  setIcon(p0: JavaObject<"javax.swing.Icon">): void;
  getIcon(): JavaObject<"javax.swing.Icon">;
  addFilterChangedListener(p0: JavaObject<"ca.cgjennings.ui.FilteredListModel.FilterChangeListener">): void;
  removeFilterChangedListener(p0: JavaObject<"ca.cgjennings.ui.FilteredListModel.FilterChangeListener">): void;
  /**
   * Returns the current filter value. This is either a `Game`, or a
   * filtering `String`, or `null` if the filter value is empty.
   */
  getFilterValue(): JavaObject<"java.lang.Object">;
}
declare type JavaType_ca_cgjennings_ui_JGameFilterField = JGameFilterField;

/**
 * A simple viewer that shows a single glyph from a font.
 */
declare class JGlyphViewer {
  constructor();
}
declare type JavaType_ca_cgjennings_ui_JGlyphViewer = JGlyphViewer;

/**
 * A title heading label with large font and grey underline.
 */
declare class JHeading {
  constructor();
  constructor(p0: JavaObject<"javax.swing.Icon">);
  constructor(p0: JavaObject<"javax.swing.Icon">, p1: number);
  constructor(p0: string);
  constructor(p0: string, p1: number);
  constructor(p0: string, p1: JavaObject<"javax.swing.Icon">, p2: number);
  /**
   * Sets whether this heading is a main heading (`false`, the default)
   * or a subheading (`true`).
   */
  setSubheading(p0: boolean): void;
  /**
   * Returns `true` if this is a subheading.
   */
  isSubheading(): boolean;
  /**
   * The theme-sensitive color of the underline appearing below a heading.
   */
  static readonly HEADING_LINE_COLOR: JavaObject<"java.awt.Color">;
  /**
   * border used to apply an underline effect to a heading.
   */
  static readonly HEADING_BORDER: JavaObject<"javax.swing.border.Border">;
  /**
   * The theme-sensitive font used for headings.
   */
  static readonly HEADING_FONT: JavaObject<"java.awt.Font">;
  /**
   * The theme-sensitive font used for subheadings.
   */
  static readonly SUBHEADING_FONT: JavaObject<"java.awt.Font">;
}
declare type JavaType_ca_cgjennings_ui_JHeading = JHeading;

/**
 * A label that displays a help icon and can open a help page when clicked. For
 * a help page in the SE3 docs, use `#setWikiPage` to set the location.
 * Otherwise, use `#setHelpPage` and provide the full URL.
 */
declare class JHelpButton {
  constructor();
  setText(p0: string): void;
  getHelpPage(): string;
  /**
   * Sets the page that this button links to. The value can either be a
   * complete http[s] URL or the base name of a Strange Eons doc page.
   */
  setHelpPage(p0: string): void;
  setWikiPage(p0: string): void;
  /**
   * Open the help page that has been set for this component. Subclasses may
   * override this to implement new help mediums.
   */
  openHelpPage(): void;
  getPreferredSize(): JavaObject<"java.awt.Dimension">;
}
declare type JavaType_ca_cgjennings_ui_JHelpButton = JHelpButton;

/**
 * A combo box that that will draw icons for any added items that are
 * `IconProvider`s.
 */
declare class JIconComboBox {
  constructor();
  constructor(p0: JavaObject<"java.lang.Object">[]);
  constructor(p0: JavaObject<"java.util.Collection">);
  constructor(p0: JavaObject<"javax.swing.ComboBoxModel">);
}
declare type JavaType_ca_cgjennings_ui_JIconComboBox = JIconComboBox;

/**
 * A box to drop image files on in order to fetch the image or image file. The
 * selected image can be changed by calling `#setFile` or
 * `#setImage`. Changes to the selected image can be detected by
 * registering a property change listener and listening for changes to the
 * property `SELECTED_IMAGE_CHANGED_PROPERTY`.
 */
declare class JIconDrop {
  static readonly SELECTED_IMAGE_CHANGED_PROPERTY: string;
  constructor();
  /**
   * Sets the paint used to draw the backdrop behind the image. If
   * `null`, a default paint will be used.
   */
  setBackgroundPaint(p0: JavaObject<"java.awt.Paint">): void;
  getBackgroundPaint(): JavaObject<"java.awt.Paint">;
  /**
   * This call is rerouted to `#setBackgroundPaint`.
   */
  setBackground(p0: JavaObject<"java.awt.Color">): void;
  /**
   * Returns the background paint, if it is a color. Otherwise, returns the
   * background color of the parent. It is preferable to call
   * `#getBackgroundPaint()` instead.
   */
  getBackColor(): JavaObject<"java.awt.Color">;
  /**
   * Returns the file that was the source of the current image, or
   * `null` if no image is set or if the image did not come from a file.
   */
  getFile(): JavaObject<"java.io.File">;
  /**
   * Sets the current image by loading it from a file.
   */
  setFile(p0: JavaObject<"java.io.File">): void;
  /**
   * Returns the currently selected image, or `null` if no image is
   * selected.
   */
  getImage(): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Sets the selected image, or clears the selection if the image is
   * `null`. Setting the image directly will also set the current file
   * to `null`. If `image` is not in an integer RGB format, the
   * component will create a copy of the image in such a format, using the
   * converted image in place of the original.
   */
  setImage(p0: JavaObject<"java.awt.image.BufferedImage">): void;
  getIdealDropBoxSize(): number;
  setIdealDropBoxSize(p0: number): void;
  getImageAtSize(p0: number): JavaObject<"java.awt.image.BufferedImage">;
  getImageAtSize(p0: number, p1: number): JavaObject<"java.awt.image.BufferedImage">;
}
declare type JavaType_ca_cgjennings_ui_JIconDrop = JIconDrop;

/**
 * A list control that will draw icons for any added items that are
 * `IconProvider`s.
 */
declare class JIconList {
  constructor();
  constructor(p0: JavaObject<"java.lang.Object">[]);
  constructor(p0: JavaObject<"javax.swing.ListModel">);
  /**
   * Returns the current default icon for this list. The default icon will be
   * used by list items that either do not implement `IconProvider` or
   * return `null` from `IconProvider#getIcon()`.
   */
  getDefaultIcon(): JavaObject<"javax.swing.Icon">;
  /**
   * Change the default icon to use for items that do not provide their own.
   * The initial value is `null`, meaning that these items will not show
   * an icon.
   */
  setDefaultIcon(p0: JavaObject<"javax.swing.Icon">): void;
  /**
   * Creates an `IconRenderer` cast to a renderer for the specified
   * type. The type may or may not be an `IconProvider`; if the actual
   * values seen by the renderer are icon providers, their icons are used as
   * icons for the list items.
   */
  static createRenderer(): JavaObject<"javax.swing.ListCellRenderer">;
}
declare type JavaType_ca_cgjennings_ui_JIconList = JIconList;

/**
 * A control that consists of a list of icon buttons for selecting from a group
 * of options. Its applications and uses are similar to a combo box, but suited
 * for a small list of fixed options that can be represented visually.
 */
declare class JIconSelector {
  /**
   * Creates a new, empty button combo.
   */
  constructor();
  /**
   * Adds an item to the list, obtaining an icon and tool tip text from the
   * item itself. The specified item must implement the `IconProvider`
   * interface, or a `ClassCastException` will be thrown. The tool tip
   * text will be set to the item's `toString()` value.
   */
  addItem(p0: JavaObject<"java.lang.Object">): void;
  /**
   * Adds an item to the list, obtaining an icon and tool tip text from the
   * item itself. The specified item must implement the `IconProvider`
   * interface, or a `ClassCastException` will be thrown.
   */
  addItem(p0: JavaObject<"java.lang.Object">, p1: string): void;
  /**
   * Adds an item to the list, using the specified icon and tool tip text to
   * represent it. If the item is already in the list, this has no effect.
   */
  addItem(p0: JavaObject<"java.lang.Object">, p1: JavaObject<"javax.swing.Icon">, p2: string): void;
  /**
   * Removes the item from the list. Has no effect if the item is not in the
   * list.
   */
  removeItem(p0: JavaObject<"java.lang.Object">): void;
  /**
   * Returns the selected item in the list, or `null` if there is no
   * selection.
   */
  getSelectedItem(): JavaObject<"java.lang.Object">;
  /**
   * Sets the selected item. If `null`, the selection is cleared.
   */
  setSelectedItem(p0: JavaObject<"java.lang.Object">): void;
  /**
   * Adds an `ActionListener` to the list.
   */
  addActionListener(p0: JavaObject<"java.awt.event.ActionListener">): void;
  /**
   * Removes an `ActionListener` from the list.
   */
  removeActionListener(p0: JavaObject<"java.awt.event.ActionListener">): void;
}
declare type JavaType_ca_cgjennings_ui_JIconSelector = JIconSelector;

/**
 * A field that allows the user to choose a key stroke by pressing the desired
 * key combination. A typical application is allowing the user to define
 * accelerator keys for commands.
 * 
 * <p>
 * By default, the field limits acceptable keys to those that make sense as
 * accelerators: function keys, or other keys with at least one modifier (Ctrl,
 * Alt, AltGr, or Meta). This filtering can be disabled. Subclasses may also
 * implement their own policy for accepting or rejecting key strokes by
 * overriding `#filterKeyStroke`.
 * 
 * <p>
 * Rejected key strokes are displayed to the user for as long as the key stroke
 * is held down using the colours defined for selected text. (By default, this
 * will display the rejected stroke in red.) When the rejected key stroke is
 * released, the text will return to the last valid key stroke.
 * 
 * <p>
 * The `null` value is valid if there is no key stroke, as when editing
 * the key for a command with no accelerator assigned. This is displayed as an
 * empty field. By default, the Delete and Back Space keys will all set the
 * current key stroke to `null` if they are pressed unmodified.
 */
declare class JKeyStrokeField {
  /**
   * The name of a vetoable property that is fired when the the key stroke is
   * about to change. This allows listeners to listen for selection changes or
   * filter out unacceptable keys (by vetoing the change). For example, a tool
   * that configures command keys might veto keys that are already in use.
   */
  static readonly PROPERTY_KEY_STROKE_CHANGE: string;
  /**
   * Creates a new key stroke field that filters out "normal" keys that
   * wouldn't be used for a command accelerator (see
   * `#filterKeyStroke(javax.swing.KeyStroke)`).
   */
  constructor();
  /**
   * Creates a new key stroke field. If filterPlainKeyStrokes is true, then
   * keys that are not sensible as command accelerator keys will be rejected.
   */
  constructor(p0: boolean);
  /**
   * Sets the current key stroke to ks. Note that this may be used to set the
   * keystroke to a value that would otherwise be invalid. The value
   * `null` may be used to indicate that no key stroke is set, and will
   * be displayed to the user as an empty string.
   */
  setKeyStroke(p0: JavaObject<"javax.swing.KeyStroke">): void;
  /**
   * Gets the current key stroke. This is the most recent of: the key stoke
   * set by `#setKeyStroke`, or the last key stroke typed by the user
   * and accepted by `#filterKeyStroke`. This value can be `null`,
   * meaning that no key stroke has been set.
   */
  getKeyStroke(): JavaObject<"javax.swing.KeyStroke">;
  /**
   * Returns `true` if the key stroke will be accepted by the filtering
   * policy.
   */
  isKeyStrokeValid(p0: JavaObject<"javax.swing.KeyStroke">): boolean;
  /**
   * If `true`, then the Delete and Back Space keys (without modifiers)
   * will all be interpreted as a request to set the key stroke to
   * `null`, clearing the field.
   */
  isDefaultClearKeyEnabled(): boolean;
  /**
   * Enables or disables the clear key mechanism. This interprets Delete or
   * Back Space as an attempt to clear the field. When pressed (unmodified),
   * the key stroke will be set to `null`.
   */
  setDefaultClearKeyEnabled(p0: boolean): void;
  /**
   * Returns a key stroke for a string that uses the same syntax as the text
   * display in a KeyStrokeField.
   */
  static fromDisplayString(p0: string): JavaObject<"javax.swing.KeyStroke">;
  /**
   * Converts a key stroke into a string with the same format used to display
   * key strokes by a KeyStrokeField. This consists of a series of zero or
   * more modifier key names with trailing plus symbols, followed by a key
   * name for the non-modifier key (if any) as given by
   * `KeyEvent.getKeyText()`. For example: Ctrl+Shift+ (only the control
   * and shift modifiers are held), or Ctrl+Alt+X (two modifiers and the
   * non-modifier X are held). A null key stroke is converted to the empty
   * string.
   */
  static toDisplayString(p0: JavaObject<"javax.swing.KeyStroke">): string;
}
declare type JavaType_ca_cgjennings_ui_JKeyStrokeField = JKeyStrokeField;

/**
 * A quick and dirty labelled text field that shows a message until it gains
 * focus for the first time. Note that getText() will return the label text if
 * it has not gained focus, and text colour changes may not be honoured.
 */
declare class JLabelledField {
  constructor();
  constructor(p0: JavaObject<"javax.swing.text.Document">, p1: string, p2: number);
  constructor(p0: string, p1: number);
  constructor(p0: number);
  constructor(p0: string);
  /**
   * Inherits the contract of the overridden method. If the label is currently showing, then the text of the
   * field is the empty string.
   */
  getText(): string;
  setText(p0: string): void;
  /**
   * Returns the current label text.
   */
  getLabel(): string;
  /**
   * Set the text to use when displaying the field label.
   */
  setLabel(p0: string): void;
  /**
   * Returns `true` if the label is currently being displayed. The label
   * is displayed when the text field contains the empty string and the field
   * does not have focus.
   */
  isLabelShowing(): boolean;
  /**
   * Sets the foreground colour used for editing text.
   */
  setTextForeground(p0: JavaObject<"java.awt.Color">): void;
  /**
   * Returns the foreground colour used for editing text.
   */
  getTextForeground(): JavaObject<"java.awt.Color">;
  /**
   * Returns the colour used to draw the label text.
   */
  getLabelForeground(): JavaObject<"java.awt.Color">;
  /**
   * Sets the foreground colour used when drawing the label.
   */
  setLabelForeground(p0: JavaObject<"java.awt.Color">): void;
}
declare type JavaType_ca_cgjennings_ui_JLabelledField = JLabelledField;

/**
 * A clickable link label.
 */
declare class JLinkLabel {
  constructor();
  constructor(p0: JavaObject<"javax.swing.Icon">);
  constructor(p0: JavaObject<"javax.swing.Icon">, p1: number);
  constructor(p0: string);
  constructor(p0: string, p1: JavaObject<"java.net.URI">);
  constructor(p0: string, p1: number);
  constructor(p0: string, p1: JavaObject<"javax.swing.Icon">, p2: number);
  setURI(p0: JavaObject<"java.net.URI">): void;
  getURI(): JavaObject<"java.net.URI">;
  followLink(): void;
  canFollowLinks(): boolean;
  getAutoFollowLinks(): boolean;
  setAutoFollowLinks(p0: boolean): void;
}
declare type JavaType_ca_cgjennings_ui_JLinkLabel = JLinkLabel;

declare class JReorderableTabbedPane {
  constructor();
  constructor(p0: number);
  constructor(p0: number, p1: number);
  addTabbedPaneReorderListener(p0: TabbedPaneReorderListener): void;
  removeTabbedPaneReorderListener(p0: TabbedPaneReorderListener): void;
  paintComponent(p0: JavaObject<"java.awt.Graphics">): void;
  paintInsertionMark(p0: JavaObject<"java.awt.Graphics2D">): void;
}
declare type JavaType_ca_cgjennings_ui_JReorderableTabbedPane = JReorderableTabbedPane;

/**
 * A button that generates action events as long as it is held down.
 */
declare class JRepeaterButton {
  /**
   * Creates a button with no set text or icon.
   */
  constructor();
  /**
   * Creates a button with an icon.
   */
  constructor(p0: JavaObject<"javax.swing.Icon">);
  /**
   * Creates a button with text.
   */
  constructor(p0: string);
  /**
   * Creates a button where properties are taken from the `Action`
   * supplied.
   */
  constructor(p0: JavaObject<"javax.swing.Action">);
  /**
   * Creates a button with initial text and an icon.
   */
  constructor(p0: string, p1: JavaObject<"javax.swing.Icon">);
  /**
   * If the button is currently held down, return the number of repeats that
   * have occurred so far. Otherwise, returns 0.
   */
  getRepeatCount(): number;
  /**
   * Set the initial delay (in ms) between repeat events while the button is
   * pressed.
   */
  setRepeatDelay(p0: number): void;
  /**
   * Return the initial delay (in ms) between repeat events while the button
   * is pressed.
   */
  getRepeatDelay(): number;
  /**
   * Return the number of ms by which the delay is reduced after each repeat
   * until the minimum delay is reached.
   */
  getDelayDecay(): number;
  /**
   * Set the number of ms by which the delay is reduced after each repeat
   * until the minimum delay is reached.
   */
  setDelayDecay(p0: number): void;
  /**
   * Return the minimum delay, in ms, before a repeat is fired.
   */
  getMinimumDelay(): number;
  /**
   * The delay from button press until the first repeat is fired is the
   * `#getRepeatDelay`. After each subsequent repeat, the delay is
   * reduced by `#getDelayDecay` until it reaches
   * `#getMinimumDelay`.
   */
  setMinimumDelay(p0: number): void;
  /**
   * Sets whether the button fires an action event with the command string
   * `RELEASE_COMMAND` when the button is released. Default is
   * `false`.
   */
  setFireEventOnRelease(p0: boolean): void;
  /**
   * Returns `true` if the button will fire an action command when the
   * button is released.
   */
  getFireEventOnRelease(): boolean;
  /**
   * An action event with this command is fired when the button is first
   * pressed.
   */
  static readonly PRESSED_COMMAND: string;
  /**
   * An action event with this command is fired for each repeat as the button
   * is held down.
   */
  static readonly REPEAT_COMMAND: string;
  /**
   * If the button is set to fire an event on release, an action event with
   * this command is fired when the button is released.
   */
  static readonly RELEASE_COMMAND: string;
}
declare type JavaType_ca_cgjennings_ui_JRepeaterButton = JRepeaterButton;

/**
 * A panel with a textured background.
 */
declare class JTexturePanel {
  static readonly LEFT_EDGE: number;
  static readonly TOP_EDGE: number;
  static readonly RIGHT_EDGE: number;
  static readonly BOTTOM_EDGE: number;
  constructor();
  constructor(p0: JavaObject<"java.awt.image.BufferedImage">);
  constructor(p0: boolean);
  constructor(p0: JavaObject<"java.awt.LayoutManager">);
  constructor(p0: JavaObject<"java.awt.LayoutManager">, p1: JavaObject<"java.awt.image.BufferedImage">);
  constructor(p0: JavaObject<"java.awt.LayoutManager">, p1: boolean);
  getTexture(): JavaObject<"java.awt.image.BufferedImage">;
  setTexture(p0: JavaObject<"java.awt.image.BufferedImage">): void;
  setTexture(p0: JavaObject<"java.net.URL">): void;
  getHorizontalEdge(): number;
  setHorizontalEdge(p0: number): void;
  getHorizontalRepeats(): number;
  setHorizontalRepeats(p0: number): void;
  getVerticalEdge(): number;
  setVerticalEdge(p0: number): void;
  getVerticalRepeats(): number;
  setVerticalRepeats(p0: number): void;
}
declare type JavaType_ca_cgjennings_ui_JTexturePanel = JTexturePanel;

/**
 * A small icon that displays a tip when the cursor floats over it. The tip text
 * is set via `#setTipText`.
 * 
 * <p>
 * <b>Note:</b> This class uses a `JLabel` to display the pop-up tip text.
 * Subclasses may substitute a different component by overriding
 * `#getTipComponent()`. If the returned component is not an instance of
 * `JLabel`, then the methods for getting and setting the tip properties
 * must also be overridden.
 */
declare class JTip {
  constructor();
  /**
   * Creates a new `JTip` using the specified tip text.
   */
  constructor(p0: string);
  /**
   * Sets the pop-up tip text displayed by this tip control.
   */
  setTipText(p0: string): void;
  /**
   * Returns the pop-up tip text displayed by this tip control.
   */
  getTipText(): string;
  /**
   * Returns the component used to display the tip's pop-up text. If this
   * returns `null`, then no pop-up will be shown.
   */
  getTipComponent(): JavaObject<"javax.swing.JComponent">;
  getPreferredSize(): JavaObject<"java.awt.Dimension">;
}
declare type JavaType_ca_cgjennings_ui_JTip = JTip;

/**
 * A field for entering URLs, decorated to match the `JFileField`.
 */
declare class JURLField {
  constructor();
  getURI(): JavaObject<"java.net.URI">;
  getURL(): JavaObject<"java.net.URL">;
  setURI(p0: JavaObject<"java.net.URI">): void;
  setURL(p0: JavaObject<"java.net.URL">): void;
}
declare type JavaType_ca_cgjennings_ui_JURLField = JURLField;

/**
 * General Swing utilities.
 */
declare class JUtilities {
  /**
   * Enable or disable a group list of components.
   */
  static enable(p0: boolean, ...p1: JavaObject<"javax.swing.JComponent">[]): void;
  static enable(p0: boolean, p1: JavaObject<"javax.swing.JComponent">, p2: JavaObject<"javax.swing.JComponent">): void;
  /**
   * Recursively enable or disable a tree of components.
   */
  static enableTree(p0: JavaObject<"javax.swing.JComponent">, p1: boolean): void;
  /**
   * Returns the window that a component is contained within, if any.
   */
  static findWindow(p0: JavaObject<"java.awt.Component">): JavaObject<"java.awt.Window">;
  /**
   * Adjusts a window's location so that the center is under the pointer. This
   * is a cover for
   * `snapToPointer( window, ALIGN_CENTER, ALIGN_MIDDLE )`.
   */
  static snapToPointer(p0: JavaObject<"java.awt.Window">): void;
  /**
   * Adjusts a window's location to align it with the pointing device's
   * pointer on screen. The window will be moved as close as possible to the
   * pointer without allowing it to fall outside of the available desktop area
   * any reserved system areas along the edges of that desktop. If there is no
   * pointing device, or the pointer location cannot be determined, the window
   * will be centered.
   */
  static snapToPointer(p0: JavaObject<"java.awt.Window">, p1: number, p2: number): void;
  /**
   * Adjusts a window's location to align it with a point on the screen. The
   * window will be moved as close as possible to the point without allowing
   * it to fall outside of the available desktop area any reserved system
   * areas along the edges of that desktop.
   */
  static snapToPoint(p0: JavaObject<"java.awt.Window">, p1: JavaObject<"java.awt.Point">, p2: number, p3: number): void;
  /**
   * Horizontal alignment constant.
   */
  static ALIGN_LEFT: number;
  /**
   * Horizontal alignment constant.
   */
  static ALIGN_CENTER: number;
  /**
   * Horizontal alignment constant.
   */
  static ALIGN_RIGHT: number;
  /**
   * Vertical alignment constant.
   */
  static ALIGN_TOP: number;
  /**
   * Vertical alignment constant.
   */
  static ALIGN_MIDDLE: number;
  /**
   * Vertical alignment constant.
   */
  static ALIGN_BOTTOM: number;
  /**
   * Adjusts a window's location so that it does not extend beyond the edge of
   * the display or overlap system areas (such as the task bar on Windows). If
   * the window cannot fit completely in this area, then it will be resized to
   * the available area.
   */
  static snapToDesktop(p0: JavaObject<"java.awt.Window">): void;
  /**
   * Adds listeners for all addXXXListener methods on a component that print
   * information to a selected output stream.
   */
  static addDebugListeners(p0: JavaObject<"java.io.PrintStream">, p1: JavaObject<"java.lang.Object">, p2: boolean, p3: boolean): void;
  static showWaitCursor(p0: JavaObject<"java.awt.Component">): void;
  static hideWaitCursor(p0: JavaObject<"java.awt.Component">): void;
  /**
   * Returns `true` if the mouse button with the indicated number is
   * down. If the button number is greater than the number of buttons
   * recognized by this JVM, `false` is returned. Buttons from 1 to 3
   * can always be recognized; higher-numbered buttons may be recognized. The
   * highest possible button number that might be recognized is
   * `java.awt.MouseInfo#getNumberOfButtons()`. Button numbers higher
   * than this can be safely requested but will return `false`.
   */
  static isButtonDown(p0: number, p1: JavaObject<"java.awt.event.InputEvent">): boolean;
  /**
   * Returns `true` if the left mouse button was held down during the
   * given `InputEvent`.
   */
  static leftButton(p0: JavaObject<"java.awt.event.InputEvent">): boolean;
  /**
   * Returns `true` if the middle mouse button was held down during the
   * given `InputEvent`.
   */
  static midButton(p0: JavaObject<"java.awt.event.InputEvent">): boolean;
  /**
   * Returns `true` if the right mouse button was held down during the
   * given `InputEvent`.
   */
  static rightButton(p0: JavaObject<"java.awt.event.InputEvent">): boolean;
  /**
   * Returns `true` if the "back" mouse button was held down during the
   * given `InputEvent` and this button can be detected by this JVM.
   */
  static backButton(p0: JavaObject<"java.awt.event.InputEvent">): boolean;
  /**
   * Returns `true` if the "forward" mouse button was held down during
   * the given `InputEvent` and this button can be detected by this JVM.
   */
  static forwardButton(p0: JavaObject<"java.awt.event.InputEvent">): boolean;
  /**
   * If supported by the JRE and the underlying platform, make a window a
   * "utility" window. Utility windows are useful for features such as
   * palettes and floating tool bars. When supported, they typically result in
   * the window having a smaller title bar.
   */
  static makeUtilityWindow(p0: JavaObject<"java.awt.Window">): boolean;
  /**
   * Throws an assertion if the calling thread is not the event dispatch
   * thread.
   */
  static threadAssert(): void;
  /**
   * Returns a border that is the composition of any number of other borders.
   * Unlike `BorderFactory.createCompoundBorder`, this method can
   * compose an arbitrary number of borders. In no case will `null` be
   * returned; if no borders are passed in, an empty border will be returned.
   * If one border is passed in, it is returned unchanged. If two borders are
   * passed in, a simple compound border will be returned. Otherwise, a nested
   * compound border that composes the borders is returned.
   */
  static createCompoundBorder(...p0: JavaObject<"javax.swing.border.Border">[]): JavaObject<"javax.swing.border.Border">;
  static installDisabledHTMLFix(p0: JavaObject<"javax.swing.JComponent">): void;
  static uninstallDisabledHTMLFix(p0: JavaObject<"javax.swing.JComponent">): void;
  /**
   * Determines the height (width) needed to display an HTML label with a
   * specified width (height).
   */
  static getPreferredSizeForHTMLLabel(p0: string, p1: boolean, p2: number): JavaObject<"java.awt.Dimension">;
  /**
   * Applies a pair of icons to a button. The standard icon is displayed
   * normally; the highlight icon is displayed when the button is pressed. If
   * rollover is enabled, the highlight icon is set for both rollover
   * highlights and selection.
   */
  static setIconPair(p0: JavaObject<"javax.swing.AbstractButton">, p1: JavaObject<"javax.swing.Icon">, p2: JavaObject<"javax.swing.Icon">, p3: boolean): void;
  /**
   * Applies a pair of icons to a button. This is equivalent to
   * {@linkplain #setIconPair(javax.swing.AbstractButton, javax.swing.Icon, javax.swing.Icon, boolean) the icon version of this method},
   * except that it takes the names of icon resources instead of the icons
   * themselves.
   */
  static setIconPair(p0: JavaObject<"javax.swing.AbstractButton">, p1: string, p2: string, p3: boolean): void;
  /**
   * Checks whether an accelerator key is already in use in a menu bar.
   */
  static isAcceleratorInUse(p0: JavaObject<"javax.swing.JMenuBar">, p1: JavaObject<"javax.swing.KeyStroke">): boolean;
}
declare type JavaType_ca_cgjennings_ui_JUtilities = JUtilities;

/**
 * A label that is styled as a warning box. The label will use a special warning
 * icon. If the label includes text, then the label will be opaque and provide a
 * special border and background. Otherwise, it will simply show the warning
 * icon with no other decoration.
 */
declare class JWarningLabel {
  /**
   * Create a warning label with empty text.
   */
  constructor();
  /**
   * Create a warning label with the specified text.
   */
  constructor(p0: string);
  setText(p0: string): void;
}
declare type JavaType_ca_cgjennings_ui_JWarningLabel = JWarningLabel;

/**
 * A `KeyListener` that, when added to a component, filters out certain
 * keys to prevent them from being processed by that component.
 */
declare class KeyFilter {
  /**
   * Create a filter that allows all key codes. This constructor is meant
   * primarily for use by subclasses that override the `#filter(int)`
   * method.
   */
  constructor();
  /**
   * Create a filter that filters out key codes from an array. Key codes are
   * supplied as `VK_` constants (see `java.awt.event.KeyEvent`).
   */
  constructor(...p0: number[]);
  /**
   * Returns `true` if `keyCode` is filtered out by this filter.
   * Subclasses may override this to implement custom filtering mechanisms.
   */
  filter(p0: number): boolean;
  keyTyped(p0: JavaObject<"java.awt.event.KeyEvent">): void;
  keyPressed(p0: JavaObject<"java.awt.event.KeyEvent">): void;
  keyReleased(p0: JavaObject<"java.awt.event.KeyEvent">): void;
}
declare type JavaType_ca_cgjennings_ui_KeyFilter = KeyFilter;

/**
 * An icon that draws text.
 */
declare class LabelIcon {
  constructor();
  constructor(p0: string);
  setText(p0: string): void;
  getText(p0: string): string;
  setForeground(p0: JavaObject<"java.awt.Color">): void;
  getForeground(): JavaObject<"java.awt.Color">;
  setBackground(p0: JavaObject<"java.awt.Color">): void;
  getBackground(): JavaObject<"java.awt.Color">;
  setOpaque(p0: boolean): void;
  isOpaque(): boolean;
  setEnabled(p0: boolean): void;
  isEnabled(): boolean;
  setIcon(p0: JavaObject<"javax.swing.Icon">): void;
  getIcon(): JavaObject<"javax.swing.Icon">;
  setIconWidth(p0: number): void;
  setIconHeight(p0: number): void;
  getIconHeight(): number;
  getIconWidth(): number;
  pack(): void;
  paintIcon(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"java.awt.Graphics">, p2: number, p3: number): void;
}
declare type JavaType_ca_cgjennings_ui_LabelIcon = LabelIcon;

/**
 * A `LinearHistory` captures a sequence of user actions and allows them
 * to be replayed, as with the forward/back operations in a browsing interface.
 */
declare class LinearHistory {
  /**
   * Creates a new linear history that tracks state objects (URL, location,
   * document, etc.) of type `P`.
   */
  constructor();
  /**
   * Clears the history.
   */
  clear(): void;
  /**
   * Go directly to a new position (without using forward or back) and display
   * the position. Any positions after the current position in the history are
   * deleted, and the new `position` becomes the end of the history.
   */
  go(p0: JavaObject<"java.lang.Object">): void;
  /**
   * Go back one step in the history and display the resulting position.
   */
  back(): void;
  /**
   * Go forward one step in the history and display the resulting position.
   */
  forward(): void;
  /**
   * Returns `true` if it is possible to go back in the history.
   */
  canGoBack(): boolean;
  /**
   * Returns `true` if it is possible to go forward in the history.
   */
  canGoForward(): boolean;
  /**
   * Called when a new position is visited (via `#go`, `#back`, or
   * `#forward`). The base class does nothing; subclasses may override
   * this to customize behaviour.
   */
  display(p0: JavaObject<"java.lang.Object">): void;
  /**
   * Returns the number of positions stored in the history.
   */
  getSize(): number;
}
declare type JavaType_ca_cgjennings_ui_LinearHistory = LinearHistory;

/**
 * A transfer handler for moving items between lists.
 */
declare class ListTransferHandler {
  constructor();
  constructor(p0: JavaObject<"java.lang.Class">);
  getVisualRepresentation(p0: JavaObject<"java.awt.datatransfer.Transferable">): JavaObject<"javax.swing.Icon">;
  importData(p0: JavaObject<"javax.swing.TransferHandler.TransferSupport">): boolean;
  canImport(p0: JavaObject<"javax.swing.JComponent">, p1: JavaObject<"java.awt.datatransfer.DataFlavor">[]): boolean;
  getSourceActions(p0: JavaObject<"javax.swing.JComponent">): number;
}
declare type JavaType_ca_cgjennings_ui_ListTransferHandler = ListTransferHandler;

/**
 * A singleton class that that intercepts components, extracts a mnemonic key
 * from the component's label or button text, and sets that as the the
 * component's mnemonic key.
 */
declare class MnemonicInstaller {
  static readonly LABELS: number;
  static readonly MENUS: number;
  static readonly BUTTONS: number;
  static readonly TOGGLE_BUTTONS: number;
  static readonly ALL: number;
  /**
   * Sets whether mnemonics will be displayed. When set to `true`,
   * mnemonic codes will still be extracted and set on components, but they
   * will not be marked in the UI. For example, if mnemonic letters are
   * normally underlined, this underlining will be disabled.
   */
  static setMnemonicHidden(p0: boolean): void;
  /**
   * Returns `true` if mnemonic letters will not be marked within the
   * UI.
   */
  static isMnemonicHidden(): boolean;
  /**
   * Returns the bitmask of component types that the manager will
   * automatically handle mnemonics for.
   */
  static getMask(): number;
  /**
   * Sets the bitmask that determines which control types to manage. Setting
   * the mask to 0 will disable automatic management of mnemonics.
   */
  static setMask(p0: number): void;
}
declare type JavaType_ca_cgjennings_ui_MnemonicInstaller = MnemonicInstaller;

/**
 * This interface should be implemented by `Document`s that wrap around
 * other documents to modify their basic functionality. (Such wrapping can be
 * used to simulate the effects of multiple inheritence.) The interface
 * specifies a `getDocument` method that allows nesting-aware code to
 * access the document(s) being wrapped.
 */
declare interface NestingDocument {
  /**
   * Return the document that this document is wrapped around.
   */
  getDocument(): JavaObject<"javax.swing.text.Document">;
}
declare type JavaType_ca_cgjennings_ui_NestingDocument = NestingDocument;

/**
 * Shows a gradient of relative opacity changes.
 */
declare class OpacityLabel {
  constructor();
  paintComponent(p0: JavaObject<"java.awt.Graphics">): void;
}
declare type JavaType_ca_cgjennings_ui_OpacityLabel = OpacityLabel;

/**
 * A renderer for lists that produces right-aligned (actually, opposite of
 * reading order) text.
 */
declare class RightAlignedListRenderer {
  constructor();
}
declare type JavaType_ca_cgjennings_ui_RightAlignedListRenderer = RightAlignedListRenderer;

/**
 * Shows a gradient of relative hue changes.
 */
declare class SaturationLabel {
  constructor();
  setHue(p0: number): void;
  getHue(p0: number): number;
  paintComponent(p0: JavaObject<"java.awt.Graphics">): void;
}
declare type JavaType_ca_cgjennings_ui_SaturationLabel = SaturationLabel;

/**
 * Chooses the next step from a list of steps given a current value (which may
 * lie between steps) and a number of steps to move. An example use is a ZUI
 * with both freeform and selectable preset zoom values (100%, 125%, etc.).
 */
declare class StepSelector {
  constructor(p0: number[]);
  select(p0: number, p1: number): number;
}
declare type JavaType_ca_cgjennings_ui_StepSelector = StepSelector;

/**
 * A border that displays a dashed line around a component.
 */
declare class StrokedBorder {
  constructor();
  constructor(p0: JavaObject<"java.awt.Color">, p1: number, p2: number, p3: number, p4: number[], p5: number);
  getDashArray(): number[];
  /**
   * Sets the dash array for the border; may be null for a solid line.
   */
  setDashArray(p0: number[]): void;
  getDashPhase(): number;
  setDashPhase(p0: number): void;
  getPenSize(): number;
  setPenSize(p0: number): void;
  getCap(): number;
  setCap(p0: number): void;
  getJoin(): number;
  setJoin(p0: number): void;
  getStrokeColor(): JavaObject<"java.awt.Color">;
  setStrokeColor(p0: JavaObject<"java.awt.Color">): void;
  getBorderInsets(p0: JavaObject<"java.awt.Component">): JavaObject<"java.awt.Insets">;
  getBorderInsets(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"java.awt.Insets">): JavaObject<"java.awt.Insets">;
  paintBorder(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"java.awt.Graphics">, p2: number, p3: number, p4: number, p5: number): void;
}
declare type JavaType_ca_cgjennings_ui_StrokedBorder = StrokedBorder;

/**
 * Utility methods to set style client properties.
 */
declare class StyleUtilities {
  static MINI: string;
  static SMALL: string;
  static REGULAR: string;
  static LARGE: string;
  static colorWell(p0: JavaObject<"javax.swing.JButton">): void;
  static size(p0: JavaObject<"javax.swing.JComponent">, p1: JavaObject<"java.lang.Object">): void;
  static sizeTree(p0: JavaObject<"javax.swing.JComponent">, p1: JavaObject<"java.lang.Object">): void;
  static sizeTree(p0: JavaObject<"javax.swing.JComponent">, p1: JavaObject<"java.lang.Object">, p2: boolean): void;
  static mini(p0: JavaObject<"javax.swing.JComponent">): void;
  static small(p0: JavaObject<"javax.swing.JComponent">): void;
  static regular(p0: JavaObject<"javax.swing.JComponent">): void;
  static large(p0: JavaObject<"javax.swing.JComponent">): void;
  /**
   * Returns the opacity of the window. This method can use either the JDK7 or
   * JDK6u10 APIs for window opacity. If neither is available or opacity
   * changes have been disabled, the method returns 1 (i.e., it assumes that
   * the window is fully opaque).
   */
  static getWindowOpacity(p0: JavaObject<"java.awt.Window">): number;
  /**
   * Sets the translucency of a window if possible. This method can use either
   * the JDK7 or JDK6u10 APIs for setting window opacity. If neither is
   * available, or if window translucency is unsupported or has been disabled,
   * then this method has no effect.
   */
  static setWindowOpacity(p0: JavaObject<"java.awt.Window">, p1: number): void;
  static setOpacityChangeEnabled(p0: boolean): void;
  static isOpacityChangeEnabled(): boolean;
}
declare type JavaType_ca_cgjennings_ui_StyleUtilities = StyleUtilities;

declare interface TabbedPaneReorderListener {
  tabbedPanesReordered(p0: JReorderableTabbedPane, p1: number, p2: number): void;
}
declare type JavaType_ca_cgjennings_ui_TabbedPaneReorderListener = TabbedPaneReorderListener;

declare class TabCloseComponent {
  constructor(p0: JCloseableTabbedPane);
  isDirty(): boolean;
  setDirty(p0: boolean): void;
  setFont(p0: JavaObject<"java.awt.Font">): void;
  getComponentPopupMenu(): JavaObject<"javax.swing.JPopupMenu">;
  getToolTipText(): string;
}
declare type JavaType_ca_cgjennings_ui_TabCloseComponent = TabCloseComponent;

declare interface TabClosingListener {
  tabClosing(p0: JCloseableTabbedPane, p1: number, p2: boolean): void;
}
declare type JavaType_ca_cgjennings_ui_TabClosingListener = TabClosingListener;

/**
 * A matte border whose default style matches the current `Theme`.
 */
declare class ThemedMatteBorder {
  /**
   * Creates a themed border with one-pixel thick border on all sides.
   */
  constructor();
  /**
   * Creates a themed border with the specified border thicknesses.
   */
  constructor(p0: number, p1: number, p2: number, p3: number);
  /**
   * Creates a themed border with a bottom border of the specified thickness.
   */
  constructor(p0: number);
  /**
   * Creates a themed border with the specified border thicknesses.
   */
  constructor(p0: JavaObject<"java.awt.Insets">);
}
declare type JavaType_ca_cgjennings_ui_ThemedMatteBorder = ThemedMatteBorder;

/**
 * A label control that is styled for use as a panel title (the default style is
 * a black background and bold white text).
 */
declare class TitleLabel {
  constructor();
  constructor(p0: string);
}
declare type JavaType_ca_cgjennings_ui_TitleLabel = TitleLabel;

/**
 * A list selection model that toggles selection states instead of setting or
 * clearing them.
 */
declare class ToggleSelectionModel {
  constructor();
  setValueIsAdjusting(p0: boolean): void;
  setSelectionInterval(p0: number, p1: number): void;
}
declare type JavaType_ca_cgjennings_ui_ToggleSelectionModel = ToggleSelectionModel;

/**
 * A `TreeLabelExposer` causes a `JTree` to pop up a small component
 * to display the full label text when the mouse hovers over nodes whose label
 * doesn't fit in the tree component. To use it, simply create a new instance
 * attached to the tree you wish to modify.
 */
declare class TreeLabelExposer {
  /**
   * Creates a new tree label exposer and installs it on the specified tree.
   */
  constructor(p0: JavaObject<"javax.swing.JTree">);
}
declare type JavaType_ca_cgjennings_ui_TreeLabelExposer = TreeLabelExposer;

/**
 * A combo box that optionally allows the pop-up menu to be wider than the combo
 * box itself.
 */
declare class WideItemComboBox {
  constructor(p0: JavaObject<"javax.swing.ComboBoxModel">);
  constructor(p0: JavaObject<"java.lang.Object">[]);
  constructor();
  /**
   * Returns the maximum width that the popup menu can grow to. The actual
   * width will vary between the width of the combo box and this value.
   */
  getMaxPopupWidth(): number;
  /**
   * Sets the maximum width that the popup menu can grow to.
   */
  setMaxPopupWidth(p0: number): void;
  /**
   * Returns `true` if the popup menu is allowed to be wider than the
   * combo box when displaying wide items.
   */
  isWidePopupEnabled(): boolean;
  /**
   * Sets whether the popup menu is allowed to be wider than the combo box
   * when displaying wide items.
   */
  setWidePopupEnabled(p0: boolean): void;
  doLayout(): void;
  getSize(): JavaObject<"java.awt.Dimension">;
}
declare type JavaType_ca_cgjennings_ui_WideItemComboBox = WideItemComboBox;

