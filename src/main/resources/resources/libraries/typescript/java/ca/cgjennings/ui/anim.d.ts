// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * This is an abstract base class for composition filters: compositions which
 * modify the behaviour of other compositions.
 */
declare class AbstractFilteredComposer {
  /**
   * Creates a filter for an existing composition.
   */
  constructor(p0: FrameComposer);
  /**
   * Creates a filter for an animation. This will create a filter for the
   * composition set on the animation and then replace the animation's
   * composition with this filter.
   */
  constructor(p0: Animation);
  /**
   * Returns the filtered composer.
   */
  getComposer(): FrameComposer;
  /**
   * Sets the composer to be filtered.
   */
  setComposer(p0: FrameComposer): void;
}
declare type JavaType_ca_cgjennings_ui_anim_AbstractFilteredComposer = AbstractFilteredComposer;

/**
 * A simple framework for basic animation effects in a user interface. This is
 * intended for brief, noninteractive animations. Construct a new instance with
 * the desired time to complete the animation, in seconds. Override
 * `#composeFrame` to update the interface to a state between the initial
 * (position=0) and final (position=1) conditions. (Alternatively, use the
 * constructor that takes a `FrameComposer` parameter.)
 */
declare class Animation {
  /**
   * Creates a new animation that calls the built-in compose method and runs
   * for the specified time at a target frame rate of approximately 30 fps.
   */
  constructor(p0: number);
  /**
   * Creates a new animation that calls the built-in compose method and runs
   * for the specified time.
   */
  constructor(p0: number, p1: number);
  /**
   * Creates a new animation that calls the built-in compose method and runs
   * for the specified time.
   */
  constructor(p0: number, p1: FrameComposer);
  /**
   * Creates a new animation that calls the specified frame composer and runs
   * for the specified time.
   */
  constructor(p0: number, p1: number, p2: FrameComposer);
  /**
   * This method is called with a value between 0 (start) and 1 (end) if no
   * other composer has been set on this animation. It should set up the
   * animation state accordingly.
   */
  composeFrame(p0: number): void;
  /**
   * Starts playing the animation.
   */
  play(): void;
  /**
   * Starts playing the animation after stopping any other animations started
   * with the same interrupt tag. This can be used to ensure that two
   * animations on the same object don't counteract each other. For example,
   * suppose a button darkens when the pointer moves over it and lightens when
   * the pointer moves off again. If the pointer moved quickly over and then
   * off of the button, then the darkening and lightening animations would
   * play overtop of each other. By playing these animations using the same
   * tag, such as the button instance, this effect would be prevented.
   */
  play(p0: JavaObject<"java.lang.Object">): void;
  /**
   * This method can be called from within `#composeFrame` or from
   * elsewhere.
   */
  stop(): void;
  /**
   * Returns `true` if the animation is stopped or stopping.
   */
  isStopped(): boolean;
  /**
   * Returns `true` if the animation is still playing. (This will still
   * be `true` after calling `#stop` until the animation actually
   * halts.)
   */
  isPlaying(): boolean;
  /**
   * Returns the ideal play time for the animation.
   */
  getDuration(): number;
  /**
   * Sets the ideal play time for the animation. Actual play time will usually
   * be close to, but not exactly match, this value. Note that the animation
   * will always display positions 0 and 1; if composition is slow this may
   * take significantly longer than the play time.
   */
  setDuration(p0: number): void;
  /**
   * Returns the composer that will be used to create frames for this
   * animation.
   */
  getComposer(): FrameComposer;
  /**
   * Sets the composer that will be user to create frames for this animation.
   */
  setComposer(p0: FrameComposer): void;
  /**
   * Returns the limit on the number of frames that will be composed.
   */
  getMaxFrames(): number;
  /**
   * Sets a limit on the number of frames that will be composed.
   */
  setMaxFrames(p0: number): void;
  /**
   * Adds an action listener that will be called when this animation finishes
   * playing or is stopped.
   */
  addFinishAction(p0: JavaObject<"java.awt.event.ActionListener">): void;
  /**
   * Removes a previously added finish action.
   */
  removeFinishAction(p0: JavaObject<"java.awt.event.ActionListener">): void;
}
declare type JavaType_ca_cgjennings_ui_anim_Animation = Animation;

/**
 * Helper methods for working with animations.
 */
declare class AnimationUtilities {
  /**
   * Given a composition, return a new composition that plays the original
   * composition in reverse.
   */
  static reverse(p0: FrameComposer): FrameComposer;
  /**
   * Given a composition, return a new composition that can play the original
   * composition in a loop by playing it forwards, then backwards.
   */
  static loop(p0: FrameComposer): FrameComposer;
  /**
   * Given a composition, return a new composition that plays a subsequence of
   * the original.
   */
  static cut(p0: FrameComposer, p1: number, p2: number): FrameComposer;
  /**
   * Performs a subtle animated transition between the icon currently set on
   * target and a new icon.
   */
  static animateIconTransition(p0: JavaObject<"javax.swing.JLabel">, p1: JavaObject<"javax.swing.Icon">): void;
  /**
   * Performs a subtle animated transition between the icon currently set on
   * target and a new icon.
   */
  static animateIconTransition(p0: JavaObject<"javax.swing.JButton">, p1: JavaObject<"javax.swing.Icon">): void;
  /**
   * Animates a change in the opacity of a window, if opacity changes are
   * supported and enabled.
   */
  static animateOpacityTransition(p0: JavaObject<"java.awt.Window">, p1: number, p2: number, p3: number, p4: boolean): void;
  /**
   * Calls attention to a component by flashing its background.
   */
  static attentionFlash(p0: JavaObject<"javax.swing.JComponent">, p1: JavaObject<"java.awt.Color">): void;
}
declare type JavaType_ca_cgjennings_ui_anim_AnimationUtilities = AnimationUtilities;

