// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * Provides default implementations for the `ConversionTrigger` interface.
 */
declare class AbstractConversionTrigger {
  constructor(p0: string, p1: string, p2: string);
  getTargetClassName(): string;
  getRequiredExtensionName(): string;
  getRequiredExtensionId(): string;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_component_conversion_AbstractConversionTrigger = AbstractConversionTrigger;

/**
 * This exception is thrown when a conversion can not be completed for any
 * reason.
 */
declare class ConversionException {
  constructor(p0: string);
  constructor(p0: string, p1: JavaObject<"java.lang.Throwable">);
}
declare type JavaType_ca_cgjennings_apps_arkham_component_conversion_ConversionException = ConversionException;

/**
 * A `ConversionSession` instance is created by
 * `#convertGameComponent(ConversionTrigger, GameComponent)` in order to
 * perform the conversion of a `GameComponent` into another component
 * type. The class has several methods to help with the conversion process. Most
 * return the instance itself, so that they can be chained easily.
 */
declare class ConversionSession {
  /**
   * Returns the `ConversionTrigger` that initiated the conversion.
   */
  getTrigger(): ConversionTrigger;
  /**
   * Returns the original component that is being converted. This component
   * should not be modified during the conversion process.
   */
  getSource(): JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">;
  /**
   * Returns the new component that will become the converted component. In
   * most cases it will be easier to use the session methods to copy data,
   * rather than modifying the target directly.
   */
  getTarget(): JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">;
  /**
   * Can be called to cancel the conversion process. This will prevent a
   * converted component from being created.
   */
  cancel(p0: string): void;
  /**
   * Copies the name of the old component to the new. The new component type
   * must extend `AbstractGameComponent`. This action is automatically
   * performed by default.
   */
  copyName(): ConversionSession;
  /**
   * Copies the comments of the old component to the new. The new component
   * type must extend `AbstractGameComponent`. This action is
   * automatically performed by default.
   */
  copyComment(): ConversionSession;
  /**
   * Copies the settings for the given keys from the old component to the new.
   */
  copySettings(...p0: string[]): ConversionSession;
  /**
   * Copies all settings from the old component to the new. Keys inherited
   * from parent settings are not copied.
   */
  copyAllSettings(): ConversionSession;
  /**
   * Copies all settings from the old component to the new, except for the
   * given keys. Keys inherited from parent settings are not copied.
   */
  copyAllSettingsExcept(...p0: string[]): ConversionSession;
  /**
   * Copies settings from the old component to the new, based on the given key
   * pairs. The setting for the first key in the pair is fetched from the old
   * component and stored using the second key in the new component.
   */
  moveSettings(...p0: string[]): ConversionSession;
  /**
   * Sets one or more settings on the new component, based on the given (key,
   * value) pairs.
   */
  setSettings(...p0: string[]): ConversionSession;
  /**
   * Copies the expansions from the old component to the new. This action is
   * automatically performed by default.
   */
  copyExpansions(): ConversionSession;
  /**
   * Copies a portrait from the old component to the new. Both component types
   * must extend `PortraitProvider`. If the source image file can not be
   * found, a temporary file is used for the conversion. Calling this method
   * will disable automatic portrait copying.
   */
  copyPortrait(p0: number, p1: number, p2: boolean): ConversionSession;
  /**
   * Copies a portrait from the old component to the new. Both component types
   * must extend `PortraitProvider`. If the source image file can not be
   * found, a temporary file is used for the conversion. Calling this method
   * will disable automatic portrait copying.
   */
  copyPortrait(p0: number, p1: boolean): ConversionSession;
  /**
   * Copies the portraits from the old component to the new. Both component
   * types must extend `PortraitProvider`. If the source image file for
   * a portrait can not be found, a temporary file is used for the conversion.
   * This action is automatically performed by default.
   */
  copyAllPortraits(p0: boolean): ConversionSession;
  /**
   * Disables the automatic conversion for component name, comments and
   * expansions. Needs to be called if changing any of these on the target
   * component manually.
   */
  disableAutomaticCopyBasics(): ConversionSession;
  /**
   * Disables the automatic conversion for component portraits. Needs to be
   * called if modifying portraits on the target component manually.
   */
  disableAutomaticCopyPortraits(): ConversionSession;
  /**
   * Disables all automatic conversion steps.
   */
  disableAutomaticConversion(): ConversionSession;
  /**
   * Performs the enabled automatic conversion steps, then disables all
   * conversion steps. This method is automatically called before the
   * conversion is completed. It can be called before manually modifying the
   * target component, so the changes are not overwritten.
   */
  performAutomaticConversion(): ConversionSession;
  /**
   * Creates a new `GameComponent` which represents the given component
   * converted to another component type. The old component should remain
   * unchanged after the conversion is performed. First a new game component
   * is created based on the provided `ConversionTrigger` and a
   * `ConversionSession` is created. Then the old and new components
   * each get the opportunity to modify the new component. Lastly, some
   * automatic conversion steps may be performed.
   */
  static convertGameComponent(p0: ConversionTrigger, p1: JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">, p2: boolean): JavaObject<"ca.cgjennings.apps.arkham.component.GameComponent">;
}
declare type JavaType_ca_cgjennings_apps_arkham_component_conversion_ConversionSession = ConversionSession;

/**
 * A `ConversionTrigger` object must be provided when initiating
 * conversion of a `ca.cgjennings.apps.arkham.component.GameComponent`.
 */
declare interface ConversionTrigger {
  /**
   * Returns a string identifying why the conversion was triggered. Should
   * generally correspond to the trigger type.
   */
  getCause(): string;
  /**
   * Returns the identifier for the new component type to convert the
   * `ca.cgjennings.apps.arkham.component.GameComponent` to.
   */
  getTargetClassName(): string;
  /**
   * Returns the name of required extension for the new component type.
   * Returns `null` if the extension is the same as the original
   * component type.
   */
  getRequiredExtensionName(): string;
  /**
   * Returns the UUID of required extension for the new component type.
   * Returns `null` if the extension is the same as the original
   * component type.
   */
  getRequiredExtensionId(): string;
  /**
   * Creates a default conversion trigger that is suitable for most conversion
   * tasks.
   */
  create(p0: string, p1: string, p2: string, p3: string): ConversionTrigger;
}
declare type JavaType_ca_cgjennings_apps_arkham_component_conversion_ConversionTrigger = ConversionTrigger;

/**
 * A `ConversionTrigger` created when the user initiates a manual
 * conversion (e.g. from the Edit menu). `ManualConversionTrigger` returns
 * `"manual"` from `#getCause()`.
 */
declare class ManualConversionTrigger {
  /**
   * Creates a new `ManualConversionTrigger` indicating that the user
   * has requested a component conversion.
   */
  constructor(p0: string, p1: string, p2: string, p3: string);
  /**
   * Returns the conversion group of the triggering conversion option.
   * `null` is returned if it was a direct conversion option.
   */
  getGroup(): string;
  getCause(): string;
  toString(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_component_conversion_ManualConversionTrigger = ManualConversionTrigger;

/**
 * A `ConversionTrigger` created by
 * `ca.cgjennings.apps.arkham.component.GameComponent`s after being read
 * from file to indicate that the component need to be converted to a new
 * component type. `UpgradeConversionTrigger` returns `"upgrade"`
 * from `#getCause()`.
 */
declare class UpgradeConversionTrigger {
  /**
   * Creates a new `UpgradeConversionTrigger` indicating a component
   * needs to be upgraded to another component type. Use
   * `#UpgradeConversionTrigger(String, String, String)` if the
   * component type belongs to another extension.
   */
  constructor(p0: string);
  /**
   * Creates a new `UpgradeConversionTrigger` indicating a component
   * needs to be upgraded to another component type. Use
   * `#UpgradeConversionTrigger(String)` if the component type belongs
   * to the same extension.
   */
  constructor(p0: string, p1: string, p2: string);
  getCause(): string;
}
declare type JavaType_ca_cgjennings_apps_arkham_component_conversion_UpgradeConversionTrigger = UpgradeConversionTrigger;

