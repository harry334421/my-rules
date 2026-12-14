// ============================================================================
// FlClash 覆写脚本（合并版）：powerfullz 订阅转换 + 本人规则/DNS 定制
// ----------------------------------------------------------------------------
// 结构：
//   1) MY_ARGS      —— 喂给 powerfullz 脚本的参数（FlClash 没有 Sub-Store 的
//                      $arguments，所以这里自己注入 globalThis.$arguments）
//   2) 第 1 段：powerfullz convert.min.js 原样内联（不再联网）
//   3) 第 2 段：本人规则插到前面 + DNS / ipv6 定制
//      3.1.7 home-server —— 家庭内网 SOCKS5：新增节点 / 策略组 / 精确 /32 规则
//   4) main(config) —— FlClash 的唯一入口
//
// 优先级（本脚本 = 你的原覆写脚本，永远压过 powerfullz）：
//   1) powerfullz convert.min.js 先转换，生成整套配置（策略组/规则/DNS）
//   2) 我的 19 条规则整块插到最前 —— mihomo 自上而下匹配，所以我的规则优先
//   3) 我的 DNS / ipv6 / 内核项最后覆盖同名字段 —— 赋值在 powerfullz 之后，后者覆盖前者
//   注意：覆盖只作用于「标量同名字段」。powerfullz 的 dns.fallback 是数组，
//         我这里是追加语义（不是替换），所以最终 fallback 是「它的 + 我的」。
//   布尔/字符串类冲突（ipv6 / tcp-concurrent / find-process-mode / enhanced-mode 等）
//   一律以本文件为准。
// ============================================================================

// ---------- 1) 传给 powerfullz 脚本的参数 ----------
// 对应 convert.min.js 文档里的：grouptype / ipv6 / tun / keepalive / fakeip
// / quic / threshold / regex / full
var MY_ARGS = {
  grouptype: 1, // 0=select 手动选择，1=url-test 自动测速，2=load-balance
  ipv6: false,
  tun: false,
  fakeip: true,
  quic: false,
  threshold: 2,
  regex: false,
  full: false
};

// ---------- 2) 把参数塞进全局，供 powerfullz 脚本读取 ----------
globalThis.$arguments = MY_ARGS;

