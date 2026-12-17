package ca.cgjennings.apps.arkham.plugins.typescript;

import java.util.List;

/**
 * TypeScript signature-help information at a source position.
 */
public class SignatureHelp {
    public int selectedItem;
    public int activeParameter;
    public List<Signature> items;

    public static class Signature {
        public String prefix;
        public String suffix;
        public String separator;
        public String display;
        public String documentation;
        public List<Parameter> parameters;
    }

    public static class Parameter {
        public String name;
        public String display;
        public String documentation;
        public boolean isRest;
    }
}
