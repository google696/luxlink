// LuxLink 默认分流规则（全局扩展脚本）
//
// 订阅只提供节点、没有规则时，自动补上：
//   1. 「🚀 节点选择 / ♻️ 自动选择」两个代理组（订阅已有代理组时不重复建）
//   2. Loyalsoldier/clash-rules 规则集（GitHub Actions 每天自动构建，
//      经 jsDelivr CDN 拉取，interval 86400 = 每天自动更新一次）
//   3. 白名单模式规则：国内直连、广告拦截、其余走代理
//
// 订阅自带规则时本脚本不做任何修改。
// 不想用默认规则：把本文件内容清空，或在订阅页编辑「全局扩展脚本」。

function main(config, profileName) {
  if (Array.isArray(config.rules) && config.rules.length > 0) {
    return config;
  }
  const proxies = Array.isArray(config.proxies) ? config.proxies : [];
  const proxyNames = proxies.map((p) => p && p.name).filter(Boolean);
  if (proxyNames.length === 0) {
    return config;
  }

  let groups = Array.isArray(config["proxy-groups"]) ? config["proxy-groups"] : [];
  let proxyGroup;
  if (groups.length > 0 && groups[0] && groups[0].name) {
    proxyGroup = groups[0].name;
  } else {
    proxyGroup = "🚀 节点选择";
    groups = [
      {
        name: proxyGroup,
        type: "select",
        proxies: ["♻️ 自动选择", ...proxyNames, "DIRECT"],
      },
      {
        name: "♻️ 自动选择",
        type: "url-test",
        url: "https://www.gstatic.com/generate_204",
        interval: 300,
        tolerance: 50,
        proxies: proxyNames,
      },
    ];
    config["proxy-groups"] = groups;
  }

  const base = "https://cdn.jsdelivr.net/gh/Loyalsoldier/clash-rules@release";
  const providers = {
    reject: "domain",
    icloud: "domain",
    apple: "domain",
    google: "domain",
    proxy: "domain",
    direct: "domain",
    private: "domain",
    gfw: "domain",
    telegramcidr: "ipcidr",
    cncidr: "ipcidr",
    lancidr: "ipcidr",
    applications: "classical",
  };
  config["rule-providers"] = config["rule-providers"] || {};
  for (const [name, behavior] of Object.entries(providers)) {
    if (!config["rule-providers"][name]) {
      config["rule-providers"][name] = {
        type: "http",
        behavior,
        url: `${base}/${name}.txt`,
        path: `./ruleset/${name}.yaml`,
        interval: 86400,
      };
    }
  }

  config.rules = [
    "RULE-SET,applications,DIRECT",
    "RULE-SET,private,DIRECT",
    "RULE-SET,reject,REJECT",
    "RULE-SET,icloud,DIRECT",
    "RULE-SET,apple,DIRECT",
    `RULE-SET,google,${proxyGroup}`,
    `RULE-SET,proxy,${proxyGroup}`,
    `RULE-SET,gfw,${proxyGroup}`,
    "RULE-SET,direct,DIRECT",
    "RULE-SET,lancidr,DIRECT,no-resolve",
    "RULE-SET,cncidr,DIRECT,no-resolve",
    `RULE-SET,telegramcidr,${proxyGroup},no-resolve`,
    "GEOIP,LAN,DIRECT,no-resolve",
    "GEOIP,CN,DIRECT",
    `MATCH,${proxyGroup}`,
  ];
  return config;
}