/**
 * Implemented by objects that compose animations.
 */
declare interface FrameComposer {
  /**
   * This method is called with a value between 0 (start) and 1 (end). It
   * should set up the animation state proportionally between these two
   * conditions.
   */
  composeFrame(p0: number): void;
}
declare type JavaType_ca_cgjennings_ui_anim_FrameComposer = FrameComposer;

/**
 * A filter for composers that adjusts the timing of the filtered composer
 * according to a function. Given an unshifted position value, the function must
 * return the position value after shifting. The shifted values are not clamped
 * to to range 0..1 as this simplifies the writing of some animations. Likewise,
 * it is allowed to repeat the same value at different times in the shifted
 * animation. When the shift function exhibits either behaviour, it is up to the
 * user to ensure that the underlying composer handles them correctly.
 */
declare class TimeShiftedComposer {
  /**
   * Creates a new time shifted composer that wraps the specified animation. A
   * default timing function that applies an ease-in/ease-out to the animation
   * will be used.
   */
  constructor(p0: Animation);
  /**
   * Creates a new time shifted composer that wraps the specified animation. A
   * default timing function that applies an ease-in/ease-out to the animation
   * will be used.
   */
  constructor(p0: FrameComposer);
  /**
   * Creates a new time shifted composer that wraps the specified animation.
   */
  constructor(p0: JavaObject<"ca.cgjennings.math.Fn">, p1: Animation);
  /**
   * Creates a new time shifted composer that wraps the specified animation.
   */
  constructor(p0: JavaObject<"ca.cgjennings.math.Fn">, p1: FrameComposer);
  /**
   * Returns the time shifting function to be applied to the animation.
   */
  getShiftFunction(): JavaObject<"ca.cgjennings.math.Fn">;
  /**
   * Sets the time shifting function to be applied to the animation. This
   * function will be passed the original timing position as a value between 0
   * and 1. It should return a new value, also between 0 and 1, that the
   * original value maps to. For example, the function
   * `f(x)&nbsp;=&nbsp;1-x` would play the original animation in
   * reverse.
   */
  setShiftFunction(p0: JavaObject<"ca.cgjennings.math.Fn">): void;
  /**
   * Creates a time shift function that uses cubic spline interpolation to
   * create an interpolator that maps the unshifted times in
   * `inputTimes` to the elements with the same index in
   * `outputTimes`. The elements of `inputTimes` must be monotone
   * increasing values (sorted into increasing order and with no repeats).
   */
  setShiftFunction(p0: number[], p1: number[]): void;
  composeFrame(p0: number): void;
}
declare type JavaType_ca_cgjennings_ui_anim_TimeShiftedComposer = TimeShiftedComposer;

/**
 * A very simple animation with exactly three states: a start state, an end
 * state, and one tween frame. It operates in one of two modes. In the first
 * mode, it is assumed that the start state has already been in place for an
 * unknown amount of time. The animator will immediately apply the tween frame
 * and then (after allowing events generated by the tween frame to execute)
 * apply the end frame as soon as possible. In the second mode, called two-shot,
 * the start state is applied immediately, then the tween and end state are
 * composed in sequence as above.
 */
declare class TweenAnimation {
  constructor();
  constructor(p0: boolean);
  constructor(p0: boolean, p1: FrameComposer);
  /**
   * Play the animation.
   */
  play(): void;
  /**
   * Stop the animation as soon as possible if it is playing.
   */
  stop(): void;
  /**
   * Returns `true` if the animation is stopped or stopping.
   */
  isStopped(): boolean;
  /**
   * Returns `true` if the animation is still playing. (This will still
   * be `true` after calling `#stop` until the animation actually
   * halts.)
   */
  isPlaying(): boolean;
  /**
   * Override this to compose the initial frame in a two-shot. The base class
   * delegates to the installed composer with position 0.
   */
  composeStart(): void;
  /**
   * Override this to compose the initial frame in a two-shot. The base class
   * delegates to the installed composer with position 0.5.
   */
  composeTween(): void;
  /**
   * Override this to compose the initial frame in a two-shot. The base class
   * delegates to the installed composer with position 1.
   */
  composeEnd(): void;
  /**
   * If `#composeStart`, `#composeTween`, and `#composeEnd`
   * are not overidden and no composer is set, this method is called to
   * compose the animation. The base class implementation does nothing.
   */
  composeFrame(p0: number): void;
}
declare type JavaType_ca_cgjennings_ui_anim_TweenAnimation = TweenAnimation;

