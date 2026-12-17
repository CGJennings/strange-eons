// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * An abstract base class that combines a `DragHandler` and a
 * `DropHandler` in a single object. This can be a useful basis for
 * building interactions with reasonably simple drag logic, such as dragging and
 * dropping between two containers. For convenience, the method
 * `#acceptDrop acceptDrop` returns `true`; the methods `#dragFinished dragFinished`, `#dragEnter dragEnter`,
 * `#dragExit dragExit`, and `#dragMove dragMove` have empty
 * implementations.
 */
declare class AbstractDragAndDropHandler {
  constructor();
  acceptDrop(p0: DragManager, p1: JavaObject<"javax.swing.JComponent">, p2: DragToken, p3: JavaObject<"javax.swing.JComponent">, p4: JavaObject<"java.awt.Point">): boolean;
  dragFinished(p0: DragManager, p1: JavaObject<"javax.swing.JComponent">, p2: DragToken, p3: JavaObject<"javax.swing.JComponent">): void;
  dragEnter(p0: DragManager, p1: JavaObject<"javax.swing.JComponent">, p2: DragToken, p3: JavaObject<"javax.swing.JComponent">, p4: JavaObject<"java.awt.Point">): void;
  dragExit(p0: DragManager, p1: JavaObject<"javax.swing.JComponent">, p2: DragToken, p3: JavaObject<"javax.swing.JComponent">): void;
  dragMove(p0: DragManager, p1: JavaObject<"javax.swing.JComponent">, p2: DragToken, p3: JavaObject<"javax.swing.JComponent">, p4: JavaObject<"java.awt.Point">): void;
}
declare type JavaType_ca_cgjennings_ui_dnd_AbstractDragAndDropHandler = AbstractDragAndDropHandler;

/**
 * A drag handler is responsible for creating drag tokens from a drag source. It
 * acts as the bridge between a UI component that can act as a drag source and
 * the drag token framework.
 */
declare interface DragHandler {
  /**
   * Creates a drag token for a drag that was initiated in the specified drag
   * source at the specified point. Returns `null` if the specified
   * point is not draggable.
   */
  createDragToken(p0: DragManager, p1: JavaObject<"javax.swing.JComponent">, p2: JavaObject<"java.awt.Point">): DragToken;
  /**
   * Called when a drag gesture finishes, whether the drag token was
   * successfully dropped or not. This method is called after
   */
  dragFinished(p0: DragManager, p1: JavaObject<"javax.swing.JComponent">, p2: DragToken, p3: JavaObject<"javax.swing.JComponent">): void;
}
declare type JavaType_ca_cgjennings_ui_dnd_DragHandler = DragHandler;

/**
 * The drag manager is the core of the draggable token framework. This is a
 * small set of classes that can be used to implement drag-and-drop
 * functionality independently of AWT/Swing drag support. It can therefore
 * display drag operations in a way that is consistent across platforms, and
 * also avoids platform-specific drag bugs. However, unlike AWT/Swing, this
 * framework does not interact with the native platform's drag support. It is
 * only intended to be used to drag objects within a single virtual machine.
 * 
 * <p>
 * To use the framework, you must implement a `DragHandler` and
 * `DropHandler` to provide the logic necessary to select an object when a
 * drag starts and do something with it when it is dropped. (Both can be
 * implemented in a single object using `AbstractDragAndDropHandler`.)
 * Then create a manager for the handlers and add the source components that be
 * dragged from and the target components that can be dragged to. In the
 * simplest case, you simply want the user to be able to drag objects from one
 * component and drop them on another. In this case, the drag handler detects
 * the object being dragged and packages it as a `DragToken`, and the drop
 * handler fetches the object from the drag token and adds it to the target
 * container.
 */
