/**
 * Lifecycle functions called by a script listed in an eons-plugin descriptor.
 * These functions are implemented collectively by the script; they do not
 * need an explicit interface declaration.
 */
declare function getName(): string;
declare function getDescription(): string;
declare function getVersion(): string | number;
declare function getPluginType(): number;
declare function initialize(): boolean | void;
declare function unload(): void;
declare function run(): void;
declare function hide(): void;
declare function isShowing(): boolean;
declare function isUsable(): boolean;
