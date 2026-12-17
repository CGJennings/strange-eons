// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * A URL protocol handler for the `res:` protocol, which accesses
 * application resources.
 * 
 * <p>
 * URLs consist of these segments (where [...] indicates an optional
 * segment):<br> `res: [//] [/] [path/]* file`<br>
 * Where:<br>
 * <dl>
 * <dt>[//]<dd> is optional, but makes it easier to distinguish URLs from files
 * in user-supplied strings.
 * <dt>[/]<dd>indicates that the path is not relative to /resources/, but to the
 * default package (/)
 * <dt>[path/]*<dd> is zero or more path entries (subfolders)
 * <dt>[file]<dd> is the name of the resource file
 * </dl>
 * 
 * <p>
 * <b>Note:</b> the unusual class name is required for this class to be used by
 * the default protocol handler factory.
 */
declare class Handler {
  constructor();
}
declare type JavaType_ca_cgjennings_io_protocols_res_Handler = Handler;