declare class DragManager {
  constructor(p0: AbstractDragAndDropHandler);
  constructor(p0: DragHandler, p1: DropHandler);
  /**
   * Adds a new source component in which the user can initiate drags.
   */
  addDragSource(p0: JavaObject<"javax.swing.JComponent">): void;
  /**
   * Removes a component from the set of drag sources.
   */
  removeDragSource(p0: JavaObject<"javax.swing.JComponent">): void;
  /**
   * Adds a new target that the user can drag dragged objects upon.
   */
  addDropTarget(p0: JavaObject<"javax.swing.JComponent">): void;
  /**
   * Removes a component from the set of drop targets.
   */
  removeDropTarget(p0: JavaObject<"javax.swing.JComponent">): void;
  /**
   * Returns the cursor displayed for the token when a drag is allowed.
   */
  getDropCursor(): JavaObject<"java.awt.Cursor">;
  /**
   * Sets the cursor displayed for the token when a drag is allowed.
   */
  setDropCursor(p0: JavaObject<"java.awt.Cursor">): void;
  /**
   * Returns the cursor displayed for the token when a drag is not allowed.
   */
  getNoDropCursor(): JavaObject<"java.awt.Cursor">;
  /**
   * Sets the cursor displayed for the token when a drag is not allowed.
   */
  setNoDropCursor(p0: JavaObject<"java.awt.Cursor">): void;
  /**
   * Returns `true` if drag token images are displayed.
   */
  isTokenVisible(): boolean;
  /**
   * Sets whether drag token images are displayed. Some platforms may not
   * support changing the token's visibility while a drag is active. On these
   * platforms, the method will only affect subsequent tokens and not the
   * currently displayed token.
   */
  setTokenVisible(p0: boolean): void;
  /**
   * Cancels the active drag operation, if any.
   */
  cancelDrag(): void;
  toString(): string;
}
declare type JavaType_ca_cgjennings_ui_dnd_DragManager = DragManager;

/**
 * A drag token combines an object with a visual representation which can be
 * dragged around the display by the user. It is part of a simple framework for
 * creating drag-and-drop interfaces that bypasses AWT/Swing drag-and-drop, and
 * thus is more consistent across platforms.
 */
declare class DragToken {
  /**
   * Creates a new token that represents the specified object with the given
   * image. The token's handle (the point by which it is dragged; typically,
   * the point at which the cursor attaches to the image) will be located at
   * the center of the image.
   */
  constructor(p0: JavaObject<"java.lang.Object">, p1: JavaObject<"java.awt.Image">);
  /**
   * Creates a new token that represents the specified object with the given
   * image. The token's handle (the point by which it is dragged; typically,
   * the point at which the cursor attaches to the image) will be located at
   * the specified offset.
   */
  constructor(p0: JavaObject<"java.lang.Object">, p1: JavaObject<"java.awt.Image">, p2: number, p3: number);
  /**
   * Returns the token object.
   */
  getObject(): JavaObject<"java.lang.Object">;
  /**
   * Returns the token image. This may return a different image from the one
   * used to create the token.
   */
  getImage(): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns the X coordinate of the image at which the cursor should be
   * attached while dragging.
   */
  getHandleOffsetX(): number;
  /**
   * Returns the Y coordinate of the image at which the cursor should be
   * attached while dragging.
   */
  getHandleOffsetY(): number;
  /**
   * Returns a string string description of the token. The description will
   * include the string value of the represented object.
   */
  toString(): string;
}
declare type JavaType_ca_cgjennings_ui_dnd_DragToken = DragToken;

/**
 * A temporary border that can be installed on drop targets during a drag
 * operation to provide visual feedback. It draws itself over the existing
 * border (or does nothing if the existing border is `null`).
 */
declare class DropBorder {
  constructor(p0: JavaObject<"javax.swing.JComponent">);
  paintBorder(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"java.awt.Graphics">, p2: number, p3: number, p4: number, p5: number): void;
  getBorderInsets(p0: JavaObject<"java.awt.Component">): JavaObject<"java.awt.Insets">;
  isBorderOpaque(): boolean;
  /**
   * Restores the original border on the drop target.
   */
  restore(): void;
}
declare type JavaType_ca_cgjennings_ui_dnd_DropBorder = DropBorder;