// ============================================================================
// 以下为 https://cdn.jsdelivr.net/gh/powerfullz/override-rules/convert.min.js
// 原样内联（2026-10 抓取，21595 字节）。改动它会导致后续合并失效。
// ============================================================================
/*! powerfullz 的 Substore 订阅转换脚本 https://github.com/powerfullz/override-rules */
/*!
powerfullz 的 Substore 订阅转换脚本
https://github.com/powerfullz/override-rules

支持的传入参数：
- grouptype: 地区代理组类型（0=select 手动选择, 1=url-test 自动测速, 2=load-balance 负载均衡，默认 0）
  - 向后兼容：若未传 grouptype 但传了 loadbalance，则 loadbalance=true 映射为 grouptype=2，loadbalance=false 映射为 grouptype=1
- landing: auto-detected from nodes with `dialer-proxy` field; no user parameter needed
- ipv6: 启用 IPv6 支持（默认 false）
- tun: 启用 TUN 模式（默认 false）
- full: 输出完整配置（适合纯内核启动，默认 false）
- keepalive: 启用 tcp-keep-alive（默认 false）
- fakeip: DNS 使用 FakeIP 模式（默认 true；传 false 时为 RedirHost）
- quic: 允许 QUIC 流量（UDP 443，默认 false）
- threshold: 地区节点数量小于该值时不显示分组 (默认 0)
- regex: 使用正则过滤模式（include-all + filter）写入各地区代理组，而非直接枚举节点名称（默认 false）

源码已迁移至 `src/*.ts`。
*/
"use strict";(()=>{var p=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(i){throw n=[i],i}};var pe=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};function g(e,t=!1){return typeof e>"u"?t:typeof e=="boolean"?e:typeof e=="string"?e.toLowerCase()==="true"||e==="1":!1}function G(e,t=0){if(e===null||typeof e>"u")return t;let n=parseInt(String(e),10);return Number.isNaN(n)?t:n}function S(...e){return e.flat().filter(Boolean)}function D(e){return{source:e,regex:new RegExp(e,"i"),pattern:`(?i)${e}`}}function u(e){return e!==null}var f=p(()=>{"use strict"});var N,r,x,L,o,E,I=p(()=>{"use strict";f();N="节点",r="https://cdn.jsdelivr.net",x="https://cp.cloudflare.com",L=D(String.raw`0\.[0-5]|低倍率|省流|实验性`),o={SELECT:"选择代理",MANUAL:"手动选择",AUTO:"自动选择",FALLBACK:"故障转移",LANDING:"落地节点",LOW_COST:"低倍率节点",FRONT_PROXY:"前置代理",STATIC_RESOURCES:"静态资源",AI_SERVICE:"AI服务",CRYPTO:"加密货币",FINANCE:"金融服务",APPLE:"苹果服务",GOOGLE:"谷歌服务",MICROSOFT:"微软服务",BILIBILI:"哔哩哔哩",BAHAMUT:"巴哈姆特",XBOX:"Xbox",TAILSCALE:"Tailscale",GITHUB:"Github",YOUTUBE:"Youtube",NETFLIX:"Netflix",TIKTOK:"TikTok",SPOTIFY:"Spotify",EHENTAI:"E-Hentai",TELEGRAM:"Telegram",TRUTH_SOCIAL:"Truth Social",TWITTER:"Twitter",TWITCH:"Twitch",WEIBO:"新浪微博",PIKPAK:"PikPak网盘",SOGOU_INPUT:"搜狗输入法",AD_BLOCK:"广告拦截",GLOBAL:"GLOBAL",FINAL:"Final"},E={香港:{weight:10,pattern:"香港|港|\\b(?:HK|hk)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|Hong Kong|HongKong|hongkong|HONG KONG|HONGKONG|深港|HKG|九龙|Kowloon|新界|沙田|荃湾|葵涌|🇭🇰",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Hong_Kong.png`},澳门:{pattern:"澳门|\\b(?:MO|mo)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|Macau|🇲🇴",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Macao.png`},台湾:{weight:20,pattern:"台|新北|彰化|\\b(?:TW|tw)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|Taiwan|TAIWAN|TWN|TPE|ROC|🇹🇼|🇼🇸",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Taiwan.png`},新加坡:{weight:30,pattern:"新加坡|坡|狮城|\\b(?:SG|sg)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|Singapore|SINGAPORE|SIN|🇸🇬",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Singapore.png`},日本:{weight:40,pattern:"日本|川日|东京|大阪|泉日|埼玉|沪日|深日|\\b(?:JP|jp)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|Japan|JAPAN|JPN|NRT|HND|KIX|TYO|OSA|关西|Kansai|KANSAI|🇯🇵",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Japan.png`},韩国:{weight:45,pattern:"韩国|韩|韓|春川|Chuncheon|首尔|\\b(?:KR|kr)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|Korea|KOREA|KOR|ICN|🇰🇷",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Korea.png`},美国:{weight:50,pattern:"美国|美|波特兰|达拉斯|俄勒冈|凤凰城|费利蒙|硅谷|拉斯维加斯|洛杉矶|圣何塞|圣克拉拉|西雅图|芝加哥|纽约|亚特兰大|迈阿密|华盛顿|\\b(?:US|us)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|United States|UnitedStates|UNITED STATES|USA|America|AMERICA|JFK|EWR|IAD|ATL|ORD|MIA|NYC|LAX|SFO|SEA|DFW|SJC|🇺🇸",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/United_States.png`,excludePattern:"美属|亚美尼亚|圣多美|普林西比"},加拿大:{weight:55,pattern:"加拿大|渥太华|温哥华|卡尔加里|蒙特利尔|Montreal|\\b(?:CA|ca)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|Canada|CANADA|CAN|YVR|YYZ|YUL|🇨🇦",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Canada.png`},英国:{weight:60,pattern:"英国|伦敦|曼彻斯特|Manchester|\\b(?:UK|uk)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|Britain|United Kingdom|UNITED KINGDOM|England|GBR|LHR|MAN|🇬🇧",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/United_Kingdom.png`},澳大利亚:{pattern:"澳洲|澳大利亚|\\b(?:AU|au)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|Australia|🇦🇺",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Australia.png`},德国:{weight:70,pattern:"德国|德|柏林|法兰克福|慕尼黑|Munich|\\b(?:DE|de)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|Germany|GERMANY|DEU|MUC|🇩🇪",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Germany.png`,excludePattern:"瓜德罗普"},法国:{weight:80,pattern:"法国|法|巴黎|马赛|Marseille|\\b(?:FR|fr)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|France|FRANCE|FRA|CDG|MRS|🇫🇷",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/France.png`,excludePattern:"法属|布基纳法索|法罗"},俄罗斯:{pattern:"俄罗斯|俄|\\b(?:RU|ru)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|Russia|🇷🇺",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Russia.png`,excludePattern:"埃塞俄比亚|白俄罗斯"},泰国:{pattern:"泰国|泰|\\b(?:TH|th)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|Thailand|🇹🇭",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Thailand.png`,excludePattern:"巴泰"},印度:{pattern:"印度|\\b(?:IN|in)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|India|🇮🇳",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/India.png`,excludePattern:"印度洋"},马来西亚:{pattern:"马来西亚|马来|\\b(?:MY|my)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|Malaysia|🇲🇾",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Malaysia.png`},阿根廷:{pattern:"阿根廷|布宜诺斯艾利斯|\\b(?:AR|ar)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|Argentina|EZE|🇦🇷",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Argentina.png`},芬兰:{pattern:"芬兰|赫尔辛基|\\b(?:FI|fi)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|Finland|HEL|🇫🇮",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Finland.png`},埃及:{pattern:"埃及|开罗|\\b(?:EG|eg)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|Egypt|CAI|🇪🇬",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Egypt.png`},菲律宾:{pattern:"菲律宾|马尼拉|\\b(?:PH|ph)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|Philippines|MNL|🇵🇭",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Philippines.png`},土耳其:{pattern:"土耳其|伊斯坦布尔|\\b(?:TR|tr)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|Turkey|Türkiye|IST|🇹🇷",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Turkey.png`},乌克兰:{pattern:"乌克兰|基辅|\\b(?:UA|ua)(?:[-_ ]?\\d+(?:[-_ ]?[A-Za-z]{2,})?)?\\b|Ukraine|KBP|🇺🇦",icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Ukraine.png`}}});function ue(e){if(g(e.loadbalance))return 2;let t=G(e.grouptype,1);return t===0||t===1||t===2?t:1}function K(e){return{groupType:ue(e),ipv6Enabled:g(e.ipv6),fullConfig:g(e.full),keepAliveEnabled:g(e.keepalive),fakeIPEnabled:g(e.fakeip,!0),quicEnabled:g(e.quic),regexFilter:g(e.regex),tunEnabled:g(e.tun),countryThreshold:G(e.threshold,2)}}var U=p(()=>{"use strict";f()});function v({name:e,icon:t,groupType:n,nodeSource:i}){switch(n){case 0:return{name:e,icon:t,type:"select",...i};case 1:return{name:e,icon:t,type:"url-test",url:x,interval:60,tolerance:20,...i};case 2:return{name:e,icon:t,type:"load-balance",strategy:"sticky-sessions",url:x,interval:60,tolerance:20,...i}}}function w({allNodes:e,regexFilter:t,groupType:n,countryNames:i,countryNodes:s,lowCostNodes:l,tailscaleNodes:c,landing:C,landingNodes:h,defaultProxies:a,defaultProxiesDirect:T,defaultSelector:y,defaultFallback:d,frontProxySelector:_}){let R=i.includes("台湾"),A=i.includes("香港"),$=i.includes("美国"),P=c.length>0;return[{name:o.SELECT,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Proxy.png`,type:"select",proxies:y},{name:o.MANUAL,icon:`${r}/gh/shindgewongxj/WHATSINStash@master/icon/select.png`,type:"select",proxies:e},C?{name:o.FRONT_PROXY,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Area.png`,type:"select",proxies:_}:null,C?{name:o.LANDING,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Airport.png`,type:"select",proxies:h.map(m=>m.name).filter(u)}:null,{name:o.STATIC_RESOURCES,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Cloudflare.png`,type:"select",proxies:a},{name:o.AI_SERVICE,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/ChatGPT.png`,type:"select",proxies:a},{name:o.CRYPTO,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Cryptocurrency_1.png`,type:"select",proxies:a},{name:o.FINANCE,icon:`${r}/gh/powerfullz/override-rules@master/icons/Nasdaq.png`,type:"select",proxies:T},{name:o.APPLE,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Apple_2.png`,type:"select",proxies:a},{name:o.GOOGLE,icon:`${r}/gh/Orz-3/mini@master/Color/Google.png`,type:"select",proxies:a},{name:o.MICROSOFT,icon:`${r}/gh/powerfullz/override-rules@master/icons/Microsoft_Copilot.png`,type:"select",proxies:a},{name:o.XBOX,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Xbox.png`,type:"select",proxies:a},{name:o.GITHUB,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/GitHub.png`,type:"select",proxies:a},{name:o.BILIBILI,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/bilibili.png`,type:"select",proxies:R&&A?["DIRECT","台湾节点","香港节点"]:T},{name:o.BAHAMUT,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Bahamut.png`,type:"select",proxies:R?["台湾节点",o.SELECT,o.MANUAL,"DIRECT"]:a},{name:o.YOUTUBE,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/YouTube.png`,type:"select",proxies:a},{name:o.TWITCH,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Twitch.png`,type:"select",proxies:a},{name:o.NETFLIX,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Netflix.png`,type:"select",proxies:a},{name:o.TIKTOK,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/TikTok.png`,type:"select",proxies:a},{name:o.SPOTIFY,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Spotify.png`,type:"select",proxies:a},{name:o.TELEGRAM,icon:`${r}/gh/powerfullz/override-rules@master/icons/Telegram.png`,type:"select",proxies:a},{name:o.TWITTER,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Twitter.png`,type:"select",proxies:a},{name:o.WEIBO,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Weibo.png`,type:"select","include-all":!0,proxies:T},{name:o.TRUTH_SOCIAL,icon:`${r}/gh/powerfullz/override-rules@master/icons/Truth_Social.png`,type:"select",proxies:$?["美国节点",o.SELECT,o.MANUAL]:a},{name:o.EHENTAI,icon:`${r}/gh/powerfullz/override-rules@master/icons/Ehentai.png`,type:"select",proxies:a},{name:o.PIKPAK,icon:`${r}/gh/powerfullz/override-rules@master/icons/PikPak.png`,type:"select",proxies:a},{name:o.SOGOU_INPUT,icon:`${r}/gh/powerfullz/override-rules@master/icons/Sougou.png`,type:"select",proxies:["DIRECT","REJECT"]},P?{name:o.TAILSCALE,icon:`${r}/gh/powerfullz/override-rules@master/icons/Tailscale.png`,type:"select",proxies:c.map(m=>m.name).filter(u)}:null,{name:o.AD_BLOCK,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/AdBlack.png`,type:"select",proxies:["REJECT","REJECT-DROP","DIRECT"]},{name:o.FINAL,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Final.png`,type:"select",proxies:[o.SELECT,"DIRECT"]},{name:o.AUTO,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Auto.png`,type:"url-test",url:x,proxies:d,interval:60,tolerance:20},{name:o.FALLBACK,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Available_1.png`,type:"fallback",url:x,proxies:d,interval:60,tolerance:20},l.length>0||t?v({name:o.LOW_COST,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Lab.png`,groupType:n,nodeSource:t?{"include-all":!0,filter:L.pattern}:{proxies:l.map(m=>m.name).filter(u)}}):null,...i.map(m=>{let b=E[m];if(!b)return null;let le=t?{"include-all":!0,filter:b.pattern,...b.excludePattern?{"exclude-filter":b.excludePattern}:{}}:{proxies:s[m]?.map(ce=>ce.name).filter(u)};return v({name:`${m}${N}`,icon:b.icon,groupType:n,nodeSource:le})})].filter(u)}var k=p(()=>{"use strict";I();f()});function F(e){return(e||[]).filter(t=>t.type==="tailscale"||!1)}function B(e){return(e||[]).filter(t=>L.regex.test(t.name||""))}function M(e){let t=[],n=[];for(let i of e||[])i.name&&(i["dialer-proxy"]==="前置代理"?t.push(i):n.push(i));return{landingNodes:t,nonLandingNodes:n}}function Q(e){let t=Object.create(null);for(let n of e){let i=n.name||"";for(let[s,l]of Object.entries(me))if(l.test(i)&&!ge[s]?.test(i)){t[s]||(t[s]=[]),t[s].push(n);break}}return t}function H(e,t){let n=Object.entries(e).filter(([,i])=>i.length>=t);return n.sort(([i],[s])=>{let l=E[i]?.weight??1/0,c=E[s]?.weight??1/0;return l-c}),n.map(([i])=>i)}var me,ge,z=p(()=>{"use strict";I();me=Object.fromEntries(Object.entries(E).map(([e,t])=>[e,new RegExp(t.pattern.replace(/^\(\?i\)/,""))])),ge=Object.fromEntries(Object.entries(E).filter(([,e])=>e.excludePattern).map(([e,t])=>[e,new RegExp(t.excludePattern)]))});function q({quicEnabled:e},t){return[e?null:"AND,((DST-PORT,443),(NETWORK,UDP)),REJECT",t?`IP-CIDR,100.64.0.0/10,${o.TAILSCALE},no-resolve`:null,t?`IP-CIDR,fd7a:115c:a1e0::/48,${o.TAILSCALE},no-resolve`:null,t?`DOMAIN-SUFFIX,ts.net,${o.TAILSCALE}`:null,"GEOIP,private,DIRECT,no-resolve",`RULE-SET,ADBlock,${o.AD_BLOCK}`,`RULE-SET,AdditionalFilter,${o.AD_BLOCK}`,`RULE-SET,SogouInput,${o.SOGOU_INPUT}`,`DOMAIN-SUFFIX,truthsocial.com,${o.TRUTH_SOCIAL}`,`RULE-SET,StaticResources,${o.STATIC_RESOURCES}`,`RULE-SET,CDNResources,${o.STATIC_RESOURCES}`,`RULE-SET,AdditionalCDNResources,${o.STATIC_RESOURCES}`,`GEOSITE,category-cryptocurrency,${o.CRYPTO}`,`GEOSITE,category-finance,${o.FINANCE}`,`GEOSITE,category-ai-!cn,${o.AI_SERVICE}`,`GEOSITE,bilibili,${o.BILIBILI}`,`GEOSITE,youtube,${o.YOUTUBE}`,`GEOSITE,telegram,${o.TELEGRAM}`,`GEOIP,telegram,${o.TELEGRAM},no-resolve`,`GEOSITE,xbox,${o.XBOX}`,`GEOSITE,github,${o.GITHUB}`,`GEOSITE,netflix,${o.NETFLIX}`,`GEOSITE,twitch,${o.TWITCH}`,`GEOIP,netflix,${o.NETFLIX},no-resolve`,`GEOSITE,spotify,${o.SPOTIFY}`,`GEOSITE,bahamut,${o.BAHAMUT}`,`GEOSITE,pikpak,${o.PIKPAK}`,`GEOSITE,twitter,${o.TWITTER}`,`RULE-SET,Weibo,${o.WEIBO}`,`RULE-SET,EHentai,${o.EHENTAI}`,`RULE-SET,TikTok,${o.TIKTOK}`,"RULE-SET,SteamFix,DIRECT","RULE-SET,GoogleFCM,DIRECT","GEOSITE,google-play@cn,DIRECT","GEOSITE,microsoft@cn,DIRECT",`GEOSITE,apple,${o.APPLE}`,`GEOSITE,microsoft,${o.MICROSOFT}`,`GEOSITE,google,${o.GOOGLE}`,`RULE-SET,GFWList,${o.SELECT}`,"GEOIP,cn,DIRECT",`MATCH,${o.FINAL}`].filter(u)}var W=p(()=>{"use strict";I();f()});var X,Y=p(()=>{"use strict";I();X={ADBlock:{type:"http",behavior:"domain",format:"yaml",interval:86400,url:`${r}/gh/217heidai/adblockfilters@main/rules/adblockmihomolite.yaml`,path:"./ruleset/ADBlock.yaml"},SogouInput:{type:"http",behavior:"classical",format:"text",interval:86400,url:"https://ruleset.skk.moe/Clash/non_ip/sogouinput.txt",path:"./ruleset/SogouInput.txt"},StaticResources:{type:"http",behavior:"domain",format:"text",interval:86400,url:"https://ruleset.skk.moe/Clash/domainset/cdn.txt",path:"./ruleset/StaticResources.txt"},CDNResources:{type:"http",behavior:"classical",format:"text",interval:86400,url:"https://ruleset.skk.moe/Clash/non_ip/cdn.txt",path:"./ruleset/CDNResources.txt"},TikTok:{type:"http",behavior:"classical",format:"text",interval:86400,url:`${r}/gh/powerfullz/override-rules@master/ruleset/TikTok.list`,path:"./ruleset/TikTok.list"},EHentai:{type:"http",behavior:"classical",format:"text",interval:86400,url:`${r}/gh/powerfullz/override-rules@master/ruleset/EHentai.list`,path:"./ruleset/EHentai.list"},SteamFix:{type:"http",behavior:"classical",format:"text",interval:86400,url:`${r}/gh/powerfullz/override-rules@master/ruleset/SteamFix.list`,path:"./ruleset/SteamFix.list"},GoogleFCM:{type:"http",behavior:"classical",format:"text",interval:86400,url:`${r}/gh/powerfullz/override-rules@master/ruleset/FirebaseCloudMessaging.list`,path:"./ruleset/FirebaseCloudMessaging.list"},AdditionalFilter:{type:"http",behavior:"classical",format:"text",interval:86400,url:`${r}/gh/powerfullz/override-rules@master/ruleset/AdditionalFilter.list`,path:"./ruleset/AdditionalFilter.list"},AdditionalCDNResources:{type:"http",behavior:"classical",format:"text",interval:86400,url:`${r}/gh/powerfullz/override-rules@master/ruleset/AdditionalCDNResources.list`,path:"./ruleset/AdditionalCDNResources.list"},Weibo:{type:"http",behavior:"classical",format:"text",interval:86400,url:`${r}/gh/powerfullz/override-rules@master/ruleset/Weibo.list`,path:"./ruleset/Weibo.list"},GFWList:{type:"http",behavior:"domain",format:"yaml",interval:86400,url:"https://cdn.jsdelivr.net/gh/Loyalsoldier/clash-rules@release/gfw.txt",path:"./ruleset/GFWList.yaml"}}});function J(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function V(e){return Array.isArray(e)&&e.every(t=>typeof t=="string")?e:void 0}function fe(e,t){let n=V(t);if(!(!e&&!n))return[...new Set([...e??[],...n??[]])]}function Ee(e,t){if(!J(t))return e;let n={};for(let[i,s]of Object.entries(t))(typeof s=="string"||V(s))&&(n[i]=s);return{...e??{},...n}}function Ie(e,t){if(!J(t))return e;let n={...e};for(let s of Te){let l=Ee(n[s],t[s]);l&&(n[s]=l)}let i=fe(n["fake-ip-filter"],t["fake-ip-filter"]);return i&&(n["fake-ip-filter"]=i),n}function Z({mode:e,ipv6Enabled:t,fakeIpFilter:n}){let i={enable:!0,ipv6:t,"prefer-h3":!0,"enhanced-mode":e,nameserver:["system","223.5.5.5","119.29.29.29","180.184.1.1"],fallback:["quic://dns0.eu","https://dns.cloudflare.com/dns-query","https://dns.sb/dns-query","tcp://208.67.222.222","tcp://8.26.56.2"]};return n&&(i["fake-ip-filter"]=n),i}function ee({fakeIPEnabled:e,ipv6Enabled:t,upstreamDns:n}){let i=Z(e?{mode:"fake-ip",ipv6Enabled:t,fakeIpFilter:de}:{mode:"redir-host",ipv6Enabled:t});return Ie(i,n)}var de,j,Te,oe=p(()=>{"use strict";de=["geosite:connectivity-check","Mijia Cloud","dig.io.mi.com","localhost.ptlogin2.qq.com","*.icloud.com","*.stun.*.*","*.stun.*.*.*","*.lan","*.localdomain","*.example","*.invalid","*.localhost","*.test","*.local","*.home.arpa","time.*.com","time.*.gov","time.*.edu.cn","time.*.apple.com","time1.*.com","time2.*.com","time3.*.com","time4.*.com","time5.*.com","time6.*.com","time7.*.com","ntp.*.com","ntp1.*.com","ntp2.*.com","ntp3.*.com","ntp4.*.com","ntp5.*.com","ntp6.*.com","ntp7.*.com","*.time.edu.cn","*.ntp.org.cn","+.pool.ntp.org","time1.cloud.tencent.com","stun.*.*","stun.*.*.*","swscan.apple.com","mesu.apple.com","music.163.com","*.music.163.com","*.126.net","musicapi.taihe.com","music.taihe.com","songsearch.kugou.com","trackercdn.kugou.com","*.kuwo.cn","api-jooxtt.sanook.com","api.joox.com","y.qq.com","*.y.qq.com","streamoc.music.tc.qq.com","mobileoc.music.tc.qq.com","isure.stream.qqmusic.qq.com","dl.stream.qqmusic.qq.com","aqqmusic.tc.qq.com","amobile.music.tc.qq.com","localhost.ptlogin2.qq.com","*.msftconnecttest.com","*.msftncsi.com","*.xiami.com","*.music.migu.cn","music.migu.cn","+.wotgame.cn","+.wggames.cn","+.wowsgame.cn","+.wargaming.net","*.*.*.srv.nintendo.net","*.*.stun.playstation.net","xbox.*.*.microsoft.com","*.*.xboxlive.com","*.ipv6.microsoft.com","teredo.*.*.*","teredo.*.*","speedtest.cros.wr.pvp.net","+.jjvip8.com","www.douyu.com","activityapi.huya.com","activityapi.huya.com.w.cdngslb.com","www.bilibili.com","api.bilibili.com","a.w.bilicdn1.com","+.apt-agent.com"],j={sniff:{TLS:{ports:[443,8443]},HTTP:{ports:[80,8080,8880]},QUIC:{ports:[443,8443]}},"override-destination":!1,enable:!0,"force-dns-mapping":!0,"skip-domain":["Mijia Cloud","dlg.io.mi.com","+.push.apple.com"]},Te=["nameserver-policy","proxy-server-nameserver-policy"]});function te(e,t){return{enable:e,stack:"gvisor",device:"mihomo","route-exclude-address":[t?null:"100.64.0.0/10",t?null:"fd7a:115c:a1e0::/48","192.168.0.0/16"].filter(u),"dns-hijack":["any:53"],mtu:1500}}var re=p(()=>{"use strict";f()});function ne({landing:e,lowCostNodes:t,countryNames:n,nonLandingNodes:i,regexFilter:s}){let l=n.map(d=>d+N),c=t.length>0||s,C=S(o.AUTO,o.FALLBACK,e&&o.LANDING,l,c&&o.LOW_COST,o.MANUAL,"DIRECT"),h=S(o.SELECT,e&&o.LANDING,l,c&&o.LOW_COST,o.MANUAL,"DIRECT"),a=S("DIRECT",e&&o.LANDING,l,c&&o.LOW_COST,o.SELECT,o.MANUAL),T=S(e&&o.LANDING,l),y=S(l,"DIRECT",!s&&i.map(d=>d.name).filter(Boolean));return{defaultProxies:h,defaultProxiesDirect:a,defaultSelector:C,defaultFallback:T,frontProxySelector:y}}var ie=p(()=>{"use strict";I();f()});var _e=pe(()=>{I();U();k();z();W();Y();oe();re();ie();var Ce={geoip:`${r}/gh/MetaCubeX/meta-rules-dat@release/geoip.dat`,geosite:`${r}/gh/MetaCubeX/meta-rules-dat@release/geosite.dat`,mmdb:`${r}/gh/MetaCubeX/meta-rules-dat@release/country.mmdb`,asn:`${r}/gh/MetaCubeX/meta-rules-dat@release/GeoLite2-ASN.mmdb`};function he(){try{return $arguments}catch{return{}}}var Se=he(),{groupType:ye,ipv6Enabled:se,fullConfig:Ae,keepAliveEnabled:be,fakeIPEnabled:xe,quicEnabled:Re,regexFilter:ae,tunEnabled:Oe,countryThreshold:Ne}=K(Se);function Le(e){if(!e.proxies||!Array.isArray(e.proxies))throw new Error("[powerfullz 的覆写脚本] 错误：Clash 配置中缺少有效的 proxies 字段");let{landingNodes:t,nonLandingNodes:n}=M(e.proxies),i=t.length>0&&n.length>0,s=Q(i?n:e.proxies),l=B(i?n:e.proxies),c=H(s,Ne),C=e.proxies.map(O=>O.name),h=F(e.proxies),a=h.length>0,{defaultProxies:T,defaultProxiesDirect:y,defaultSelector:d,defaultFallback:_,frontProxySelector:R}=ne({landing:i,lowCostNodes:l,countryNames:c,nonLandingNodes:n,regexFilter:ae}),A=w({allNodes:C,regexFilter:ae,groupType:ye,countryNames:c,countryNodes:s,lowCostNodes:l,tailscaleNodes:h,landing:i,landingNodes:t,defaultProxies:T,defaultProxiesDirect:y,defaultSelector:d,defaultFallback:_,frontProxySelector:R}),$=A.map(O=>String(O.name));A.push({name:o.GLOBAL,icon:`${r}/gh/Koolson/Qure@master/IconSet/Color/Global.png`,"include-all":!0,type:"select",proxies:$});let P=q({quicEnabled:Re},a);return{proxies:e.proxies,...e.hosts!==void 0&&{hosts:e.hosts},...Ae&&{"mixed-port":7890,"redir-port":7892,"tproxy-port":7893,"routing-mark":7894,"allow-lan":!0,"bind-address":"*",ipv6:se,mode:"rule","unified-delay":!0,"tcp-concurrent":!0,"find-process-mode":"off","log-level":"info","geodata-loader":"standard","external-controller":":9999","disable-keep-alive":!be,profile:{"store-selected":!0}},"proxy-groups":A,"rule-providers":X,rules:P,sniffer:j,dns:ee({fakeIPEnabled:xe,ipv6Enabled:se,upstreamDns:e.dns}),tun:te(Oe,a),"geodata-mode":!0,"geox-url":Ce}}globalThis.POWERFULLZ_MAIN=Le});_e();})();


// ============================================================================
// 3) 本人定制：入口 main(config)
// ============================================================================
function main(config) {
  // --- 3.1 先把 config 交给 powerfullz 脚本转换 ---
  // 内联时已把它的入口从 globalThis.main 改名为 POWERFULLZ_MAIN，避免覆盖本函数
  config = globalThis.POWERFULLZ_MAIN(config);

  // 只改指向，不动内联代码
  var rp = config['rule-providers'] && config['rule-providers'].ADBlock;
  if (rp) rp.url = 'https://cdn.jsdelivr.net/gh/217heidai/adblockfilters@main/rules/adblockmihomo.yaml';
  
  // ============ 3.1.5) pximg 专用出口 ============
  // 必须放在 POWERFULLZ_MAIN 之后：要基于它生成的 proxies / proxy-groups 探测节点名。
  // pximg.net 是 pixiv / fanbox 的图片域。部分机场出口 IP 段被它的 CDN 拉黑，
  // 表现是 TCP 能建连、上行发出去了但下行 0 字节 —— 页面骨架能开、图片全部超时。
  // 2026-12-14 实测：url-test 只看首页 46 字节的延迟，选不出真正高吞吐的节点；
  // 改为按真实大文件下载吞吐选出的 select 组，候选来自一分机场主订阅。
  // 订阅改名导致候选全部筛空时不建组、不加规则，pximg.net 退回默认出口。
  var PXIMG_CANDIDATES = [
    '🇺🇸美国凤凰城专线4-0.1倍率',
    '🇸🇬新加坡专线2',
    '🇯🇵AWS日本1号'
  ];
  var pximgAvailable = {};
  (config.proxies || []).forEach(function (p) { if (p && p.name) pximgAvailable[p.name] = true; });
  (config['proxy-groups'] || []).forEach(function (g) { if (g && g.name) pximgAvailable[g.name] = true; });
  var pximgMembers = PXIMG_CANDIDATES.filter(function (n) { return pximgAvailable[n]; });

  if (pximgMembers.length > 0) {
    config['proxy-groups'] = [{
      name: 'pximg',
      type: 'select',
      proxies: pximgMembers
    }].concat(config['proxy-groups'] || []);
  }

  // ============ 3.1.5b) X 媒体专用出口（pbs.twimg.com / video.twimg.com）============
  // 2026-12-14 吞吐实测（视频 10.8MB / 图片 399KB 原图）后选出前三，手动 select。
  var TWIMG_CANDIDATES = [
    '🇺🇸美国凤凰城专线4-0.1倍率',
    '🇸🇬新加坡专线2',
    '🇺🇸美国凤凰城专线5-0.1倍率'
  ];
  var twimgAvailable = {};
  (config.proxies || []).forEach(function (p) { if (p && p.name) twimgAvailable[p.name] = true; });
  var twimgMembers = TWIMG_CANDIDATES.filter(function (n) { return twimgAvailable[n]; });
  var twimgGroupBuilt = false;

  if (twimgMembers.length > 0) {
    config['proxy-groups'] = [{
      name: 'twimg',
      type: 'select',
      proxies: twimgMembers
    }].concat(config['proxy-groups'] || []);
    twimgGroupBuilt = true;
  }

  // ============ 3.1.6) Twitch 香港负载均衡组 ============
  // powerfullz 生成的是 type:"select" 手动组，而且 grouptype 参数管不到它（它不走 v()）。
  // 这里在它之后把同名组整个换掉：多个香港出口轮询，单个节点抖动时分片换条腿走，
  // 直播断流恢复得快一些。探测 URL 必须用会返回 200 的地址：
  // usher.ttvnw.net 裸 GET 是 403，会让整组被判不健康。
  //
  // 成员不写死节点名：订阅改名或换机场后硬编码会全部对不上，整组变空，
  // 而下面六条规则仍然指着它 —— 流量会退回 convert 那个首项是 DIRECT 的 select 组，
  // 症状是「突然很卡」而不是任何报错。所以按名字里的地区词动态收集。
  // 关键词与 overwrite-rule.yaml 的 filter 保持一致，改一处要同步另一处。
  var TWITCH_KEYWORDS = ['香港', 'HKBN'];
  var TWITCH_SPARE_GROUP = '自动选择'; // convert 硬编码必生成，最后兜底用

  var twitchMembers = (config.proxies || []).filter(function (p) {
    if (!p || !p.name) return false;
    for (var k = 0; k < TWITCH_KEYWORDS.length; k++) {
      if (p.name.indexOf(TWITCH_KEYWORDS[k]) !== -1) return true;
    }
    return false;
  }).map(function (p) { return p.name; });

  if (twitchMembers.length === 0) {
    // 一个都没筛到时不建空组：挂「自动选择」，至少规则不会打空。
    var groupNames = {};
    (config['proxy-groups'] || []).forEach(function (g) {
      if (g && g.name) groupNames[g.name] = true;
    });
    if (groupNames[TWITCH_SPARE_GROUP]) twitchMembers = [TWITCH_SPARE_GROUP];
  }

  if (twitchMembers.length > 0) {
    var twitchGroup = {
      name: 'Twitch',
      type: 'load-balance',
      strategy: 'round-robin',
      url: 'https://static.twitchcdn.net/config/settings.js',
      interval: 300,
      proxies: twitchMembers
    };
    var groups = config['proxy-groups'] || [];
    var twitchReplaced = false;
    for (var gi = 0; gi < groups.length; gi++) {
      if (groups[gi] && groups[gi].name === 'Twitch') { groups[gi] = twitchGroup; twitchReplaced = true; break; }
    }
    if (!twitchReplaced) groups = [twitchGroup].concat(groups);
    config['proxy-groups'] = groups;
  }

  // ============ 3.1.6b) e站 专用出口（E-Hentai / ExHentai）============
  // E-Hentai 对出口 IP 做限流封禁：机场多个用户共用同一落地 IP 时会被判定
  // excessive request rate 而临时封禁（表现为 200 但正文是 temporarily banned）。
  // 实测 2026-12-06 逐节点探测 51 个节点：
  //   日本2-6号五个节点共用出口 203.10.98.186，同 IP 一旦被限流整组一起失效；
  //   凤凰城1/2/3/5号四个节点 IP 各不相同（.178/.194/.170/.202），互相隔离，排前面首选。
  //   已测出被封故不纳入：香港HKBN、香港HKBN2（共用 124.244.210.112）、
  //   日本1号、美国ai-0.1倍率、凤凰城4号。
  // 用 select 而非 url-test：url-test 按延迟漂移，可能自动切到被封节点。
  // 成员名按实际 proxies 探测，订阅改名后只会筛掉不存在的项，不会整组变空。
  // 顺序与 overwrite-rule.yaml 的 e站 组保持一致，改一处要同步另一处。
  var EHENTAI_CANDIDATES = [
    '🇺🇸美国凤凰城1号-0.1倍率',
    '🇺🇸美国凤凰城2号-0.1倍率',
    '🇺🇸美国凤凰城3号-0.1倍率',
    '🇺🇸美国凤凰城5号-0.1倍率',
    '🇯🇵日本2号-0.1倍率',
    '🇯🇵日本3号-0.1倍率',
    '🇯🇵日本4号-0.1倍率',
    '🇯🇵日本5号-0.1倍率',
    '🇯🇵日本6号-0.1倍率'
  ];
  var ehentaiAvailable = {};
  (config.proxies || []).forEach(function (p) { if (p && p.name) ehentaiAvailable[p.name] = true; });
  var ehentaiMembers = EHENTAI_CANDIDATES.filter(function (n) { return ehentaiAvailable[n]; });
  var ehentaiGroupBuilt = false;

  if (ehentaiMembers.length > 0) {
    // 兜底项：自动选择若存在则追加到最后，避免全部候选都不在时组为空
    (config['proxy-groups'] || []).forEach(function (gx) {
      if (gx && gx.name === '自动选择' && ehentaiMembers.indexOf('自动选择') === -1) {
        ehentaiMembers.push('自动选择');
      }
    });
    config['proxy-groups'] = [{
      name: 'e站',
      type: 'select',
      proxies: ehentaiMembers
    }].concat(config['proxy-groups'] || []);
    ehentaiGroupBuilt = true;

    // 同时把 powerfullz 自带的 E-Hentai 组换掉成员。
    // 它默认挂 选择代理/香港节点/日本节点/美国节点 等通用组，会被 url-test
    // 漂到已被限流的节点上；而 RULE-SET,EHentai 那条规则仍然指着它，
    // 只改 e站 组会留下两套互相矛盾的出口选择。
    var eGroups = config['proxy-groups'] || [];
    for (var ei = 0; ei < eGroups.length; ei++) {
      if (eGroups[ei] && eGroups[ei].name === 'E-Hentai') {
        eGroups[ei].proxies = ehentaiMembers.slice();
        break;
      }
    }
    config['proxy-groups'] = eGroups;
  }

  // ============ 3.1.6c) AI 专用出口（Gemini / Claude / ChatGPT）============
  // 2026-12-10 新增。背景：powerfullz 自带的「AI服务」组默认挂 defaultProxies
  // （= 全部节点），实测会被 url-test 漂到日本节点，而 Google 对 Gemini 的地区
  // 判定按出口 IP 走：日本出口会直接提示「Gemini 目前不支持你所在的地区」。
  // 凤阸城 1-5 号实测出口为真实美国 IP（142.202.242.178/194/170/186/202，
  // 1GSERVERS），访问 gemini.google.com 与 chatgpt.com 均返回 200。
  // 用 select 而非 url-test：AI 站点要的是稳定同一地区，不要按延迟漂移。
  // 顺序与 overwrite-rule.yaml 的 AI 四组保持一致，改一处要同步另一处。
  var AI_CANDIDATES = [
    '🇺🇸美国凤凰城1号-0.1倍率',
    '🇺🇸美国凤凰城2号-0.1倍率',
    '🇺🇸美国凤凰城3号-0.1倍率',
    '🇺🇸美国凤凰城4号-0.1倍率',
    '🇺🇸美国凤凰城5号-0.1倍率'
  ];
  var aiAvailable = {};
  (config.proxies || []).forEach(function (p) { if (p && p.name) aiAvailable[p.name] = true; });
  var aiMembers = AI_CANDIDATES.filter(function (n) { return aiAvailable[n]; });
  var aiGroupBuilt = false;

  if (aiMembers.length > 0) {
    // 建独立的名分组，供规则精确指向（Gemini / Claude / ChatGPT 分开，
    // 便于以后给某一家的节点做差异化，而不必重新分组）
    var AI_GROUP_NAMES = ['Gemini', 'Claude', 'ChatGPT', 'AI通用'];
    var aiGroups = [];
    for (var ai = 0; ai < AI_GROUP_NAMES.length; ai++) {
      aiGroups.push({
        name: AI_GROUP_NAMES[ai],
        type: 'select',
        proxies: aiMembers.slice()
      });
    }
    config['proxy-groups'] = aiGroups.concat(config['proxy-groups'] || []);
    aiGroupBuilt = true;

    // 同时把 powerfullz 自带的「AI服务」组换成同一批节点。
    // powerfullz 的 RULE-SET,OpenAI / GoogleAI 等规则指向的是「AI服务」，
    // 只建新组不改它，那些规则仍会走全部节点。
    var aiGroupsAll = config['proxy-groups'] || [];
    for (var aj = 0; aj < aiGroupsAll.length; aj++) {
      if (aiGroupsAll[aj] && aiGroupsAll[aj].name === 'AI服务') {
        aiGroupsAll[aj].proxies = aiMembers.slice();
        break;
      }
    }
    config['proxy-groups'] = aiGroupsAll;
  }

  // ============ 3.1.7) home-server：家庭内网 SOCKS5 接入 ============
  // 源文件：mihomo-party 的 1ahomesrv01.yaml（v2，2026-11-15 实测通）。
  // 那边是 YAML 覆写（+proxies / +proxy-groups / +rules 的追加语义），
  // FlClash 只有 JS 入口，所以这里换成等价的写法：数组 push + 规则插到最前。
  //
  // 三条规则为什么必须压在所有规则最前面：
  //   powerfullz 生成的规则第 4 条就是 'GEOIP,private,DIRECT,no-resolve'，
  //   192.168.5.x 全落在这条上 —— 我的 /32 规则只要排在它后面就永远是 DIRECT，
  //   等于没写。所以下面在 3.2.1 里把整块 unshift 进 myRules。
  //   另外本机 LAN 和远端 LAN 都是 192.168.5.0/24，只有精确 /32 能定向；
  //   千万不要用 192.168.5.0/24（会把自己整个网段劫到远端去）。
  var HOME_SERVER_RULES = [
    // 192.168.5.210 —— NAS 的 macvlan 跳板地址（2026-12-05 实测）
    //   8282 EasyImage(302) / 16664 OpenList / 16665 Suwayomi(Jetty 12.1.12)
    //   1880 Vaultwarden(Rocket) / 12345 Photopea(SimpleHTTP Python 3.9.25)
    //   走 SOCKS5 时必须用这个地址：SOCKS5 跑在 iStoreOS macvlan 容器里，
    //   Linux macvlan 到不了宿主机自己物理网卡 IP，访问 .110 一律失败。
    'IP-CIDR,192.168.5.210/32,home-server,no-resolve',
    // 192.168.5.30 —— OpenWrt 本体
    //   22 ssh / 80 LuCI / 3000+443 AdGuard Home / 7890 代理(要认证) / 9090 Clash API
    'IP-CIDR,192.168.5.30/32,home-server,no-resolve',
    // 192.168.5.110 —— NAS 物理 IP。
    // 2026-12-05 实测：经本节点访问一律 http_code=000（macvlan 限制，非配置错），
    // 走 home-server 组等于必失败。所以这里只放行「内网直连」语义，
    // 不挂 home-server；.210 才是经 SOCKS5 访问 NAS 服务的正确入口。
    'IP-CIDR,192.168.5.110/32,DIRECT,no-resolve'
  ];

  // 节点：server 保持域名。实测（mihomo v1.19.32，本机复现）：
  //   · wdpsmc.cn 只有 AAAA 240e:39c:e46:5bd0:6e1f:f7ff:fe8e:91e2 可达，
  //     A 记录 182.148.116.246 是静默丢包；
  //   · 内核 ipv6: false 时，即使 server 直接写 IPv6 字面量也会报
  //     "dns resolve failed: ip version error" —— 所以 3.3 必须把 ipv6 打开。
  // 家宽 IPv6 前缀随 PD 续租变化，改下面这行即可；也可换成注释掉的字面量：
  //   var HOME_SERVER_SERVER = '240e:39c:e46:5bd0:6e1f:f7ff:fe8e:91e2';
  var HOME_SERVER_SERVER = 'wdpsmc.cn';
  var HOME_SERVER_NODE = 'home-server-node';
  var HOME_SERVER_GROUP = 'home-server';

  // 幂等：先剔除同名项再加，避免同一次会话里 apply 多轮把节点/组堆起来。
  config.proxies = (config.proxies || []).filter(function (p) {
    return p && p.name !== HOME_SERVER_NODE;
  }).concat([{
    name: HOME_SERVER_NODE,
    type: 'socks5',
    server: HOME_SERVER_SERVER,
    port: 7788,
    // 2026-12-10 脱敏：本文件托管在公开仓库，凭据不再硬编码。
    // 使用前把自己本地的占位符替换成真实值（本地的 flclash-override.js
    // 副本不受影响，可继续写真实凭据；推送前务必确认不要带上。）
    username: '__SOCKS5_USERNAME__',
    password: '__SOCKS5_PASSWORD__',
    // 2026-12-05 实测更正：这台 SOCKS5 握手是正常的 —— 认证通过后返回
    //   「SOCKS5 request granted」，UDP ASSOCIATE 也走真连接，
    //   原先“回 0500 再真连”的观察是旧版本行为，已不成立。
    // 仍然保留 udp: false：内网服务（OpenList/EasyImage/Suwayomi/Vaultwarden）
    // 全是 TCP，关掉 UDP 少一条可能静默失败的分支，没有实际损失。
    udp: false
  }]);

  config['proxy-groups'] = [{
    name: HOME_SERVER_GROUP,
    type: 'select',
    proxies: [HOME_SERVER_NODE, 'DIRECT']
  }].concat((config['proxy-groups'] || []).filter(function (g) {
    return g && g.name !== HOME_SERVER_GROUP;
  }));

  // ============ 3.2 规则：整块插到订阅规则之前（顺序即优先级）============
  var myRules = [
    // ---- 直连 ----
    'DOMAIN-SUFFIX,2go2.top,DIRECT',
    'DOMAIN-SUFFIX,adblockplus.dev,DIRECT',
    'DOMAIN-SUFFIX,asus.com,DIRECT',
    'DOMAIN-SUFFIX,diplnk.com,DIRECT',
    'DOMAIN-SUFFIX,wdpsmc.cn,DIRECT',
    'DOMAIN-SUFFIX,wenku8.net,DIRECT',
    'DOMAIN-SUFFIX,wenku8.com,DIRECT',
    'DOMAIN-SUFFIX,ffxiv.wang,DIRECT',
    'DOMAIN-SUFFIX,live.com,DIRECT',
    'DOMAIN-SUFFIX,live.net,DIRECT',
    'DOMAIN-SUFFIX,xboxlive.com,DIRECT',
    'DOMAIN-SUFFIX,xboxservices.com,DIRECT',
    'DOMAIN-SUFFIX,passport.net,DIRECT',
    'DOMAIN-SUFFIX,autopatch.sdo.com,DIRECT',
    'DOMAIN-SUFFIX,sdo.com,DIRECT',
    'DOMAIN-KEYWORD,xivlauncher,DIRECT',
    // GitLab 走主代理（FlClash 没有「一分机场」同名组，对应 powerfullz 的 SELECT）
    'DOMAIN-SUFFIX,gitlab.com,选择代理',
    'DOMAIN-SUFFIX,gitlab.io,选择代理',
    'PROCESS-NAME,QQ.exe,DIRECT',
    'PROCESS-NAME,TeamSpeak.exe,DIRECT',
    // ---- 屏蔽 ----
    'DOMAIN-SUFFIX,adobe.com,REJECT',
    'DOMAIN-SUFFIX,adobe.io,REJECT',
    'DOMAIN-SUFFIX,adobelogin.com,REJECT',
    'DOMAIN-SUFFIX,adobegenuine.com,REJECT',
    'DOMAIN-SUFFIX,tly.bet,REJECT',
    'PROCESS-NAME,Photoshop.exe,REJECT',
    // ---- 广告域名 ----
    'DOMAIN-SUFFIX,doubleclick.net,REJECT',
    'DOMAIN-SUFFIX,smartadserver.com,REJECT',
    'DOMAIN-SUFFIX,equativ.com,REJECT',
    'DOMAIN-SUFFIX,casalemedia.com,REJECT',
    // ---- PCDN（防偷跑上行）----
    // 通用 CDN
    'DOMAIN-SUFFIX,bsccdn.net,REJECT',
    'DOMAIN-SUFFIX,gjfzpt.cn,REJECT',
    'DOMAIN-SUFFIX,jomodns.cn,REJECT',
    'DOMAIN-SUFFIX,kuiniuca.com,REJECT',
    'DOMAIN-SUFFIX,pkoplink.com,REJECT',
    'DOMAIN-SUFFIX,saxysec.com,REJECT',
    'DOMAIN-SUFFIX,szbdyd.com,REJECT',
    'DOMAIN-SUFFIX,uhabo.com,REJECT',
    'DOMAIN-SUFFIX,xycdn.net,REJECT',
    'DOMAIN-SUFFIX,xycdn.com,REJECT',
    // 视频平台
    'DOMAIN-SUFFIX,mcdn.bilivideo.cn,REJECT',
    'DOMAIN-SUFFIX,mcdn.bilivideo.com,REJECT',
    'DOMAIN-SUFFIX,onethingpcs.com,REJECT',
    'DOMAIN-SUFFIX,pcdn.xmcdn.com,REJECT',
    'DOMAIN-SUFFIX,tpa-hcdn.iqiyi.com,REJECT',
    // P2P 节点发现
    'DOMAIN-SUFFIX,p2p.huya.com,REJECT',
    'DOMAIN-SUFFIX,p2p.qq.com,REJECT',
    'DOMAIN-SUFFIX,p2ptun.qq.com,REJECT',
    'DOMAIN-SUFFIX,p2pupdate.gamedl.qq.com,REJECT',
    'DOMAIN-SUFFIX,p2pupgrade.gamedl.qq.com,REJECT',
    'DOMAIN-SUFFIX,pcdn.yximgs.com,REJECT',
    'DOMAIN-SUFFIX,stun.hitv.com,REJECT',
    // 斗鱼
    'DOMAIN-SUFFIX,stun.douyucdn.cn,REJECT',
    'DOMAIN-SUFFIX,stun1.douyucdn.cn,REJECT',
    'DOMAIN-SUFFIX,dyp2p-ali.douyucdn.cn,REJECT',
    'DOMAIN-SUFFIX,dyp2p-hw.douyucdn.cn,REJECT',
    'DOMAIN-SUFFIX,p2p-ali.douyucdn.cn,REJECT',
    'DOMAIN-SUFFIX,p2pchunk-hw.douyucdn.cn,REJECT',
    'DOMAIN-SUFFIX,p2pchunk-table.douyucdn.cn,REJECT',
    'DOMAIN-SUFFIX,p2pchunk-ws.douyucdn.cn,REJECT',
    'DOMAIN-SUFFIX,p2perrorlog.douyucdn.cn,REJECT',
    'DOMAIN-SUFFIX,p2plive-ali.douyucdn.cn,REJECT',
    'DOMAIN-SUFFIX,p2plive-ws.douyucdn.cn,REJECT',
    'DOMAIN-SUFFIX,p2plog.douyucdn.cn,REJECT',
    'DOMAIN-SUFFIX,p2pvod-ws.douyucdn.cn,REJECT',
    // ---- 兜底（务必留在本块最后）----
    // 2026-12-10 移除 IP-CIDR6,240e::/16 / 2408::/16 / 2409::/16 三条。
    // 它们会把整个中国电信/联通/移动 IPv6 段直接放行，而 e-hentai.org 的 CDN
    // 含 240e 段，导致该站点被误判为直连而访问失败（实测返回 000）。
    // 国内 IPv6 仍由下面的 GEOIP,CN 正常判定为直连。
    // GEOIP,CN,DIRECT 要压在本块最末：它必须早于 powerfullz 的 MATCH,Final，
    // 但晚于上面的域名规则。
    // powerfullz 自己也会生成一条 GEOIP,cn,DIRECT（在 MATCH 前），我这条在它之前生效。
    'GEOIP,CN,DIRECT'
  ];
  // pixiv / fanbox 图片域走上面的 pximg 组（仅在组真的建起来时才加规则）
  if (pximgMembers.length > 0) {
    myRules.unshift('DOMAIN-SUFFIX,pximg.net,pximg');
  }
  // X 的图片 / 视频 CDN 走上面的 twimg 组（仅在组真的建起来时才加规则）
  if (twimgGroupBuilt) {
    myRules.unshift('DOMAIN-SUFFIX,twimg.com,twimg');
  }
  // E-Hentai / ExHentai 主站与图床走 e站 组。
  // hath.network 是 H@H 志愿者图床（详情页大图），ehgt.org 是官方静态资源。
  // 只在组真的建起来时才加，避免规则指向不存在的组导致整份配置加载失败。
  if (ehentaiGroupBuilt) {
    myRules = [
      'DOMAIN-SUFFIX,exhentai.org,e站',
      'DOMAIN-SUFFIX,e-hentai.org,e站',
      'DOMAIN-SUFFIX,e-hentai.org.cn,e站',
      'DOMAIN-SUFFIX,ehgt.org,e站',
      'DOMAIN-SUFFIX,ehwiki.org,e站',
      'DOMAIN-SUFFIX,ehtracker.org,e站',
      'DOMAIN-SUFFIX,hentaiverse.org,e站',
      'DOMAIN-SUFFIX,ehcon.org,e站',
      'DOMAIN-SUFFIX,ehpanda.app,e站',
      'DOMAIN-SUFFIX,hath.network,e站',
      'DOMAIN-SUFFIX,hathper.net,e站'
    ].concat(myRules);
  }
  // Twitch 六个域名显式指向上面的负载均衡组，压过 powerfullz 的 GEOSITE,twitch。
  // ttvnw.net 一条覆盖 usher / video-edge / apn11.playlist 全部取流域名。
  if (twitchMembers.length > 0) {
    myRules = [
      'DOMAIN-SUFFIX,twitch.tv,Twitch',
      'DOMAIN-SUFFIX,ttvnw.net,Twitch',
      'DOMAIN-SUFFIX,twitchcdn.net,Twitch',
      'DOMAIN-SUFFIX,jtvnw.net,Twitch',
      'DOMAIN-SUFFIX,twitchsvc.net,Twitch',
      'DOMAIN-SUFFIX,ext-twitch.tv,Twitch'
    ].concat(myRules);
  }

  // AI 域名指向上面的 AI 组（2026-12-10 新增）。
  // 必须压过 powerfullz 的 RULE-SET,OpenAI / GoogleAI 以及 GEOSITE,google，
  // 否则 gemini.google.com 会被 google 通配抓走去日本节点。
  // clients6/ogs/withgoogle 这几个是 Gemini 页面实际加载后端依赖的 Google 子域，
  // 只加主域会导致「主域走美国、子域走日本」，Google 地区判定照样否决。
  if (aiGroupBuilt) {
    myRules = [
      // 2026-12-14：Google 全域名（accounts/www/mail 等）与 Gemini 同一组出口，
      // 避免同一 Google 会话两个出口 IP 触发异常流量检测。
      'DOMAIN-SUFFIX,google.com,Gemini',
      'DOMAIN-SUFFIX,gemini.google.com,Gemini',
      'DOMAIN-SUFFIX,gemini.gstatic.com,Gemini',
      'DOMAIN-SUFFIX,generativelanguage.googleapis.com,Gemini',
      'DOMAIN-SUFFIX,aistudio.google.com,Gemini',
      'DOMAIN-SUFFIX,bard.google.com,Gemini',
      'DOMAIN-SUFFIX,makersuite.google.com,Gemini',
      'DOMAIN-SUFFIX,notebooklm.google.com,Gemini',
      'DOMAIN-SUFFIX,ai.google.dev,Gemini',
      'DOMAIN-SUFFIX,deepmind.google,Gemini',
      'DOMAIN-SUFFIX,deepmind.com,Gemini',
      'DOMAIN-SUFFIX,clients6.google.com,Gemini',
      'DOMAIN-SUFFIX,ogs.google.com,Gemini',
      'DOMAIN-SUFFIX,withgoogle.com,Gemini',
      'DOMAIN-SUFFIX,gstatic.com,Gemini',
      'DOMAIN-SUFFIX,googleusercontent.com,Gemini',
      'DOMAIN-SUFFIX,googleapis.com,Gemini',
      'DOMAIN-SUFFIX,gvt1.com,Gemini',
      'DOMAIN-SUFFIX,gvt2.com,Gemini',
      'DOMAIN-SUFFIX,claude.ai,Claude',
      'DOMAIN-SUFFIX,anthropic.com,Claude',
      'DOMAIN-SUFFIX,claudeusercontent.com,Claude',
      'DOMAIN-SUFFIX,chatgpt.com,ChatGPT',
      'DOMAIN-SUFFIX,chat.openai.com,ChatGPT',
      'DOMAIN-SUFFIX,openai.com,ChatGPT',
      'DOMAIN-SUFFIX,oaistatic.com,ChatGPT',
      'DOMAIN-SUFFIX,oaiusercontent.com,ChatGPT',
      'DOMAIN-SUFFIX,sora.com,ChatGPT',
      'DOMAIN-SUFFIX,copilot.microsoft.com,AI通用',
      'DOMAIN-SUFFIX,perplexity.ai,AI通用',
      'DOMAIN-SUFFIX,x.ai,AI通用',
      'DOMAIN-SUFFIX,grok.com,AI通用'
    ].concat(myRules);
  }

  // ============ 3.2.1) home-server 规则：压到 myRules 最前 ============
  // 必须早于 powerfullz 的 'GEOIP,private,DIRECT,no-resolve'，也早于本块自己的
  // 'GEOIP,CN,DIRECT' —— 后两条对 RFC1918 目的地都不指向 home-server。
  myRules = HOME_SERVER_RULES.concat(myRules);

  config.rules = myRules.concat(config.rules || []);

  // ============ 3.3 内核项（别让客户端默认值顶掉）============
  // ipv6 必须是 true，不能沿用 false：home-server 的 SOCKS5 只有 AAAA 可达，
  // 关掉之后内核会拒绝 IPv6 出站目标，实测报 "dns resolve failed: ip version error"，
  // 节点直接连不上（连 server 写 IPv6 字面量也一样）。
  // mihomo-party 那边能写 false 还照常工作，是因为 app 自己往生成的 config.yaml
  // 里强制写了 ipv6: true；FlClash 不会替你覆盖，所以这里必须显式打开。
  config.ipv6 = true;
  config['tcp-concurrent'] = true;
  config['find-process-mode'] = 'off';

  // ============ 3.4 DNS：下列键整体替换 ============
  // 本段在 powerfullz 之后执行，同名字段一律以本文件为准（你的脚本优先）
  var dns = config.dns || {};
  // 强制 fake-ip：域名交给代理端解析，本地 DNS 只负责分流判定。
  // 这是删掉 fallback 的前提 —— 只有在这个模式下，本地解析结果才不决定连到哪个 IP。
  dns['enhanced-mode'] = 'fake-ip';

  // 只用加密上游。去掉明文 223.5.5.5：UDP 53 明文对境外域名是污染入口。
  dns.nameserver = [
    'https://doh.pub/dns-query',
    'https://dns.alidns.com/dns-query',
    'tls://dot.pub:853'
  ];
  dns['default-nameserver'] = ['223.5.5.5', '119.29.29.29'];

  // 彻底清掉 fallback / fallback-filter。
  // 注意：powerfullz 也会注入 fallback，而数组是追加语义，光删自己那份不够，
  // 必须在这里 delete 才真正生效。配了 fallback 就等于默认启用 fallback-filter
  // (geoip-code=CN)，把一切非中国 IP 判为污染再去问一次境外明文 DNS，纯属浪费。
  delete dns.fallback;
  delete dns['fallback-filter'];

  // 节点域名单独指定解析源，避免被任何策略带偏导致节点连不上。
  dns['proxy-server-nameserver'] = [
    'https://doh.pub/dns-query',
    'https://dns.alidns.com/dns-query'
  ];

  // 2026-12-10 改为 true：Windows/macOS 会优先尝试 AAAA，而 fake-ip 的 IPv6
  // 段在客户端侧没有对应路由（实测 route print -6 无 fdfe:dcba:9876::/64），
  // 导致 AI 站点偶发连不上。这里开 IPv6 只影响内核是否解析 AAAA，
  // 配合下方的 nameserver-policy 把 google 系指到境外 DoH，行为可控。
  dns.ipv6 = true;
  // 2026-12-10 修正：原先这里把 google/openai/anthropic 全指向 doh.pub（国内 DoH），
  // 这是 Google 系被投毒的根源（实测 www.google.com 被解析到 31.13.92.37 等
  // Facebook 段地址）。现在按「解析出口 = 连接出口」原则分组：
  //   - Google 系 → #Gemini
  //   - OpenAI 系 → #ChatGPT
  //   - Anthropic 系 → #Claude
  // 用 #组名 后缀让 DoH 查询走对应代理组发出，绕过污染。
  // github/twitter/facebook 等保持国内 DoH：它们的解析结果不参与地区判定。
  dns['nameserver-policy'] = {
    '+.google.com': 'https://1.1.1.1/dns-query#Gemini',
    '+.ai.google.dev': 'https://1.1.1.1/dns-query#Gemini',
    '+.deepmind.google': 'https://1.1.1.1/dns-query#Gemini',
    '+.deepmind.com': 'https://1.1.1.1/dns-query#Gemini',
    '+.googleapis.com': 'https://1.1.1.1/dns-query#Gemini',
    '+.googleapis.cn': 'https://doh.pub/dns-query',
    '+.googlevideo.com': 'https://1.1.1.1/dns-query#选择代理',
    '+.gstatic.com': 'https://1.1.1.1/dns-query#Gemini',
    '+.googleusercontent.com': 'https://1.1.1.1/dns-query#Gemini',
    '+.gvt1.com': 'https://1.1.1.1/dns-query#Gemini',
    '+.gvt2.com': 'https://1.1.1.1/dns-query#Gemini',
    '+.youtube.com': 'https://1.1.1.1/dns-query#选择代理',
    '+.youtu.be': 'https://1.1.1.1/dns-query#选择代理',
    '+.openai.com': 'https://1.1.1.1/dns-query#ChatGPT',
    '+.chatgpt.com': 'https://1.1.1.1/dns-query#ChatGPT',
    '+.anthropic.com': 'https://1.1.1.1/dns-query#Claude',
    '+.claude.ai': 'https://1.1.1.1/dns-query#Claude',
    '+.facebook.com': 'https://doh.pub/dns-query',
    '+.twitter.com': 'https://doh.pub/dns-query',
    '+.x.com': 'https://doh.pub/dns-query',
    '+.github.com': 'https://doh.pub/dns-query',
    '+.githubusercontent.com': 'https://doh.pub/dns-query'
  };
  // 追加语义：在原有 fake-ip-filter 基础上加
  // 2026-12-14：补 LAN / 系统连通性探测 / NTP 公共例外，避免 fake-ip 造成异常。
  dns['fake-ip-filter'] = (dns['fake-ip-filter'] || []).concat([
    'wdpsmc.cn', '*.wdpsmc.cn',
    '+.ffxiv.wang', '+.sdo.com',
    '+.live.com', '+.live.net', '+.xboxlive.com', '+.xboxservices.com', '+.passport.net',
    '+.parsec.app', '+.parsec.tv',
    'geosite:private', '+.lan', '+.local',
    '+.msftconnecttest.com', '+.msftncsi.com', '+.ntp.org'
  ]);
  config.dns = dns;

  return config;
}
