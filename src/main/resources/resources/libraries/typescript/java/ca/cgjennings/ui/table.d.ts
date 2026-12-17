// Generated from Strange Eons JavaDoc. Do not edit.

/**
 * A Nimbus-friendly replacement for the default boolean renderer.
 */
declare class BooleanRenderer {
  constructor();
  constructor(p0: boolean);
  getTableCellRendererComponent(p0: JavaObject<"javax.swing.JTable">, p1: JavaObject<"java.lang.Object">, p2: boolean, p3: boolean, p4: number, p5: number): JavaObject<"java.awt.Component">;
}
declare type JavaType_ca_cgjennings_ui_table_BooleanRenderer = BooleanRenderer;

declare class IconRenderer {
  constructor();
  getTableCellRendererComponent(p0: JavaObject<"javax.swing.JTable">, p1: JavaObject<"java.lang.Object">, p2: boolean, p3: boolean, p4: number, p5: number): JavaObject<"java.awt.Component">;
}
declare type JavaType_ca_cgjennings_ui_table_IconRenderer = IconRenderer;

/**
 * A table that does not create a visible header when embedded in a scroll pane.
 */
declare class JHeadlessTable {
  constructor(p0: JavaObject<"java.lang.Object">[][], p1: JavaObject<"java.lang.Object">[]);
  constructor(p0: number, p1: number);
  constructor(p0: JavaObject<"javax.swing.table.TableModel">, p1: JavaObject<"javax.swing.table.TableColumnModel">, p2: JavaObject<"javax.swing.ListSelectionModel">);
  constructor(p0: JavaObject<"javax.swing.table.TableModel">, p1: JavaObject<"javax.swing.table.TableColumnModel">);
  constructor(p0: JavaObject<"javax.swing.table.TableModel">);
  constructor();
}
declare type JavaType_ca_cgjennings_ui_table_JHeadlessTable = JHeadlessTable;

declare class JResizableTable {
  constructor(p0: JavaObject<"java.lang.Object">[][], p1: JavaObject<"java.lang.Object">[]);
  constructor(p0: number, p1: number);
  constructor(p0: JavaObject<"javax.swing.table.TableModel">, p1: JavaObject<"javax.swing.table.TableColumnModel">, p2: JavaObject<"javax.swing.ListSelectionModel">);
  constructor(p0: JavaObject<"javax.swing.table.TableModel">, p1: JavaObject<"javax.swing.table.TableColumnModel">);
  constructor(p0: JavaObject<"javax.swing.table.TableModel">);
  constructor();
  setColumnResizable(p0: boolean): void;
  getColumnResizable(): boolean;
  setRowResizable(p0: boolean): void;
  getRowResizable(): boolean;
  isResizing(): boolean;
  isCellEditable(p0: number, p1: number): boolean;
  editCellAt(p0: number, p1: number, p2: JavaObject<"java.util.EventObject">): boolean;
  changeSelection(p0: number, p1: number, p2: boolean, p3: boolean): void;
}
declare type JavaType_ca_cgjennings_ui_table_JResizableTable = JResizableTable;

declare class KeyStrokeCellEditor {
  constructor();
  getCellEditorValue(): JavaObject<"java.lang.Object">;
  getTableCellEditorComponent(p0: JavaObject<"javax.swing.JTable">, p1: JavaObject<"java.lang.Object">, p2: boolean, p3: number, p4: number): JavaObject<"java.awt.Component">;
}
declare type JavaType_ca_cgjennings_ui_table_KeyStrokeCellEditor = KeyStrokeCellEditor;

/**
 * A `JTable` cell renderer that supports mutiple lines.
 */
declare class MultilineTableCellRenderer {
  constructor();
  getTableCellRendererComponent(p0: JavaObject<"javax.swing.JTable">, p1: JavaObject<"java.lang.Object">, p2: boolean, p3: boolean, p4: number, p5: number): JavaObject<"java.awt.Component">;
}
declare type JavaType_ca_cgjennings_ui_table_MultilineTableCellRenderer = MultilineTableCellRenderer;