/**
 * A drop handler is responsible for responding to drops of a `DragToken`
 * onto a drop target. It acts as the bridge between a UI component that can act
 * as a drop target and the drag token framework.
 */
declare interface DropHandler {
  /**
   * Called to determine if a drop target is willing to accept a particular
   * drop.
   */
  acceptDrop(p0: DragManager, p1: JavaObject<"javax.swing.JComponent">, p2: DragToken, p3: JavaObject<"javax.swing.JComponent">, p4: JavaObject<"java.awt.Point">): boolean;
  /**
   * Called when a drag gesture finishes with a drop. The handler should take
   * whatever action is necessary to complete the action. Typically this means
   * adding the content of the token to the container represented by the drop
   * target.
   */
  handleDrop(p0: DragManager, p1: JavaObject<"javax.swing.JComponent">, p2: DragToken, p3: JavaObject<"javax.swing.JComponent">, p4: JavaObject<"java.awt.Point">): boolean;
  /**
   * Called when the cursor enters a viable drop target. This can be used to
   * update the visual representation of the target.
   */
  dragEnter(p0: DragManager, p1: JavaObject<"javax.swing.JComponent">, p2: DragToken, p3: JavaObject<"javax.swing.JComponent">, p4: JavaObject<"java.awt.Point">): void;
  /**
   * Called when the cursor leaves a drop target (or moves over part of the
   * target that will not accept the drop). This can be used to update the
   * visual representation of the target.
   */
  dragExit(p0: DragManager, p1: JavaObject<"javax.swing.JComponent">, p2: DragToken, p3: JavaObject<"javax.swing.JComponent">): void;
  /**
   * Called when the cursor is moved over a viable drop target. This can be
   * used to update the visual representation of the target.
   */
  dragMove(p0: DragManager, p1: JavaObject<"javax.swing.JComponent">, p2: DragToken, p3: JavaObject<"javax.swing.JComponent">, p4: JavaObject<"java.awt.Point">): void;
}
declare type JavaType_ca_cgjennings_ui_dnd_DropHandler = DropHandler;

/**
 * A support class that allows interface components to easily accept files being
 * dropped on them from other components or from the platform.
 */
declare class FileDrop {
  /**
   * Creates a new `FileDrop` on the component. If the component is a
   * `JComponent`, a `DropBorder` will appear when dragging files
   * over it.
   */
  constructor(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"javax.swing.JComponent">, p2: boolean);
  /**
   * Creates a new `FileDrop` on the component. If the component is a
   * `JComponent`, a `DropBorder` will appear when dragging files
   * over it.
   */
  constructor(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"ca.cgjennings.ui.dnd.FileDrop.Listener">);
  /**
   * Creates a new `FileDrop` on the component. If `borderOwner`
   * is not `null`, a `DropBorder` will appear when dragging files
   * over the component.
   */
  constructor(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"javax.swing.JComponent">, p2: JavaObject<"ca.cgjennings.ui.dnd.FileDrop.Listener">);
  /**
   * Creates a new `FileDrop` on the component. If the component is a
   * `JComponent`, a `DropBorder` will appear when dragging files
   * over it.
   */
  constructor(p0: JavaObject<"java.awt.Component">, p1: JavaObject<"javax.swing.JComponent">, p2: boolean, p3: JavaObject<"ca.cgjennings.ui.dnd.FileDrop.Listener">);
  /**
   * Creates a new `FileDrop` on the specified components. The drop will
   * initially have no listener attached.
   */
  constructor(p0: JavaObject<"javax.swing.JComponent">, p1: JavaObject<"java.awt.Component">[]);
  /**
   * Creates and returns a new `FileDrop` on the specified components.
   * The returned `FileDrop` will have no listener attached, but is can
   * be set using builder-style method chaining.
   * 
   * <p>
   * The method was added to deal with two issues:
   * First, when this form was provided as a constrctor, it broke scripts as
   * the script engine could not distinguish which overload to choose.
   * Second, it avoids some compiler warnings as a common patern is to create
   * a `FileDrop` in a constructor without storing a reference to it.
   */
  static ["of"](p0: JavaObject<"javax.swing.JComponent">, ...p1: JavaObject<"java.awt.Component">[]): FileDrop;
  /**
   * Sets the drop listener to a simple listener that receives a non-null,
   * non-empty array of files. Only one listener may be attached to the
   * `FileDrop`.
   */
  setListener(p0: JavaObject<"ca.cgjennings.ui.dnd.FileDrop.Listener">): void;
  /**
   * Sets the drop listener to receive detailed information about dropped
   * files. Only one listener may be attached to the `FileDrop`.
   */
  setListener(p0: JavaObject<"ca.cgjennings.ui.dnd.FileDrop.DropListener">): void;
  /**
   * Sets the file filter for this drop handler. When set, dropped files will
   * be filtered before calling the drop listener.
   */
  setFileFilter(p0: JavaObject<"java.io.FileFilter">): void;
  /**
   * Returns the file filter for this drop handler.
   */
  getFileFilter(): JavaObject<"java.io.FileFilter">;
  /**
   * Removes all drag-and-drop support from a component and optionally from
   * its descendants.
   */
  static remove(p0: JavaObject<"java.awt.Component">, p1: boolean): void;
}
declare type JavaType_ca_cgjennings_ui_dnd_FileDrop = FileDrop;

