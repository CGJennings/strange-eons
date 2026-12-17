// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * A base class for creating protocol handlers that substitutes the source URL
 * with a stand-in. Implementations should override `#mapURL` and/or
 * `#mapConnection`.
 */
declare class MappedURLHandler {
  constructor();
  /**
   * Installs all custom protocol handlers. There is normally no need to call
   * this as Strange Eons will install the handler during initialization.
   */
  static install(): void;
  /**
   * Composes the host and path of a URL together into a single stream; this
   * is useful when processing file system-like URLs that do not use a host.
   */
  static getComposedPath(p0: JavaObject<"java.net.URL">): string;
  /**
   * Removes . and .. segments from a URL path. This can be used on the
   * concatenation of an absolute path with a path with one or more relative
   * segments to produce an equivalent absolute path.
   */
  static removeRelativePathComponents(p0: string): string;
}
declare type JavaType_ca_cgjennings_io_protocols_MappedURLHandler = MappedURLHandler;

