package ca.cgjennings.apps.arkham.plugins.typescript;

import ca.cgjennings.ui.textedit.CodeEditorBase;
import java.io.File;
import java.util.List;

/**
 * Encapsulates a description and set of changes to perform that will
 * complete a complex editing operation.
 */
public class CodeAction {
    public final String description;
    public final List<FileTextChanges> changes;
    private final Object jsActionInfo;
    
    /**
     * Creates a code action with the specified description and changes, as well
     * as the original TS language service CodeAction object.
     * If the changes are applied, the language service should be notified
     * by calling {@link #applyAction()}.
     * 
     * @param description the text description
     * @param changes the changes to apply
     * @param data a token set by {@link TSLanguageServices} to support
     *    {@link #applyAction}
     */
    public CodeAction(String description, List<FileTextChanges> changes, Object data) {
        this.description = description;
        this.changes = changes;
        this.jsActionInfo = data;
    }

    /**
     * Applies this action to an open editor. Only changes for the editor's
     * current source file are applied.
     */
    public void apply(CodeEditorBase editor) {
        apply(editor, null);
    }

    /**
     * Applies this action to an open editor, constrained to changes that match
     * the specified source identifier (if any).
     */
    public void apply(CodeEditorBase editor, String sourceIdentifier) {
        if (changes == null) {
            return;
        }
        for (FileTextChanges fileChanges : changes) {
            if (!isApplicable(fileChanges, sourceIdentifier, editor)) {
                continue;
            }
            fileChanges.apply(editor);
        }
    }

    /**
     * Returns true if this action has at least one change that applies to the
     * current editor/source context.
     */
    public boolean hasApplicableChanges(String sourceIdentifier, CodeEditorBase editor) {
        if (changes == null) {
            return false;
        }
        for (FileTextChanges fileChanges : changes) {
            if (isApplicable(fileChanges, sourceIdentifier, editor)) {
                return true;
            }
        }
        return false;
    }

    /**
     * Returns true if this action includes changes outside the current editor
     * source context.
     */
    public boolean hasExternalChanges(String sourceIdentifier, CodeEditorBase editor) {
        if (changes == null) {
            return false;
        }
        boolean hasApplicable = false;
        boolean hasExternal = false;
        for (FileTextChanges fileChanges : changes) {
            if (fileChanges == null || fileChanges.isNewFile) {
                continue;
            }
            if (isApplicable(fileChanges, sourceIdentifier, editor)) {
                hasApplicable = true;
            } else {
                hasExternal = true;
            }
            if (hasApplicable && hasExternal) {
                return true;
            }
        }
        return false;
    }

    private boolean isApplicable(FileTextChanges fileChanges, String sourceIdentifier, CodeEditorBase editor) {
        if (fileChanges == null || fileChanges.isNewFile || fileChanges.changes == null || fileChanges.changes.isEmpty()) {
            return false;
        }
        String target = normalizePath(fileChanges.fileName);
        if (target == null) {
            return true;
        }
        String source = normalizePath(sourceIdentifier);
        if (source != null && target.equalsIgnoreCase(source)) {
            return true;
        }
        if (editor != null) {
            File editorFile = editor.getFile();
            if (editorFile != null) {
                String editorPath = normalizePath(editorFile.getPath());
                if (editorPath != null && target.equalsIgnoreCase(editorPath)) {
                    return true;
                }
            }
        }
        return false;
    }

    private static String normalizePath(String path) {
        if (path == null) {
            return null;
        }
        String normalized = path.trim();
        if (normalized.isEmpty()) {
            return null;
        }
        normalized = normalized.replace('\\', '/');
        if (normalized.startsWith("./")) {
            normalized = normalized.substring(2);
        }
        return normalized;
    }
}
