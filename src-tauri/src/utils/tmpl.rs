pub const ITEM_LOCAL: &str = "# Profile Template for LuxLink

proxies: []

proxy-groups: []

rules: []
";

pub const ITEM_MERGE: &str = "# Profile Enhancement Merge Template for LuxLink

profile:
  store-selected: true
";

pub const ITEM_MERGE_EMPTY: &str = "# Profile Enhancement Merge Template for LuxLink

";

pub use clash_verge_config_render::ITEM_SCRIPT;

/// Global script seeded on first run: injects default routing rules when a
/// subscription provides nodes without rules. Users can edit or clear it in
/// the global extension script editor.
pub const ITEM_GLOBAL_SCRIPT: &str = include_str!("luxlink_default_rules.js");

pub const ITEM_RULES: &str = "# Profile Enhancement Rules Template for LuxLink

prepend: []

append: []

delete: []
";

pub const ITEM_PROXIES: &str = "# Profile Enhancement Proxies Template for LuxLink

prepend: []

append: []

delete: []
";

pub const ITEM_GROUPS: &str = "# Profile Enhancement Groups Template for LuxLink

prepend: []

append: []

delete: []
";
