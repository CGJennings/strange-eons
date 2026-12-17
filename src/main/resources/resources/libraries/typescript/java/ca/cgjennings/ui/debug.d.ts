// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * Monitor events being dispatched to application.
 */
declare class TracingEventQueue {
  constructor();
  constructor(p0: number);
  isEventOfInterest(p0: JavaObject<"java.awt.AWTEvent">): boolean;
  install(): void;
  static installDefault(): void;
}
declare type JavaType_ca_cgjennings_ui_debug_TracingEventQueue = TracingEventQueue;

/**
 * Can be used to track down the cause of excessive repaints. Call the static
 * installDefault method for simple use. Override isComponentOfInterest and call
 * install for more fine-grained use.
 */
declare class TracingRepaintManager {
  constructor();
  constructor(p0: number);
  addDirtyRegion(p0: JavaObject<"javax.swing.JComponent">, p1: number, p2: number, p3: number, p4: number): void;
  install(): void;
  static installDefault(): void;
  isComponentOfInterest(p0: JavaObject<"javax.swing.JComponent">): boolean;
}
declare type JavaType_ca_cgjennings_ui_debug_TracingRepaintManager = TracingRepaintManager;

