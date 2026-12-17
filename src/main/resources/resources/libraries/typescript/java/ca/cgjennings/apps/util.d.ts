// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * Prevents multiple instances of a program from running. On startup, the
 * class's `makeExclusive` method will be called with any file parameters
 * from the command line. This method will attempt to create a server on a
 * certain port.
 * 
 * If it fails, it assumes a previous instance has already registered the port.
 * In this case, it sends a message to the existing server to identify itself
 * and to specify which file(s) to were requested on this instance's command
 * line.
 * 
 * This method will return `true` if the calling instance should keep
 * running after the method returns, or `false` if it should stop. A
 * `false` return value indicates that the program arguments were
 * successfully sent to an instance that is already running. A value of
 * `true` indicates that the current instance is the first, exclusive
 * instance, or that the method is unable to verify whether an existing instance
 * is running.
 */
declare class InstanceController {
  static makeExclusive(p0: string, p1: number, p2: string[], p3: InstanceControllerListener): boolean;
  static stopExclusion(): void;
  run(): void;
}
declare type JavaType_ca_cgjennings_apps_util_InstanceController = InstanceController;

/**
 * A listener that is called to process command line arguments from an instance.
 * The instance can either be this instance (if the application is being started
 * for the first time), or else another instance that is being blocked from
 * starting by this instance.
 */
declare interface InstanceControllerListener {
  /**
   * This method is called by `InstanceController` to pass on arguments
   * from secondary instances for the primary instance to handle. If
   * `isInitialInstance` is `true`, then the arguments have
   * originated with this instance of the program. Otherwise, the arguments
   * have been sent to this instance's `InstanceController` via
   * interprocess communication.
   * 
   * <p>
   * This method should return `true` if it is able to correctly handle
   * the submitted arguments, otherwise it must return `false`.
   */
  parseInstanceArguments(p0: boolean, p1: string[]): boolean;
}
declare type JavaType_ca_cgjennings_apps_util_InstanceControllerListener = InstanceControllerListener;

