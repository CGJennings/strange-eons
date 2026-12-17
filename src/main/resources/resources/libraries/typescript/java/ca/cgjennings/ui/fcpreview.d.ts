// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * A file chooser accessory that previews selected game components by showing
 * their first sheet image. For components that don't have sheets, a default
 * image will be shown for some known special cases (e.g. decks), and otherwise
 * no preview is provided.
 */
declare class GameComponentPreviewer {
  constructor();
  constructor(p0: JavaObject<"javax.swing.JFileChooser">);
  /**
   * Returns `true` if this file appears to be of a type for which a
   * preview can be created.
   */
  isResourceTypeSupported(p0: JavaObject<"java.lang.Object">): boolean;
}
declare type JavaType_ca_cgjennings_ui_fcpreview_GameComponentPreviewer = GameComponentPreviewer;

/**
 * A generic preview panel that can display previews based on arbitrary
 * "resource pointers". These are usually files, but can be any object. This
 * class handles image files; subclasses can override
 * `#isResourceTypeSupported` and `#createPreviewImage` to support
 * other types of resource pointers or resource types.
 * 
 * <p>
 * A special constructor allows use as a self-installing file chooser accessory.
 */
declare class ImagePreviewer {
  constructor();
  constructor(p0: JavaObject<"javax.swing.JFileChooser">);
  /**
   * Returns the current load delay, in milliseconds.
   */
  getLoadProgressDelay(): number;
  /**
   * Sets the delay to allow loading the preview image before an animated
   * delay indicated is shown. Note that this should not be set too high, as
   * the event dispatch thread will be blocked for this duration when the
   * selection changes.
   */
  setLoadProgressDelay(p0: number): void;
  setZoomable(p0: boolean): void;
  isZoomable(): boolean;
  /**
   * Returns `true` if this file appears to be of a type for which a
   * preview can be created.
   */
  isResourceTypeSupported(p0: JavaObject<"java.lang.Object">): boolean;
  showPreview(p0: JavaObject<"java.lang.Object">): void;
  setPreviewImage(p0: JavaObject<"java.awt.image.BufferedImage">): void;
}
declare type JavaType_ca_cgjennings_ui_fcpreview_ImagePreviewer = ImagePreviewer;

/**
 * Previews images stored as application resources; pass a string containing the
 * resource path.
 */
declare class ResourcePreviewer {
  constructor();
  isResourceTypeSupported(p0: JavaObject<"java.lang.Object">): boolean;
}
declare type JavaType_ca_cgjennings_ui_fcpreview_ResourcePreviewer = ResourcePreviewer;