/**
 * This class provides a simple interface for accessing common data types from
 * the clipboard.
 */
declare class ScrapBook {
  /**
   * Sets the clipboard text to the specified string.
   */
  static setText(p0: string): void;
  /**
   * Sets the clipboard text to the specified string, using the specified
   * owner.
   */
  static setText(p0: string, p1: JavaObject<"java.awt.datatransfer.ClipboardOwner">): void;
  /**
   * Returns the current text on the clipboard, or `null` if the
   * clipboard content does not include text.
   */
  static getText(): string;
  /**
   * Returns whether there is text available on the clipboard.
   */
  static isTextAvailable(): boolean;
  /**
   * Returns the text stored in the system selection on platforms that support
   * this feature. Returns `null` if the platform does not have a system
   * selection or it does not have any text available.
   */
  static getSystemSelectionText(): string;
  /**
   * Sets the text stored in the system selection on platforms that support
   * this feature. Has no effect if the platform does not include the concept
   * of a system selection.
   */
  static setSystemSelectionText(p0: string): void;
  /**
   * Sets the clipboard content to an image. Note that some platforms may not
   * support some image features. For example, Windows platforms may not
   * support image transparency (alpha channels).
   */
  static setImage(p0: JavaObject<"java.awt.Image">): void;
  /**
   * Sets the clipboard content to the specified image, using the specified
   * owner. Note that some platforms may not support some image features. For
   * example, Windows platforms may not support image transparency (alpha
   * channels).
   */
  static setImage(p0: JavaObject<"java.awt.Image">, p1: JavaObject<"java.awt.datatransfer.ClipboardOwner">): void;
  /**
   * Returns the image stored on the clipboard, or `null` if the
   * clipboard content does not consist of an image.
   */
  static getImage(): JavaObject<"java.awt.image.BufferedImage">;
  /**
   * Returns whether an image is available on the clipboard.
   */
  static isImageAvailable(): boolean;
  /**
   * Sets the clipboard content to a list of files.
   */
  static setFiles(p0: JavaObject<"java.io.File">[]): void;
  /**
   * Sets the clipboard content to a list of files.
   */
  static setFiles(p0: JavaObject<"java.util.List">): void;
  /**
   * Sets the clipboard content to a list of files, using the specified owner.
   */
  static setFiles(p0: JavaObject<"java.util.List">, p1: JavaObject<"java.awt.datatransfer.ClipboardOwner">): void;
  /**
   * Returns the list of files on the clipboard as an array of `File`
   * objects, or `null`.
   */
  static getFiles(): JavaObject<"java.io.File">[];
  /**
   * Returns whether one or more files are available on the clipboard.
   */
  static isFileAvailable(): boolean;
}
declare type JavaType_ca_cgjennings_ui_dnd_ScrapBook = ScrapBook;

