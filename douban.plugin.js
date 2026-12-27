/* @easymovie-plugin-bundle 1.0.7
{"id":"com.douban.local","version":"1.0.7","updateUrl":"https://ghproxy.net/https://raw.githubusercontent.com/ssp-lgh/easymovie-plugins/main/douban.plugin.js","updateUrls":["https://ghproxy.net/https://raw.githubusercontent.com/ssp-lgh/easymovie-plugins/main/douban.plugin.js","https://raw.githubusercontent.com/ssp-lgh/easymovie-plugins/main/douban.plugin.js","https://cdn.jsdelivr.net/gh/ssp-lgh/easymovie-plugins@main/douban.plugin.js"],"abi":1,"catalogApi":2,"contentKind":"regular","display":{"name":"豆瓣","description":"豆瓣影视元数据：榜单 / 详情 / 影人 / 评论","author":"EasyMovie"},"sourceCard":{"sourceId":"douban","label":"豆瓣","short":"开箱即用","brand":"#007722","englishLabel":"Douban","icon":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InRpbGUiIHgxPSIwIiB5MT0iMCIgeDI9Ii44IiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iIzIzOTUzNiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzAwNzcxMSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJyaW0iIHgxPSIwIiB5MT0iMCIgeDI9Ii42IiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2ZmZiIgc3RvcC1vcGFjaXR5PSIuMzAiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNmZmYiIHN0b3Atb3BhY2l0eT0iLjAzIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3QgeD0iNCIgeT0iNCIgd2lkdGg9IjI0OCIgaGVpZ2h0PSIyNDgiIHJ4PSI1NSIgZmlsbD0idXJsKCN0aWxlKSIvPjxyZWN0IHg9IjUiIHk9IjUiIHdpZHRoPSIyNDYiIGhlaWdodD0iMjQ2IiByeD0iNTQiIGZpbGw9Im5vbmUiIHN0cm9rZT0idXJsKCNyaW0pIiBzdHJva2Utd2lkdGg9IjEuNSIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQ4LDQ1KSBzY2FsZSgxLDEpIj48cGF0aCBkPSJNMjAgMjNIMTQwVjM3SDIwWiBNMzAgNDlIMTMwVjEwM0gxMThMMTEwIDEzMEgxNDFWMTQ0SDE5VjEzMEg1MEw0MiAxMDNIMzBaIE00OSA2NFY4OEgxMTFWNjRaIE02MCAxMDNMNjkgMTMwSDkxTDEwMCAxMDNaIiBmaWxsPSIjZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+DQo=","configHint":"IMDb / TMDB 反查令牌","routePriority":20,"configBindings":{"apiKey":"|douban|apiKey","tmdbToken":"tmdbToken|douban|tmdbToken"}},"capabilities":["config.apply","capabilities.refresh","view.home","view.discover","view.detail","view.person","view.search","section.items","media.trending","media.popular","media.topRated","media.discover","media.search","media.searchByType","media.searchPerson","media.searchCollection","media.detail","media.seasonEpisodes","media.seasons","media.credits","media.personPopular","media.personDetail","media.personCredits","media.personPhotos","media.collection","media.collectionBySlug","media.discoverCollections","media.discoverAwards","media.recommendations","media.awards","media.awardCeremony","media.ceremony","media.relatedCollections","media.posters","media.backdrops","media.comments","media.commentFull","media.logo","media.watchProviders","media.trailers","media.sections","media.section","media.filters","media.detailBlocks","media.detailBlock","media.personBlocks","media.personBlock","media.searchTabs","media.capabilities","media.ids","media.ids.reverse","media.ids.lookup"],"blockKinds":["mediaRow","chart","schedule","collectionRow","awards","credits","text","filterPanel"],"hostAllowlist":["douban.com","doubanio.com","simkl.com","qlever.dev","themoviedb.org"],"configSchema":[{"key":"apiKey","type":"text","label":"豆瓣 apiKey","description":"留空用内置公共凭据","default":""},{"key":"tmdbToken","type":"secret","label":"TMDB 令牌","description":"仅用于 logo / 平台桥接","default":""}],"paramsSchema":{"media.ids":[{"key":"id","type":"text","label":"豆瓣 subject id","required":true}],"media.logo":[{"key":"id","type":"text","label":"豆瓣 subject id","required":true},{"key":"variant","type":"enum","label":"logo 档位","required":false,"options":[{"value":"large","label":"大图"},{"value":"small","label":"小图"}]}]},"runtime":{"timeoutMs":30000,"maxPageSize":50,"cacheTtlMs":{"view.home":1800000,"view.discover":1800000,"media.sections":3600000,"media.filters":3600000,"media.detailBlocks":3600000,"media.personBlocks":3600000,"media.searchTabs":3600000,"media.capabilities":3600000,"media.ids":86400000,"media.ids.reverse":86400000,"media.logo":3600000}},"imagePolicy":{"domains":[{"domains":[{"host":"doubanio.com","match":"suffix"}],"headers":{"Referer":"https://m.douban.com/"},"tier":{"pattern":"\\/view\\/photo\\/(?:l|raw|m|s|small)\\/","replacement":"/view/photo/{TIER}/"}}]},"openUrlPolicy":"allow"}
@end-manifest */
// 豆瓣插件 —— 宿主能力垫片 + id/logo 原生能力（quickjs worker 内运行）。
// 本文件由 tools/build_douban_plugin.mjs 与「DoubanSource 机译体」拼成最终 code。
//
// ★ 线程口径：本脚本整体跑在 PluginWorker（quickjs），零 UI 线程网络/密码学。
//   host.http.* → 主线程 PluginBridge → HttpClient（异步）；
//   host.crypto.pow → libechhttp 原生线程池；
//   host.storage → 插件隔离目录（cookie / id 映射持久化）。

var PluginManifest = {
  id: 'com.douban.local',
  version: '1.0.7',
  updateUrl: 'https://ghproxy.net/https://raw.githubusercontent.com/ssp-lgh/easymovie-plugins/main/douban.plugin.js',
  updateUrls: [
    'https://ghproxy.net/https://raw.githubusercontent.com/ssp-lgh/easymovie-plugins/main/douban.plugin.js',
    'https://raw.githubusercontent.com/ssp-lgh/easymovie-plugins/main/douban.plugin.js',
    'https://cdn.jsdelivr.net/gh/ssp-lgh/easymovie-plugins@main/douban.plugin.js'
  ],
  abi: 1,
  catalogApi: 2,
  // 正剧底座：只服务首页/发现/详情/搜索的正剧视图，短剧由 com.duanjubaike.local 独立生效。
  contentKind: 'regular',
  display: {
    name: '豆瓣',
    description: '豆瓣影视元数据：榜单 / 详情 / 影人 / 评论',
    author: 'EasyMovie'
  },
  sourceCard: {
    sourceId: 'douban', label: '豆瓣', short: '开箱即用', brand: '#007722',
    englishLabel: 'Douban',
    icon: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjU2Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InRpbGUiIHgxPSIwIiB5MT0iMCIgeDI9Ii44IiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iIzIzOTUzNiIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iIzAwNzcxMSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJyaW0iIHgxPSIwIiB5MT0iMCIgeDI9Ii42IiB5Mj0iMSI+PHN0b3Agc3RvcC1jb2xvcj0iI2ZmZiIgc3RvcC1vcGFjaXR5PSIuMzAiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNmZmYiIHN0b3Atb3BhY2l0eT0iLjAzIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3QgeD0iNCIgeT0iNCIgd2lkdGg9IjI0OCIgaGVpZ2h0PSIyNDgiIHJ4PSI1NSIgZmlsbD0idXJsKCN0aWxlKSIvPjxyZWN0IHg9IjUiIHk9IjUiIHdpZHRoPSIyNDYiIGhlaWdodD0iMjQ2IiByeD0iNTQiIGZpbGw9Im5vbmUiIHN0cm9rZT0idXJsKCNyaW0pIiBzdHJva2Utd2lkdGg9IjEuNSIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDQ4LDQ1KSBzY2FsZSgxLDEpIj48cGF0aCBkPSJNMjAgMjNIMTQwVjM3SDIwWiBNMzAgNDlIMTMwVjEwM0gxMThMMTEwIDEzMEgxNDFWMTQ0SDE5VjEzMEg1MEw0MiAxMDNIMzBaIE00OSA2NFY4OEgxMTFWNjRaIE02MCAxMDNMNjkgMTMwSDkxTDEwMCAxMDNaIiBmaWxsPSIjZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz48L2c+PC9zdmc+DQo=',
    configHint: 'IMDb / TMDB 反查令牌',
    routePriority: 20,
    configBindings: { apiKey: '|douban|apiKey', tmdbToken: 'tmdbToken|douban|tmdbToken' }
  },
  capabilities: [
    'config.apply', 'capabilities.refresh',
    'view.home', 'view.discover', 'view.detail', 'view.person', 'view.search',
    'section.items',
    'media.trending', 'media.popular', 'media.topRated', 'media.discover',
    'media.search', 'media.searchByType', 'media.searchPerson', 'media.searchCollection',
    'media.detail', 'media.seasonEpisodes', 'media.seasons', 'media.credits',
    'media.personPopular', 'media.personDetail', 'media.personCredits', 'media.personPhotos',
    'media.collection', 'media.collectionBySlug', 'media.discoverCollections',
    'media.discoverAwards', 'media.recommendations', 'media.awards',
    'media.awardCeremony', 'media.ceremony', 'media.relatedCollections',
    'media.posters', 'media.backdrops', 'media.comments', 'media.commentFull',
    'media.logo', 'media.watchProviders', 'media.trailers',
    'media.sections', 'media.section', 'media.filters', 'media.detailBlocks', 'media.detailBlock',
    'media.personBlocks', 'media.personBlock', 'media.searchTabs', 'media.capabilities',
    'media.ids', 'media.ids.reverse', 'media.ids.lookup'
  ],
  blockKinds: ['mediaRow', 'chart', 'schedule', 'collectionRow', 'awards', 'credits', 'text', 'filterPanel'],
  hostAllowlist: [
    // checkHost() 只认「精确域名 / .后缀」，写 img*.doubanio.com 不会命中任何请求。
    'douban.com', 'doubanio.com', 'simkl.com', 'qlever.dev', 'themoviedb.org'
  ],
  configSchema: [
    { key: 'apiKey', type: 'text', label: '豆瓣 apiKey', description: '留空用内置公共凭据', default: '' },
    { key: 'tmdbToken', type: 'secret', label: 'TMDB 令牌', description: '仅用于 logo / 平台桥接', default: '' }
  ],
  paramsSchema: {
    'media.ids': [{ key: 'id', type: 'text', label: '豆瓣 subject id', required: true }],
    // 大/小 logo 两档：消费端把 variant 随信封下发，插件只做选档与格式排序。
    'media.logo': [
      { key: 'id', type: 'text', label: '豆瓣 subject id', required: true },
      { key: 'variant', type: 'enum', label: 'logo 档位', required: false,
        options: [{ value: 'large', label: '大图' }, { value: 'small', label: '小图' }] }
    ]
  },
  runtime: {
    timeoutMs: 30000,
    maxPageSize: 50,
    cacheTtlMs: {
      'view.home': 1800000, 'view.discover': 1800000,
      'media.sections': 3600000, 'media.filters': 3600000,
      'media.detailBlocks': 3600000, 'media.personBlocks': 3600000,
      'media.searchTabs': 3600000, 'media.capabilities': 3600000,
      'media.ids': 86400000, 'media.ids.reverse': 86400000, 'media.logo': 3600000
    }
  },
  imagePolicy: {
    domains: [{
      domains: [{ host: 'doubanio.com', match: 'suffix' }],
      headers: { 'Referer': 'https://m.douban.com/' },
      tier: { pattern: '\\/view\\/photo\\/(?:l|raw|m|s|small)\\/', replacement: '/view/photo/{TIER}/' }
    }]
  },
  openUrlPolicy: 'allow'
};

var SOURCE = PluginManifest.id;
var APP_SOURCE = 'douban';
var DEFAULT_KEY = '0ac44ae016490db2204ce0a042db2916';
var apiKey = DEFAULT_KEY;
var tmdbToken = '';

// ───────────────────────────── host 垫片 ─────────────────────────────

var Logger = {
  i: function () {}, w: function () {}, e: function () {}, d: function () {}
};

function hostErr(r, fallback) {
  if (r && r.ok) return null;
  var m = (r && r.error && r.error.message) ? r.error.message : fallback;
  return new Error(m);
}
function withParams(url, params) {
  if (!params) return url;
  var ks = Object.keys(params);
  if (ks.length === 0) return url;
  var parts = [];
  for (var i = 0; i < ks.length; i++) {
    parts.push(encodeURIComponent(ks[i]) + '=' + encodeURIComponent(String(params[ks[i]])));
  }
  return url + (url.indexOf('?') >= 0 ? '&' : '?') + parts.join('&');
}
function formBody(fields) {
  var parts = [];
  var ks = Object.keys(fields || {});
  for (var i = 0; i < ks.length; i++) {
    parts.push(encodeURIComponent(ks[i]) + '=' + encodeURIComponent(String(fields[ks[i]])));
  }
  return parts.join('&');
}
/** 统一异常文案：原生 HttpClient 抛 `HTTP <status> ...`，调用方靠它识别 302/403。 */
function httpFail(status, body) {
  var head = (typeof body === 'string' ? body : '').slice(0, 160).replace(/\s+/g, ' ');
  return new Error('HTTP ' + status + (head.length > 0 ? ' ' + head : ''));
}
async function rawOnce(url, opts) {
  var r = await host.http.raw(url, opts || {});
  var e = hostErr(r, 'raw 请求失败');
  if (e) throw e;
  return r;
}

/**
 * ★ 2026-12-13 海外取数 ECH 兜底：qlever.dev / api.simkl.com / www.themoviedb.org
 * 这类海外域在国内被 DNS 污染 / SNI 阻断，普通 HttpClient 常超时或连接重置（真机实证
 * 豆瓣拿不到 tmdb/imdb id、logo 三档全失败的根因）。ECH 直连（libechhttp.so，主线程
 * 原生线程池）绕开 SNI 明文、直连 IP 验证证书，是 Bangumi 主路同款通道。
 * 策略：先走普通（尊重用户的 IP 直连 / 代理 URL / 系统 DNS 配置），失败再 ECH 兜底。
 * 两路都返回统一形状 { ok, status, body }，调用方 hostErr 判据不变。
 */
async function fetchOverseas(url, method, headers, body, timeoutMs) {
  var opts = { headers: headers || {}, timeoutMs: timeoutMs || 12000 };
  try {
    var normal = method === 'POST'
      ? await host.http.post(url, body || '', opts)
      : await host.http.get(url, opts);
    var ne = hostErr(normal, '普通取数失败');
    if (!ne && typeof normal.body === 'string') return normal;
  } catch (_e) { /* 普通路失败 → ECH 兜底 */ }
  var ech = await host.http.ech(url, method || 'GET', headers || {}, body || '', timeoutMs || 12000);
  var ee = hostErr(ech, 'ECH 直连失败');
  if (ee) throw ee;
  return ech;
}

var HttpClient = {
  /** 对齐原生 getString：params 拼 query；非 2xx 抛 `HTTP <status>`。 */
  getString: async function (o) {
    var url = withParams(o.url, o.params);
    // ★ 2026-12-25：单次取数常规超时封顶 10s（+ ECH 兜底 4s = 14s < 20s 硬超时），
    //   避免弱网下一次慢请求把同步阻塞的插件 worker 占满、拖垮同批所有 intent。
    var timeout = Math.min(Math.max(o.connectTimeout || 12000, o.readTimeout || 12000), 10000);
    try {
      var r = await host.http.get(url, { headers: o.headers, timeoutMs: timeout });
      var e = hostErr(r, 'GET 失败');
      if (e) throw e;
      if (typeof r.body !== 'string') throw new Error('GET 返回非文本');
      return r.body;
    } catch (first) {
      // ★ 2026-12-13：HTTP 403 是真挑战语义，保留原样交给 getStringSolvingChallenge 解；
      //   其它失败（DNS 污染 / 连接重置 / 超时）多为海外域被墙 → ECH 直连兜底。
      // ★ 2026-12-25：ECH 兜底是「兜底」而非第二条主路，超时封顶 4s。
      //   host.http 桥在 worker 侧同步阻塞，常规 12s + ECH 12s = 24s 会撞穿
      //   PluginEngine.call 的 20s 硬超时并堵死同批所有 intent（真机已复现）。
      if (/^HTTP 403/.test(String(first && first.message ? first.message : first))) throw first;
      var ech = await host.http.ech(url, 'GET', o.headers || {}, '', Math.min(timeout, 4000));
      var ee = hostErr(ech, 'ECH 兜底失败');
      if (ee) throw first; // ECH 也失败时抛原始异常（保留调用方错误语义）
      if (typeof ech.body !== 'string') throw first;
      if (ech.status >= 400) throw httpFail(ech.status, ech.body);
      return ech.body;
    }
  },
  post: async function (url, body, headers) {
    var r = await host.http.post(url, body, { headers: headers || {} });
    var e = hostErr(r, 'POST 失败');
    if (e) throw e;
    return r.body;
  },
  postForm: async function (url, fields, headers) {
    var h = { 'Content-Type': 'application/x-www-form-urlencoded' };
    var src = headers || {};
    var ks = Object.keys(src);
    for (var i = 0; i < ks.length; i++) h[ks[i]] = src[ks[i]];
    var r = await host.http.request({
      url: url, method: 'POST', headers: h, body: formBody(fields)
    });
    var e = hostErr(r, 'POST form 失败');
    if (e) throw e;
    return r.body;
  },
  /** 单跳探测 Location（302 被 getString 当错误抛出时用），白名单内仍走宿主门禁。 */
  probeRedirect: async function (url, headers) {
    var r = await rawOnce(url, { method: 'GET', headers: headers || {}, timeoutMs: 12000 });
    var hs = r.headers || {};
    var loc = hs['location'] || hs['Location'] || '';
    if (!loc && r.status >= 300 && r.status < 400) {
      var m = /<a\s+href="([^"]+)"[^>]*>/.exec(r.body || '');
      loc = m ? m[1] : '';
    }
    return { location: loc };
  },
  /**
   * TMDB 网页挑战：优先普通 GET；403 时解析 data-cookie/data-token 旧握手，
   * 或 data-salt/data-challenge 新版 PoW 交 host.crypto.pow（原生线程池）。
   * all cookies 由插件自己按 host 存袋并显式携带（绝不依赖宿主全局 cookie 袋）。
   */
  getStringSolvingChallenge: async function (o) {
    try {
      return await HttpClient.getString(o);
    } catch (first) {
      if (!/^HTTP 403/.test(String(first && first.message ? first.message : first))) throw first;
      var challenge = await rawOnce(withParams(o.url, o.params), {
        method: 'GET', headers: o.headers || {}, timeoutMs: 15000
      });
      var html = challenge.body || '';
      var ck = await cookiesOf('www.themoviedb.org');
      var nameM = /data-cookie="([^"]+)"/.exec(html);
      var tokM = /data-token="([^"]+)"/.exec(html);
      if (nameM && tokM) {
        await putCookie('www.themoviedb.org', nameM[1], tokM[1]);
        var h2 = {};
        var ks = Object.keys(o.headers || {});
        for (var i = 0; i < ks.length; i++) h2[ks[i]] = o.headers[ks[i]];
        h2['Cookie'] = await cookiesOf('www.themoviedb.org');
        return await HttpClient.getString({ url: o.url, params: o.params, headers: h2,
          connectTimeout: o.connectTimeout, readTimeout: o.readTimeout });
      }
      var saltM = /data-salt="([^"]+)"/.exec(html);
      var chaM = /data-challenge="([0-9a-fA-F]{64})"/.exec(html);
      var sigM = /data-signature="([^"]+)"/.exec(html);
      var maxM = /data-max="(\d+)"/.exec(html);
      if (saltM && chaM && sigM && maxM) {
        var nonce = await host.crypto.pow(saltM[1] + chaM[1], Number(maxM[1]));
        if (nonce && nonce.nonce > 0) {
          var form = 'salt=' + encodeURIComponent(saltM[1])
            + '&challenge=' + encodeURIComponent(chaM[1])
            + '&signature=' + encodeURIComponent(sigM[1])
            + '&nonce=' + nonce.nonce;
          var gw = await rawOnce('https://www.themoviedb.org/__gateway/challenge', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
              'User-Agent': 'Mozilla/5.0',
              'X-Requested-With': 'XMLHttpRequest',
              'Sec-Fetch-Site': 'same-origin',
              'Sec-Fetch-Mode': 'cors',
              'Sec-Fetch-Dest': 'empty',
              'Cookie': ck
            },
            body: form, timeoutMs: 15000
          });
          await storeCookieFromHeaders('https://www.themoviedb.org', gw.headers);
          var h3 = {};
          var ks3 = Object.keys(o.headers || {});
          for (var j = 0; j < ks3.length; j++) h3[ks3[j]] = o.headers[ks3[j]];
          h3['Cookie'] = await cookiesOf('www.themoviedb.org');
          return await HttpClient.getString({ url: o.url, params: o.params, headers: h3,
            connectTimeout: o.connectTimeout, readTimeout: o.readTimeout });
        }
      }
      throw first;
    }
  }
};

/** 机译体里的 ConcurrentPool 直接用宿主实现即可（本文件不重复定义）。 */

var TMDB_API_BASE = 'https://api.themoviedb.org';
/** TMDB 鉴权双形态：v4 JWT 走 Bearer，v3 API Key 走查询参数。 */
function tmdbIsBearer() {
  return String(tmdbToken || '').trim().indexOf('eyJ') === 0;
}
function tmdbUrl(path) {
  var token = String(tmdbToken || '').trim();
  if (token.length === 0 || tmdbIsBearer()) return TMDB_API_BASE + path;
  return TMDB_API_BASE + path + (path.indexOf('?') >= 0 ? '&' : '?')
    + 'api_key=' + encodeURIComponent(token);
}
function tmdbHeaders(extra) {
  var out = { 'Accept': 'application/json' };
  var token = String(tmdbToken || '').trim();
  if (tmdbIsBearer()) out['Authorization'] = 'Bearer ' + token;
  if (extra && typeof extra === 'object') {
    var ks = Object.keys(extra);
    for (var i = 0; i < ks.length; i++) out[ks[i]] = extra[ks[i]];
  }
  return out;
}

var TmdbApi = {
  hasKey: function () { return String(tmdbToken || '').trim().length > 0; },
  /**
   * 大/小 logo 选档：variant='small' 优先 svg（矢量小图最锐）→ png → jpg；
   * variant='large' 优先 png → jpg → svg（端侧 ImageKnife 对 svg 支持较弱，大图让位位图）。
   * 返回 App 既有协议负载 `相对路径|宽高比`，路径后缀天然带 svg/png/jpg 三格式。
   */
  getLogoUrl: async function (mediaType, id, origLang, variant) {
    var url = tmdbUrl('/3/' + mediaType + '/' + id + '/images');
    var r = await fetchOverseas(url, 'GET',
      tmdbHeaders({ 'User-Agent': 'EasyMovie/1.0' }), '', 12000);
    var e = hostErr(r, 'TMDB images 失败');
    if (e) throw e;
    var d = JSON.parse(r.body || '{}');
    var logos = (d && d.logos) || [];
    var tiers = ['zh'];
    if (origLang && origLang !== 'zh' && origLang !== 'zh-CN') tiers.push(origLang);
    tiers.push('');
    var rank = variant === 'small'
      ? { svg: 0, png: 1, jpg: 2 }
      : { png: 0, jpg: 1, svg: 2 };
    function extScore(p) {
      if (/\.svg(?:\?|$)/i.test(p)) return rank.svg;
      if (/\.png(?:\?|$)/i.test(p)) return rank.png;
      if (/\.(?:jpe?g)(?:\?|$)/i.test(p)) return rank.jpg;
      return 3;
    }
    for (var t = 0; t < tiers.length; t++) {
      var best = null;
      var bestScore = 99;
      for (var i = 0; i < logos.length; i++) {
        var p = logos[i].file_path || '';
        if (!p || !/\.(?:svg|png|jpe?g)(?:\?|$)/i.test(p)) continue;
        var lang = logos[i].iso_639_1 || '';
        if (t !== tiers.length - 1 && lang !== tiers[t]) continue;
        var score = extScore(p);
        if (score < bestScore) {
          bestScore = score;
          var ratio = typeof logos[i].aspect_ratio === 'number' ? logos[i].aspect_ratio : 0;
          best = p + '|' + ratio.toFixed(3);
        }
      }
      if (best !== null) return best;
    }
    return '';
  },
  getTvNetworks: async function (id) {
    var url = tmdbUrl('/3/tv/' + id);
    var r = await fetchOverseas(url, 'GET', tmdbHeaders({ 'User-Agent': 'EasyMovie/1.0' }), '', 12000);
    var e = hostErr(r, 'TMDB tv 失败');
    if (e) throw e;
    var d = JSON.parse(r.body || '{}');
    var list = d.networks || [];
    var out = [];
    for (var i = 0; i < list.length; i++) {
      out.push({ providerId: list[i].id, name: list[i].name || '', logoPath: list[i].logo_path || '' });
    }
    return out;
  },
  getWatchProviders: async function (mediaType, id) {
    var url = tmdbUrl('/3/' + mediaType + '/' + id + '/watch/providers');
    var r = await fetchOverseas(url, 'GET', tmdbHeaders({ 'User-Agent': 'EasyMovie/1.0' }), '', 12000);
    var e = hostErr(r, 'TMDB providers 失败');
    if (e) throw e;
    var d = JSON.parse(r.body || '{}');
    var regions = d.results || {};
    var codes = ['CN', 'US'];
    var keys = Object.keys(regions);
    for (var k = 0; k < keys.length; k++) {
      if (codes.indexOf(keys[k]) < 0) codes.push(keys[k]);
    }
    for (var c = 0; c < codes.length; c++) {
      var zone = regions[codes[c]];
      if (!zone) continue;
      var flat = zone.flatrate || zone.rent || zone.buy || [];
      if (flat.length === 0) continue;
      var out = [];
      for (var i = 0; i < flat.length; i++) {
        out.push({ providerId: flat[i].provider_id, name: flat[i].provider_name || '',
          logoPath: flat[i].logo_path || '' });
      }
      return out;
    }
    return [];
  }
};

// ───────────────────────────── cookie 袋（插件自持，带域名/路径作用域） ─────────────────────────────

var COOKIE_KEY = 'cookies';
var ID_CACHE_KEY = 'idmap';
var ID_INFLIGHT = {};

/**
 * 旧版本按 host 存字符串；新版本存记录数组：
 *   { name, value, domain, hostOnly, path, expires }
 * domain 不带前导点；hostOnly=true 只对精确 host 生效，false 对子域生效。
 * 旧数据在首次使用时转换，不丢掉用户已经过验的 Cookie。
 */
function legacyCookieRecords(m) {
  var out = [];
  var ks = Object.keys(m || {});
  for (var i = 0; i < ks.length; i++) {
    var host = String(ks[i] || '').toLowerCase().replace(/^\./, '');
    var raw = m[ks[i]];
    if (!host || typeof raw !== 'string') continue;
    var hostOnly = String(ks[i]).charAt(0) !== '.';
    var pairs = raw.split(';');
    for (var j = 0; j < pairs.length; j++) {
      var p = pairs[j].indexOf('=');
      if (p <= 0) continue;
      out.push({
        name: pairs[j].slice(0, p).trim(),
        value: pairs[j].slice(p + 1).trim(),
        domain: host, hostOnly: hostOnly, path: '/', expires: 0
      });
    }
  }
  return out;
}
async function loadCookieJar() {
  var v = await host.storage.get(COOKIE_KEY, null);
  if (Array.isArray(v)) {
    var out = [];
    for (var i = 0; i < v.length; i++) {
      var r = v[i];
      if (r && typeof r === 'object' && typeof r.name === 'string' && typeof r.domain === 'string') {
        out.push(r);
      }
    }
    return out;
  }
  if (v && typeof v === 'object') return legacyCookieRecords(v);
  return [];
}
async function saveCookieJar(list) {
  await host.storage.set(COOKIE_KEY, list);
}
function cookieUrlParts(url) {
  var hm = /^https?:\/\/([^/:?#]+)([^?#]*)/i.exec(url || '');
  if (!hm) return { host: '', path: '/' };
  var path = hm[2] || '/';
  if (path.charAt(0) !== '/') path = '/' + path;
  return { host: hm[1].toLowerCase(), path: path };
}
function cookieDomainMatches(rec, host) {
  if (!rec || !rec.domain || !host) return false;
  if (rec.hostOnly) return host === rec.domain;
  return host === rec.domain || host.slice(-rec.domain.length - 1) === '.' + rec.domain;
}
function cookiePathMatches(rec, reqPath) {
  var p = rec.path || '/';
  if (p === '/') return true;
  if (reqPath === p) return true;
  if (p.charAt(p.length - 1) === '/') return reqPath.indexOf(p) === 0;
  return reqPath.indexOf(p + '/') === 0;
}
function upsertCookieRecord(jar, rec) {
  for (var i = 0; i < jar.length; i++) {
    var old = jar[i];
    if (old.name === rec.name && old.domain === rec.domain && old.hostOnly === rec.hostOnly
      && (old.path || '/') === (rec.path || '/')) {
      jar[i] = rec;
      return;
    }
  }
  jar.push(rec);
}
function removeCookieRecord(jar, name, domain, hostOnly, path) {
  for (var i = jar.length - 1; i >= 0; i--) {
    var r = jar[i];
    if (r.name === name && r.domain === domain && r.hostOnly === hostOnly
      && (r.path || '/') === (path || '/')) {
      jar.splice(i, 1);
    }
  }
}
/** 拼出某个 URL 应携带的 Cookie 头；同名 Cookie 优先更精确的 host / 更长的域名与路径。 */
async function cookieHeaderFor(url) {
  var u = cookieUrlParts(url);
  if (!u.host) return '';
  var jar = await loadCookieJar();
  var now = Date.now();
  var picked = {};
  var order = [];
  for (var i = 0; i < jar.length; i++) {
    var r = jar[i];
    if (!r || !r.name) continue;
    if (Number(r.expires) > 0 && Number(r.expires) <= now) continue;
    if (!cookieDomainMatches(r, u.host) || !cookiePathMatches(r, u.path)) continue;
    var score = (r.hostOnly ? 10000 : 0) + String(r.domain || '').length * 10 + String(r.path || '/').length;
    var prev = picked[r.name];
    if (!prev) order.push(r.name);
    if (!prev || score > prev.score) picked[r.name] = { value: r.value, score: score };
  }
  var parts = [];
  for (var j = 0; j < order.length; j++) {
    var name = order[j];
    if (picked[name]) parts.push(name + '=' + picked[name].value);
  }
  return parts.join('; ');
}
/** 兼容旧调用：给出某个 host 当前可用的 Cookie 头（默认路径 /）。 */
async function cookiesOf(hostName) {
  var h = String(hostName || '').toLowerCase();
  if (!h) return '';
  return await cookieHeaderFor('https://' + h + '/');
}
async function putCookie(hostName, name, value, path, expires) {
  var raw = String(hostName || '').toLowerCase();
  if (!raw || !name) return;
  var domainCookie = raw.charAt(0) === '.';
  var domain = raw.replace(/^\./, '');
  var jar = await loadCookieJar();
  upsertCookieRecord(jar, {
    name: name, value: String(value), domain: domain, hostOnly: !domainCookie,
    path: path || '/', expires: Number(expires) || 0
  });
  await saveCookieJar(jar);
}
/** PluginBridge 把多值 set-cookie 以 ', ' 拼接；按「逗号后是 name=」拆，避免拆坏 Expires 日期。 */
function splitSetCookie(raw) {
  var text = String(raw || '');
  var out = [];
  var start = 0;
  for (var i = 0; i < text.length; i++) {
    if (text.charAt(i) !== ',') continue;
    var rest = text.slice(i + 1);
    var m = /^\s*[^;,=\s]+\s*=/.exec(rest);
    if (m) {
      out.push(text.slice(start, i).trim());
      start = i + 1;
    }
  }
  var tail = text.slice(start).trim();
  if (tail) out.push(tail);
  return out;
}
/** 解析单条 Set-Cookie，写进 jar 数组；过期/删除用 Max-Age<=0 或过去时间处理。 */
function applySetCookie(jar, url, line) {
  var parts = String(line || '').split(';');
  if (parts.length === 0) return;
  var first = parts[0];
  var eq = first.indexOf('=');
  if (eq <= 0) return;
  var name = first.slice(0, eq).trim();
  var value = first.slice(eq + 1).trim();
  if (!name) return;
  var u = cookieUrlParts(url);
  if (!u.host) return;
  var domain = u.host;
  var hostOnly = true;
  var path = '/';
  var expires = 0;
  var expired = false;
  for (var i = 1; i < parts.length; i++) {
    var attr = parts[i].trim();
    if (!attr) continue;
    var ae = attr.indexOf('=');
    var ak = (ae >= 0 ? attr.slice(0, ae) : attr).trim().toLowerCase();
    var av = ae >= 0 ? attr.slice(ae + 1).trim() : '';
    if (ak === 'domain' && av) {
      var dom = av.toLowerCase().replace(/^\./, '');
      if (dom && (u.host === dom || u.host.slice(-dom.length - 1) === '.' + dom)) {
        domain = dom;
        hostOnly = false;
      }
    } else if (ak === 'path' && av) {
      path = av.charAt(0) === '/' ? av : '/' + av;
    } else if (ak === 'max-age') {
      var sec = Number(av);
      if (isFinite(sec)) {
        if (sec <= 0) expired = true;
        else expires = Date.now() + sec * 1000;
      }
    } else if (ak === 'expires' && av) {
      var t = Date.parse(av);
      if (isFinite(t)) {
        expires = t;
        if (t <= Date.now()) expired = true;
      }
    }
  }
  if (expired) {
    removeCookieRecord(jar, name, domain, hostOnly, path);
    return;
  }
  upsertCookieRecord(jar, {
    name: name, value: value, domain: domain, hostOnly: hostOnly, path: path, expires: expires
  });
}
async function storeCookieFromHeaders(url, headers) {
  if (!headers) return;
  var raw = headers['set-cookie'] || headers['Set-Cookie'];
  if (!raw) return;
  var lines = Array.isArray(raw) ? raw : splitSetCookie(raw);
  if (lines.length === 0) return;
  var jar = await loadCookieJar();
  for (var i = 0; i < lines.length; i++) applySetCookie(jar, url, lines[i]);
  await saveCookieJar(jar);
}

function headerValue(headers, name) {
  var target = String(name || '').toLowerCase();
  var ks = Object.keys(headers || {});
  for (var i = 0; i < ks.length; i++) {
    if (String(ks[i]).toLowerCase() === target) return String(headers[ks[i]] || '');
  }
  return '';
}
function deleteHeader(headers, name) {
  var target = String(name || '').toLowerCase();
  var ks = Object.keys(headers || {});
  for (var i = 0; i < ks.length; i++) {
    if (String(ks[i]).toLowerCase() === target) delete headers[ks[i]];
  }
}
function cloneHeaders(headers) {
  var out = {};
  var ks = Object.keys(headers || {});
  for (var i = 0; i < ks.length; i++) out[ks[i]] = headers[ks[i]];
  return out;
}
function resolveUrl(loc, base) {
  try { return new URL(loc, base).toString(); } catch (_e) {
    if (/^https?:\/\//i.test(loc)) return loc;
    var m = /^(https?:\/\/[^/]+)/i.exec(base || '');
    if (!m) return loc;
    if (loc.charAt(0) === '/') return m[1] + loc;
    return m[1] + '/' + loc;
  }
}
function isRedirectStatus(status) {
  return status === 301 || status === 302 || status === 303 || status === 307 || status === 308;
}
/** 逐跳请求：每跳按目标 URL 自动带作用域 Cookie、收 Set-Cookie、处理相对 Location。 */
async function rawFollow(url, opts) {
  var o = opts || {};
  var method = String(o.method || 'GET').toUpperCase();
  var body = o.body;
  var headers = cloneHeaders(o.headers);
  var cur = url;
  for (var hop = 0; hop < 6; hop++) {
    var h = cloneHeaders(headers);
    if (!headerValue(h, 'cookie')) {
      var ck = await cookieHeaderFor(cur);
      if (ck) h['Cookie'] = ck;
    }
    var req = { method: method, headers: h, timeoutMs: o.timeoutMs || 15000 };
    if (method !== 'GET' && method !== 'HEAD' && body !== undefined) req.body = body;
    var r = await rawOnce(cur, req);
    await storeCookieFromHeaders(cur, r.headers || {});
    var status = Number(r.status) || 0;
    var loc = headerValue(r.headers || {}, 'location');
    if (isRedirectStatus(status) && loc) {
      cur = resolveUrl(loc, cur);
      if (status === 303 || ((status === 301 || status === 302) && method === 'POST')) {
        method = 'GET';
        body = undefined;
        deleteHeader(headers, 'Content-Type');
      }
      continue;
    }
    r.finalUrl = cur;
    return r;
  }
  throw new Error('豆瓣请求重定向次数过多');
}

// ───────────────────────────── id 三路映射（写入插件） ─────────────────────────────

var SIMKL_BASE = 'https://api.simkl.com';
var SIMKL_CLIENT_ID = 'c721b22482097722a84a20ccc579cf9d232be85b9befe7b7805484d0ddbc6781';
var WIKIDATA_BASE = 'https://qlever.dev/api/wikidata';
var UA_DESKTOP = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

async function loadIdMap() {
  var v = await host.storage.get(ID_CACHE_KEY, null);
  return (v && typeof v === 'object') ? v : {};
}
async function saveIdMap(m) { await host.storage.set(ID_CACHE_KEY, m); }

function fieldOf(html, id) {
  var m = new RegExp('id="' + id + '"\\s+name="' + id + '"\\s+value="([^"]*)"').exec(html);
  if (m) return m[1];
  var m2 = new RegExp('name="' + id + '"\\s+value="([^"]*)"').exec(html);
  return m2 ? m2[1] : '';
}
function parseImdbPage(html) {
  var m = /IMDb:<\/span>\s*(tt\d{7,10})/.exec(html);
  if (m) return m[1];
  var any = /tt\d{7,10}/.exec(html);
  return any ? any[0] : '';
}

function htmlUnescape(s) {
  return String(s || '').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}
function inputValue(html, name) {
  var n = String(name || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  var patterns = [
    new RegExp('<input[^>]*name=["\']' + n + '["\'][^>]*value=["\']([^"\']*)["\']', 'i'),
    new RegExp('<input[^>]*value=["\']([^"\']*)["\'][^>]*name=["\']' + n + '["\']', 'i'),
    new RegExp('id=["\']' + n + '["\'][^>]*value=["\']([^"\']*)["\']', 'i')
  ];
  for (var i = 0; i < patterns.length; i++) {
    var m = patterns[i].exec(html || '');
    if (m) return htmlUnescape(m[1]);
  }
  return '';
}
function formActionOf(html) {
  var m = /<form[^>]*\baction=["']([^"']+)["']/i.exec(html || '');
  return m ? htmlUnescape(m[1]) : '';
}
function looksLikeDoubanChallenge(html) {
  var t = html || '';
  return /id=["']tok["']/i.test(t) || /id=["']cha["']/i.test(t)
    || /sec\.douban\.com\/c/i.test(t) || /<form[^>]*\baction=["']\/c["']/i.test(t);
}

/**
 * 路① 豆瓣桌面页抓 IMDb。
 * ★ 真实链路不是单跳：movie 页面先 302 到 sec.douban.com 挑战页，挑战页下发 Domain=.douban.com
 *   的 Cookie；提交挑战后响应再下发 dbsawcv1，之后带这两个 Cookie 重访电影页才有 IMDb。
 *   此前实现拿 302 的 body 找表单必然为空，且 cookie 袋按精确 host 存导致跨子域丢票。
 *   现在 rawFollow 逐跳处理 Location / Set-Cookie，表单 action 从挑战页读取，POST 后一定重访。
 */
async function imdbFromPage(subjectId) {
  var pageUrl = 'https://movie.douban.com/subject/' + subjectId + '/';
  var baseHeaders = { 'User-Agent': UA_DESKTOP, 'Accept-Language': 'zh-CN,zh;q=0.9' };
  var first = await rawFollow(pageUrl, { method: 'GET', headers: baseHeaders, timeoutMs: 15000 });
  var firstHtml = first.body || '';
  var direct = parseImdbPage(firstHtml);
  if (direct) return direct;
  if (!looksLikeDoubanChallenge(firstHtml)) return '';
  var cha = inputValue(firstHtml, 'cha');
  var tok = inputValue(firstHtml, 'tok');
  var red = inputValue(firstHtml, 'red');
  if (!cha || !tok || !red) return '';
  var dm = /process\(\s*cha\s*,\s*(\d+)\s*\)/.exec(firstHtml)
    || /difficulty\s*[:=]\s*(\d+)/i.exec(firstHtml);
  var difficulty = dm ? Number(dm[1]) : 4;
  var pow = await host.crypto.pow(cha, difficulty);
  if (!pow || !pow.ok || !(pow.nonce > 0)) return '';
  var form = 'tok=' + encodeURIComponent(tok) + '&cha=' + encodeURIComponent(cha)
    + '&sol=' + pow.nonce + '&red=' + encodeURIComponent(red);
  var action = formActionOf(firstHtml) || '/c';
  var postUrl = resolveUrl(action, first.finalUrl || pageUrl);
  var postHeaders = {
    'User-Agent': UA_DESKTOP,
    'Content-Type': 'application/x-www-form-urlencoded',
    'Origin': 'https://sec.douban.com',
    'Referer': first.finalUrl || postUrl
  };
  try {
    var posted = await rawFollow(postUrl, { method: 'POST', headers: postHeaders, body: form, timeoutMs: 15000 });
    var got = parseImdbPage(posted.body || '');
    if (got) return got;
  } catch (_e) {
    // POST 响应可能 302 回挑战页；Cookie 已落袋，继续重访电影页验证，不因跟跳失败放弃。
  }
  var second = await rawFollow(pageUrl, { method: 'GET', headers: baseHeaders, timeoutMs: 15000 });
  return parseImdbPage(second.body || '');
}

/** 路② Simkl：imdb → simkl id → tmdb id */
async function tmdbFromSimkl(imdb) {
  if (!imdb) return 0;
  var query = 'client_id=' + SIMKL_CLIENT_ID + '&app-name=easymovie&app-version=1.0';
  var sr = await fetchOverseas(SIMKL_BASE + '/search/id?imdb=' + encodeURIComponent(imdb) + '&' + query,
    'GET', { 'User-Agent': 'EasyMovie/1.0 (douban-imdb bridge)' }, '', 12000);
  var e = hostErr(sr, 'Simkl 失败');
  if (e) throw e;
  var hits = JSON.parse(sr.body || '[]');
  if (!Array.isArray(hits) || hits.length === 0) return 0;
  var first = hits[0] || {};
  var ids = first.ids || {};
  var simklId = Number(ids.simkl);
  if (!(simklId > 0)) return 0;
  var kind = first.type === 'movie' ? 'movies' : (first.type === 'anime' ? 'anime' : 'tv');
  var dr = await fetchOverseas(SIMKL_BASE + '/' + kind + '/' + simklId + '?' + query,
    'GET', { 'User-Agent': 'EasyMovie/1.0 (douban-imdb bridge)' }, '', 12000);
  e = hostErr(dr, 'Simkl detail 失败');
  if (e) throw e;
  var detail = JSON.parse(dr.body || '{}');
  return Number((detail.ids || {}).tmdb) || 0;
}

/** 路③ Wikidata（QLever）：P4529 → P345 / P4947 / P4983 */
async function qlever(query) {
  var r = await fetchOverseas(WIKIDATA_BASE, 'POST',
    { 'User-Agent': 'EasyMovie/1.0 (wikidata bridge)', 'Accept': 'application/json',
      'Content-Type': 'application/x-www-form-urlencoded' },
    'query=' + encodeURIComponent(query), 12000);
  var e = hostErr(r, 'QLever 失败');
  if (e) throw e;
  return JSON.parse(r.body || '{}');
}
function bval(binding, name) {
  var node = binding ? binding[name] : undefined;
  return (node && typeof node === 'object' && typeof node.value === 'string') ? node.value : '';
}
async function wikidataIds(doubanId) {
  var query = 'SELECT DISTINCT ?item ?imdb ?tmdb WHERE { '
    + '?item <http://www.wikidata.org/prop/direct/P4529> "' + doubanId + '" . '
    + 'OPTIONAL { ?item <http://www.wikidata.org/prop/direct/P345> ?imdb . } '
    + 'OPTIONAL { ?item <http://www.wikidata.org/prop/direct/P4947> ?tmdb . } '
    + 'OPTIONAL { ?item <http://www.wikidata.org/prop/direct/P4983> ?tmdb . } } LIMIT 10';
  var json = await qlever(query);
  var rows = (((json || {}).results || {}).bindings) || [];
  var out = { imdbId: '', tmdbId: 0 };
  for (var i = 0; i < rows.length; i++) {
    if (!out.imdbId) {
      var imdb = bval(rows[i], 'imdb');
      if (/^tt/.test(imdb)) out.imdbId = imdb;
    }
    if (!(out.tmdbId > 0)) {
      var t = Number(bval(rows[i], 'tmdb'));
      if (t > 0) out.tmdbId = t;
    }
    if (out.imdbId && out.tmdbId > 0) break;
  }
  return out;
}

/** TMDB id → 豆瓣 subject id（评论回退反查，只消费 Wikidata 关系）。 */
async function doubanIdFromTmdb(tmdbId) {
  var map = await loadIdMap();
  var ks = Object.keys(map);
  for (var i = 0; i < ks.length; i++) {
    if (Number((map[ks[i]] || {}).tmdb) === tmdbId) return Number(ks[i]);
  }
  var query = 'SELECT DISTINCT ?douban WHERE { '
    + '{ ?item <http://www.wikidata.org/prop/direct/P4947> "' + tmdbId + '" . } UNION '
    + '{ ?item <http://www.wikidata.org/prop/direct/P4983> "' + tmdbId + '" . } '
    + '?item <http://www.wikidata.org/prop/direct/P4529> ?douban . } '
    + 'ORDER BY ASC(?douban) LIMIT 10';
  var json = await qlever(query);
  var rows = (((json || {}).results || {}).bindings) || [];
  for (var j = 0; j < rows.length; j++) {
    var raw = Number(bval(rows[j], 'douban'));
    if (raw > 0) {
      map[String(raw)] = map[String(raw)] || { imdb: '', tmdb: tmdbId };
      if (!(map[String(raw)].tmdb > 0)) map[String(raw)].tmdb = tmdbId;
      await saveIdMap(map);
      return raw;
    }
  }
  return 0;
}

var IDMAP_WRITE_CHAIN = Promise.resolve();
/** 串行合并写入，避免详情/logo/平台并发解析时互相覆盖刚拿到的映射。 */
function persistIdEntry(key, imdb, tmdb) {
  IDMAP_WRITE_CHAIN = IDMAP_WRITE_CHAIN.then(async function () {
    var m = await loadIdMap();
    var prev = (m[key] && typeof m[key] === 'object') ? m[key] : {};
    var nextImdb = imdb || prev.imdb || '';
    var nextTmdb = tmdb > 0 ? tmdb : (Number(prev.tmdb) || 0);
    if (prev.imdb !== nextImdb || Number(prev.tmdb || 0) !== nextTmdb) {
      m[key] = { imdb: nextImdb, tmdb: nextTmdb };
      await saveIdMap(m);
    }
  }).catch(function () { /* 持久化失败不阻断本次返回 */ });
  return IDMAP_WRITE_CHAIN;
}

/** 聚合：豆瓣 id → {imdbId,tmdbId}（缓存 + 网页/Simkl 与 Wikidata 独立结算，保留部分成功）。 */
async function resolveIds(doubanId) {
  if (!(doubanId > 0)) return { imdbId: '', tmdbId: 0 };
  var key = String(doubanId);
  if (ID_INFLIGHT[key]) return ID_INFLIGHT[key];
  var task = resolveIdsCore(doubanId).then(function (r) {
    delete ID_INFLIGHT[key];
    return r;
  }, function (e) {
    delete ID_INFLIGHT[key];
    throw e;
  });
  ID_INFLIGHT[key] = task;
  return task;
}
async function resolveIdsCore(doubanId) {
  var key = String(doubanId);
  var map = await loadIdMap();
  var hit = map[key];
  var cachedImdb = (hit && typeof hit === 'object' && typeof hit.imdb === 'string') ? hit.imdb : '';
  var cachedTmdb = (hit && typeof hit === 'object') ? (Number(hit.tmdb) || 0) : 0;
  if (cachedImdb && cachedTmdb > 0) {
    return { imdbId: cachedImdb, tmdbId: cachedTmdb };
  }
  // 页面路与 Wikidata 路各自兜错，任何一路失败都不清空另一路的结果。
  var pageImdbP = cachedImdb
    ? Promise.resolve(cachedImdb)
    : imdbFromPage(doubanId).catch(function () { return ''; });
  var simklP = pageImdbP.then(function (imdb) {
    if (!imdb || cachedTmdb > 0) return cachedTmdb;
    return tmdbFromSimkl(imdb).catch(function () { return 0; });
  });
  var wdP = wikidataIds(doubanId).catch(function () { return { imdbId: '', tmdbId: 0 }; });
  var rs = await Promise.all([pageImdbP, simklP, wdP]);
  var pageImdb = rs[0] || '';
  var simklTmdb = Number(rs[1]) || 0;
  var wd = rs[2] || { imdbId: '', tmdbId: 0 };
  var out = {
    imdbId: pageImdb || cachedImdb || wd.imdbId || '',
    tmdbId: cachedTmdb > 0 ? cachedTmdb : (simklTmdb > 0 ? simklTmdb : (Number(wd.tmdbId) || 0))
  };
  if (out.imdbId || out.tmdbId > 0) {
    await persistIdEntry(key, out.imdbId, out.tmdbId);
  }
  return out;
}

/** 机译体 DoubanSource 通过本桥取映射，等价于原 DoubanImdbBridge。 */
var DoubanImdbBridge = {
  imdbOf: async function (id) { return (await resolveIds(Number(id))).imdbId; },
  tmdbIdOf: async function (id) { return (await resolveIds(Number(id))).tmdbId; },
  lookup: async function (id) {
    var r = await resolveIds(Number(id));
    return (r.imdbId || r.tmdbId > 0) ? r : null;
  },
  doubanIdOf: async function (tmdbId) { return await doubanIdFromTmdb(Number(tmdbId)); }
};


// ─────────────── entry/src/main/ets/model/SectionModel.ts ───────────────

/**
 * 板块模型（装箱式架构 v2，2026-11-01）—— 从 TmdbModels 彻底剥离，板块契约自立门户。
 *
 * 装箱模型三句话：
 * 1. 前端提供「组件货舱」（components/section/ 下的渲染组件，按 SectionKind 注册）；
 * 2. 底座 pageSections() 按自身 API 能力「装箱」——选组件、定顺序、给标题，页面零底座判断；
 * 3. 板块执行走 fetchSection(spec)：**spec 只被下发它的底座解释**，DataHub 不再认识任何
 *    kind 的取数语义（旧版按 kind 分派到 fetchPopular/panel/… 的中心化 switch 已删除）。
 *
 * 三条铁律（沿承板块架构，写死）：
 * - 零底座判断：页面代码禁止出现底座 id 字面量；
 * - 来源锁定：spec.src 必填，执行按它锁定底座（跨底座 id 不通 = 宁空不串）；
 * - 前向兼容：页面/SectionBlock 不认识的新 kind 直接跳过（老底座跑在新页面上不崩）。
 */

/**
 * 板块种类 = 组件货舱的舱位 id（组件渲染分派依据）。
 * 旧版 popular/top/discover/trending/panel 这些「取数语义」不再是 kind——它们降级为
 * scroller 舱的 payload 字段（ScrollerFetch），取数解释权移交底座 fetchSection。
 */
class SectionKind {
  /** 影视横向滑动推荐列（PosterRow） */
  static          SCROLLER = 'scroller';
  /** 榜单横向推荐列（ChartColumnRow）：竖版大卡，顶部榜单名 + 前几名 */
  static          CHART_COLUMN = 'chart_column';
  /** 每周节目表（WeeklyRow）：周一~周日切换 + 当日更新剧集 */
  static          WEEKLY_SCHEDULE = 'weekly_schedule';
  /** 系列/片单横向推荐列（PlaylistRow） */
  static          PLAYLIST_ROW = 'playlist_row';
  /** 奖项典礼横滑列（AwardRow） */
  static          AWARDS = 'awards';
  /** 筛选页取数（FilterPage 专用）：payload 即「页面回传的维度选中值」，只被下发底座解释 */
  static          FILTER = 'filter';
}

/** scroller 舱的取数语义（payload；由下发底座的 fetchSection 自行解释） */
class ScrollerFetch {
  /** 热门（底座自己的 popular 通道） */
  static          POPULAR = 'popular';
  /** 高分（topRated 通道） */
  static          TOP = 'top';
  /** 本周热门（trending 通道；mediaType 支持 'all'） */
  static          TRENDING = 'trending';
  /** 服务端筛选（discover 条件在 spec.discover） */
  static          DISCOVER = 'discover';
  /** 滑动面板（底座私有字面量，spec.panel/group/panelExtra） */
  static          PANEL = 'panel';
}

/** 渲染建议（渐进增强：底座给建议，组件可忽略/降级） */
                         
                                                        
                
 

/**
 * 板块规格（v2）。与 v1 的差异：
 * - src 升为**必填**（底座下发清单时填自己，执行锁定依据）；
 * - kind 只剩组件舱位，取数语义进 fetch/panel/discover 等 payload 字段；
 * - 新增 ui 渲染建议。
 */
                       
                         
                                     
              
                                 
                
                             
               
                                             
              
                                                        
                 
                                                         
                     
                                                 
                            
                                             
                 
                                     
                 
                                         
                                      
                                                                         
                                   
                    
                     
 

/** 榜单内单个名次项 */
                      
                
               
                   
 

/** 榜单横向推荐列的单个榜单（chart_column 舱的数据载荷） */
                       
                    
              
                    
               
                            
                      
 

/** 每周节目表的单日（weekly_schedule 舱的数据载荷） */
                           
                       
                  
                              
                
                
                     
 

/** 搜索 tab 规格（底座自决有哪些 tab；key 用 SearchTabKey 常量或底座自有字面量） */
                         
                                                    
              
               
                
 

/** 页面已认识的搜索 tab 键（底座可只返回这些键的子集） */
class SearchTabKey {
  static          ALL = 'all';
  static          MOVIE = 'movie';
  static          TV = 'tv';
  static          PERSON = 'person';
  static          COLLECTION = 'collection';
}

/* ==================== 筛选页装箱模型（2026-11-01，底座自决 tab 与维度） ====================
 * 筛选页不再内置任何 TMDB 形状的维度表（旧版 分类/地区/年份/类型/排序 硬编码 + 豆瓣
 * 映射 reject 的强兼容已整体退役）。三句话：
 * 1. 底座 pageFilters() 下发自己的 FilterTabSpec[]（tab = 顶部分类行，dims = 筛选维度行）；
 * 2. 页面把用户选中的维度值原样塞进 SectionSpec.payload（key=维度 key），走
 *    SECTION_ITEMS 槽位按 src 锁定递回下发底座的 fetchSection（SectionKind.FILTER）；
 * 3. payload 只被下发底座解释——TMDB 建 DiscoverParams、豆瓣直拼 rexxar
 *    selected_categories/tags，互不相干。空数组 = 底座无筛选能力（页面闸门提示）。
 */

/** 筛选维度的单个选项（value='' 约定为「全部」，页面把它当作未选不回传） */
                            
                
                
 

/** 筛选页的一个维度（如「地区」「年份」）：药丸行的展示名 + 选项清单 */
                         
                                             
              
                               
                
                                
                              
 

/** 筛选页的顶部分类 tab（如「电影」「剧集」） */
                         
                           
                                                                  
              
               
                
                                 
                        
     
                                                  
                                                    
     
                                 
 

/* ==================== 详情页/影人页装箱模型（2026-11-01，P4 全页装箱收官） ====================
 * 详情页与影人页的「尾部区块」（简介/演员/分季/海报/…）不再是页面硬编码的固定顺序 ——
 * 与首页板块同理：底座 detailBlocks() / personBlocks() 按自身 API 能力「装箱」
 * （要哪些区块、什么标题、什么顺序都是底座的事），页面把清单逐项交给
 * detailBlock / personBlock 渲染器分派（不认识的 kind 直接跳过，前向兼容）。
 *
 * 与 SectionSpec 的差异：区块取数不走 fetchSection —— 每个舱位的数据早有专属槽位
 * （detail.posters / detail.awards / person.photos / …），区块清单只决定「渲染哪些舱、
 * 什么顺序、标题叫什么」，数据装载仍由页面按既有槽位异步补位。舱位是纯展示分派。
 */

/** 详情页区块种类 = 组件舱位 id（DetailPage 的 detailBlock 分派依据） */
class DetailBlockKind {
  /** 宣传语（"…" 斜体一行；无标题） */
  static          TAGLINE = 'tagline';
  /** 简介（有标题） */
  static          BIO = 'bio';
  /** 演员（导演+演员合并横滑列，预览+全部弹窗） */
  static          CREDITS = 'credits';
  /** 分季（剧集 Grid；影视底座不下发） */
  static          SEASONS = 'seasons';
  /** 海报条带（预览+全部弹窗） */
  static          POSTERS = 'posters';
  /** 剧照条带（预览+全部弹窗） */
  static          BACKDROPS = 'backdrops';
  /** 预告片列表（横滑卡 + 点击播放；仅声明 media.trailers 的底座下发） */
  static          TRAILERS = 'trailers';
  /** 猜你喜欢（横滑推荐列；无推荐端点的底座不下发） */
  static          RECS = 'recs';
  /** 奖项提名（纵向列表；无奖项概念的底座不下发） */
  static          AWARDS = 'awards';
  /** 相关合集（豆列/片单横列；无合集概念的底座不下发） */
  static          PLAYLISTS = 'playlists';
  /** 评论列表（2026-11-11：豆瓣影评 / TMDB 观众评论 / Bangumi 吐槽 / 短剧百科热评；纵向卡列） */
  static          COMMENTS = 'comments';
  // 播放平台（2026-11-28）：曾以独立舱位 providers 下发，二版改为基础信息徽章
  // （DetailPage.platformBadgeRow），数据仍走 detail.providers 槽位 —— 不再进区块清单。
}

/** 详情页区块规格（底座下发；title 由底座定，页面原样渲染） */
                           
                                 
              
                                                
               
                                   
                
 

/** 影人页区块种类 = 组件舱位 id（PersonDetailPage 的 personBlock 分派依据） */
class PersonBlockKind {
  /** 基本信息（出生/出生地/别名/家庭成员/代表作/IMDb；无标题，行全空整段不渲染） */
  static          INFO = 'info';
  /** 简介 */
  static          BIO = 'bio';
  /** 照片相册（横滑 + 全屏查看器；无图库能力的底座不下发） */
  static          PHOTOS = 'photos';
  /** 知名作品（热度精选横滑列） */
  static          KNOWN_FOR = 'known_for';
  /** 全部作品（按年份分组时间轴） */
  static          FILMOGRAPHY = 'filmography';
}

/** 影人页区块规格（底座下发；title 由底座定，页面原样渲染） */
                           
                                 
              
                                                
               
                                
                
 



// ─────────────── entry/src/main/ets/model/TmdbModels.ts ───────────────
/**
 * TMDB 元数据模型。
 * 说明：TMDB 的 movie 与 tv 字段略有差异（如 movie 用 title/release_date，tv 用 name/first_air_date），
 * 这里为学习项目做了统一简化，用 mediaType 区分类型。
 */

                                

                     
             
               
 

/**
 * 条目来源标记（可选）。
 *
 * ★ 解耦原则：不同数据底座的 id 是**不同命名空间**（TMDB id 与豆瓣 subject id 毫无对应关系）。
 * 列表条目来自哪个底座，就标记在 source 上；界面导航时随条目透传（路由参数 src），
 * 详情类请求据它锁定同一底座取数，**绝不跨底座兜底**——否则 A 底座的列表点进 B 底座的详情 = 串片。
 * 缺省（undefined）表示默认底座 tmdb-api（老数据/兼容路径）。
 */
                     
             
                  
                       
                          
                
                        
                            
                   
                     
                       
                      
                      
                       
                      
                     
                      
     
                                                         
                                                            
     
                  
                                                        
                 
 

/** 演员/影人代表作摘要（用于搜索页横向 banner） */
                        
             
                  
                
                       
                     
                       
                
 

                       
               
               
                     
                       
 

/** discover 端点筛选参数（API JSON /discover/{type}）。
 *  日期下界/上界会自动按 mediaType 映射到 first_air_date(tv) / primary_release_date(movie)。 */
                          
                              
                  
                          
                                
                  
                  
              
                       
                          
                      
                                                                
                                                                          
                        
                                                                                
                          
                        
                          
              
                        
                
                
 

// ★ 2026-11-01 装箱式架构：SectionKind / SectionSpec 已迁往 model/SectionModel.ts 并升级
//   v2（kind 只剩组件舱位、src 必填、取数语义降为 payload），此处不留转发——要彻底，不留藕断丝连。

/**
 * 单独一季（剧集详情的 seasons 项 / 季列表项）。
 *
 * ★ 2026-09-19 新增 `scopeId` / `baseTitle`：把「一季 = 一个独立条目」这件事写进契约。
 *
 * 背景（豆瓣）：豆瓣把**每一季做成独立的 subject**（无心法师 = 26298756 / 无心法师2 = 26608206 /
 * 无心法师3 = 27114935），季号只体现在**标题**里（'无心法师2'、'权力的游戏 第八季'）。
 * 于是「切到第二季」在豆瓣上是一次**换条目**，而在 TMDB 上只是换 id 内部的一个 season 参数
 * （tv/{id}/season/{s}）—— 两者语义不同，过去契约只表达了后者。
 *
 * 症状（修前）：详情页把某一季的 `d.id` + `s.seasonNumber` 一起下发，切季只改了 seasonNumber、
 * 底座 id 仍指向**原来那一季** → 第二季的集列表拿的是第一季的 subject（20 集当 27 集用），
 * 播放页标题也停在第一季。根因是「季」没有自己的标识可用，上层只能猜。
 *
 * 解法：底座若「一季一条目」，就把该季在**自己命名空间内**的 id 填进 `scopeId`；
 * 上层切季一律带上它（缺省回落到详情 id）→ 底座收到就查那一季的条目，零特判。
 * TMDB 侧 `scopeId` 留空（同一 id 内部索引），行为完全不变。
 */
                      
                       
                       
               
                     
                   
     
                             
    
                                               
                                                         
    
                                                     
                                                         
     
                   
     
                                 
    
                                                           
                                                 
                                                   
     
                     
 

                                          
                        
                      
                  
                 
                           
     
                                                                   
                                                         
                                                           
                                                                        
                                                    
                                                      
     
                                  
 

/** 单集（TMDB 季集接口 tv/{id}/season/{s} 的 episodes 项） */
                       
                        
               
                   
                    
                  
                       
 

/** 演员（TMDB credits.cast 项） */
                          
             
                  
               
                             
                                         
                                                          
 

/** 制作人员（TMDB credits.crew 项） */
                          
             
                  
               
                                                
                                        
                                               
 

/**
 * 演职员统一展示项：导演与演员合并展示时用。
 * director 的 role 固定为「导演」并以强调色区分；演员的 role 为饰演角色（可能为空）。
 */
                      
             
                  
               
                      
                                                
                                            
 

/** TMDB 演职员信息（/{type}/{id}/credits） */
                       
                         
                         
 

/**
 * 综合匹配用的 TMDB 元数据。
 * 第三方影视源把片名搜出来后，仅凭标题往往会有重名/多版本歧义；
 * 用这些字段与第三方结果里的同名元数据做"最近似"打分，可显著提升选片准确率。
 */
                     
                                          
                                                             
                                                          
 

/** 影人（TMDB /person/popular、/search/person 项；搜索影人结果列表用） */
                      
             
                  
               
                                                 
                                                          
                     
                                                                           
                                                         
 

/** 演员详情（TMDB /person/{id}）：用于演员详情页的简介与基本信息 */
                            
             
                  
               
                      
                                                           
                                                
                                            
                                    
                                                 
                                                          
                                         
                     
                                                        
                                                                          
                                                                
                                                              
                                        
                                     
 

/** 演员影视作品（TMDB /person/{id}/combined_credits：cast 出演 + crew 职务） */
                            
             
                  
                                                       
                                                   
                                                                            
                                                                                            
                                                              
                     
                                          
                                                  
                                                   
                                          
                                          
 

/** 精选专题简要信息（发现页专题卡片） */
                          
                          
              
               
             
                                                    
                       
                   
                                                             
                                                                 
     
                                    
                                                                               
                                                                 
                                             
                                                                    
     
                  
                                            
                     
                                               
                      
                                                   
                     
     
                                  
                                               
                                  
                 
     
                 
     
                                                                    
                                                         
                                                         
                                        
                                                        
     
                
 

/** 合集详情（TMDB /collection/{id}；豆瓣 = 片单 /doulist/{id} 或榜单 /subject_collection/{slug}） */
                                
             
                                                      
                  
               
                   
                       
                     
                     
 

/** 奖项提名/获奖项（TMDB /{type}/{id}/awards HTML 行；豆瓣 = rexxar /awards 的类目） */
                     
                                                 
                                                   
                                                           
                                                                  
                                                    
     
                                                         
                                                    
                                               
     
                      
 

/** 颁奖典礼里的一个结果项（获奖/提名条目：影视或影人） */
                           
             
                  
                                             
                                               
                                                       
     
                                                  
    
                                                                              
                                                 
                                                                     
                                                                    
     
                
     
                 
                                                       
                                                                 
                                                  
     
                
 

/** 典礼某奖项类目下的全部结果（如「最佳影片」→ 阿甘正传） */
                             
                                          
                             
 

/** 典礼奖项分组（豆瓣 prizes[]；主竞赛组 title 为空串，其它为「其他」等） */
                               
                
                                  
 

/** 颁奖典礼简表（豆瓣 `ceremonies[]` / `/ceremony/{id}`；发现页「奖项」区块与详情页「其他届次」共用） */
                                  
             
                
               
                 
     
                                    
                                                                                 
                                               
                              
     
                     
                                                                
                  
     
                                              
                                                  
                                                           
     
                
 

/**
 * 颁奖典礼详情（豆瓣 `/ceremony/{id}`，frodo 与 rexxar 双通道实测均可用）。
 * 获奖名单按 prizes（分组）→ categories（类目）→ results（结果）三层展开，
 * 每个结果都带 `douban://…/movie|tv|celebrity/<id>` 形态的 uri → 页面可直接导航。
 */
                                   
             
     
                                                          
                                                 
     
                  
     
                           
                                                       
     
                
                                           
                                     
               
                                             
                                                          
                  
                                               
                                     
                                     
 

/**
 * TMDB 网页端颁奖典礼详情（/award/{id}/ceremony/{n}，SSR 静态 HTML）。
 *
 * ★ 这是 TmdbApi 的**解析层中间模型**（贴近网页原始结构），不直接供页面消费：
 *   TmdbApiSource.getAwardCeremony 会把它映射成统一的 `TmdbAwardCeremonyDetail`
 *   （豆瓣同款形状），上层只有一个奖项详情页（AwardDetailPage）。
 * 一切以「网页 href」流转（awardId = slug、ceremonyNumber = 页码），无数字典礼 id。
 */
                            
                                                               
                                                      
                                                     
                                                               
                                                                                            
                                                             
                                                                 
 

/** 典礼某奖项类目下的全部提名/获奖（如「最佳影片」→ 国王的演讲 + 其余候选） */
                                   
                                                          
                                                                    
                               
 

/** TMDB 颁奖典礼详情（由 ceremonyHref 触发） */
                             
                                                         
                                                       
                                                                   
                                         
                                           
                                        
 

/** 奖项总览里的一个届次入口（点击 → 进该届 ceremony 详情） */
                                 
                                                       
                                                                     
                                                                            
 

/** TMDB 奖项总览（/award/{id}，解析层中间模型：TmdbApiSource 取它填统一详情的 siblings） */
                             
                  
                     
                                      
 

/**
 * 影视相关合集（豆瓣 doulist）。
 * ★ App 内以「合集」消费（点击进 CollectionDetailPage，传 src='douban'）；
 *   TMDB 侧无对应端点，故该能力只有豆瓣供数（见 RouteTable 注册注释）。
 *
 * 注意「列表项」与「合集详情」是两次请求（`/movie/{id}/collections` 的 doulist 节点
 * **不含封面**）：cover / itemCount 由 DoubanSource 逐条补取 `/doulist/{id}` 得到，
 * 补不到就留默认值，页面按「有封面出图、无封面出几何占位」渲染。
 */
                        
             
                  
               
                                           
                                                               
                                                 
                
                                         
                    
 

/** 媒体图片（详情页 海报/剧照 列表项） */
                          
               
                                                                         
 

/**
 * 预告片统一契约（2026-12-24）：由声明 media.trailers 能力的底座下发，
 * 发现页建筑大屏消费；宿主不认识任何具体站点，只按 directUrl/代理模板裁决可播直链。
 */
                       
                                            
              
                                    
                
                                                   
               
                                                 
               
               
                    
                                   
                   
                      
                
                                        
                    
 

/**
 * 播放平台（2026-11-28）：本片在哪些流媒体平台可看（watch provider）。
 * 数据来源 TMDB /{type}/{id}/watch/providers（区域挑选在源侧收口）；
 * logoPath 是 TMDB 图床**相对路径**（/xxx.jpg）——与 logo 负载同口径，
 * 消费端 AppImage 按统一候选链出图（imageBase 镜像 / tmdbImgProxy 代理 /
 * dnsOverride 全部自动生效），建议尺寸档 w92（官方平台彩色方标）。
 */
                              
                                    
                     
                                                        
               
                                              
                   
 

/** 猜你喜欢项（与 TmdbMovie 等价，但带推荐来源标记，便于与"分区"语义区分） */
                                                
                                                                     
 

/**
 * 评论列表统一实体（2026-11-11，四底座共用）：
 * - TMDB /movie|tv/{id}/reviews（author_details.rating 0-10 原样）；
 * - 豆瓣 frodo /movie/{id}/reviews 长评（rating.value 0-5 → ×2 归一到 0-10）；
 * - Bangumi /v0/subjects/{id}/comments 吐槽（无评分 → rating=-1）；
 * - 短剧百科 SSR 热评（评分 0-10 原样）。
 * rating 统一 0-10 语汇；-1 = 该平台没有打分（UI 据此隐藏星行）。
 */
/**
 * 评论配图（2026-11-14）：豆瓣长评 photos[] 直下发（列表接口就有，免二次请求）。
 * 豆瓣的图不在正文 HTML 里（content 无 <img>），抽在独立 photos 字段 —— image.large
 * 带 url/width/height，description 是作者配图说明（可空）。
 */
                             
                                                 
              
                                         
                
                 
                            
                  
 

                        
                                              
             
                 
                                         
                 
                                                
                
                                                                             
                  
                                 
               
                         
                 
                         
                
     
                                           
                                                               
     
                               
     
                              
                                                                  
                                               
     
                    
     
                                                
                                          
     
                          
 



// ─────────────── entry/src/main/ets/network/DataSlot.ts ───────────────


/**
 * 数据模块编号（页面级分组，仅用于日志归因与设置页分组展示）。
 */
class DataModule {
  static          HOME = 'home';
  static          DISCOVER = 'discover';
  static          DETAIL = 'detail';
  static          SEARCH = 'search';
  static          PERSON = 'person';
  static          COLLECTION = 'collection';
  static          PLAYER = 'player';
  static          FILTER = 'filter';
  static          AWARD = 'award';
}

/**
 * 数据槽位（页面发起请求的唯一钥匙）。
 *
 * 命名规则：`模块.位置`（可带细化后缀）。
 * 页面只允许出现 DataSlot.XXX 常量，禁止出现任何数据源相关的字面量
 * （tmdb / trending_scroller / v4 token 等）——底座与页面彻底隔离。
 *
 * 每个槽位在 RouteTable 中注册：能力(capability) + 数据源优先级链 + TTL + 是否允许空。
 */
class DataSlot {
  // ---- 首页（HomeContent） ----
  /**
   * 首页板块清单：**当前数据底座**自组装的板块列表（`SectionSpec[]`，标题由底座下发）。
   *
   * ★ 2026-09-18 板块架构改造：原来首页下方是「两底座共用」的固定板块清单
   *   （热门/高分/国产/动画/最近热播等 9 个独立槽位），现在整清单下沉到底座：
   *   TMDB 与豆瓣各按自己的能力组装板块（详见 TmdbApiSource / DoubanSource 的
   *   pageSections），页面零底座判断、零写死标题。
   * - 固定区（不进本槽位）：banner（home.hero.* 备选链）+ 续看（本地观看历史）。
   * - 板块数据执行：拿到清单后逐 spec 发 SECTION_ITEMS。
   * 参数：无。
   */
  static          HOME_SECTIONS = 'home.sections';
  /**
   * 发现页板块清单：同 HOME_SECTIONS，固定区为 banner（discover.trending.all）+ 演员。
   */
  static          DISCOVER_SECTIONS = 'discover.sections';
  static          SHORT_SECTIONS = 'short.sections';
  /**
   * 板块数据执行：按 DataParams.section（整包 SectionSpec）取该板块的数据列表。
   *
   * ★ 参数里带 spec.src → 来源锁定只走下发该板块的底座（跨底座执行 = 词表/面板标识
   *   互不相认，只会空转甚至串片）。首页/发现页两页共用本槽位（模块归 HOME 仅用于日志归因）。
   * 参数：section（整包 SectionSpec）/ src（= spec.src）。
   */
  static          SECTION_ITEMS = 'section.items';
  /**
   * Hero 轮播备选链（见 RouteTable 注册注释）。
   *
   * 板块主链路（home.sections）里的国产/动画板块依赖「地区 + 语言 + 日期区间」服务端筛选。
   * 豆瓣 discover 2026-09-18 起升级 rexxar recommend（地区/类型/精确年可用），但**日期区间
   * 与精确语言**仍不可表达 → 这四个槽位只用「各底座都能吃的最省 discover 条件」（仅 sortBy）
   * 取数，于是任何底座下都能拼出 2 剧集 + 2 电影 + 1 动漫（动漫供不了则综艺）。
   */
  static          HOME_HERO_TV = 'home.hero.tv';
  static          HOME_HERO_MOVIE = 'home.hero.movie';
  static          HOME_HERO_ANIME = 'home.hero.anime';
  static          HOME_HERO_VARIETY = 'home.hero.variety';

  // ---- 探索（DiscoverContent） ----
  static          DISCOVER_TRENDING = 'discover.trending.all';
  /**
   * 发现页「知名演员」区：**banner（今日精选）那部影视**的演职员表。
   *
   * 取数依赖 hero 已确定 → 页面必须等 trending 回来后再发这一次请求。
   * 参数：id / mediaType / src（★ src 必带：hero 条目来自哪个底座，就要用哪个底座的
   * id 命名空间去查它的演职员，否则豆瓣 id 打到 TMDB 上会静默串片）。
   */
  static          DISCOVER_CAST = 'discover.cast';
  static          DISCOVER_SEARCH = 'discover.search';
  // ---- 详情（DetailPage） ----
  static          DETAIL_MAIN = 'detail.main';
  static          DETAIL_CREDITS = 'detail.credits';
  static          DETAIL_SEASONS = 'detail.seasons';
  static          DETAIL_SEASON_EPISODES = 'detail.season.episodes';
  static          DETAIL_RECOMMENDATIONS = 'detail.recommendations';
  static          DETAIL_POSTERS = 'detail.posters';
  static          DETAIL_BACKDROPS = 'detail.backdrops';
  /**
   * 详情页预告片列表（TrailerClip[]，可选辅助能力；id 型槽位限定同命名空间）。
   * ★ 不作为主数据获取：页面独立延迟取数，RouteTable 标 auxiliary=true（不计熔断/不重试），
   *   底层插件调用走 lane='isolated' peer 引擎，任何底座的预告片慢/失败都不影响详情主数据。
   */
  static          DETAIL_TRAILERS = 'detail.trailers';
  static          DETAIL_AWARDS = 'detail.awards';
  /**
   * 相关合集（豆瓣 doulist 列表 → App 内以「合集」消费）。
   *
   * 参数：id / mediaType / src（★ 必带本片的来源底座）。
   * 豆瓣 `/movie/{id}/collections` 供数；TMDB 侧无该端点（返回空数组当挡板，见 TmdbApiSource）。
   * ⚠️ 源侧还要逐条补 `/doulist/{id}` 才能拿到封面（列表端点不含 cover）→ 该槽位的
   *   耗时明显长于其它详情槽位，页面请单独异步取（见 DetailPage.loadPlaylists）。
   */
  static          DETAIL_RELATED_COLLECTIONS = 'detail.related.collections';
  /**
   * 详情页区块清单（装箱式 P4，2026-11-01）：detailBlocks() → DetailBlockSpec[]。
   * 底座自决详情页尾部要哪些区块/标题/顺序；页面逐项交给 detailBlock 渲染器。
   * 参数：mediaType / src（★ 必带本片来源底座：区块清单必须与数据同底座）。
   */
  static          DETAIL_BLOCKS = 'detail.blocks';
  /**
   * 详情页评论列表（2026-11-11）：MediaComment[]。
   * 四底座各供各家的评论：豆瓣 frodo /movie/{id}/reviews 长评（短评端点 404 勿试）/
   * TMDB /{type}/{id}/reviews / Bangumi /v0/subjects/{id}/comments 吐槽 /
   * 短剧百科 SSR 详情页「热评」section。参数：mediaType / id / src（带 src 锁定，
   * 绝不跨底座兜底 —— 评论 id 与影视 id 同命名空间）。
   */
  static          DETAIL_COMMENTS = 'detail.comments';
  /**
   * 评论全文（2026-11-14）：单条评论的完整正文（string）。
   * 只给 content 为摘要截断的源实现（当前仅豆瓣 frodo /review/{commentId}）；
   * 未实现的底座（capabilities 无 commentFull）→ UNSUPPORTED，页面 catch 后回落摘要展开。
   * 参数：mediaType / id / src（与 DETAIL_COMMENTS 同款来源锁定，评论 id 同底座命名空间）/
   * commentId（MediaComment.id 原样传回）。
   */
  static          DETAIL_COMMENT_FULL = 'detail.comment.full';
  /**
   * 影视 Logo 图（2026-11-11）：TMDB /{type}/{id}/images 的 logos。
   * 挑选优先级 zh → 原文语言(origLang) → 无语言标签(null) → 任意首个（同档优先 png）。
   * 返回完整图片 URL（w500），无可用 logo 返回空串。仅 TMDB 底座有该数据（链只挂 tmdb），
   * 其它底座详情进来时 src 锁定后链为空 → UNSUPPORTED，页面 catch 后不渲染。
   * 参数：mediaType / id / src / origLang（原文语言，可空）。
   */
  static          DETAIL_LOGOS = 'detail.logos';
  /**
   * 详情页播放平台（2026-11-28）：MediaWatchProvider[]（本片可看的流媒体平台 + 官方图标）。
   * ★ 底座数据能力考察：仅 tmdb-api 有官方 watch/providers 端点；douban 经
   *   DoubanImdbBridge 桥接复用（getLogo 同款模式，需 TMDB 令牌）；bangumi /
   *   duanjubaike 无第三方平台元数据 → 不实现（区块整段不渲染）。
   * 返回项 logoPath 为 TMDB 图床相对路径（AppImage w92 出图，候选链全生效）。
   * 参数：mediaType / id / src（★ 来源锁定同款：各底座只吃各自 id，绝不串片）。
   */
  static          DETAIL_PROVIDERS = 'detail.providers';

  // ---- 搜索（SearchPage / DiscoverContent 内嵌搜索） ----
  static          SEARCH_MOVIES = 'search.movies';
  static          SEARCH_PERSON = 'search.person';
  static          SEARCH_COLLECTION = 'search.collection';

  // ---- 人物（PersonDetailPage） ----
  static          PERSON_DETAIL = 'person.detail';
  static          PERSON_CREDITS = 'person.credits';
  static          PERSON_PHOTOS = 'person.photos';
  /**
   * 影人页区块清单（装箱式 P4，2026-11-01）：personBlocks() → PersonBlockSpec[]。
   * 底座自决影人页尾部要哪些区块/标题/顺序。参数：src（影人条目来源底座）。
   */
  static          PERSON_BLOCKS = 'person.blocks';

  // ---- 合集（CollectionDetailPage） ----
  static          COLLECTION_DETAIL = 'collection.detail';

  // ---- 播放器（PlayerPage） ----
  static          PLAYER_DETAIL = 'player.detail';
  static          PLAYER_CREDITS = 'player.credits';
  static          PLAYER_EPISODES = 'player.episodes';

  // ---- 筛选（FilterPage，2026-11-01 筛选装箱化） ----
  /**
   * 筛选页 tab 清单：pageFilters() → FilterTabSpec[]（tab/维度/选项全部底座自决）。
   * 旧 FILTER_DISCOVER（页面内置 TMDB 维度表 + DiscoverParams 强兼容）已整体退役删除。
   */
  static          FILTER_SPECS = 'filter.specs';

  // ---- 奖项（AwardDetailPage，插件能力驱动） ----
  /**
   * 颁奖典礼详情（统一槽位；任何声明对应能力的底座都可供数）。
   *
   * 参数按命名空间二选一（互斥，绝不猜）：
   * - `id`（数字典礼 id，来自 TmdbAward.ceremonyId）；
   * - `href`（网页地址，来自 TmdbAward.ceremonyHref）。
   * `src` 由导航链从插件数据透传，来源锁定防串片；DataHub.execCap 按 href/id 分流 intent。
   */
  static          AWARD_CEREMONY = 'award.ceremony';
}

/**
 * 数据能力（capability）。
 * 描述"取什么形状的数据"，由 RouteTable 把槽位映射到能力，
 * 数据源只需按能力实现，无需感知槽位的存在。
 */
class DataCap {
  static          TRENDING = 'trending';
  static          TOP_RATED = 'topRated';
  static          POPULAR = 'popular';
  static          DISCOVER = 'discover';
  /**
   * 板块清单（底座自组装，2026-09-18）：pageSections(scope) → SectionSpec[]。
   * 替代了原 PANEL 能力 + 固定板块槽位清单的旧架构。
   */
  static          SECTIONS = 'sections';
  /**
   * 板块数据执行：按 DataParams.section（整包 SectionSpec）取该板块数据。
   * ★ 2026-11-01 装箱式架构：DataHub 不再认识任何 kind 的取数语义，整包 spec 原样
   *   递给 spec.src 锁定的底座（fetchSection）——**spec 只被下发它的底座解释**。
   */
  static          SECTION = 'section';
  /**
   * 筛选页 tab 清单（2026-11-01 筛选装箱化）：pageFilters() → FilterTabSpec[]。
   * tab/维度/选项全部底座自决；无筛选能力的底座返回空数组（页面闸门提示）。
   */
  static          FILTERS = 'filters';
  /** 详情页区块清单（2026-11-01 P4 全页装箱）：detailBlocks() → DetailBlockSpec[] */
  static          DETAIL_BLOCKS = 'detailBlocks';
  /** 影人页区块清单（2026-11-01 P4 全页装箱）：personBlocks() → PersonBlockSpec[] */
  static          PERSON_BLOCKS = 'personBlocks';
  static          SEARCH = 'search';
  static          SEARCH_PERSON = 'searchPerson';
  static          SEARCH_COLLECTION = 'searchCollection';
  static          DETAIL = 'detail';
  static          SEASON_EPISODES = 'seasonEpisodes';
  static          SEASONS = 'seasons';
  static          CREDITS = 'credits';
  static          POPULAR_PEOPLE = 'popularPeople';
  static          PERSON_DETAIL = 'personDetail';
  static          PERSON_CREDITS = 'personCredits';
  static          PERSON_PHOTOS = 'personPhotos';
  static          COLLECTION = 'collection';
  static          RECOMMENDATIONS = 'recommendations';
  static          AWARDS = 'awards';
  /** 颁奖典礼详情（`/ceremony/{id}` 豆瓣 + `/award/{id}/ceremony/{n}` TMDB，统一槽位） */
  static          AWARD_CEREMONY = 'awardCeremony';
  /** 影视相关合集（豆瓣 `/movie/{id}/collections`；TMDB 返回空数组当挡板） */
  static          RELATED_COLLECTIONS = 'relatedCollections';
  /** 详情页评论列表（豆瓣长评 / TMDB reviews / Bangumi 吐槽 / 短剧百科热评） */
  static          COMMENTS = 'comments';
  /** 评论全文（2026-11-14，可选能力：仅实现 getCommentFull 的底座声明） */
  static          COMMENT_FULL = 'commentFull';
  /** 影视 Logo 图（TMDB /images → logos；zh → 原文语言 → 无标签 → 任意，同档优先 png） */
  static          LOGOS = 'logos';
  /** 播放平台（2026-11-28，可选能力：TMDB watch/providers；豆瓣桥接；其余底座无数据） */
  static          PROVIDERS = 'providers';
  static          POSTERS = 'posters';
  static          BACKDROPS = 'backdrops';
  /** 预告片能力短名（media.trailers）；槽位名见 DataSlot.TRAILERS */
  static          TRAILERS = 'trailers';
}

/**
 * 槽位请求参数（统一入口）。
 *
 * 各槽位只读取自己关心的字段（见 RouteTable 注册说明）：
 * - 列表类：page / mediaType
 * - 详情类：id / mediaType / season
 * - 搜索类：query / page
 * - 发现类：discover（完整筛选条件，服务端筛选）
 * - 人物类：region（热门人物地区）
 * - 板块类：section（整包 SectionSpec，见 SECTION_ITEMS）
 */
                      
                     
                
              
                  
                 
                                         
                  
                            
     
                   
                                                   
                                               
                            
     
               
     
                                                  
    
                                                            
                                                                       
                                                                         
     
                
     
                                                 
                                               
                                                                        
     
                
     
                                                            
    
                                                   
                                               
                                       
     
                    
     
                                
    
                                                                       
                                                            
                       
     
                        
     
                                                 
                                               
                                                  
     
                    
                                                                
                   
     
                                  
                                                
                                                     
     
                 
     
                                              
                                                                         
                                     
     
                     
 



// ─────────────── entry/src/main/ets/utils/ConcurrentPool.ts ───────────────

/**
 * 有界并发池（"线程池"语义，面向异步 I/O 任务）。
 *
 * 背景：HarmonyOS/ArkTS 是单线程事件循环，网络请求本身是异步非阻塞的，
 * 真正的"并发"来自"同时把多个请求发出去、再一起 await"（即 Promise.all）。
 * 但原生 Promise.all 对任务数无上限，一次性发出几十个请求会瞬时打满连接、
 * 加剧限流。本工具用「固定数量的工作协程」把并发数限制在 poolSize 内：
 * N 个独立任务交给最多 poolSize 个 worker 轮流认领执行，任一任务失败不影响
 * 其他任务，且结果按入参顺序返回。
 *
 * 这与 Java/Go 的线程池等价：worker 数 = 线程数，task 队列 = 待执行任务，
 * 区别只是 worker 跑在事件循环上而非 OS 线程。对纯 I/O（HTTP/解析）足够，
 * 且规避了 @ohos.taskpool 跨线程序列化闭包/对象的限制。
 *
 * 使用场景：一个页面要发多个「彼此无先后依赖」的请求时，用它替代裸 Promise.all，
 * 例如首页首屏（趋势+高分电影+高分剧集）、详情页（详情+演职员）、
 * 探索页（演员+高分+奖项+趋势+专题）、Hero 主色批量提取等。
 *
 * 注意：对 CPU 密集的 HTML 解析，若未来成为瓶颈，可把单任务内部用
 * @ohos.taskpool 把解析逻辑丢到 worker 线程；本池只负责"I/O 并发调度"。
 */
class ConcurrentPool {
  /**
   * 并发执行一组无依赖的异步任务。
   * @param tasks    任务工厂数组；每个元素是一个「返回 Promise 的函数」（惰性，便于池内按需触发）
   * @param poolSize 并发上限（worker 数），默认 4；超过任务数时自动收敛到任务数，至少 1
   * @returns        与 tasks 等长的数组，第 i 位 = 第 i 个任务的结果；任务抛错则该位为 undefined
   */
  static async run   (tasks                         , poolSize         = 4)                                {
    const n         = tasks.length;
    // ArkTS 严格模式：先以 undefined 填满定长数组，避免动态索引未初始化问题
    const results                       = [];
    for (let k = 0; k < n; k++) {
      results.push(undefined);
    }
    if (n === 0) {
      return results;
    }

    let cursor         = 0; // 共享游标：worker 轮流认领下一个任务下标
    const size         = Math.max(1, Math.min(poolSize, n));
    const workers                       = [];

    for (let w = 0; w < size; w++) {
      workers.push((async ()                => {
        // 每个 worker 不断从游标认领任务，直到全部认领完毕（单线程下无竞态）
        while (cursor < n) {
          const i         = cursor;
          cursor = cursor + 1;
          try {
            results[i] = await tasks[i]();
          } catch (e) {
            results[i] = undefined;
            Logger.e('ConcurrentPool', `task#${i} 失败: ${(e         ).message}`);
          }
        }
      })());
    }

    await Promise.all(workers);
    return results;
  }
}



// ─────────────── entry/src/main/ets/network/SeasonNumberParser.ts ───────────────
/**
 * 剧集标题 → 季号（纯函数，零依赖 → 可在 Node 里直接跑真实源码做离线测试）。
 *
 * 为什么单独成文件：豆瓣把**每一季当成独立 subject**，季号只体现在标题里，
 * 且实测用**中文数字**为主（'权力的游戏 第八季'、'怪奇物语 第五季'、'庆余年 第二季'、
 * '机智医生生活 第三季'）。早先只认阿拉伯数字的 /第(\d+)季/ → 一条都不命中 →
 * seasonNumber 恒为 1 → 详情页季栏（DetailPage 渲染 `第${s.seasonNumber}季`）把
 * 「第八季」显示成「第1季」，且传给播放页的 season 参数同样是错的值。
 *
 * 实测样本可用 tools/douban_api_probe.py 的 tv 段随时重取。
 */

class SeasonNumberParser {
  /**
   * 解析顺序（先精确后兜底）：
   * 1. `第N季`（阿拉伯数字，如 '斗罗大陆 第2季'）
   * 2. `第X季`（中文数字，如 '权力的游戏 第八季'）—— 豆瓣最常见的形态
   * 3. 标题末尾的续集序号（如 '乡村爱情18'、'唐人街探案2'）；四位及以上的数字
   *    （年份，如 '唐探1900'）不算季号
   * 都不命中 → 1（单季剧/无季信息的剧集）
   */
  static parse(title        )         {
    const e = SeasonNumberParser.explicit(title);
    return e > 0 ? e : 1;
  }

  /**
   * 标题里**明确写出**的季号；未写出（'庆余年'、'庆余年之帝王业'）返回 0。
   *
   * 与 parse() 的区别很重要：parse 把"没写"也当第 1 季（展示用），而检索匹配时
   * 必须能区分「标题说了第一季」与「标题压根没提季」—— 后者在数据源里就是**基础剧名**，
   * 拿它去满足"第三季"的请求就会串季（见 SourceTitleMatch 的守卫）。
   */
  static explicit(title        )         {
    const t         = title ?? '';
    const arabic = /第\s*(\d+)\s*季/.exec(t);
    if (arabic !== null) {
      const n = Number(arabic[1]);
      if (n > 0) {
        return n;
      }
    }
    const chinese = /第\s*([零一二三四五六七八九十两]+)\s*季/.exec(t);
    if (chinese !== null) {
      const n = SeasonNumberParser.fromChinese(chinese[1]);
      if (n > 0) {
        return n;
      }
    }
    // 末尾数字必须**整段**只有 1~2 位才算续集序号：'唐探1998' 的末尾两位 '98' 不能当季号
    const tail = /(\d+)\s*$/.exec(t);
    if (tail !== null && tail[1].length <= 2) {
      const n = Number(tail[1]);
      if (n >= 2) {
        return n;
      }
    }
    return 0;
  }

  /** 中文数字 → 阿拉伯（覆盖 1~99：'八'=8、'十'=10、'十三'=13、'二十一'=21） */
  static fromChinese(s        )         {
    const digits           = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
    let n = 0;
    let afterShi = false;
    for (let i = 0; i < s.length; i++) {
      const ch = s.charAt(i);
      if (ch === '十') {
        n = n === 0 ? 10 : n * 10;
        afterShi = true;
        continue;
      }
      let d = digits.indexOf(ch);
      if (ch === '两') {
        d = 2;
      }
      if (d < 0) {
        continue; // 零 或 未知字：跳过
      }
      n = afterShi ? n + d : n * 10 + d;
    }
    return n;
  }

  /**
   * 把标题**拆成**「基础作品名 + 季号」（纯函数）。
   *
   * 为什么要拆而不是只解析季号：豆瓣把季号写进标题，同一个字符串既要当**影视名称**用、
   * 又要承载**季**信息。过去两处各写各的 → 播放页出现「名称 = 无心法师1、季 = 第二季」
   * 这种自相矛盾的展示。归一化成 { baseTitle, season } 后，各取所需、口径唯一。
   *
   * 规则（与 explicit 的判定口径完全一致，只是额外回报"被摘走的那一段"）：
   * 1. `第N季` / `第X季` → 摘掉整段（含前后空白），季号 = N；
   * 2. 标题末尾 1~2 位数字（'无心法师2'、'乡村爱情18'）→ 摘掉该数字，季号 = N（N≥2）；
   *    ★ 四位及以上（'唐探1900'、'想见你2019'）视作年份**不摘**，季号 = 0；
   * 3. 都不命中 → baseTitle = 原标题，season = 0（*未写出*，与 parse 的"第 1 季"口径不同）。
   *
   * ★ 摘下后基础名为空（标题本身就是 '第二季'）→ 保留原标题当 baseTitle：
   *   宁可显示 '第二季'，也不能给上层一个空名字。
   */
  static split(title        )              {
    const raw         = (title ?? '').trim();
    if (raw.length === 0) {
      return { baseTitle: '', season: 0 };
    }
    // 1. 显式「第N季 / 第X季」：整段摘除（含数字与"季"之间的空格）
    const explicitRe = /第\s*(?:\d+|[零一二三四五六七八九十两]+)\s*季/;
    const m = explicitRe.exec(raw);
    if (m !== null) {
      const n = SeasonNumberParser.explicit(m[0]);
      const base         = SeasonNumberParser.trimTail(raw.substring(0, m.index)
        + raw.substring(m.index + m[0].length));
      return { baseTitle: base.length > 0 ? base : raw, season: n > 0 ? n : 0 };
    }
    // 2. 末尾 1~2 位数字（续集序号）：四位及以上当**年份**，不摘
    const tail = /(\d+)\s*$/.exec(raw);
    if (tail !== null && tail[1].length <= 2) {
      const n = Number(tail[1]);
      if (n >= 2) {
        const base         = SeasonNumberParser.trimTail(raw.substring(0, raw.length - tail[1].length));
        return { baseTitle: base.length > 0 ? base : raw, season: n };
      }
    }
    // 3. 无季信息
    return { baseTitle: raw, season: 0 };
  }

  /**
   * 若季号在标题里**未写出**（season=0），按调用方给的季号补一个显示用的季名。
   *
   * 场景（用户诉求）：电影、无季的剧集、或**直接从第三集**进来的条目 —— 标题里没有季，
   * 但界面仍要有个「季」可显示。此时**默认就是第一季**（电影同理）。
   * 已经写出的（'无心法师2' → 2）保持原样，不被覆盖。
   */
  static seasonLabel(season        )         {
    const n = season > 0 ? season : 1;
    return n === 1 ? '第 1 季' : `第 ${n} 季`;
  }

  /** 去掉首尾空白与典型的连接残留（'权力的游戏 第八季' 摘完会留一个尾空格） */
          static trimTail(s        )         {
    return s.replace(/[\s·\-—_/|:：]+$/, '').trim();
  }
}

/** SeasonNumberParser.split 的返回值 */
                       
                                 
                    
                                                  
                 
 



// ─────────────── tools/fixtures/douban-native/DoubanExtraParser.ts.ref ───────────────
/**
 * 豆瓣「详情页附加能力」的解析规则（纯函数，零依赖 → 可在 Node 里直接跑真实源码做离线测试）。
 *
 * 覆盖三块 2026-09-16 新增的能力，它们的共同点是**外部数据契约与代码假设的交界处**，
 * 一旦判错就是静默错（编译通过、界面照渲染，只是内容全错或点击跳错条目）：
 *
 *  1. 颁奖典礼结果项：`douban://…/movie|tv|celebrity/<id>` 形态的 uri → 可导航条目
 *     （类型白名单 + id 必须纯数字 + query 必须剥离）。
 *  2. 相关合集：`items[].doulist.id` 资格判定 —— **只有纯数字 id 才是豆列**
 *     （榜单型 subject_collection 是 'ECSAIGPFI' 这类字母串，进 fetchCollection 必失败）。
 *  3. 典礼奖项分组的裁剪规则：空类目 / 空结果 / 空分组都要剔除，否则页面出现一行空标题。
 *  4. 典礼结果项「影视 / 影人」分拣（`isPersonUri`，2026-09-30）：两类条目的补图通道
 *     完全不同（影视=榜单一次拿全 / 影人=逐条打 /celebrity/{id}），分拣错了就是静默无图。
 *
 * 为什么单独成文件：`DoubanSource.ts` 引了 HttpClient 等运行时依赖，Node 无法直接 import；
 * 规则抽到这里后 `tools/douban_extra_test.mjs` 能直接跑**真身**做断言，不需要另写镜像实现
 * （镜像会漂移，测试台测了个别的实现比不测更糟）。
 *
 * ★ 本文件必须保持零依赖（连 `import type` 都不行）：测试台一旦发现 import 就直接报错停下。
 *   因此这里的接口是「结构对齐 TmdbModels 的本地镜像」，由调用方做字段级复制
 *   （与 DoubanRoleParser.ParsedRole 同款约定）。
 */

/** 典礼结果项 → 可导航条目（字段语义对齐 TmdbAwardResult） */
                             
             
                       
                
                          
               
                            
                                  
 

/** 榜单条目 → 「影视 id → 封面」映射的一行（字段语义对齐 TmdbAwardResult.cover 的取数口径） */
                          
                            
                       
                                             
             
                            
                
 

/** 条目 uri → 影视条目引用（榜单条目、搜索结果共用） */
                            
                       
             
 

class DoubanExtraParser {
  /**
   * 条目 uri 的统一形态：`douban://douban.com/{movie|tv|celebrity}/{数字}`。
   * 抽成常量是因为**两处**都要用它（典礼结果 / 榜单条目），且两处的错法不同却同源：
   * 正则写松一点（如漏掉类型白名单、或不卡在类型之后）就会把 `?subject_id=` 里的数字
   * 当成 id —— 那是"点进别人的条目"，页面看起来完全正常。
   */
          static          SUBJECT_URI         = /douban:\/\/douban\.com\/(movie|tv|celebrity)\/(\d+)/;

  /**
   * 典礼结果项的 uri → 可导航条目。
   *
   * 实测形态：`douban://douban.com/movie/1292720`、`douban://douban.com/tv/…`、
   * `douban://douban.com/celebrity/1053564?subject_id=27259332`（**影人带 query**）。
   *
   * 判错后果（都是静默错，所以每条都要卡死）：
   *  - 不剥离 query / 不用 `(\d+)` 卡在类型之后 → 影人 id 会带上 `?subject_id=` 解析失败，
   *    或把 subject_id 当成 id → 点进**别人的**影视详情页；
   *  - 类型白名单之外的 uri（豆瓣偶尔下发 subject_collection 等）整条剔除，绝不猜类型。
   *  - 标题为空的行渲染出来是个只有箭头的空行 → 一并剔除。
   */
  static parseAwardUri(uri        , title        , info        )                                {
    const m = DoubanExtraParser.SUBJECT_URI.exec(uri);
    if (m === null || title.length === 0) {
      return undefined;
    }
    let kind                            = 'movie';
    if (m[1] === 'tv') {
      kind = 'tv';
    } else if (m[1] === 'celebrity') {
      kind = 'person';
    }
    return { id: Number(m[2]), title: title, info: info, kind: kind };
  }

  /**
   * 榜单/列表条目的 uri → **影视**条目引用（影人与非影视 uri 一律返回 undefined）。
   *
   * 与 `parseAwardUri` 同一套白名单判据，区别只在于本方法**不校验标题** ——
   * 榜单里 id 与标题是两个字段（`uri` / `title` 各自取），调用方自己决定标题缺失怎么办，
   * 而 `parseAwardUri` 的服务对象是一整个结果行（没有标题该行就没有意义，故它直接丢）。
   */
  static parseSubjectUri(uri        )                               {
    const m = DoubanExtraParser.SUBJECT_URI.exec(uri);
    if (m === null || m[1] === 'celebrity') {
      return undefined;
    }
    return { kind: m[1] === 'tv' ? 'tv' : 'movie', id: Number(m[2]) };
  }

  /**
   * 该 uri 是否指向**影人**（celebrity）。
   *
   * 为什么必须单独有个判据：奖项名单里两类条目的**补图通道完全不同**，
   * 取图前必须先分拣，否则两个方向都是静默错：
   *  - 影视条目（最佳影片…）→ 典礼自带的「获奖名单」榜单里就有 `pic.large`，**一次请求**换整届；
   *  - 影人条目（最佳男主角…）→ 榜单里**根本没有影人**，唯一来源是逐条打 `/celebrity/{id}`。
   * 不分辨就等于「影人永远无图」（本判据加入前的实际症状），或反过来为影视条目白打几十个往返。
   *
   * ★ 复用 `SUBJECT_URI` 而不是另写一条正则：两份正则迟早漂移，而这里判错的代价是
   *   「拿影视 id 去当影人查」→ 查到别人 / 404，界面看起来完全正常。
   *   与 `parseSubjectUri` 的关系：那个函数是**影视专用**（影人返回 undefined），
   *   本函数是它的补集，两者对同一批 uri 恒不共存。
   */
  static isPersonUri(uri        )          {
    const m = DoubanExtraParser.SUBJECT_URI.exec(uri);
    return m !== null && m[1] === 'celebrity';
  }

  /**
   * 片单项 id 资格：只有纯数字 id 才是「豆列」（`/doulist/{number}` 可查）。
   *
   * `/movie/{id}/collections` 会**混排**两类条目：真实豆列（数字 id）与官方榜单
   * subject_collection（'ECSAIGPFI' 这类字母 slug）。后者不是片单、且进不了
   * `fetchCollection` → 必须剔除，否则用户点进去看到的是一个空合集。
   */
  static isDoulistId(rawId        )          {
    return /^\d+$/.test(rawId);
  }

  /**
   * 榜单 slug 资格：豆瓣官方榜单（subject_collection）的 id 是**字母打头**的串
   * （`ECSAIGPFI` 这类典礼名单、`movie_top250` 这类官方榜）。
   *
   * ★ 与 `isDoulistId` 构成**互斥**的判别式 —— 这是全项目最重要的一对判据：
   *   两条通道（`/doulist/{number}` 与 `/subject_collection/{slug}`）都吃"一个标识符"，
   *   但命名空间完全不通。同一串数字打到榜单端点、或同一串 slug 打到豆列端点，
   *   都是**必然失败**（前者 400/404、后者更糟 —— 数字可能正好命中另一个豆列，静默串片）。
   *   所以任何"这串 id 该走哪条通道"的地方都必须先过这里，不允许用 try-both 兜底猜测。
   */
  static isChartSlug(raw        )          {
    return /^[A-Za-z][A-Za-z0-9_]{2,}$/.test(raw);
  }

  /**
   * 豆瓣「默认占位图」识别：豆瓣对**没有图的条目**会下发一张统一的灰色默认图
   * （`https://asset.doubanio.com/cuphead/movie-static/pics/celebrity-default-large.png`
   *  / `movie-default-large.png` 等，2026-09-16 实测：第48届日本电影学院奖、第89届纽约
   *  影评人协会奖等冷门典礼的海报就是它）。
   *
   * 为什么必须在解析层就挡掉，而不是让 UI 自由渲染：这类地址**能正常下载**（HTTP 200 +
   * image/png），图片组件不会报错，于是界面上出现一张"看起来像海报、其实是豆瓣默认图"的
   * 灰块 —— 用户会以为那就是该典礼的主视觉。归类为"宁缺勿错"：宁走几何占位（标题首字 + 底色），
   * 也不放一张假的真图。
   */
  static isPlaceholderImage(url        )          {
    return url.indexOf('asset.doubanio.com/cuphead/') >= 0;
  }

  /**
   * 榜单条目 → 「影视 id → 封面」映射的一行（⭐ 奖项详情页配图的取数口径）。
   *
   * 背景：豆瓣 `/ceremony/{id}` 的 `results[]` 只有 `{info,title,uri}`，**一个图字段都没有**；
   * 真正的封面在典礼自带的「获奖名单」榜单里 —— `playlists[0].id`（slug）→
   * `/subject_collection/{slug}/items`，每条 item 有 `pic.large`。这条路**一次请求就能把
   * 整届获奖影片的封面拿全**（2026-09-16 实测覆盖 14/14、26/26、5/5），
   * 而"逐条打 /movie/{id}"要几十个往返且会被限流。
   *
   * 三条判据缺一不可，判错都是静默错：
   *  1. `uri` 必须是**影视**条目 —— 影人（celebrity）不进这张表。榜单理论上只放影视，
   *     但真混进来一条影人就会给影人配上一张别的片的海报，且界面看起来完全正常。
   *  2. 封面必须是 http(s) 绝对地址 → 复用 `playlistCover` 的判据（含占位图挡板）。
   *  3. 拿不到合格封面时**返回 undefined 而不是"带空封面的行"**：调用方据此保持
   *     "表里有的才补图"，不会用空值覆盖别处已取到的封面。
   *
   * @param uri       item.uri（`douban://douban.com/movie/1292720`）
   * @param picLarge  item.pic.large（首选，600px 档）
   * @param coverUrl  item.cover_url（兜底，实时热门榜等用这个字段）
   */
  static collectionCoverRow(uri        , picLarge        , coverUrl        )                             {
    const ref = DoubanExtraParser.parseSubjectUri(uri);
    if (ref === undefined) {
      return undefined;
    }
    const raw = picLarge.trim().length > 0 ? picLarge : coverUrl;
    const cover = DoubanExtraParser.playlistCover(raw);
    if (cover.length === 0) {
      return undefined;
    }
    return { kind: ref.kind, id: ref.id, cover: cover };
  }

  /**
   * 合集/片单封面 URL 资格：只放行 http(s) 绝对地址，其余（空串 / 相对路径 / 脏值）
   * 压成空串；豆瓣默认占位图同样压成空串（见 isPlaceholderImage）。
   *
   * 为什么要在这一层卡：`/doulist/{id}` 的 `cover_url` 是**豆瓣自己生成的合并封面**
   * （`nenya.doubanio.com/dae/merged_cover/...`，带 sa_cv/sa_ct 签名），偶发下发空串；
   * 把空串或半截地址透传给图片组件，会让 ImageKnife 为一个必然失败的地址白跑一次
   * 下载 + 落一条失败日志，页面也会闪一下占位块 —— 不如在入口就归一化成「没有封面」，
   * 由 UI 走统一的几何占位（标题首字 + 底色块）。
   */
  static playlistCover(raw        )         {
    const s = raw.trim();
    if (!/^https?:\/\/\S+$/i.test(s)) {
      return '';
    }
    return DoubanExtraParser.isPlaceholderImage(s) ? '' : s;
  }

  /**
   * 类目是否保留：标题非空**且**结果非空。
   * 豆瓣偶发下发空类目（`categories[].results` 为空）→ 渲染出来就是一行只有类目名、
   * 下面什么都没有的孤儿标题。
   */
  static keepCategory(title        , resultCount        )          {
    return title.length > 0 && resultCount > 0;
  }

  /** 分组是否保留：类目被全剔掉时该分组（及其分组标题）整体不渲染 —— 标题与内容同进同出 */
  static keepGroup(categoryCount        )          {
    return categoryCount > 0;
  }

  /**
   * 典礼时间戳 → 只留日期段：'1995-03-27 00:00:00' → '1995-03-27'。
   * 豆瓣的典礼时间恒为 0 点整，时分秒是噪音；短串原样返回（不越界截断）。
   */
  static dateOnly(s        )         {
    return s.length > 10 ? s.substring(0, 10) : s;
  }

  /**
   * 标题数组 → 「/」连接的文案（影人搜索结果行的 knownFor）。
   * 跳过空标题并**向后补足**到 max 个：豆瓣偶发个别作品标题为空，
   * 直接 `slice(0, max)` 会让文案只剩一两个名字甚至出现 'A /  / B' 的空档。
   */
  static joinTitles(titles          , max        )         {
    const picked           = [];
    for (let i = 0; i < titles.length && picked.length < max; i++) {
      if (titles[i].length > 0) {
        picked.push(titles[i]);
      }
    }
    return picked.join(' / ');
  }
}



// ─────────────── tools/fixtures/douban-native/DoubanJson.ts.ref ───────────────
/**
 * 豆瓣 JSON 安全取值 + 实体映射（2026-10-15 自 DoubanSource.ts 拆出）。
 * 为什么独立成文件：DoubanSource 与 SimklEpisodes（豆瓣底座的分集反查配套）都依赖它
 * ——留在 DoubanSource.ts 会让 Simkl 分集链多一层对底座全量的 import 面。
 * 依赖仅限三类：TMDB 模型类型（../model/TmdbModels）、两个零依赖解析器
 * （SeasonNumberParser / DoubanExtraParser），均为叶子模块，不会成环。
 */



/**
 * 豆瓣 JSON 安全取值 + 实体映射。
 * ArkTS 无 any：所有 JSON.parse 结果按 Record<string, Object> 逐层显式取值，
 * 类型不符/缺失一律给安全默认值，绝不让脏数据崩掉页面。
 */
class DoubanJson {
  /* ---------- 取值 ---------- */

  static obj(v                    , key         )                         {
    let cur                     = v;
    if (key !== undefined && cur !== undefined && cur !== null) {
      cur = (v                          )[key];
    }
    return (cur !== undefined && cur !== null && typeof cur === 'object' && !Array.isArray(cur))
      ? cur                           : {};
  }

  static arr(v                    , key         )           {
    let cur                     = v;
    if (key !== undefined && cur !== undefined && cur !== null) {
      cur = (v                          )[key];
    }
    return (cur !== undefined && cur !== null && Array.isArray(cur)) ? cur             : [];
  }

  static str(rec                        , key        )         {
    const v = rec[key];
    return typeof v === 'string' ? v : '';
  }

  static num(rec                        , key        )         {
    const v = rec[key];
    if (typeof v === 'number') {
      return v;
    }
    if (typeof v === 'string') {
      const n = Number(v);
      return isNaN(n) ? 0 : n;
    }
    return 0;
  }

  /** 布尔安全取值（rexxar 的 is_won 是真布尔；兼容字符串 'true'/'1' 与数字 1） */
  static bool(rec                        , key        )          {
    const v = rec[key];
    if (typeof v === 'boolean') {
      return v;
    }
    if (typeof v === 'string') {
      return v === 'true' || v === '1';
    }
    if (typeof v === 'number') {
      return v > 0;
    }
    return false;
  }

  static ratingValue(rec                        )         {
    return DoubanJson.num(DoubanJson.obj(rec, 'rating'), 'value');
  }

  static ratingCount(rec                        )         {
    return DoubanJson.num(DoubanJson.obj(rec, 'rating'), 'count');
  }

  static strArray(rec                        , key        )           {
    const raw = DoubanJson.arr(rec, key);
    const out           = [];
    for (let i = 0; i < raw.length; i++) {
      const v = raw[i];
      if (typeof v === 'string') {
        out.push(v);
      } else if (typeof v === 'object' && v !== null) {
        const name = DoubanJson.str(v                          , 'name');
        if (name.length > 0) {
          out.push(name);
        }
      }
    }
    return out;
  }

  /**
   * 图床地址高清化（2026-09-15 逐形态实测，见 tools/ 无需探针——curl 直接验证）：
   * - frodo 搜索 cover_url 带 qiniu imageView2 压缩参数 `w/9999/h/120` → 高度被强压到
   *   120px（这就是「搜索结果图特别糊」的原因）；实测只改 imageView2 参数不影响
   *   qnmob3-sign 的签名（B 组 348KB 放行）→ /h/N 统一抬到 /h/9999；
   * - j 通道 search_subjects / 旧端点给 `s_ratio_poster`（≈140px 缩略图）→
   *   换成 `m_ratio_poster`（≈600px，与详情 pic.large 同档，列表体积可控）。
   * 影人头像（/view/celebrity/）无更小变体可升，原样返回。
   */
  static hq(url        )         {
    if (url.length === 0) {
      return url;
    }
    let out = url;
    if (out.indexOf('imageView2') >= 0) {
      out = out.replace(/\/h\/\d+/, '/h/9999');
    }
    if (out.indexOf('s_ratio_poster') >= 0) {
      out = out.replace('s_ratio_poster', 'm_ratio_poster');
    }
    return out;
  }

  /** 封面地址：兼容 cover:{url}（gaia/榜单）与 cover_url（搜索/实时热门）两种形态 */
  static coverUrl(rec                        )         {
    const fromObj = DoubanJson.str(DoubanJson.obj(rec, 'cover'), 'url');
    const raw = fromObj.length > 0 ? fromObj : DoubanJson.str(rec, 'cover_url');
    return DoubanJson.hq(raw);
  }

  /**
   * 大图节点取值（pic / cover_img / avatar 等）。三种形态全覆盖（2026-09-15 实测）：
   * - frodo 新形态：字段直接是 URL 字符串（avatar/pic 的 large、normal 均为 string，
   *   旧实现只认 {large:{url}} → 演员头像与详情 banner 全部取空，这就是空白根因）；
   * - 旧嵌套形态：{large:{url}, normal:{url}}（rexxar /photos 等仍在用）；
   * - 平铺形态：{url}。
   */
  static largeUrl(rec                        , key        )         {
    const rawField = rec[key];
    if (typeof rawField === 'string' && rawField.length > 0) {
      return DoubanJson.hq(rawField); // 字段本身即 URL（frodo 新形态）
    }
    const node = DoubanJson.obj(rec, key);
    const large = node['large'];
    if (typeof large === 'string' && large.length > 0) {
      return DoubanJson.hq(large); // {large: "url"}
    }
    if (typeof large === 'object' && large !== null) {
      const u = DoubanJson.str(large                          , 'url');
      if (u.length > 0) {
        return DoubanJson.hq(u); // {large:{url}}
      }
    }
    return DoubanJson.hq(DoubanJson.str(node, 'url')); // {url}
  }

  static personCover(rec                        )         {
    const fromImg = DoubanJson.largeUrl(rec, 'cover_img');
    if (fromImg.length > 0) {
      return fromImg;
    }
    return DoubanJson.largeUrl(rec, 'cover');
  }

  /**
   * 影人头像的**列表档**地址（取档顺序：`cover.normal` → `cover_img.url` → `personCover` 的 large）。
   *
   * 为什么要专门取小档（2026-09-30 实测 88 个真实影人）：
   *  - `cover` 恒有 `normal`/`large` 两个子节点（88/88），而 `normal` 就是接口自带的中档
   *    （`/view/personage/m/public/…`），普遍比 large 小 1~5 倍（同一个 file 178KB → 37KB；
   *    老式 `/view/celebrity/` 路径两档同图，取 normal 无损失）；
   *  - 奖项名单里的缩略图只有 46×66：按 large 解码一张是 w×h×4B ≈ 1.5MB，一届十几个影人
   *    就是十几 MB 白吃 —— 与 `ImageHosts.doubanPhotoTier` 同一条理由；差别在于影人头像的路径是
   *    `/view/celebrity|personage/` 而不是 `/view/photo/`，改档正则覆盖不到，
   *    故直接取接口自带档位地址，**不去猜档位名**（猜错就是静默 404，图整块消失）。
   */
  static personThumb(rec                        )         {
    const fromCover = DoubanJson.largeUrl(DoubanJson.obj(rec, 'cover'), 'normal');
    if (fromCover.length > 0) {
      return fromCover;
    }
    const fromImg = DoubanJson.largeUrl(rec, 'cover_img');
    if (fromImg.length > 0) {
      return fromImg;
    }
    return DoubanJson.largeUrl(rec, 'cover');
  }

  /* ---------- 实体映射 ---------- */

  /**
   * 详情页封面：详情的 pic.large 是 m_ratio_poster（≈600px，2026-09-15 实测），
   * 挂全宽 banner 偏糊 → 详情专升 /photo/large/ 原图档（同路径免签名，实测 200，
   * 肖申克 ≈758KB，单页只此一张可承受）；无 pic 时退回 cover/cover_url。
   */
  static detailCover(rec                        )         {
    const raw = DoubanJson.largeUrl(rec, 'pic') || DoubanJson.coverUrl(rec);
    return raw.replace('/m_ratio_poster/', '/large/');
  }

  /** 榜单条目 → 通用影视条目 */
  static mapSubjects(items          )              {
    const out              = [];
    for (let i = 0; i < items.length; i++) {
      const m = DoubanJson.mapSubject(DoubanJson.obj(items[i]), undefined);
      if (m !== undefined) {
        out.push(m);
      }
    }
    return out;
  }

  /** /j/search_subjects 精简条目（id/title/rate/cover 全是字符串，无年份无简介）→ TmdbMovie */
  static mapJSubject(s                        , mediaType           )                        {
    const rawId = DoubanJson.str(s, 'id');
    if (rawId.length === 0) {
      return undefined;
    }
    const title = DoubanJson.str(s, 'title');
    const cover = DoubanJson.hq(DoubanJson.str(s, 'cover'));
    return {
      id: Number(rawId), source: 'douban',
      title: title, originalTitle: title,
      overview: '', posterPath: cover, backdropPath: cover,
      voteAverage: DoubanJson.num(s, 'rate'),
      releaseDate: '', mediaType: mediaType, voteCount: 0
    };
  }

  /**
   * rexxar recommend 条目 → TmdbMovie（discover 主路专用，2026-09-18）。
   * 条目字段与 j 通道完全不同：封面在 pic{large,normal}（largeUrl 三形态兼容）、
   * 评分在 rating{value,count}、年份在 year；card_subtitle 是「年份/地区/类型/导演/主演」
   * 元信息行而非简介 → overview 留空（与 mapJSubject 同口径，详情页点击后另取详情）。
   * 调用方须先按 card==='subject' 过滤掉榜单卡/图文卡。
   */
  static mapRecommendSubject(s                        , mediaType           )                        {
    const rawId = DoubanJson.str(s, 'id');
    if (rawId.length === 0) {
      return undefined;
    }
    const title = DoubanJson.str(s, 'title');
    const poster = DoubanJson.largeUrl(s, 'pic');
    return {
      id: Number(rawId), source: 'douban',
      title: title, originalTitle: title,
      overview: '', posterPath: poster, backdropPath: poster,
      voteAverage: DoubanJson.ratingValue(s),
      releaseDate: DoubanJson.str(s, 'year'),
      mediaType: mediaType, voteCount: DoubanJson.ratingCount(s)
    };
  }

  /** 单条豆瓣 subject → TmdbMovie；id 缺失返回 undefined */
  static mapSubject(s                        , mediaType            )                        {
    const rawId = DoubanJson.str(s, 'id');
    if (rawId.length === 0) {
      return undefined;
    }
    const subtype = DoubanJson.str(s, 'subtype');
    const mt            = mediaType ?? (subtype === 'tv' ? 'tv' : 'movie');
    const poster = DoubanJson.coverUrl(s);
    const title = DoubanJson.str(s, 'title');
    return {
      id: Number(rawId), source: 'douban',
      title: title,
      originalTitle: DoubanJson.str(s, 'original_title') || title,
      overview: DoubanJson.str(s, 'description'),
      posterPath: poster,
      backdropPath: poster,
      voteAverage: DoubanJson.ratingValue(s),
      releaseDate: DoubanJson.str(s, 'year'),
      mediaType: mt,
      voteCount: DoubanJson.ratingCount(s)
    };
  }

  /** 详情 → TmdbTvDetail（含合成单季：豆瓣多季是独立 subject，详情只有总集数） */
  static mapDetail(d                        )               {
    const rawId = DoubanJson.str(d, 'id');
    const subtype = DoubanJson.str(d, 'subtype');
    const isTv = subtype === 'tv';
    const poster = DoubanJson.detailCover(d);
    const title = DoubanJson.str(d, 'title');
    const intro = DoubanJson.str(d, 'intro');
    const genres              = [];
    const genreNames = DoubanJson.strArray(d, 'genres');
    for (let i = 0; i < genreNames.length; i++) {
      genres.push({ id: i + 1, name: genreNames[i] });
    }
    const seasons               = [];
    if (isTv) {
      const epCount = DoubanJson.num(d, 'episodes_count');
      // 豆瓣每季是独立 subject，季号只在标题里（'权力的游戏 第八季'）→ 交给 SeasonNumberParser
      // （中文数字是常态；早先只认 /第(\d+)季/ 导致所有季都被记成第 1 季，详见该文件注释）
      const sn = SeasonNumberParser.parse(title);
      const split = SeasonNumberParser.split(title);
      seasons.push({
        seasonNumber: sn, episodeCount: epCount, name: title, posterPath: poster, overview: '',
        // ★ scopeId = 本条 subject 自己的 id：豆瓣一条目 = 一季，切季必须换 id
        scopeId: Number(rawId),
        // ★ baseTitle = 去掉季后缀的基础名：上层「影视名称」直接用它，不必自己写正则
        baseTitle: split.baseTitle
      });
    }
    return {
      id: Number(rawId), source: 'douban',
      title: title,
      originalTitle: DoubanJson.str(d, 'original_title') || title,
      overview: intro,
      posterPath: poster,
      backdropPath: poster,
      voteAverage: DoubanJson.ratingValue(d),
      releaseDate: DoubanJson.str(d, 'year'),
      mediaType: (isTv ? 'tv' : 'movie')             ,
      seasons: seasons,
      genres: genres,
      tagline: '',
      status: '',
      episodeRunTime: []
    };
  }

  /* ---------- 影人作品 / 相关合集 / 颁奖典礼（2026-09-16 新增能力） ---------- */

  /**
   * 影人作品 → 搜索页「知名作品」条目。
   *
   * `/celebrity/{id}/works` 的 `works[i].work` 与「榜单条目」同构（title/year/subtype/rating/
   * cover_url/pic），所以封面沿用 detailCover（升到 large 原图档）——作品 banner 高 140、
   * 铺满整个右区，用 m_ratio_poster 会明显发糊。
   * id 或标题缺失的条目整条剔除（脏数据不猜）。
   */
  static mapPersonWorks(works          )                 {
    const out                 = [];
    for (let i = 0; i < works.length; i++) {
      const work = DoubanJson.obj(DoubanJson.obj(works[i]), 'work');
      const rawId = DoubanJson.str(work, 'id');
      const title = DoubanJson.str(work, 'title');
      if (rawId.length === 0 || title.length === 0) {
        continue;
      }
      const cover = DoubanJson.detailCover(work);
      out.push({
        id: Number(rawId), source: 'douban', title: title,
        mediaType: (DoubanJson.str(work, 'subtype') === 'tv' ? 'tv' : 'movie')             ,
        posterPath: cover, backdropPath: cover,
        genre: ''
      });
    }
    return out;
  }

  /**
   * `/movie/{id}/collections` 的 items → 相关合集。
   * 只认形如 `items[i].doulist.{id,title,owner.name}` + `items[i].time` 的形态；
   * id 非纯数字（榜单型 subject_collection 是 'ECSAIGPFI' 这类字母串，**不是豆列**）整条剔除
   * —— 它进不了 `fetchCollection`（那边只吃 /doulist/{number}）。
   *
   * cover / itemCount 这里给的是占位默认值，由 fillPlaylistCovers 逐条补真值
   * （列表端点不下发这两个字段，见 TmdbPlaylist 注释）。
   */
  static mapPlaylists(items          )                 {
    const out                 = [];
    for (let i = 0; i < items.length; i++) {
      const it = DoubanJson.obj(items[i]);
      const dl = DoubanJson.obj(it, 'doulist');
      const rawId = DoubanJson.str(dl, 'id');
      const name = DoubanJson.str(dl, 'title');
      // id 资格判定在 DoubanExtraParser.isDoulistId（榜单型字母 slug 不是豆列，整条剔除）
      if (rawId.length === 0 || name.length === 0 || !DoubanExtraParser.isDoulistId(rawId)) {
        continue;
      }
      out.push({
        id: Number(rawId), source: 'douban', name: name,
        ownerName: DoubanJson.str(DoubanJson.obj(dl, 'owner'), 'name'),
        updateTime: DoubanJson.str(it, 'time'),
        cover: '', itemCount: 0
      });
    }
    return out;
  }

  /**
   * 典礼 prizes[] 里所有**影人 id**（去重，按首次出现顺序）—— 影人头像补取的任务清单。
   *
   * 判据只有一条，且**复用渲染时的同一套解析**（`parseAwardUri` + kind==='person'）：
   * 这里多收一个 id 就是白打一个往返；少收一个就是那个影人永远无图；而用另一套正则去分拣，
   * 迟早与渲染逻辑漂移成「补了图的行没渲染 / 渲染了的行没补图」这种半失败。
   *
   * ★ 标题为空的条目在此同样被丢弃 —— 这与 `mapAwardResults` 的剔除条件完全一致
   *   （没有标题的行渲染出来只是个空壳），所以不会"补了图却看不到"。
   */
  static collectAwardPersonIds(prizes          )           {
    const out           = [];
    const seen              = new Set();
    for (let i = 0; i < prizes.length; i++) {
      const cats           = DoubanJson.arr(DoubanJson.obj(prizes[i]), 'categories');
      for (let j = 0; j < cats.length; j++) {
        const results           = DoubanJson.arr(DoubanJson.obj(cats[j]), 'results');
        for (let k = 0; k < results.length; k++) {
          const r                         = DoubanJson.obj(results[k]);
          const parsed = DoubanExtraParser.parseAwardUri(
            DoubanJson.str(r, 'uri'), DoubanJson.str(r, 'title'), '');
          if (parsed === undefined || parsed.kind !== 'person' || seen.has(parsed.id)) {
            continue;
          }
          seen.add(parsed.id);
          out.push(parsed.id);
        }
      }
    }
    return out;
  }

  /**
   * 颁奖典礼详情（`/ceremony/{id}`）→ TmdbAwardCeremonyDetail。
   * @param fallbackId 顶层 id 缺失时用请求时的 id 兜底（页面路由/缓存键都靠它）
   * @param covers     影视 id → 封面 URL（由 fetchCeremonyCovers 从典礼自带榜单取；
   *                   传空 Map 即"这届拿不到图"，名单照常渲染）
   * @param personCovers 影人 id → 头像 URL（由 fetchCeremonyPersonCovers 逐条取；
   *                     传空 Map 即"影人无图"，页面走几何占位）
   */
  static mapCeremony(d                        , fallbackId        ,
    covers                     , personCovers                     )                          {
    const id = DoubanJson.num(d, 'id');
    return {
      id: id > 0 ? id : fallbackId,
      title: DoubanJson.str(d, 'title'),
      number: DoubanJson.num(d, 'number'),
      year: DoubanJson.num(d, 'year'),
      location: DoubanJson.str(d, 'location'),
      startTime: DoubanJson.str(d, 'start_time'),
      endTime: DoubanJson.str(d, 'end_time'),
      posterPath: DoubanJson.ceremonyPoster(d),
      prizeGroups: DoubanJson.mapPrizeGroups(DoubanJson.arr(d, 'prizes'), covers, personCovers),
      siblings: DoubanJson.mapCeremonies(DoubanJson.arr(d, 'ceremonies'))
    };
  }

  /**
   * 典礼海报（`pic.large`，600px 档）。
   * ⚠️ 必须走 `playlistCover` 而不是只取 `largeUrl`：豆瓣对**没有海报的典礼**下发的是
   *   统一默认占位图（`asset.doubanio.com/cuphead/…/default-large.png`，实测第48届
   *   日本电影学院奖、第89届纽约影评人协会奖），它能正常下载、界面不报错 ——
   *   放行就等于给用户看一张"假海报"。宁缺勿错：归一化成空串，页面走几何占位。
   */
  static ceremonyPoster(rec                        )         {
    return DoubanExtraParser.playlistCover(DoubanJson.largeUrl(rec, 'pic'));
  }

  /** `ceremonies[]` / 发现页种子 → 典礼简表（海报 + 标题 + 届数/年份） */
  static mapCeremonyBrief(d                        , fallbackId        ,
    fallbackName        )                         {
    const id = DoubanJson.num(d, 'id');
    const title = DoubanJson.str(d, 'title');
    return {
      id: id > 0 ? id : fallbackId,
      title: title.length > 0 ? title : fallbackName,
      year: DoubanJson.num(d, 'year'),
      number: DoubanJson.num(d, 'number'),
      posterPath: DoubanJson.ceremonyPoster(d),
      source: 'douban'
    };
  }

  /**
   * prizes[] → 分组（主竞赛组 title 为空串，页面据此决定要不要渲染分组标题）
   * @param covers / @param personCovers 两张互不相通的封面表（影视 / 影人），见 mapAwardResults
   */
  static mapPrizeGroups(prizes          , covers                     ,
    personCovers                     )                        {
    const out                        = [];
    for (let i = 0; i < prizes.length; i++) {
      const g = DoubanJson.obj(prizes[i]);
      const cats = DoubanJson.arr(g, 'categories');
      const mapped                      = [];
      for (let j = 0; j < cats.length; j++) {
        const c = DoubanJson.obj(cats[j]);
        const title = DoubanJson.str(c, 'title');
        const results = DoubanJson.mapAwardResults(DoubanJson.arr(c, 'results'), covers, personCovers);
        // 空类目剔除规则见 DoubanExtraParser.keepCategory（渲染出来会是一行孤儿标题）
        if (!DoubanExtraParser.keepCategory(title, results.length)) {
          continue;
        }
        mapped.push({ title: title, results: results });
      }
      if (!DoubanExtraParser.keepGroup(mapped.length)) {
        continue;
      }
      out.push({ title: DoubanJson.str(g, 'title'), categories: mapped });
    }
    return out;
  }

  /** categories[].results[] → 结果项；uri 不可解析的整条剔除（绝不猜类型） */
  static mapAwardResults(list          , covers                     ,
    personCovers                     )                    {
    const out                    = [];
    for (let i = 0; i < list.length; i++) {
      const r = DoubanJson.obj(list[i]);
      const item = DoubanJson.awardResultOf(
        DoubanJson.str(r, 'uri'), DoubanJson.str(r, 'title'), DoubanJson.str(r, 'info'),
        covers, personCovers);
      if (item !== undefined) {
        out.push(item);
      }
    }
    return out;
  }

  /**
   * 典礼结果项的 uri → 可导航条目。
   *
   * 规则全在 `DoubanExtraParser.parseAwardUri`（零依赖纯函数 → tools/douban_extra_test.mjs
   * 直接跑真身）：类型白名单 / id 纯数字 / 剥离影人 uri 的 `?subject_id=` query。
   * 这里只做「本地镜像 → TmdbAwardResult」的字段级复制 + 补封面。
   *
   * ★ 封面按 kind **二选一取表**（2026-09-30）：影视 id 查 `covers`（典礼榜单拿到的片子海报）、
   *   影人 id 查 `personCovers`（逐条 `/celebrity/{id}` 取到的头像）。两张表都是**裸 id 键**，
   *   而豆瓣的 subject id 与影人 id 是两套毫无关系的号段 —— 一旦写成"先查这张查不到再查那张"，
   *   就会出现「某位影人配着另一部片的海报」这种界面看起来完全正常的错图。故必须是排他选择，
   *   任何一张表里没有就老老实实给空串（页面走几何占位，"宁缺勿错"）。
   */
  static awardResultOf(uri        , title        , info        ,
    covers                     , personCovers                     )                              {
    const r = DoubanExtraParser.parseAwardUri(uri, title, info);
    if (r === undefined) {
      return undefined;
    }
    const cover         = r.kind === 'person'
      ? (personCovers.get(`${r.id}`) ?? '')
      : (covers.get(`${r.id}`) ?? '');
    return { id: r.id, source: 'douban', title: r.title, info: r.info, kind: r.kind, cover: cover };
  }

  /** ceremonies[]（同奖项其它届次）→ 横条用的简表；id/标题缺失整条剔除 */
  static mapCeremonies(list          )                           {
    const out                           = [];
    for (let i = 0; i < list.length; i++) {
      const c = DoubanJson.obj(list[i]);
      const id = DoubanJson.num(c, 'id');
      const title = DoubanJson.str(c, 'title');
      if (id <= 0 || title.length === 0) {
        continue;
      }
      out.push(DoubanJson.mapCeremonyBrief(c, id, title));
    }
    return out;
  }

  /**
   * 官方榜单条目（`/subject_collection/{slug}/items`）→ TmdbMovie。
   *
   * 与豆列条目（fetchDoulistItems）的字段差异：榜单给 `uri` + `pic`，豆列给
   * `type` + `target_id` + `cover_url`；共同的只有 title / rating / card_subtitle。
   * 这里一律**以 uri 为准**取 id 与类型（uri 是唯一在两个端点里同名同义的字段，
   * 跟着它走最不容易漂），uri 解析不出影视条目的整条剔除（榜单纯净，但宁缺勿错）。
   */
  static mapChartItems(items          )              {
    const out              = [];
    for (let i = 0; i < items.length; i++) {
      const it = DoubanJson.obj(items[i]);
      const ref = DoubanExtraParser.parseSubjectUri(DoubanJson.str(it, 'uri'));
      if (ref === undefined) {
        continue;
      }
      const title = DoubanJson.str(it, 'title');
      if (title.length === 0) {
        continue;
      }
      const cover = DoubanJson.hq(DoubanJson.largeUrl(it, 'pic'));
      out.push({
        id: ref.id, source: 'douban',
        title: title,
        originalTitle: title,
        overview: DoubanJson.str(it, 'description'),
        posterPath: cover, backdropPath: cover,
        voteAverage: DoubanJson.ratingValue(it),
        releaseDate: '',
        mediaType: ref.kind             ,
        voteCount: DoubanJson.ratingCount(it)
      });
    }
    return out;
  }
}



// ─────────────── tools/fixtures/douban-native/PersonInfoParser.ts.ref ───────────────
/**
 * 豆瓣影人基本信息解析（纯函数，零依赖 → Node 可直接 import 真身跑离线测试）。
 *
 * 为什么单独成文件：frodo 影人详情把「职业 + 代表作」塞进一段自由文本 `extra.short_info`
 * （'演员 编剧 导演 / 蜘蛛侠：英雄归来 闪电侠 龙与地下城：侠盗荣耀'），其余信息放在
 * `extra.info` 的键值对里；而 `info` 的**元素形态**是历史变过的：
 *   - 旧形态：`[{"value":"出生日期"},{"value":"1985年7月20日"}]`
 *   - 现形态：`["出生日期","1985年7月20日"]`（2026-09-15 实测）
 * 按错形态解析不会报错，只会**静默全空** —— 真机现象就是豆瓣底座下影人页
 * 「出生 / 出生地 / 性别」整段消失，而顶上那个胶囊里塞着「职业 + 代表作」两大串文字。
 *
 * 拆成零依赖模块后，tools/person_info_test.mjs 能直接 import 本文件真身跑断言
 * （镜像实现会漂移，所以不写第二份）。
 *
 * 实测样本：`python tools/douban_api_probe.py celebrity <id>`（frodo 通道）。
 */

/** 解析结果 → TmdbPersonDetail 的字段语义（各底座中立） */
                            
                                         
                   
                                                    
                       
                                             
                 
                                            
                        
     
                                                    
                                             
     
                       
                                       
                        
                           
                   
                             
                 
 

class PersonInfoParser {
  /**
   * extra.info（键值对数组）+ extra.short_info → 归一化影人信息。
   * 任何缺字段/脏数据都退化成空值，绝不让页面因外部数据崩掉。
   */
  static parse(info          , shortInfo        )                   {
    const out                   = {
      birthday: '', placeOfBirth: '', gender: 0, professions: [],
      knownForText: '', alsoKnownAs: [], family: [], imdbId: ''
    };

    // short_info = '职业(空格分隔) / 代表作(空格分隔的片名串)'
    const seg           = shortInfo.split('/');
    if (seg.length > 0) {
      out.professions = PersonInfoParser.splitWords(seg[0]);
    }
    if (seg.length > 1) {
      // 片名自身可能含 '/'，故把 '/' 之后的全部拼回，避免丢片名
      const rest           = [];
      for (let i = 1; i < seg.length; i++) {
        const t         = seg[i].trim();
        if (t.length > 0) {
          rest.push(t);
        }
      }
      out.knownForText = rest.join(' / ');
    }

    for (let i = 0; i < info.length; i++) {
      const kv           = PersonInfoParser.kvOf(info[i]);
      const k         = kv[0];
      const v         = kv[1];
      if (k.length === 0 || v.length === 0) {
        continue;
      }
      if (k === '出生日期') {
        out.birthday = PersonInfoParser.normDate(v);
      } else if (k === '出生地') {
        out.placeOfBirth = PersonInfoParser.normPlace(v);
      } else if (k === '性别') {
        out.gender = PersonInfoParser.genderOf(v);
      } else if (k === '更多中文名' || k === '更多外文名') {
        const more           = PersonInfoParser.splitList(v);
        for (let j = 0; j < more.length; j++) {
          out.alsoKnownAs.push(more[j]);
        }
      } else if (k === '家庭成员') {
        out.family = PersonInfoParser.splitList(v);
      } else if (k === 'IMDb编号') {
        out.imdbId = v.trim();
      }
    }
    return out;
  }

  /**
   * 一对键值 → ['键','值']。
   * ★ 两种形态都吃：`["出生日期","1985年7月20日"]`（现）与
   *   `[{"value":"出生日期"},{"value":"1985年7月20日"}]`（旧）。只认一种就是静默全空。
   */
  static kvOf(pair        )           {
    const a           = Array.isArray(pair) ? pair             : [];
    if (a.length < 2) {
      return ['', ''];
    }
    return [PersonInfoParser.textOf(a[0]), PersonInfoParser.textOf(a[1])];
  }

  /** 单个 JSON 值 → 文本：字符串直接用，对象取 .value（旧形态），其余给空串 */
          static textOf(v                    )         {
    if (typeof v === 'string') {
      return v.trim();
    }
    if (typeof v === 'object' && v !== null) {
      const rec                         = v                          ;
      const val                     = rec['value'];
      return typeof val === 'string' ? val.trim() : '';
    }
    return '';
  }

  /** '女' → 1 / '男' → 2 / 其它 → 0（与 TMDB gender 对齐） */
  static genderOf(raw        )         {
    if (raw.indexOf('女') >= 0) {
      return 1;
    }
    if (raw.indexOf('男') >= 0) {
      return 2;
    }
    return 0;
  }

  /**
   * 日期归一化到 yyyy-MM-dd（页面与 TMDB 底座显示一致）。认得出的形态：
   * '1985年7月20日' / '1985年7月' / '1985年' / '1985-7-20' / '1985/07/20' / '1985.7.20'。
   * 认不出（'不详' 等）原样返回 —— 别把可读文案替换成空串。
   */
  static normDate(raw        )         {
    const s         = raw.trim();
    let m                         = /^(\d{4})年(\d{1,2})月(\d{1,2})日?$/.exec(s);
    if (m !== null) {
      return `${m[1]}-${PersonInfoParser.pad2(m[2])}-${PersonInfoParser.pad2(m[3])}`;
    }
    m = /^(\d{4})年(\d{1,2})月$/.exec(s);
    if (m !== null) {
      return `${m[1]}-${PersonInfoParser.pad2(m[2])}`;
    }
    m = /^(\d{4})年$/.exec(s);
    if (m !== null) {
      return m[1];
    }
    // 已经是 ISO / 斜杠 / 点分形态：只补齐月日的两位
    m = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/.exec(s);
    if (m !== null) {
      return `${m[1]}-${PersonInfoParser.pad2(m[2])}-${PersonInfoParser.pad2(m[3])}`;
    }
    return s;
  }

  /** '美国,伊利诺伊州,威灵' → '美国, 伊利诺伊州, 威灵'（全角逗号一并处理，空段丢弃） */
  static normPlace(raw        )         {
    const parts           = raw.replace(/，/g, ',').split(',');
    const out           = [];
    for (let i = 0; i < parts.length; i++) {
      const t         = parts[i].trim();
      if (t.length > 0) {
        out.push(t);
      }
    }
    return out.join(', ');
  }

  /** 豆瓣多值字段按 ' / ' 拆（别名 / 家庭成员）：'A(本名) / B(昵称)' → ['A(本名)','B(昵称)'] */
  static splitList(raw        )           {
    const parts           = raw.split('/');
    const out           = [];
    for (let i = 0; i < parts.length; i++) {
      const t         = parts[i].trim();
      if (t.length > 0) {
        out.push(t);
      }
    }
    return out;
  }

  /** 职业串按空白拆：'演员 配音 导演' → ['演员','配音','导演']（职业词不含空格，安全） */
  static splitWords(raw        )           {
    const parts           = raw.trim().split(/\s+/);
    const out           = [];
    for (let i = 0; i < parts.length; i++) {
      const t         = parts[i].trim();
      if (t.length > 0) {
        out.push(t);
      }
    }
    return out;
  }

          static pad2(n        )         {
    return n.length >= 2 ? n : `0${n}`;
  }
}



// ─────────────── tools/fixtures/douban-native/DoubanRoleParser.ts.ref ───────────────
/**
 * 豆瓣影人作品「职务串」解析（纯函数，零依赖 → 可在 Node 里直接跑真实源码做离线测试）。
 *
 * 为什么单独成文件：这是「外部数据契约」与「代码假设」交界处 —— 豆瓣下发的是自由文本
 * （'演员 (饰 刘培强)' / '演员 - 自己' / '制片人 - 出品人' / '其它 - 鸣谢'），
 * 一旦按字面全等去匹配就是**静默错**（编译通过、界面照渲染，只是全错）。
 * 拆成零依赖模块后 tools/douban_role_test.mjs 能直接 import 本文件真身跑断言，
 * 不需要另写一份镜像实现（镜像会漂移）。
 *
 * 实测样本可用 tools/douban_api_probe.py 的 works 段随时重取。
 */

/** 解析结果 → TmdbPersonCredit 的字段语义 */
                      
                                
                  
                                          
                    
                   
              
                                                                    
                     
 

class DoubanRoleParser {
  /**
   * roles 串数组 → 归一化的出演/职务信息。
   *
   * ★ 必须按「包含」判断主职，**不能**用 roles.indexOf('演员') 这类数组全等查找：
   *   真实串几乎都带后缀（'演员 (饰 X)'、'演员 - 自己'），全等匹配恒不命中 →
   *   所有出演作品被标成幕后（页面的 isCast 分支、出演/幕后着色、出演优先排序会一起错）。
   */
  static parse(roles          )             {
    const out             = { isCast: false, character: '', job: '', department: '' };
    for (let i = 0; i < roles.length; i++) {
      const raw = roles[i];
      if (raw.trim().length === 0) {
        continue; // 脏数据里的空串职务：跳过，否则会得到 department='Crew' + job='' → 页面显示英文「Crew」
      }
      const main         = DoubanRoleParser.roleMain(raw);
      // 配音按出演计入（页面统一渲染成「饰 X / 出演」，与 TMDB cast 语义一致）
      if (main.indexOf('演员') >= 0 || main.indexOf('配音') >= 0) {
        out.isCast = true;
        if (out.character.length === 0) {
          out.character = DoubanRoleParser.roleCharacter(raw);
        }
        continue;
      }
      if (out.department.length === 0) {
        out.department = DoubanRoleParser.departmentOf(main);
        out.job = DoubanRoleParser.jobOf(main, raw);
      }
    }
    if (out.isCast) {
      out.department = 'Acting';
    }
    return out;
  }

  /** 主职：'制片人 - 出品人' → '制片人'；无细分段则整串 */
  static roleMain(raw        )         {
    const i         = raw.indexOf(' - ');
    return (i > 0 ? raw.substring(0, i) : raw).trim();
  }

  /** 细职：'制片人 - 出品人' → '出品人'；无细分段回空串 */
  static roleSub(raw        )         {
    const i         = raw.indexOf(' - ');
    return i > 0 ? raw.substring(i + 3).trim() : '';
  }

  /**
   * '演员 (饰 刘培强)' → '刘培强'；'演员 (饰 刘启(户口))' → '刘启(户口)'；
   * '演员 - 自己' / '演员' → 空串（页面显示「出演」）。
   *
   * 括号剥法：取「饰」之后到**末尾**，再去掉最外层那一个 ')' —— 不能正则截到第一个 ')'，
   * 否则角色名自带括号时会被截断（'刘启(户口))' → '刘启(户口'）。
   */
  static roleCharacter(raw        )         {
    const i         = raw.indexOf('饰');
    if (i < 0) {
      return '';
    }
    let rest         = raw.substring(i + 1).trim();
    if (rest.length > 0 && rest.charAt(rest.length - 1) === ')') {
      rest = rest.substring(0, rest.length - 1).trim();
    }
    return rest;
  }

  /** 中文主职 → TMDB department（页面据此显示「导演/编剧/制片」；未知一律 Crew 走 job 文案） */
  static departmentOf(main        )         {
    if (main.indexOf('导演') >= 0) {
      return 'Directing';
    }
    if (main.indexOf('编剧') >= 0 || main.indexOf('原作') >= 0) {
      return 'Writing';
    }
    if (main.indexOf('制片') >= 0 || main.indexOf('出品') >= 0) {
      return 'Production';
    }
    return 'Crew';
  }

  /** 职务文案：'制片人 - 出品人' → '出品人'；'导演' → '导演'；'其它 - 鸣谢' → 保留整串（别丢语义） */
  static jobOf(main        , raw        )         {
    if (main.indexOf('其它') >= 0 || main.indexOf('其他') >= 0) {
      return raw;
    }
    const sub         = DoubanRoleParser.roleSub(raw);
    return sub.length > 0 ? sub : main;
  }
}



// ─────────────── tools/fixtures/douban-native/SourceTitleMatch.ts.ref ───────────────
/**
 * 标题匹配打分（纯函数，零依赖 → 可在 Node 里跑真实源码）。
 *
 * 用途：把两个「同一作品的不同写法」判成同一条（历史上曾服务 360/TVmaze 标题检索，
 * 2026-11-15 起它们已删除；现役消费点=豆瓣分集合成的跨命名空间自检，见
 * DoubanSource.getSeasonEpisodes）。标题匹配是"猜"，猜错不报错、只会**串数据**：
 * - 猜错季：豆瓣有「庆余年 第三季」而源端只有基础剧名「庆余年」（=第一季 46 集）
 *   → 前缀规则给 70 分，于是"第三季"拿到了第一季的集列表。
 * - 猜错版本：「庆余年第一季 特别版」是 25 集剪辑版，而正片 46 集 → 拿到它就只能选到第 25 集。
 * 所以除打分外还有两道**守卫**（见 score 注释），宁可不命中也不要错数据。
 */

class SourceTitleMatch {
  /**
   * 归一化：把「同一季的不同写法」折叠成同一串，让比对能跨写法命中。
   *
   * 处理两类差异（2026-09-19 扩写，起因 = 切季串片排查）：
   * 1. **空格**：'权力的游戏 第八季' ↔ '权力的游戏第八季'；
   * 2. **季号的两种写法**：'第2季' ↔ '第二季'（阿拉伯↔中文），以及
   *    **尾随数字** '无心法师2' ↔ '无心法师 第二季'。
   *
   * ★ 为什么必须处理第 2 类：豆瓣的季标题既可能写「无心法师2」（实测）也可能写
   *   「权力的游戏 第八季」，外部源又是第三种写法。旧 norm 只把
   *   「第N季」转中文，于是
   *     norm('无心法师2') = '无心法师2'，norm('无心法师 第2季') = '无心法师第二季'
   *   两者不相等也非子串 → score=0 → **明明是同一条目却被判定"不同源"**。
   *   这正是修季号链路时必须一并补上的洞（否则纠正后的自检会把正确数据挡掉）。
   *
   * 尾随数字只认 **1~2 位且 ≥2**（与 SeasonNumberParser.explicit 同一口径）：
   * 四位是年份（'唐探1900'）不能当季号；结尾的 1 通常是片名的一部分而非季号。
   */
  static norm(s        )         {
    const t         = (s ?? '').replace(/\s+/g, '');
    // 先把显式「第N季 / 第X季」统一成「第<中文>季」（含「第 2 季」这种带空格的，空格已在上一步去掉）
    const unified         = t.replace(/第(?:(\d+)|([零一二三四五六七八九十两]+))季/g,
      (_m, ar        , cn        ) => {
        if (ar !== undefined && ar !== null && ar.length > 0) {
          return `第${SourceTitleMatch.cnNum(ar)}季`;
        }
        return `第${cn}季`;
      });
    // 再把「尾随数字」写法折叠成「第<中文>季」：'无心法师2' → '无心法师第二季'
    const tail = /(\d+)$/.exec(unified);
    if (tail !== null && tail[1].length <= 2) {
      const n = Number(tail[1]);
      if (n >= 2 && n <= 10) {
        return `${unified.substring(0, unified.length - tail[1].length)}第${SourceTitleMatch.cnNum(tail[1])}季`;
      }
    }
    return unified;
  }

  /** 1~10 的阿拉伯→中文（中文大写数字在中文站点的标题里更常见，归一后更好比对） */
  static cnNum(n        )         {
    const nums           = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
    const v = Number(n);
    if (isNaN(v) || v < 0 || v > 10) {
      return n;
    }
    return nums[v];
  }

  /**
   * 派生版本标题（剪辑/花絮/预告等）：都不是"正片分集列表"，命中它们会得到错误的集数。
   * 命中即**跳过**（不是降分）—— 保留这些条目会让"只能选到第 25 集"这类问题静默发生。
   */
  static isDerived(title        )          {
    const t = title ?? '';
    const keywords           = ['预告', '花絮', '特辑', '特别版', '番外', '幕后', '解说', '纯享', '精编', '剪辑版', '会员版'];
    for (let i = 0; i < keywords.length; i++) {
      if (t.indexOf(keywords[i]) >= 0) {
        return true;
      }
    }
    return false;
  }

  /**
   * 单个候选的打分：0 = 不可用（含被守卫拦下的）。
   *
   * 守卫（顺序在打分之前，命中即 0）：
   * 1. 派生版本（isDerived）—— 见其注释。
   * 2. **季号守卫**：请求里明确写了季号（wantedSeason>0）时，
   *    - 候选写了**不同**季号 → 拦（'第三季' 的请求不接受 '第二季'）；
   *    - 候选没写季号且请求要的是第 2 季及以上 → 拦（没写季号的条目就是基础剧名/第一季，
   *      这正是「第三季 → 第一季」串季的成因）；
   *    - 请求是第 1 季时，没写季号的候选**放行**（基础剧名即第一季）。
   */
  static score(candTitle        , candAlias        , wanted        )         {
    const t1         = SourceTitleMatch.norm(candTitle);
    const t2         = SourceTitleMatch.norm(candAlias);
    const nt         = SourceTitleMatch.norm(wanted);
    if (t1.length === 0 && t2.length === 0) {
      return 0;
    }
    if (SourceTitleMatch.isDerived(candTitle) || SourceTitleMatch.isDerived(candAlias)) {
      // 例外：请求本身就是那个派生版本（如「庆余年 第一季 特别版」作为一个独立条目）→ 放行，
      // 否则"想看特别版"会永远取不到数据
      if (!SourceTitleMatch.isDerived(wanted)) {
        return 0;
      }
    }
    const wantSeason         = SeasonNumberParser.explicit(wanted);
    if (wantSeason > 0) {
      const candSeason         = SeasonNumberParser.explicit(candTitle);
      if (candSeason > 0 && candSeason !== wantSeason) {
        return 0;
      }
      if (candSeason === 0 && wantSeason >= 2) {
        return 0;
      }
    }
    if (t1 === nt) {
      return 100;
    }
    if (t1.length > 0 && (nt.indexOf(t1) === 0 || t1.indexOf(nt) === 0)) {
      return 70;
    }
    if (t1.length > 0 && (t1.indexOf(nt) >= 0 || nt.indexOf(t1) >= 0)) {
      return 50;
    }
    if (t2.length > 0 && t2.indexOf(nt) >= 0) {
      return 40;
    }
    return 0;
  }
}



// ─────────────── tools/fixtures/douban-native/SimklEpisodes.ts.ref ───────────────



// Simkl 常量（原在宿主 DoubanImdbBridge，插件化后内联到插件侧）
var SIMKL_BASE         = 'https://api.simkl.com';
var SIMKL_CLIENT_ID         = 'c721b22482097722a84a20ccc579cf9d232be85b9befe7b7805484d0ddbc6781';

/**
 * Simkl 分集反查（2026-11-15，用户定版：豆瓣剧集分集不再用 360/TVmaze 标题匹配，
 * 一律走「imdb 精确反查」）。
 *
 * 链路（两步，全程 imdb 命中、零模糊）：
 *   `GET /search/id?imdb=tt…` → `[{type:'tv'|'anime'|'movie', ids.simkl}]`
 *   → `GET /tv|anime/episodes/{simklId}` → **全剧所有季**的分集数组
 *   `[{season, episode, title, description, img, date, …}]`，按季过滤后返回。
 *
 * 实测（2026-11-15 国内直连，免 OAuth——公开 client_id 见 DoubanImdbBridge）：
 *   - 权游 tt0944947 → simkl 17465 → 全剧 128 集（S1=10/S2=10），带集名/简介/剧照/日期；
 *   - 分集端点是 Cloudflare 边缘缓存的 detail 端点，便宜；/search/id 限流紧
 *     （官方文档明说禁循环批量刷）→ 进程内缓存 + 在飞去重，**只缓存整剧**（一次拉全季）。
 *
 * 剧照：Simkl 图片域 simkl.in 国内可直连（`https://simkl.in/episodes/{img}_w.webp`，
 * 官方推荐的 wsrv.nl 代理国内不可达已跳过）；img 缺失 → stillPath ''（页面走占位图，
 * 与豆瓣集数合成 same 视觉）。
 */
class SimklEpisodes {
  /** 整剧分集缓存：imdb → 全季分集（正命中才写；一次拉全剧，切季零网络） */
          static          CACHE                             = new Map();
  /** 在飞去重：同一 imdb 并发（详情页+播放页可同时进集）只发一轮 */
          static          FLIGHT                                      = new Map();

  /**
   * imdb → 分集列表（指定季）。
   * @param imdbId  IMDb 编号（tt 开头）
   * @param season  季号（≥1；全季过滤自一次拉回的全剧数据）
   * @returns 该季分集（按集号升序）；无映射/该季无集/网络失败 → []（调用方落集数合成兜底）
   */
  static async episodesByImdb(imdbId        , season        )                         {
    const t         = (imdbId ?? '').trim();
    if (t.length === 0 || season <= 0) {
      return [];
    }
    const cached = SimklEpisodes.CACHE.get(t);
    if (cached !== undefined) {
      return SimklEpisodes.filterSeason(cached, season);
    }
    const flight = SimklEpisodes.FLIGHT.get(t);
    if (flight !== undefined) {
      return flight;
    }
    const p                         = SimklEpisodes.loadAll(t)
      .catch((e        )                => {
        Logger.w('SimklEpisodes', `分集反查失败 imdb=${t}: ${(e         ).message}`);
        return [];
      })
      .finally(() => {
        SimklEpisodes.FLIGHT.delete(t);
      });
    SimklEpisodes.FLIGHT.set(t, p);
    return p;
  }

  /** 按季过滤 + 集号排序（缓存的是全剧扁平数组） */
          static filterSeason(all               , season        )                {
    const out                = all.filter((e             )          => e.seasonNumber === season);
    out.sort((a             , b             ) => a.episodeNumber - b.episodeNumber);
    return out;
  }

  /** 网络两步：search/id 拿 simkl id 与形态 → episodes 端点拉全剧 → 映射 + 缓存 */
          static async loadAll(imdb        )                         {
    // 第一步：imdb → simkl id（未收录为 []，HTTP 200）
    const searchUrl         = `${SIMKL_BASE}/search/id?imdb=${encodeURIComponent(imdb)}`
      + `&client_id=${SIMKL_CLIENT_ID}&app-name=easymovie&app-version=1.0`;
    const searchText         = await HttpClient.getString({
      url: searchUrl,
      headers: { 'User-Agent': 'EasyMovie/1.0 (douban simkl episodes)' },
      connectTimeout: 5000,
      readTimeout: 8000,
      retries: 0
    });
    const hits           = JSON.parse(searchText)            ;
    if (hits.length === 0) {
      Logger.i('SimklEpisodes', `Simkl 无映射 imdb=${imdb}`);
      return [];
    }
    const first                         = hits[0]                          ;
    const kind         = typeof first['type'] === 'string' ? first['type']           : '';
    const idObj = first['ids'];
    if (idObj === undefined || idObj === null || typeof idObj !== 'object') {
      return [];
    }
    const simklId = (idObj                          )['simkl'];
    const n         = typeof simklId === 'number' ? simklId : Number(simklId);
    if (!Number.isFinite(n) || n <= 0) {
      return [];
    }
    // 电影没有分集端点；tv/anime 才拉分集
    if (kind === 'movie') {
      return [];
    }
    // 第二步：全剧分集（tv 与 anime 两个形态端点，响应同构）
    const seg         = kind === 'anime' ? 'anime' : 'tv';
    const epsUrl         = `${SIMKL_BASE}/${seg}/episodes/${n}`
      + `?client_id=${SIMKL_CLIENT_ID}&app-name=easymovie&app-version=1.0`;
    const epsText         = await HttpClient.getString({
      url: epsUrl,
      headers: { 'User-Agent': 'EasyMovie/1.0 (douban simkl episodes)' },
      connectTimeout: 5000,
      readTimeout: 12000,
      retries: 0
    });
    const raw           = JSON.parse(epsText)            ;
    const out                = [];
    for (let i = 0; i < raw.length; i++) {
      const e                         = DoubanJson.obj(raw[i]);
      const ep         = DoubanJson.num(e, 'episode');
      const se         = DoubanJson.num(e, 'season');
      if (ep <= 0 || se <= 0) {
        continue;
      }
      const img         = DoubanJson.str(e, 'img');
      const date         = DoubanJson.str(e, 'date');
      out.push({
        episodeNumber: ep,
        name: DoubanJson.str(e, 'title'),
        overview: DoubanJson.str(e, 'description'),
        // Simkl 剧照直连国内可达（webp）；缺失走页面占位图
        stillPath: img.length > 0 ? `https://simkl.in/episodes/${img}_w.webp` : '',
        airDate: date.length >= 10 ? date.substring(0, 10) : '',
        seasonNumber: se
      }               );
    }
    Logger.i('SimklEpisodes', `分集反查命中 imdb=${imdb} simkl=${n}(${kind}) 全剧 ${out.length} 集`);
    if (out.length > 0) {
      SimklEpisodes.CACHE.set(imdb, out);
    }
    return out;
  }

  /** 清进程内缓存（换源 / 调试用） */
  static clearCache()       {
    SimklEpisodes.CACHE.clear();
    SimklEpisodes.FLIGHT.clear();
  }
}



// ─────────────── tools/fixtures/douban-native/CollectionSearchRank.ts.ref ───────────────
/**
 * 豆瓣「合集（片单）搜索」的聚合排序规则（纯函数，零依赖 → 可在 Node 里直接跑真实源码做离线测试）。
 *
 * 背景：豆瓣**没有**公开的豆列搜索端点（frodo `/search/doulist` 404、rexxar `/search` 要登录，均已实测）
 * → 只能走「二阶检索」：先用关键词搜出 N 部影视当**种子**，再逐部反查 `/movie/{id}/collections`
 * （= 本片被收进了哪些片单），把 N 份结果合并去重后当合集搜索结果。
 *
 * ★ 排序信号全部来自 2026-09-16 的实测样本（tools/_collsearch_probe.py，用完即删），
 *   其中两条与直觉相反，写死在这里免得后人再踩：
 *
 * 1. **`items[].time` 不是相关性，是"该片单收录本片的时间"**，items 严格按它倒序（新→旧），
 *    `total` 才是"包含本片的片单总数"（可达十万级）。所以「命中位置」只能当新鲜度 tie-break，
 *    绝不能当"本片在片单里排第几"用（最初正是这么误读的）。
 *
 * 2. **跨种子共现真实存在但比例很不稳定**：搜「漫威」5 个种子 78 个候选里只有 2 个共现，
 *    搜「复仇者联盟」则是 7/33。→ 共现是**强证据但不足以当唯一主信号**；
 *    真正最稳的是**片单名与关键词/种子名的文本重叠**（搜「漫威」时浮上来的是
 *    「漫威宇宙」「漫威电影宇宙（MCU）：多元宇宙传奇」「MCU及Disney+漫威作品」「漫威影视剧全记录」…）。
 *
 * 3. 噪音片单（`待` / `p` / `1` / `剧` / `影视` / `看过的6.0-6.9分电影`）**靠文本重叠自然沉底**
 *    → 不需要单独的降噪黑名单；只对"零文本命中且名字极短"的收纳夹补一点惩罚。
 *
 * 得分 = 共现次数 × HIT_UNIT + 文本命中档位 − 噪音惩罚，再按 收录时间 倒序 / id 升序 收尾
 * （后两者只为**排序稳定**：同分时结果顺序必须可复现，否则每搜一次列表都在抖）。
 *
 * ★ 本文件必须保持零依赖（连 `import type` 都不行）：测试台发现 import 会直接报错停下。
 *   因此接口是「结构对齐 TmdbModels 的本地镜像」，由调用方（DoubanSource）做字段级复制。
 */

/** 候选片单的原始字段（结构对齐 TmdbPlaylist，由调用方字段级复制） */
                        
             
               
                    
                     
 

/** 一个种子的取数结果（`playlists` 保持源端原序 = 收录新鲜度倒序） */
                         
                                       
                    
                                          
                    
                            
 

/** 排序结果（结构对齐 TmdbCollection，由调用方字段级复制） */
                            
             
               
                                            
                    
                                                     
                     
                                         
                   
                                                                                 
                    
                                                                  
                
                                                
                
 

/** 聚合中间态（每个候选片单一份） */
                     
             
               
                    
                     
                               
                        
 

class CollectionSearchRank {
  /** 共现一次的权重 */
  static          HIT_UNIT         = 100;
  /**
   * 文本档位的放大倍数 —— **必须 > 1，且能让"一档文本命中"压过"多一次共现"**。
   *
   * 为什么不是 1（= 与共现同权）：实测搜「漫威」时排第一的是
   * `片单｜10月~次年3月的片单`（共现 3 次、名字毫无关系）—— 它是个**时间型大杂烩**
   * （"这半年上映的片"），因为刚被 3 个种子收录而占满共现分，把真正的
   * 「漫威电影宇宙」「漫威宇宙」压在下面。名字是主题的最佳证据，故文本档位 ×3：
   * 一档（70）＝ 210 分，可压过一次共现（100），但压不过两次共现 + 任意一档。
   */
  static          NAME_MULT         = 3;
  /** 片单名与关键词**逐字相同**（归一化后） */
  static          NAME_EXACT         = 90;
  /** 片单名**包含**关键词（关键词长度需 ≥ 2，否则"的""剧"这类单字会全命中） */
  static          NAME_CONTAINS_QUERY         = 70;
  /** 片单名包含**任一命中种子**的主干名（≥2 字） */
  static          NAME_CONTAINS_SEED         = 50;
  /**
   * 私人收纳夹判定：归一化名长度 < 本值 **且零文本命中** → 整体沉底（独立排序主键，不是扣分）。
   *
   * 实测样本里的真身：`待` / `p` / `1` / `剧` / `影视` / `未看 影` / `推荐` —— 这些是用户随手
   * 收纳的私人夹，共现次数往往很高（因为「什么都往里丢」），只靠扣分压不住（扣了还是能靠
   * 共现数爬回前排）。故做成**一级排序键**：有意义的片单永远在这些收纳夹之前。
   * ⚠️ 判据里的"零文本命中"是必须的：`漫威`（2 字）与 `片单｜漫威`（剥前缀后 2 字）都命中关键词，
   *    不能因为短就被判成收纳夹。
   */
  static          JUNK_LEN         = 4;

  /**
   * 把 N 个种子的相关片单合并去重并排序。
   *
   * @param batches 各种子的取数结果（**只要求至少一个非空**；抖动失败的种子直接不给即可）
   * @param query   用户输入的关键词（决定文本命中档位）
   */
  static rank(batches                 , query        )                     {
    const normQuery         = CollectionSearchRank.normalize(query);
    const pool                         = new Map                   ();
    const order           = [];

    for (let b = 0; b < batches.length; b++) {
      const batch                = batches[b];
      const list                 = batch.playlists;
      for (let i = 0; i < list.length; i++) {
        const p               = list[i];
        // 脏数据防线：id 必须为正 + 名字非空。
        // ★ 必须写成 `!(id > 0)` 而不是 `id <= 0`：调用方若漏了纯数字过滤，`Number('ECSAIGPFI')`
        //   得到 NaN，而 **NaN 参与的所有比较都是 false** → `NaN <= 0` 为假，字母 slug 会溜进去，
        //   结果里出现 id=NaN 的条目（ForEach 的 key 也会跟着坏掉）。
        if (!(p.id > 0) || (p.name ?? '').length === 0) {
          continue;
        }
        let c                        = pool.get(p.id);
        if (c === undefined) {
          c = {
            id: p.id, name: p.name,
            ownerName: p.ownerName ?? '', updateTime: p.updateTime ?? '',
            seedIndexes: []
          };
          pool.set(p.id, c);
          order.push(p.id);
        } else {
          // 同一片单被多个种子命中：保留**最新**的一次收录时间（源端按时间倒序，取更大者）
          if ((p.updateTime ?? '') > c.updateTime) {
            c.updateTime = p.updateTime ?? '';
          }
        }
        if (c.seedIndexes.indexOf(batch.seedIndex) < 0) {
          c.seedIndexes.push(batch.seedIndex);
        }
      }
    }

    const out                     = [];
    for (let k = 0; k < order.length; k++) {
      const c            = pool.get(order[k]) ;
      const nameScore         = CollectionSearchRank.nameScore(c, normQuery, batches);
      // 私人收纳夹（短名 + 零文本命中）→ 沉底。见 JUNK_LEN 注释
      const junk          = nameScore === 0
        && CollectionSearchRank.normalize(c.name).length < CollectionSearchRank.JUNK_LEN;
      out.push({
        id: c.id, name: c.name, ownerName: c.ownerName, updateTime: c.updateTime,
        hitCount: c.seedIndexes.length,
        nameScore: nameScore,
        score: c.seedIndexes.length * CollectionSearchRank.HIT_UNIT
          + nameScore * CollectionSearchRank.NAME_MULT,
        junk: junk
      });
    }

    out.sort((a                  , b                  )         => {
      // ① 有意义的片单永远在私人收纳夹之前（哪怕收纳夹共现次数更高）
      if (a.junk !== b.junk) {
        return a.junk ? 1 : -1;
      }
      // ② 综合得分
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      // ③ 同分：收录更新（字符串即时间序，'yyyy-MM-dd HH:mm:ss' 可直接比较）在前
      if (b.updateTime !== a.updateTime) {
        return b.updateTime > a.updateTime ? 1 : -1;
      }
      // ④ 再同分：id 升序，保证结果顺序可复现（否则每次搜索列表都在抖）
      return a.id - b.id;
    });
    return out;
  }

  /**
   * 片单名的文本命中档位（取最高的一档）。
   *
   * 归一化只做「大小写 + 空白 + 标点 + `片单｜` 前缀」，**不做繁简转换与拼音**：
   * 关键词可能是《漫威》这种主题词，过度归一化会让无关片单误命中。
   */
          static nameScore(c           , normQuery        , batches                 )         {
    const n         = CollectionSearchRank.normalize(c.name);
    if (n.length === 0) {
      return 0;
    }
    const q         = normQuery.replace(/^片单/, '');
    if (q.length >= 2) {
      if (n === q) {
        return CollectionSearchRank.NAME_EXACT;
      }
      if (n.indexOf(q) >= 0) {
        return CollectionSearchRank.NAME_CONTAINS_QUERY;
      }
    }
    for (let i = 0; i < c.seedIndexes.length; i++) {
      const si         = c.seedIndexes[i];
      for (let b = 0; b < batches.length; b++) {
        if (batches[b].seedIndex !== si) {
          continue;
        }
        const stem         = CollectionSearchRank.seedStem(batches[b].seedTitle);
        if (stem.length >= 2 && n.indexOf(stem) >= 0) {
          return CollectionSearchRank.NAME_CONTAINS_SEED;
        }
      }
    }
    return 0;
  }

  /**
   * 归一化：小写 + 去掉空白与常见标点 + 剥掉「片单｜」「片单|」前缀。
   * ★ 实测片单名大量长这样：`片单｜漫威电影宇宙` / `片单｜10月~次年3月的片单` —— 前缀不剥，
   *   「片单｜漫威」就永远匹配不上关键词「漫威」。
   */
  static normalize(s        )         {
    const raw         = (s ?? '').toLowerCase();
    let t         = '';
    for (let i = 0; i < raw.length; i++) {
      const ch         = raw.charAt(i);
      if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r' || ch === '　') {
        continue;
      }
      if ('｜|·・-—_~～,，。.、:：;；!！?？()（）[]【】{}<>《》"\'\'"+/\\*#@＆&'.indexOf(ch) >= 0) {
        continue;
      }
      t += ch;
    }
    if (t.indexOf('片单') === 0) {
      t = t.substring(2);
    }
    return t;
  }

  /**
   * 种子标题主干：剥掉括号内容与「第一季 / 第2部 / 上集」这类形态尾巴。
   * 用零依赖正则实现（**不能** import SeasonNumberParser —— 本文件必须零依赖）。
   *
   * ⚠️ 顺序不能反：**必须先剥括号内容、再做 normalize**。normalize 会把 `(` `)` `【` `】` 这些
   * 括号字符本身从串里删掉，但**留下括号里的内容** → 反过来的话
   * `进击的巨人(最终季)(2023)` 会变成 `进击的巨人最终季2023`，永远匹配不上片单名「进击的巨人」。
   */
  static seedStem(title        )         {
    let raw         = title ?? '';
    raw = raw.replace(/（[^）]*）/g, '').replace(/\([^)]*\)/g, '');
    raw = raw.replace(/【[^】]*】/g, '').replace(/\[[^\]]*\]/g, '');
    const t         = CollectionSearchRank.normalize(raw)
      .replace(/第[0-9一二三四五六七八九十]+(季|部|期|集|篇)$/g, '');
    return t;
  }
}



// ─────────────── tools/fixtures/douban-native/DiscoverSeeds.ts.ref ───────────────
/**
 * 发现页「精选合集 / 奖项」区块的**种子表**（纯数据，零依赖 → 可在 Node 离线台直接跑）。
 *
 * ── 为什么要有这个文件 ────────────────────────────────────────────────
 * 这两块的内容原先写死在 `components/DiscoverContent.ets` 里（一个 `COLLECTIONS` 常量
 * 装着 10 个 TMDB 数字 id）。那意味着：
 *   1. 只有 TMDB 底座供得了这两块，其它底座只能空着 —— 而"底座"本该是可换的；
 *   2. 想换/加一条得改 UI 代码（页面里出现数据源字面量，破了"页面只认槽位"的分层）；
 *   3. 页面还得自己 fan-out 打 10 次 `/collection/{id}` 再拼卡片。
 * 现在下沉成**每个底座一份种子**：页面只认槽位（`discover.collections` /
 * `discover.awards`），取数、映射、fan-out 全在各数据源里。
 *
 * ── 用法约定 ─────────────────────────────────────────────────────────
 * - 本文件只回答"取哪几条"，**不做任何 id 解析 / 字段映射 / 容错**（那些在各源里）。
 * - `name` 是**兜底显示名**：能取到远端标题就用远端的（豆瓣榜单会改名，如
 *   「一周口碑电影榜」），取不到才退回这里的名字，保证卡片不出现空白标题。
 * - 新增底座 = 在本文件加一张表 + 在该源里实现两个 fetch。
 *
 * ── 种子为什么是"写死的清单"而不是"动态发现" ────────────────────────
 * 豆瓣没有「合集列表」端点（`/doulist/list`、`/doulist/recommend`、`/subject_collection`
 * 列表均为 400/404，2026-09-16 实测），也没有「典礼列表」端点（`/ceremony/list` 等 404）。
 * 官方榜单只能用 slug 直取（`/subject_collection/movie_top250` 这类），典礼只能用数字
 * id 直取 —— 所以这两个区块的种子必须是显式清单。清单放在这里而不是源里，
 * 是为了让"发现页有哪些内容"一眼看全、一处可改。
 */

/** TMDB 官方合集种子（发现页「精选合集」；id = TMDB collection id） */
                              
                                           
              
                           
               
             
 

/**
 * TMDB 侧种子（原 DiscoverContent.COLLECTIONS 原样搬迁，条目零变化）。
 * ⚠️ 这些是 TMDB 命名空间的数字 id，**绝不能被拿去豆瓣查**（两边都是数字、语义无关）。
 */
const TMDB_COLLECTION_SEEDS                       = [
  { key: 'marvel', name: '漫威宇宙', id: 131292 },
  { key: 'starwars', name: '星球大战', id: 10 },
  { key: 'lotr', name: '指环王', id: 119 },
  { key: 'hp', name: '哈利·波特', id: 1241 },
  { key: 'dc', name: 'DC 扩展宇宙', id: 468552 },
  { key: 'fast', name: '速度与激情', id: 948485 },
  { key: 'bond', name: '007 系列', id: 645 },
  { key: 'pixar', name: '皮克斯精选', id: 10194 },
  { key: 'ghibli', name: '吉卜力工作室', id: 256377 },
  { key: 'matrix', name: '黑客帝国', id: 2344 }
];

/** 豆瓣官方榜单种子（发现页「精选合集」；slug = `/subject_collection/{slug}` 的字母串） */
                           
               
                             
               
                                  
                   
 

/**
 * 豆瓣精选榜单（2026-09-16 逐个实测 200 + 封面可下载）。
 *
 * ★ 为什么用官方榜单而不是社区豆列：豆列没有"列表"端点，只能从某部片的
 *   `/movie/{id}/collections` 反查，实测反查出来的多是 0 关注、标题形如「待看 / 50 /
 *   我的电影日记」的私人清单，凑成"精选"区块会很难看；官方榜单有正规标题、简介、
 *   合并封面且条目有序（Top250 / 每周口碑 / 实时热门），语义与 TMDB 的「官方合集」等价。
 *
 * ⚠️ slug 是豆瓣命名空间的字母串，**与数字 id 不能混用**：带 slug 的卡片点击时
 *   必须走 COLLECTION_DETAIL 的 slug 参数（源侧 fetchCollectionBySlug），
 *   拿它去 `/doulist/{id}` 或 TMDB 都是必然失败。
 */
const DOUBAN_COLLECTION_SEEDS                    = [
  { slug: 'movie_top250', name: '豆瓣电影 Top250', overview: '评分最高的 250 部电影，每周更新' },
  { slug: 'movie_weekly_best', name: '一周口碑电影榜', overview: '每周五更新，最新口碑佳片' },
  { slug: 'tv_chinese_best_weekly', name: '华语口碑剧集榜', overview: '每周三更新，最新华语好剧' },
  { slug: 'movie_real_time_hotest', name: '实时热门电影', overview: '按实时热度排名，每小时更新' },
  { slug: 'tv_real_time_hotest', name: '实时热门电视', overview: '剧集/综艺实时热度排名' }
];

/** 豆瓣颁奖典礼种子（发现页「奖项」区块；id = `/ceremony/{id}` 的典礼 id） */
                              
             
                                            
               
 

/**
 * 豆瓣颁奖典礼精选（2026-09-16 从近两届获奖片的 `/awards` 反查 + 逐个实测
 * `/ceremony/{id}` 200：标题/届数/年份/海报齐备、奖项榜单可解析）。
 *
 * 选品口径：**国际三大 + 华语两个语区**，兼顾电影与剧集，让"奖项"区块一眼看出覆盖面；
 * 刻意不做成"同一奖项的相邻届"（那是奖项详情页「其他届次」横条的职责）。
 * ⚠️ 个别典礼（如第48届日本电影学院奖）豆瓣没上传海报 → 源侧会挡成空串走几何占位，
 *   不在这里剔除：它们在获奖名单上仍然完整，只是没有主视觉。
 */
const DOUBAN_AWARD_SEEDS                       = [
  { id: 82603, name: '第96届奥斯卡金像奖' },
  { id: 82158, name: '第81届金球奖' },
  { id: 82288, name: '第77届英国电影学院奖' },
  { id: 83964, name: '第37届中国电影金鸡奖' },
  { id: 83380, name: '第29届上海电视节白玉兰奖' },
  { id: 83943, name: '第32届中国电视金鹰奖' },
  { id: 82501, name: '第49届法国凯撒电影奖' },
  { id: 85060, name: '第48届日本电影学院奖' }
];

/** 「覆盖片」种子：获奖面广的影视条目（id = 豆瓣 subject id） */
                                
                                                 
             
                                    
               
 

/**
 * 奖项「覆盖片」种子 —— **发现页奖项行的加速通道**。
 *
 * ── 为什么需要它（2026-09-30 实测）──────────────────────────────────
 * 典礼简表本来只能 `/ceremony/{id}` 直取，而**这个端点服务端恒慢**：
 * 同主机上 `/subject_collection/*` ≈160ms、`/movie/{id}` ≈250ms，而 `/ceremony/{id}`
 * 稳定落在 **2.3~6.3s**（8 个种子逐个复测 3 轮，最快 1.5s、最慢 6.3s，**不是抖动**）。
 * → 8 个种子即便并发 5 也要约 **5~6s** 才把奖项行填满。
 *
 * 而 `/movie/{id}/awards`（一部片子的获奖列表）实测只要 **60~400ms**，且它的每条
 * `awards[].ceremony` 就是**完整的典礼简表**（id/title/year/number/pic 全有，与
 * `/ceremony/{id}` 同构）—— 于是一部"获奖面广"的片子，一次反查就能带出**多个**
 * 种子典礼。实测下面两张覆盖片即可拿满 8/8，耗时约 **0.34s**（vs 6.3s，≈18×）。
 *
 * ── 覆盖关系（2026-09-30 逐个实测，非推测）──────────────────────────
 *   · 35593344 奥本海默     → 奥斯卡96 / 金球81 / 英奥77 / 日本学院48 / 凯撒49 / **金鸡37**
 *   · 34874646 繁花（剧集）  → 白玉兰29 / 金鹰32
 *   · 35633650 坠落的审判    → 奥斯卡96 / 金球81 / 英奥77 / 凯撒49（冗余备份）
 *   · 35350109 可怜的东西    → 奥斯卡96 / 金球81 / 英奥77 / 日本学院48（冗余备份）
 *
 * ── 三条约束 ──────────────────────────────────────────────────────
 *  1. **只做加速，不做真理**：任何没被覆盖到的种子典礼，源侧仍会回落
 *     `/ceremony/{id}` 直取 —— 所以这张表哪天失效，最坏结果只是"退回改造前的速度"，
 *     **不会丢内容**。
 *  2. 华语电视典礼（白玉兰/金鹰）**只能靠剧集带出**：影展片再"获奖面广"也带不出它们，
 *     所以 34874646 不能被删。
 *  3. 反查窗口用 `count=20`：奥本海默 total=34，但 6 个种子全落在**前 7 位**
 *     （位置 0,1,2,3,4,6），余量充足；反而 `count=50/100` 因响应体翻倍到 97KB
 *     把耗时推到 1.8~2.0s，**更慢** —— 不要加大。
 */
const DOUBAN_AWARD_COVER_SEEDS                         = [
  { id: 35593344, name: '奥本海默' },
  { id: 34874646, name: '繁花' },
  { id: 35633650, name: '坠落的审判' },
  { id: 35350109, name: '可怜的东西' }
];



// ─────────────── tools/fixtures/douban-native/DoubanSource.ts.ref ───────────────


















/**
 * 豆瓣数据底座（frodo API，微信小程序同源通道，免凭据）。
 *
 * 接口要点（2026-09 实测）：
 * - 统一请求头：Referer: https://servicewechat.com/wx2f9b06c1de1ccfca/91/page-frame.html
 *               User-Agent: MicroMessenger/
 * - /api/v2/movie/{id} 对剧集 subject 会 302 到 /rexxar/api/v2/tv/{id} → getJson 统一跟跳。
 * - 分集端点不存在（frodo/rexxar 的 /episodes 实测均 404）→ **本底座内部编排**分集：
 *   getSeasonEpisodes 先走 Simkl imdb 精确反查（2026-11-15 起，360/TVmaze 标题匹配已
 *   删除——用户定版「不准」），拿不到再按 `episodes_count` 合成兜底。
 * - 探针验证过不可用（勿再试）：/search/celebrity（影人搜索）、/search/celebrities、
 *   /movie/{id}/recommend（注意区分：frodo 的「/recommendations」可用，2026-11-15 已接线
 *   getRecommendations）、/movie/{id}/comments（短评）、trivia（花絮，frodo/rexxar 均 404）、
 *   api.douban.com /v2/movie/search 的 GET 形态（400 invalid_credencial2；POST 表单体带
 *   apikey 实测可用但未接线——搜索已有 frodo 通道，注意此端点的 apikey 只认表单体、
 *   放 headers 会 403）。验证过可用：/movie/{id}/reviews（长评，未接线）、
 *   /celebrity/{id}/photos（影人图库 → 已接线 fetchPersonPhotos，人物页「照片」相册）、
 *   /movie/{id}/videos（端点通但实测恒空，勿用）—— 见 tools/douban_expand_probe.py；
 *   预告片改走详情 `/movie/{id}` 的 `trailers[].video_url` 直链（2026-12-25 实测可播，
 *   已接线 getTrailers / media.trailers）。
 * - 剧集全季：frodo /movie/{id}/seasons 返回同系列**兄弟季**独立 subject 列表
 *   （不含自身；电影/单季=空数组）→ 已接线 getSeasons（兄弟季 + 详情标题补当前季）。
 * - 影人搜索：j/subject_suggest（联想混排 movie/tv/celebrity）是唯一公开影人检索通道
 *   → 已接线 searchPerson，只取 type==='celebrity'。
 * - api.douban.com 旧 v2 榜单系（POST 表单体带 apikey 0ab215a8…）：in_theaters/coming_soon/
 *   top250/us_box 可用（未接线，可挂首页新分区）；weekly/new_movies 403 need_permission。
 * - 筛选（discover）：**双通道**（2026-09-18 升级）——
 *   ① 主路 rexxar `/{movie|tv}/recommend`（m.douban.com「分类」页同款接口，免 apiKey）：
 *      响应按 card==='subject' 过滤（首条可能是 chart 榜单卡）。Referer 按 movie/tv 分开。
 *      ★ 2026-11-01 复测（筛选页全空事故）：端点仍 200，但 AND 语义**只剩 tags 逗号
 *        组合**还活着（含三维组合）；「热门」「最新」两个 tags 词已被豆瓣下架（单独用
 *        也恒 0 条）；selected_categories 参数服务端已忽略（只剩"无条件=默认推荐小池"
 *        语义）⇒ 筛选页维度表已全量换版（见 pageFilters，词表对齐 tvbox csp_Douban
 *        并逐词探针验证）。discoverRecommend 的「华语/类型词」均复测存活，不受影响。
 *   ② 兜底 j 通道 /search_subjects：仅 单类型 tag + sort + 翻页（recommend 请求失败时退路，
 *      能力边界 rejects 原样保留）。两通道 movie/tv 词表完全不同，映射表按 type 分两份。
 *   不可表达的组合（跨年日期区间/单边日期、个别类型词）显式 reject，绝不静默给错数据。
 * - 片单（doulist，用户自定义收藏清单）：/doulist/{id} 详情 + /doulist/{id}/items 条目，
 *   frodo/rexxar 双通道均可用（2026-09-15 实测）；App 内把片单当作「合集」消费（fetchCollection）。
 *   条目混有 type=photo/note/music 等噪音，只取 type==='movie'|'tv'（subject id 在 target_id）。
 *   片单没有公开搜索端点（frodo /search/doulist 404、rexxar /search 要登录，2026-09-16 复测仍如此）
 *   → searchCollection 走**二阶聚合**（先搜片、再反查片单）：见 searchCollection 注释。
 * - **影视相关合集**：/movie/{id}/collections（frodo / rexxar 双通道，2026-09-16 实测）
 *   → items[].doulist.{id,title,owner.name} + items[].time，即「本片被收进了哪些豆列」
 *   （total 可达十万级）→ 已接线 fetchRelatedCollections（详情页「相关合集」区块），
 *   同时是 searchCollection 二阶聚合的**取数原语**（collectionsItems）。
 *   ⚠️ 该端点有**服务端分页抖动**：同一 id 前后两次可能一次空一次满（total 恒为几万、
 *   hidden_* 恒 false）→ 空 items 时换 start 参数重试一次（见 collectionsItems）。
 *   ⚠️ 列表项**不含封面**，封面/条目数要逐条再打 /doulist/{id} 补（见 fillPlaylistCovers）。
 *   剧集同样走 /movie/ 前缀。
 * - **颁奖典礼详情**：/ceremony/{id}（frodo 与 rexxar 均 200）→ title/number/year/location/
 *   prizes[](分组→类目→结果，结果带 `douban://…/movie|tv|celebrity/<id>` uri) /ceremonies[]
 *   （同奖项其它届次，带 `pic` 海报）→ 已接线 fetchAwardCeremony（奖项详情页）。
 *   `getAwards` 的 ceremony.id 即这里的典礼 id（2026-09-16 起一并映射进 TmdbAward.ceremonyId）。
 *   ⚠️ `results[]` 是 `{info,title,uri}` —— **一个图字段都没有**。奖项详情页的条目图分两条
 *   补充通道（彼此独立、可并行）：
 *     · 影视条目 → 典礼自带的官方榜单（`playlists[].id` → `/subject_collection/{slug}/items`
 *       的 `pic.large`），一次请求换整届名单的图，见 fetchCeremonyCovers；
 *     · 影人条目 → 榜单里**只有影视**，影人头像只能逐条打 `/celebrity/{id}`（实测
 *       `cover.normal`/`cover.large` 88/88 都有图），见 fetchCeremonyPersonCovers。
 *   ⚠️ 没有海报的典礼会下发**默认占位图**（`asset.doubanio.com/cuphead/…`）→ 解析层挡成空串
 *   （见 DoubanExtraParser.isPlaceholderImage），不让"假海报"上界面。
 * - **官方榜单（subject_collection）**：`/subject_collection/{slug}` 详情 +
 *   `/subject_collection/{slug}/items` 条目（slug 形如 `movie_top250` / `ECSAIGPFI`，
 *   **字母打头**，与豆列/合集的纯数字 id 是两套命名空间 → 判别式见 isChartSlug）。
 *   发现页「精选合集」的豆瓣侧供给就是它（fetchDiscoverCollections + fetchCollectionBySlug）。
 *   ⚠️ 没有「榜单列表」端点（`/doulist/list`、`/doulist/recommend` 400，`/subject_collection` 404）
 *   → 合集/奖项的种子是显式清单，见 network/DiscoverSeeds.ts。
 * - 豆瓣 subject id 与 TMDB id 是不同命名空间：本源所有条目都带 source='douban'，
 *   详情类请求由 DataHub 来源锁定，绝不与 TMDB 混用 id。
 */
class DoubanSource                            {
          static          BASE = 'https://frodo.douban.com/api/v2';
  /** rexxar 网页端通道（m.douban.com）：frodo 没有的端点（当前仅 /awards）走这里 */
          static          REXXAR_BASE = 'https://m.douban.com/rexxar/api/v2';
  /** 网页端 j 通道（discover 筛选）：GET 免 apiKey，浏览器 UA + 本站 Referer 即可 */
          static          J_BASE = 'https://movie.douban.com/j';
  /** 旧版 v2 通道（IMDB 反查）：POST 表单 apiKey（探针复测 2026-09-15 可用） */
          static          V2_BASE = 'https://api.douban.com/v2';
          static          V2_KEY = '0ab215a8b1977939201640fa14c66bab';
          static          DEFAULT_KEY = '0ac44ae016490db2204ce0a042db2916';
          static          HEADERS                         = {
    'Referer': 'https://servicewechat.com/wx2f9b06c1de1ccfca/91/page-frame.html',
    'User-Agent': 'MicroMessenger/'
  };
          static          PAGE_SIZE = 20;
  /**
   * 合成分集的集数上限（安全阀，见 getSeasonEpisodes）。
   * `episodes_count` 偶有脏值（实测样本里都是正常集数，但接口不保证）——
   * 上万条的集列表会把选集页撑爆，故超过这条线就不合成：宁可显示"暂无集信息"，也不给错数据。
   */
          static          SYNTH_EPISODE_MAX = 1000;
  /** 影人搜索补作品的取数条数（取回后再截前 KNOWN_FOR_ITEMS 条） */
          static          KNOWN_FOR_FETCH = 8;
  /** 搜索页作品 banner 最多展示条数（与 TMDB known_for 同口径：前 5 部） */
          static          KNOWN_FOR_ITEMS = 5;
  /** 单次影人搜索最多给几个影人补作品（限制额外往返次数） */
          static          KNOWN_FOR_MAX_PERSON = 6;
  /** 相关合集取数条数（详情页预览 5 条 + 「全部」弹窗展示这些） */
          static          RELATED_COLLECTION_COUNT = 20;
  /**
   * 合集封面补取的并发上限。
   *
   * 封面只在 `/doulist/{id}` 单条详情里下发（列表端点不含 cover）→ 20 条就是 20 个
   * 额外往返。并发压到 3 以下总耗时会顶到 3s+；拉太高又容易踩豆瓣限流（公共 apiKey
   * 是全 App 共用的一条通道）→ 5 是实测「约 1s 收齐、又不触发 403」的平衡点。
   */
          static          COVER_CONCURRENCY = 5;
  /** 封面补取的单条超时：拿不到宁可不显示封面，也不能让整个区块一直挂着等 */
          static          COVER_TIMEOUT_MS = 8000;
  /** `/collections` 返回空 items 时的重试间隔（豆瓣分页抖动，见 fetchRelatedCollections） */
          static          COLLECTIONS_RETRY_DELAY_MS = 400;

  /* ============ 发现页下沉区块（合集 / 奖项）参数 ============ */

  /**
   * 颁奖典礼「获奖名单」榜单的取数条数上限。
   * 一届典礼的影视条目实测 5~30 条（第52届金球奖 5、第67届奥斯卡 14、第48届英国电影学院奖 26），
   * 100 有足够余量、又不会让响应体过大（榜单条目带完整 card_subtitle/rating）。
   */
          static          CEREMONY_CHART_ITEMS = 100;

  /**
   * 典礼名单里**影人头像**的补取上限（超出部分走几何占位，不补图）。
   *
   * 实测 8 个种子典礼的影人数（去重后）：奥斯卡 9 / 金球 14 / 英奥 11 / 金鸡 15 /
   * 白玉兰 14 / 金鹰 8 / 凯撒 6 / 日本学院 13 —— 24 有足够余量，
   * 而它同时是一道安全阀：万一某个典礼下发上百个影人，也不能让一次页面打开变成上百个往返。
   */
          static          CEREMONY_PERSON_MAX = 24;
  /**
   * 影人头像补取的并发上限。
   *
   * 这批请求与「获奖名单」榜单那一次**并行**发出，所以在途峰值 ≈ 本值 + 1；
   * 取 4 让峰值停在 5 —— 与 COVER_CONCURRENCY / DISCOVER_FANOUT 同一个「实测不触发 403」
   * 的量级（公共 apiKey 是全 App 共用的一条通道，拉高会连累同一时刻的其它请求）。
   */
          static          CEREMONY_PERSON_CONCURRENCY = 4;
  /** 单个影人取图的超时（比默认 12s 短：列表头像不值得让整页等这么久） */
          static          CEREMONY_PERSON_TIMEOUT_MS = 8000;
  /**
   * 影人头像补取的**整体时间预算**：到点就用手上已拿到的部分开工，绝不让这批
   * 「装饰性数据」把奖项详情页卡在 loading 上（池里未完成的任务继续跑完，但结果不再影响本次映射）。
   * 正常情况（15 人 / 并发 4 / 单次 ~300ms）约 1.2s 收齐，6s 只会被网络异常触发。
   */
          static          CEREMONY_PERSON_BUDGET_MS = 6000;
  /**
   * 官方榜单作为「合集详情」时的条目上限。
   * 豆瓣 Top250 有 250 条 —— 全量拉下来一页要渲 250 张卡片（内存与首屏都不划算），
   * 120 条足够铺满列表、体感上"刷不到底"。
   */
          static          CHART_ITEMS_MAX = 120;
  /**
   * 榜单封面兜底时取几条候选（见 chartCoverFallback）。
   * 只用来"挑一张能用的图"，取前 3 条足够（实测首条就有图）；多取纯属浪费。
   */
          static          CHART_COVER_FALLBACK_ITEMS = 3;
  /**
   * 发现页合集/奖项的并发上限（每个种子一次往返）。
   * 与 COVER_CONCURRENCY 同口径：5 是实测「约 1s 收齐、又不触发豆瓣 403」的平衡点 ——
   * 这些请求共用同一个公共 apiKey，拉太高会连累同一时刻的其它请求。
   */
          static          DISCOVER_FANOUT = 5;

  /**
   * 「覆盖片」反查（`/movie/{id}/awards`）的取数窗口。
   *
   * ★ 取 20 而不是"尽量大"（2026-09-30 实测）：奥本海默该端点 total=34，而 8 个种子
   *   典礼里的 6 个落在返回序列的**前 7 位**（位置 0,1,2,3,4,6），20 已余量充足；
   *   反过来 `count=50/100` 会把响应体从 55KB 抬到 97KB，耗时从 ~0.37s 涨到 1.8~2.0s
   *   —— **窗口开大反而更慢**，且与 /ceremony 的慢是两回事（这个是体积，那个是服务端组装）。
   */
          static          AWARD_LIST_COUNT = 20;

  /* ============ 合集（片单）搜索：二阶聚合参数 ============ */

  /**
   * 种子条数。每多一个种子 = 多一次 `/movie/{id}/collections` 往返（+抖动重试最多 ×2）。
   * 4 是实测「召回面够宽、代价还能忍」的点：再往上候选池增长很快（每种子 20 条片单）
   * 但新片单的边际贡献迅速衰减（共现是很稀疏的信号，见 CollectionSearchRank 注释）。
   */
          static          COLL_SEARCH_SEEDS = 4;
  /** 种子里电影 / 剧集各自的条数上限（混类型是为了扩大召回面：同一关键词的电影与剧集被收进的主题片单不同） */
          static          COLL_SEARCH_SEED_PER_TYPE = 2;
  /** 种子相关片单的并发上限（沿用详情页「相关合集」的既有约定） */
          static          COLL_SEARCH_CONCURRENCY = 4;
  /** 返回条数上限（聚合池可能上百条，列表页只吃前这些） */
          static          COLL_SEARCH_MAX = 20;
  /**
   * 给前多少条补封面（`/doulist/{id}`，顺带拿到条目数）。
   *
   * 为什么不一整页都补：列表端点不含封面，补一条就是一次往返 → 20 条 = 20 个额外请求，
   * 而首屏只看得到前几条。封面是**装饰性数据**（拿不到就走几何占位），
   * 故只补首屏量级，其余留空（页面按占位渲染，不会报错也不会串数据）。
   */
          static          COLL_SEARCH_COVER_FILL = 12;

          apiKey         = DoubanSource.DEFAULT_KEY;

  hasKey()          {
    return true; // 内置公共 apiKey，无需用户配置
  }

  /** 源配置：'apiKey' → 覆盖内置 key；其它 key 忽略 */
  applyConfig(key        , value        )       {
    if (key === 'apiKey' && value.trim().length > 0) {
      this.apiKey = value.trim();
      Logger.i('DoubanSource', '已更新豆瓣 apiKey');
    }
  }

  /** 豆瓣封面全是绝对地址，原样返回 */
  buildImageUrl(path        , _kind                        , _size         )         {
    return path ?? '';
  }

  /* ==================== 列表能力 ==================== */

  async fetchTrending(mediaType                        , page         )                       {
    // 豆瓣榜单有限：电影热门 gaia / 剧集实时热门；all 归到电影热门
    const col = mediaType === 'tv' ? 'tv_real_time_hotest' : 'movie_hot_gaia';
    return this.fetchRank(col, page ?? 1);
  }

  async fetchPopular(mediaType                , page         )                       {
    const col = mediaType === 'tv' ? 'tv_real_time_hotest' : 'movie_hot_gaia';
    return this.fetchRank(col, page ?? 1);
  }

  async fetchTopRated(mediaType                , page         )                       {
    const col = mediaType === 'tv' ? 'tv_chinese_best_weekly' : 'movie_weekly_best';
    return this.fetchRank(col, page ?? 1);
  }

          async fetchRank(colId        , page        )                       {
    const start = (page - 1) * DoubanSource.PAGE_SIZE;
    const data = await this.getJson(`/subject_collection/${colId}/items`, {
      'start': `${start}`, 'count': `${DoubanSource.PAGE_SIZE}`
    });
    return DoubanJson.mapSubjects(DoubanJson.arr(data, 'subject_collection_items'));
  }

  async search(query        , page         )                               {
    const start = ((page ?? 1) - 1) * DoubanSource.PAGE_SIZE;
    const data = await this.getJson('/search/movie', {
      'q': query, 'start': `${start}`, 'count': `${DoubanSource.PAGE_SIZE}`
    });
    const items           = DoubanJson.arr(data, 'items');
    const results              = [];
    for (let i = 0; i < items.length; i++) {
      const it = DoubanJson.obj(items[i]);
      const targetType = DoubanJson.str(it, 'target_type');
      if (targetType !== 'movie' && targetType !== 'tv') {
        continue; // 过滤影人等非条目
      }
      const m = DoubanJson.mapSubject(DoubanJson.obj(it, 'target'), targetType             );
      if (m !== undefined) {
        results.push(m);
      }
    }
    const total = DoubanJson.num(data, 'total');
    return {
      page: page ?? 1, results: results, totalResults: total,
      totalPages: Math.ceil(total / DoubanSource.PAGE_SIZE)
    };
  }

  /**
   * 按类型搜索（搜索页「电影」「剧集」tab 专用，2026-10-05）。
   * 豆瓣 frodo 的综合搜索端点不认类型参数（/search/movie 实际返回 movie+tv 混合，
   * 靠 target_type 区分）→ 回落 search() 后按 mediaType 过滤。
   * 分页以混合结果的 total 估算：过滤后条数偏少是预期的，多翻一次空页由
   * SearchPage.loadMore 的连翻护栏兜住（不会死循环，page 超过 totalPages 即停）。
   */
  async searchByType(query        , mediaType                , page         )                               {
    const all = await this.search(query, page ?? 1);
    return {
      page: all.page,
      results: all.results.filter((m           ) => m.mediaType === mediaType),
      totalResults: all.totalResults,
      totalPages: all.totalPages
    };
  }

  /** 榜单语义面板（装箱式：panel 降级为私有实现，只被本源 fetchSection 调用）。 */
          fetchPanel(panel        )                       {
    if (panel === 'trending_scroller') {
      return this.fetchRank('movie_hot_gaia', 1);
    }
    if (panel === 'popular_scroller') {
      return this.fetchRank('tv_real_time_hotest', 1);
    }
    Logger.w('DoubanSource', `panel ${panel} 无对应实现 → 返回空`);
    return Promise.resolve([]);
  }

  /**
   * 页面板块清单（装箱式，2026-11-01）：豆瓣底座按自己的能力组装。
   *
   * 首页舱位：热门电影/剧集（scroller·popular，gaia/实时热门榜）→ 豆瓣口碑榜
   * （chart_column：Top250/一周口碑/华语口碑剧 三榜前 N，官方榜单种子供数）→
   * 豆瓣高分电影/剧集（scroller·top，weekly best 榜）→ 华语电影/剧集
   * （scroller·discover，recommend 地区=华语）→ 动漫/综艺/纪录片（scroller·discover
   * 类型/形态词，TV_TAGS 全有映射）。
   * 发现页舱位：豆瓣高分电影/剧集 → 豆瓣口碑榜 → 精选榜单（playlist_row）→
   * 奖项典礼（awards，豆瓣独有）→ 热门推荐。
   *
   * ★ 与 TMDB 清单的差异即「底座自组装」的意义：豆瓣不下发「国产近一月」板块
   *   （日期区间不可表达），改以「华语」全量替代；「最近热播」面板是 TMDB 面板概念，
   *   豆瓣用「热门剧集」榜同义覆盖。每项都带 src='douban' 供执行时来源锁定。
   */
  async pageSections(scope        )                         {
    const src = 'douban';
    if (scope === 'discover') {
      return [
        { key: 'top_movie', title: '豆瓣高分电影', kind: SectionKind.SCROLLER, fetch: ScrollerFetch.TOP, mediaType: 'movie', src: src },
        { key: 'top_tv', title: '豆瓣高分剧集', kind: SectionKind.SCROLLER, fetch: ScrollerFetch.TOP, mediaType: 'tv', src: src },
        { key: 'charts', title: '豆瓣口碑榜', kind: SectionKind.CHART_COLUMN, ui: { topN: 4 }, src: src },
        { key: 'collections', title: '精选榜单', kind: SectionKind.PLAYLIST_ROW, src: src },
        { key: 'awards', title: '奖项典礼', kind: SectionKind.AWARDS, src: src },
        { key: 'trending', title: '热门推荐', kind: SectionKind.SCROLLER, fetch: ScrollerFetch.TRENDING, src: src }
      ];
    }
    // 首页（用户定版 2026-11-01）：只采用影视横向滑动列表，豆瓣口碑榜（chart_column）挪入发现页
    return [
      { key: 'popular_movie', title: '热门电影', kind: SectionKind.SCROLLER, fetch: ScrollerFetch.POPULAR, mediaType: 'movie', src: src },
      { key: 'popular_tv', title: '热门剧集', kind: SectionKind.SCROLLER, fetch: ScrollerFetch.POPULAR, mediaType: 'tv', src: src },
      { key: 'top_movie', title: '豆瓣高分电影', kind: SectionKind.SCROLLER, fetch: ScrollerFetch.TOP, mediaType: 'movie', src: src },
      { key: 'top_tv', title: '豆瓣高分剧集', kind: SectionKind.SCROLLER, fetch: ScrollerFetch.TOP, mediaType: 'tv', src: src },
      // 华语：discoverRecommend 对 withOriginalLanguage='zh'（无 region）映射「华语」地区词
      { key: 'cn_movie', title: '华语电影', kind: SectionKind.SCROLLER, fetch: ScrollerFetch.DISCOVER, mediaType: 'movie',
        discover: { sortBy: 'popularity.desc', withOriginalLanguage: 'zh' }, src: src },
      { key: 'cn_tv', title: '华语剧集', kind: SectionKind.SCROLLER, fetch: ScrollerFetch.DISCOVER, mediaType: 'tv',
        discover: { sortBy: 'popularity.desc', withOriginalLanguage: 'zh' }, src: src },
      { key: 'anime', title: '动漫', kind: SectionKind.SCROLLER, fetch: ScrollerFetch.DISCOVER, mediaType: 'tv',
        discover: { sortBy: 'popularity.desc', withGenres: '16' }, src: src },
      { key: 'variety', title: '综艺', kind: SectionKind.SCROLLER, fetch: ScrollerFetch.DISCOVER, mediaType: 'tv',
        discover: { sortBy: 'popularity.desc', withGenres: '10764|10767' }, src: src },
      { key: 'doc', title: '纪录片', kind: SectionKind.SCROLLER, fetch: ScrollerFetch.DISCOVER, mediaType: 'tv',
        discover: { sortBy: 'popularity.desc', withGenres: '99' }, src: src }
    ];
  }

  /**
   * 板块执行（装箱式唯一入口）：spec 只被本底座解释。
   * kind=chart_column → 官方榜单种子前三榜（Top250/一周口碑电影/华语口碑剧集）
   * 并发拉条目组装 RankedChart[]（榜单条目天然按名次排序，rank = 数组序 +1）。
   */
  /**
   * 筛选页 tab 清单（2026-11-01 全量换版）：词表对齐 tvbox csp_Douban 豆瓣源的分类
   * 习惯，并经 m.douban.com rexxar recommend **逐词端到端探针**验证（含组合）。
   *
   * ★ 换版原因（豆瓣服务端 2026-11 前后收紧，见类头「筛选」注释）：
   * - 旧分类档「热门/最新」两词已死（单独用也恒 0 条）→ 旧默认档「热门」让筛选页整体空白；
   * - selected_categories 已被服务端忽略，AND 语义完全由 tags 逗号组合承载；
   * - tv 通道「豆瓣高分」也已死（movie 通道存活）→ 分类词按通道分两份。
   *
   * 换版要点：
   * - ★ 分类档（分类 / 豆瓣高分 / 冷门佳片 / 经典）已按用户定版整体移除：只保留
   *   类型、形态、地区、年代、排序这些真正区分内容的维度；
   * - 每个 tab 都显式声明 fixed.mediaType（电影=movie，剧集/动漫/综艺/纪录片=tv），
   *   FilterPage 会把 fixed 并入筛选 payload；此前剧集 tab 缺该声明，点「剧集」实际
   *   落到 movie/recommend，是"点击剧集还是电影"的根因；
   * - 年代档升级为豆瓣官方口径：精确年 + 十年档（2010年代…60年代）+ 更早，全部验活；
   * - 排序对齐 csp_Douban：T 综合热度 / R 首播·上映时间 / S 高分优先；
   * - 地区选项仍用 code（CN/US/…），执行时映射豆瓣地区词——首页「国产电影/剧集」
   *   跳转带的 region=CN 预选因此天然兼容。
   */
  async pageFilters()                           {
    return this.filterSpecs();
  }

  filterSpecs()                  {
    const dim = (key        , title        , options                    )                => {
      return { key: key, title: title, options: options };
    };
    const regions                     = [
      { value: '', label: '全部' }, { value: 'CN', label: '中国大陆' }, { value: 'US', label: '美国' },
      { value: 'JP', label: '日本' }, { value: 'KR', label: '韩国' }, { value: 'GB', label: '英国' },
      { value: 'FR', label: '法国' }, { value: 'DE', label: '德国' }, { value: 'IN', label: '印度' },
      { value: 'HK', label: '中国香港' }, { value: 'TW', label: '中国台湾' },
      { value: 'TH', label: '泰国' }, { value: 'ES', label: '西班牙' }
    ];
    /* 年代档（2026-11-01 换版）：精确年 + 十年档 + 更早（逐词探针验证） */
    const eras                     = [
      { value: '', label: '全部' }, { value: '2026', label: '2026' }, { value: '2025', label: '2025' },
      { value: '2024', label: '2024' }, { value: '2023', label: '2023' }, { value: '2022', label: '2022' },
      { value: '2021', label: '2021' }, { value: '2020', label: '2020' }, { value: '2019', label: '2019' },
      { value: '2010年代', label: '2010年代' }, { value: '2000年代', label: '2000年代' },
      { value: '90年代', label: '90年代' }, { value: '80年代', label: '80年代' },
      { value: '70年代', label: '70年代' }, { value: '60年代', label: '60年代' },
      { value: '更早', label: '更早' }
    ];
    const sorts                     = [
      { value: 'T', label: '综合排序' }, { value: 'R', label: '最新上线' }, { value: 'S', label: '高分优先' }
    ];
    /* 类型词 = csp_Douban 电影类型表 ∩ 探针存活词（全部只走 tags） */
    const movieTypes                     = [
      { value: '', label: '全部' }, { value: '喜剧', label: '喜剧' }, { value: '爱情', label: '爱情' },
      { value: '动作', label: '动作' }, { value: '科幻', label: '科幻' }, { value: '悬疑', label: '悬疑' },
      { value: '惊悚', label: '惊悚' }, { value: '恐怖', label: '恐怖' }, { value: '犯罪', label: '犯罪' },
      { value: '剧情', label: '剧情' }, { value: '冒险', label: '冒险' }, { value: '战争', label: '战争' },
      { value: '奇幻', label: '奇幻' }, { value: '家庭', label: '家庭' }, { value: '历史', label: '历史' },
      { value: '音乐', label: '音乐' }, { value: '传记', label: '传记' }, { value: '歌舞', label: '歌舞' },
      // 2026-12-17 补「古装」：豆瓣电影标签实测 501 条（大话西游/满城尽带黄金甲等），剧集早已有此词。
      { value: '武侠', label: '武侠' }, { value: '灾难', label: '灾难' }, { value: '西部', label: '西部' },
      { value: '动画', label: '动画' }, { value: '纪录片', label: '纪录片' }, { value: '短片', label: '短片' },
      { value: '古装', label: '古装' }
    ];
    /* 剧集类型词（形态已由 fixedForm='电视剧' 固化，不再下发形态维度） */
    const tvTypes                     = [
      { value: '', label: '全部' }, { value: '喜剧', label: '喜剧' }, { value: '爱情', label: '爱情' },
      { value: '悬疑', label: '悬疑' }, { value: '动画', label: '动画' }, { value: '武侠', label: '武侠' },
      { value: '古装', label: '古装' }, { value: '家庭', label: '家庭' }, { value: '犯罪', label: '犯罪' },
      { value: '科幻', label: '科幻' }, { value: '恐怖', label: '恐怖' }, { value: '历史', label: '历史' },
      { value: '战争', label: '战争' }, { value: '动作', label: '动作' }, { value: '冒险', label: '冒险' },
      { value: '传记', label: '传记' }, { value: '剧情', label: '剧情' }, { value: '奇幻', label: '奇幻' },
      { value: '惊悚', label: '惊悚' }, { value: '灾难', label: '灾难' }, { value: '歌舞', label: '歌舞' },
      { value: '音乐', label: '音乐' }, { value: '真人秀', label: '真人秀' }, { value: '脱口秀', label: '脱口秀' }
    ];
    /* 动漫类型词（csp_Douban 动漫榜同款词表，全部验活） */
    const animeTypes                     = [
      { value: '', label: '全部' }, { value: '热血', label: '热血' }, { value: '搞笑', label: '搞笑' },
      { value: '恋爱', label: '恋爱' }, { value: '校园', label: '校园' }, { value: '科幻', label: '科幻' },
      { value: '奇幻', label: '奇幻' }, { value: '悬疑', label: '悬疑' }, { value: '治愈', label: '治愈' },
      { value: '运动', label: '运动' }, { value: '机甲', label: '机甲' }, { value: '少女', label: '少女' },
      { value: '少年', label: '少年' }
    ];
    /* 综艺形式词（csp_Douban 的「综艺形式」维，全部验活） */
    const varietyForms                     = [
      { value: '', label: '全部' }, { value: '真人秀', label: '真人秀' }, { value: '脱口秀', label: '脱口秀' },
      { value: '音乐', label: '音乐' }, { value: '歌舞', label: '歌舞' }
    ];
    return [
      {
        key: 'movie', title: '电影', fixed: { mediaType: 'movie' }, dims: [
          dim('type', '类型', movieTypes), dim('region', '地区', regions),
          dim('year', '年代', eras), dim('sort', '排序', sorts)]
      },
      {
        // 剧集形态固定「电视剧」：综艺/动漫/纪录片各有独立 tab，剧集这里不再展示形态维度。
        // fixedForm 由本底座在 fetchFilterPage 里读回并固化进 tags，页面不感知。
        key: 'tv', title: '剧集', fixed: { mediaType: 'tv', fixedForm: '电视剧' }, dims: [
          dim('type', '类型', tvTypes),
          dim('region', '地区', regions), dim('year', '年代', eras), dim('sort', '排序', sorts)]
      },
      {
        key: 'anime', title: '动漫', fixed: { mediaType: 'tv', fixedType: '动画' }, dims: [
          dim('type', '类型', animeTypes), dim('region', '地区', regions),
          dim('year', '年代', eras), dim('sort', '排序', sorts)]
      },
      {
        key: 'variety', title: '综艺', fixed: { mediaType: 'tv', fixedType: '综艺' }, dims: [
          dim('form', '形式', varietyForms), dim('region', '地区', regions),
          dim('year', '年代', eras), dim('sort', '排序', sorts)]
      },
      {
        key: 'doc', title: '纪录片', fixed: { mediaType: 'tv', fixedType: '纪录片' }, dims: [
          dim('region', '地区', regions), dim('year', '年代', eras), dim('sort', '排序', sorts)]
      }
    ];
  }

  /**
   * 筛选页取数（SectionKind.FILTER）：payload 只被本底座解释。
   * AND 语义全部由 rexxar recommend 的 tags 逗号组合承载（2026-11-01 换版：selected_categories
   * 已被服务端忽略，仅随 m.douban.com 请求形态保留；本方法所有取值都来自本底座自发布
   * 的选项（逐词探针验证），天然不会越界，仅地区 code 查不到词时防御性报错。
   */
          async fetchFilterPage(payload                        )                       {
    // 通道判定：每个 tab 都显式声明 fixed.mediaType（动漫/综艺/纪录片同为 tv），
    // FilterPage 原样并入 payload；缺省时按 fixedType 落 tv，避免旧调用落回 movie 通道。
    const fixedType         = (payload['fixedType'] ?? '').trim();
    const hasMediaType          = payload['mediaType'] !== undefined;
    const mediaType                 = hasMediaType
      ? (payload['mediaType'] === 'tv' ? 'tv' : 'movie')
      : (fixedType.length > 0 ? 'tv' : 'movie');
    const page         = Number(payload['page'] ?? '1') || 1;
    const cats                         = {};
    const tags           = [];
    // tab 固化类型（动漫=动画/综艺/纪录片）与用户所选类型互斥发布
    //（固定 tab 的 dims 里没有 type 维度），此处 picked 与 fixed 至多一个非空
    const typeWord         = (payload['type'] ?? payload['fixedType'] ?? '').trim();
    if (typeWord.length > 0) {
      cats['类型'] = typeWord;
      tags.push(typeWord);
    }
    // 形态/形式维度：剧集 tab 由 fixedForm='电视剧' 固化；综艺 tab 用 form 选形式。
    // 豆瓣没有对应的 selected_categories 桶，只进 tags。
    const formWord         = (payload['form'] ?? payload['fixedForm'] ?? '').trim();
    if (formWord.length > 0) {
      tags.push(formWord);
    }
    const regionCode         = payload['region'] ?? '';
    if (regionCode.length > 0) {
      const region         = DoubanSource.REGION_WORDS.get(regionCode) ?? '';
      if (region.length === 0) {
        throw new Error(`豆瓣筛选不支持该地区(${regionCode})`);
      }
      cats['地区'] = region;
      tags.push(region);
    }
    const year         = payload['year'] ?? '';
    if (year.length > 0) {
      tags.push(year);
    }
    // 分类档（豆瓣高分/冷门佳片/经典）已整体移除，不接收 payload['cat']。
    const sort         = payload['sort'] ?? 'T';
    // ★ 无筛选（默认电影 tab）：rexxar recommend 的 start=0 被榜单卡占位，实测仅 6 张
    //   subject；FilterPage 以「满 20 条」判 hasMore → 首屏不足即判无更多，用户看到
    //   「只有 6 个且不能加载更多」。改走 j 通道热门列表：每页稳定 20 条、page_start
    //   真分页（实测 0/20/40 各 20 条且内容不同）。有筛选时 j 通道词表不覆盖，仍走 rexxar。
    if (Object.keys(cats).length === 0 && tags.length === 0) {
      const sb         = sort === 'S' ? 'vote_average.desc'
        : sort === 'R' ? 'primary_release_date.desc' : '';
      return this.discoverJ(mediaType, { page: page, sortBy: sb });
    }
    // 有筛选：rexxar 每请求夹带约 5% 榜单卡，取 40 才稳定够 20 张有效 subject。
    return this.recommendByWords(mediaType, cats, tags, sort, page, 40);
  }

  /**
   * rexxar recommend 底层执行（discoverRecommend / fetchFilterPage 共用）：
   * 词已映射完毕（cats/tags），只负责请求、分页与 subject 卡片解析。
   * fetchCount 默认 20（scroller 用）；筛选页传 40 以抵消榜单卡占位。
   */
          async recommendByWords(mediaType                , cats                        ,
    tags          , sort        , page        ,
    fetchCount         = DoubanSource.PAGE_SIZE)                       {
    const type = mediaType === 'tv' ? 'tv' : 'movie';
    const qp                         = {
      'refresh': '0',
      'start': `${(page - 1) * fetchCount}`,
      'count': `${fetchCount}`,
      'uncollect': 'false',
      'selected_categories': JSON.stringify(cats)
    };
    if (sort.length > 0 && sort !== 'T') {
      qp['sort'] = sort;
    }
    if (tags.length > 0) {
      qp['tags'] = tags.join(',');
    }
    const data = await this.getRexxarJson(`/${type}/recommend`, 0, qp, `https://m.douban.com/${type}/`);
    const items = DoubanJson.arr(data, 'items');
    const out              = [];
    for (let i = 0; i < items.length; i++) {
      const it = DoubanJson.obj(items[i]);
      // 首条可能是 chart 榜单卡（豆瓣把相关榜单插在结果最前）→ 只收 subject 影片条目
      if (DoubanJson.str(it, 'card') !== 'subject') {
        continue;
      }
      const m = DoubanJson.mapRecommendSubject(it, mediaType);
      if (m !== undefined) {
        out.push(m);
      }
    }
    return out;
  }

  async fetchSection(spec             )                  {
    if (spec.kind === SectionKind.SCROLLER) {
      const mt                 = (spec.mediaType === 'tv' ? 'tv' : 'movie')                  ;
      if (spec.fetch === ScrollerFetch.DISCOVER) {
        if (spec.discover === undefined) {
          return Promise.reject        (new Error(`板块 ${spec.key} 缺 discover 条件`));
        }
        return this.discover(mt, spec.discover);
      }
      if (spec.fetch === ScrollerFetch.PANEL) {
        return this.fetchPanel(spec.panel ?? '');
      }
      if (spec.fetch === ScrollerFetch.TRENDING) {
        return this.fetchTrending('all', 1);
      }
      if (spec.fetch === ScrollerFetch.TOP) {
        return this.fetchTopRated(mt, 1);
      }
      return this.fetchPopular(mt, 1);
    }
    if (spec.kind === SectionKind.PLAYLIST_ROW) {
      return this.fetchDiscoverCollections();
    }
    if (spec.kind === SectionKind.AWARDS) {
      return this.fetchDiscoverAwards();
    }
    if (spec.kind === SectionKind.CHART_COLUMN) {
      return this.buildCharts(spec);
    }
    if (spec.kind === SectionKind.FILTER) {
      return this.fetchFilterPage(spec.payload ?? {});
    }
    return Promise.reject        (new Error(`douban 不认识板块舱位 ${spec.kind}（${spec.key}）`));
  }

  /**
   * 豆瓣口碑榜（chart_column 舱）：官方榜单种子（DiscoverSeeds.DOUBAN_COLLECTION_SEEDS）取前三个
   * 适合做榜的 slug，逐榜 `fetchCollectionBySlug` 拿排名条目，各取 ui.topN 名。
   * 单榜失败只少一个榜（榜单卡片少一张，不掀整块）；全部失败返回空数组
   * （SectionRow 同进同出整段不渲染，与其它板块口径一致）。
   */
          async buildCharts(spec             )                         {
    const topN         = spec.ui?.topN ?? 4;
    // 榜种子前三个（Top250 / 一周口碑电影 / 华语口碑剧集），与精选榜单区共用一份种子
    const seeds                    = DOUBAN_COLLECTION_SEEDS.slice(0, 3);
    const res                                          = await ConcurrentPool.run                      (
      seeds.map((s                 )                                        => {
        return ()                                => this.fetchCollectionBySlug(s.slug);
      }),
      3
    );
    const out                = [];
    for (let i = 0; i < seeds.length; i++) {
      const detail                                   = res[i];
      if (detail === undefined) {
        continue; // 单榜失败不掀整块
      }
      const items               = [];
      const parts              = detail.parts ?? [];
      for (let k = 0; k < parts.length && items.length < topN; k++) {
        items.push({ rank: k + 1, movie: parts[k] });
      }
      if (items.length > 0) {
        out.push({ key: seeds[i].slug, name: seeds[i].name, items: items });
      }
    }
    return out;
  }

  /** 能力清单（DataHub 派发前校验；豆瓣无热门人物/猜你喜欢能力，缺省即真不支持）。 */
  capabilities()           {
    return [
      DataCap.TRENDING, DataCap.TOP_RATED, DataCap.POPULAR, DataCap.DISCOVER,
      DataCap.SECTIONS, DataCap.SECTION, DataCap.FILTERS,
      DataCap.SEARCH, DataCap.SEARCH_PERSON, DataCap.SEARCH_COLLECTION,
      DataCap.DETAIL, DataCap.SEASON_EPISODES, DataCap.SEASONS, DataCap.CREDITS,
      DataCap.PERSON_DETAIL, DataCap.PERSON_CREDITS, DataCap.PERSON_PHOTOS,
      DataCap.COLLECTION, DataCap.AWARDS, DataCap.AWARD_CEREMONY,
      DataCap.RELATED_COLLECTIONS, DataCap.POSTERS, DataCap.BACKDROPS, DataCap.COMMENTS,
      DataCap.COMMENT_FULL, DataCap.RECOMMENDATIONS,
      DataCap.DETAIL_BLOCKS, DataCap.PERSON_BLOCKS,
      DataCap.LOGOS, DataCap.PROVIDERS
    ];
  }

  /**
   * 详情页区块清单（装箱式 P4）：豆瓣底座按自己的端点能力装配。
   * - 猜你喜欢下发（2026-11-15 接线）：frodo /movie/{id}/recommendations 实测可用
   *   （旧笔记 404 的是 rexxar /recommend——端点不同名，见 getRecommendations 注释）；
   * - 相关合集（豆列）与奖项是豆瓣招牌 → 都下发；
   * - 分季只对 tv 下发；
   * - 播放平台**不进区块清单**（2026-11-28 二版）：页面以徽章挂在基础信息区，数据走
   *   detail.providers 槽位（豆瓣经 Wikidata 桥映射 TMDB id 复用，见 getWatchProviders）。
   */
  detailBlocks(mediaType        )                    {
    const list                    = [
      { key: 'tagline', kind: DetailBlockKind.TAGLINE, title: '' },
      { key: 'bio', kind: DetailBlockKind.BIO, title: '简介' },
      { key: 'trailers', kind: DetailBlockKind.TRAILERS, title: '预告片' },
      { key: 'credits', kind: DetailBlockKind.CREDITS, title: '演员' },
      { key: 'comments', kind: DetailBlockKind.COMMENTS, title: '影评' }
    ];
    if (mediaType === 'tv') {
      list.push({ key: 'seasons', kind: DetailBlockKind.SEASONS, title: '分季' });
    }
    list.push({ key: 'posters', kind: DetailBlockKind.POSTERS, title: '海报' });
    list.push({ key: 'backdrops', kind: DetailBlockKind.BACKDROPS, title: '剧照' });
    list.push({ key: 'recs', kind: DetailBlockKind.RECS, title: '猜你喜欢' });
    list.push({ key: 'awards', kind: DetailBlockKind.AWARDS, title: '奖项提名' });
    list.push({ key: 'playlists', kind: DetailBlockKind.PLAYLISTS, title: '相关合集' });
    return list;
  }

  /** 影人页区块清单（装箱式 P4）：豆瓣有影人图库（/celebrity/{id}/photos）→ photos 下发。 */
  personBlocks()                    {
    return [
      { key: 'info', kind: PersonBlockKind.INFO, title: '' },
      { key: 'bio', kind: PersonBlockKind.BIO, title: '简介' },
      { key: 'photos', kind: PersonBlockKind.PHOTOS, title: '照片' },
      { key: 'known_for', kind: PersonBlockKind.KNOWN_FOR, title: '知名作品' },
      { key: 'filmography', kind: PersonBlockKind.FILMOGRAPHY, title: '全部作品' }
    ];
  }

  /** 搜索 tab（底座自决）：豆瓣没有 TMDB 的「电影/剧集」专用搜索端点差异 → 影视/影人/片单。 */
  searchTabs()                  {
    return [
      { key: SearchTabKey.ALL, title: '影视' },
      { key: SearchTabKey.PERSON, title: '影人' },
      { key: SearchTabKey.COLLECTION, title: '片单' }
    ];
  }

  /* ==================== 详情能力 ==================== */

  async getDetail(_mediaType           , id        )                        {
    const data = await this.getJson(`/movie/${id}`, {});
    return DoubanJson.mapDetail(data);
  }

  /**
   * 评论列表（2026-11-11）：frodo /movie/{id}/reviews **长评**。
   * ★ 探针实证（tools/douban_expand_probe.py）：短评 /movie/{id}/comments 在 frodo 与
   *   rexxar 双通道均 404（勿再试）；长评 200。响应：
   *   { total, reviews: [{ title, abstract, user: { name, avatar }, rating: { value 0-5 } | null,
   *     useful_count, comments_count, create_time 'yyyy-MM-dd HH:mm:ss' }] }。
   *   rating.value ×2 归一到全 App 的 0-10 语汇；title 进 MediaComment.title（影评标题一行）。
   */
  /** Logo 图（TMDB 独有端点）：豆瓣无 logo 数据 → 确定性拒绝（不计熔断） */
  /**
   * Logo 图（2026-11-14 豆瓣开口）：豆瓣没有 logo 数据，但可以**不依赖 tmdb-api 层**，
   * 全网页链路拿到 —— 豆瓣 id →（Wikidata 桥）→ TMDB id → 抓 www.themoviedb.org 的
   * SSR 图片页。与 TmdbApi.getAwards 同一通道（网页端无需 token；2026-11-27 起
   * 403 改为 SHA-256 PoW 挑战，由 HttpClient 自动解算过验），满足「开箱即用 +
   * 不调用 tmdb source 的 api 层」。
   *
   * 页面结构（movie/278、tv/1399 双样探针 2026-11-14）：每个 logo 卡片有
   *   `<a href="https://image.tmdb.org/t/p/original/{file_path}" …>{宽}x{高}</a>`（PNG 才有尺寸，
   *   SVG 无）→ 正则同时拿到 file_path 与宽高比，正好对齐 TmdbApi.getLogoUrl 的
   *   `相对路径|宽高比` 负载契约 —— 消费端（DetailPage hero + AppImage 候选链）零改动，
   *   镜像/代理/DNS 全套自动生效。
   *
   * 语言档位：页面支持 `?language=` 服务端过滤（zh-CN 实测生效，条目子集变化）→
   *   按 zh-CN → 原文语言(origLang) → 不带参（全部）三档依次取，命中即回。
   * 失败语义：桥失败/无映射 → reject 带「不支持」；页面三档全失败也 reject；
   *   有档位成功但均无 logo → 返回 ''（真没有 logo，缓存 EMPTY 合法）。
   *   ★ 单档失败不整体放弃（2026-11-27 真机案）：继续下一语言档，全部失败才 reject。
   */
  async getLogo(mediaType           , id        , origLang        , variant         = 'large')                  {
    // ★ tmdbIdOf 短路径（2026-11-14 真机排查）：只要 tmdb id，wikidata 国内不可达时
    //   快速降级（~8s），不再陪 lookup 里的页面路一起干等。
    const tmdbId         = await DoubanImdbBridge.tmdbIdOf(id)
      .catch((e        )         => {
        Logger.w('DoubanSource', `logo 映射失败 douban=${id}: ${(e         ).message}`);
        return 0;
      });
    if (tmdbId <= 0) {
      return Promise.reject(new Error('豆瓣 logo 不支持：无 TMDB 映射（wikidata 不可达或无该条目）'));
    }
    // ★ 2026-11-28 一步到位快路：既然已拿到 TMDB id，且用户配置了 API 令牌，
    //   直接走官方 API /3/{type}/{id}/images（一次 JSON 请求，零网页反爬）。
    //   网页 SSR 路仅作无令牌时的兜底 —— 真机实证它要过 SHA-256 PoW，worker
    //   抽取偶发失败 + 30s 超时，用户往往在 logo 到位前已离开详情页。
    if (TmdbApi.hasKey()) {
      try {
        const direct         = await TmdbApi.getLogoUrl(mediaType, tmdbId, origLang, variant);
        Logger.i('DoubanSource', `TMDB API logo 一步到位（douban=${id} tmdb=${tmdbId}）`);
        return direct;
      } catch (e) {
        Logger.w('DoubanSource', `TMDB API logo 失败，回退网页路 douban=${id}: ${(e         ).message}`);
      }
    }
    // 语言档位序列（与 TmdbApi.getLogoUrl 同序：zh → 原文语言 → 任意）
    const tiers           = ['zh-CN'];
    const lang         = (origLang ?? '').trim();
    if (lang.length > 0 && lang !== 'zh' && lang !== 'zh-CN') {
      tiers.push(lang);
    }
    tiers.push('');
    let failedTiers         = 0;
    for (let t = 0; t < tiers.length; t++) {
      const q         = tiers[t].length > 0 ? `?language=${encodeURIComponent(tiers[t])}` : '';
      const url         = `https://www.themoviedb.org/${mediaType}/${tmdbId}/images/logos${q}`;
      try {
        // ★ 2026-11-27：网页 403 已升级为 SHA-256 PoW 挑战（data-salt/challenge/
        //   signature/max）→ getStringSolvingChallenge 自动解算换过验 cookie；
        //   旧 data-cookie/data-token 握手仍兼容。
        const html         = await HttpClient.getStringSolvingChallenge({
          url,
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
            'Accept-Language': 'zh-CN,zh;q=0.9'
          },
          connectTimeout: 10000,
          readTimeout: 12000,
          retries: 0
        });
        const pick         = DoubanSource.pickWebLogo(html);
        if (pick.length > 0) {
          Logger.i('DoubanSource', `网页 logo 命中（douban=${id} tmdb=${tmdbId} lang=${tiers[t] || 'all'}）`);
          return pick;
        }
      } catch (e) {
        failedTiers++;
        Logger.w('DoubanSource', `网页 logo 抓取失败 douban=${id} tier=${tiers[t] || 'all'}: ${(e         ).message}`);
        // 单档失败不放弃：下一档可能有数据（或挑战 cookie 在上一档已解出）
      }
    }
    if (failedTiers === tiers.length) {
      return Promise.reject(new Error('豆瓣 logo 不支持：网页抓取全档失败'));
    }
    Logger.i('DoubanSource', `网页 logo 三档全空（douban=${id} tmdb=${tmdbId}）→ 无 logo`);
    return '';
  }

  /**
   * 播放平台（2026-11-28）：豆瓣自身无平台端点（网页端"在线观看"是广告合作位，
   * 无结构化数据）→ 经 DoubanImdbBridge 映射 TMDB id 后复用（getLogo 同款桥接模式）。
   * ★ 与 TMDB 底座同口径分工：**TV 走 networks**（与 TMDB 网页「播出平台」同源；
   *   watch/providers 的 CN 区经常整区缺失，兜底会拿到错误区域的平台）；电影走
   *   watch/providers。logo 负载/相对路径口径完全一致。
   * ★ 只走 API 快路（需用户配置 TMDB 令牌）：无令牌或映射失败直接 reject ——
   *   不做网页路兜底（不值得为装饰性徽章再拉一遍 PoW 链）。页面 catch 后不渲染。
   */
  async getWatchProviders(mediaType           , id        )                                {
    const tmdbId         = await DoubanImdbBridge.tmdbIdOf(id)
      .catch((e        )         => {
        Logger.w('DoubanSource', `播放平台映射失败 douban=${id}: ${(e         ).message}`);
        return 0;
      });
    if (tmdbId <= 0) {
      return Promise.reject(new Error('豆瓣播放平台不支持：无 TMDB 映射'));
    }
    if (!TmdbApi.hasKey()) {
      return Promise.reject(new Error('豆瓣播放平台不支持：未配置 TMDB 令牌'));
    }
    const providers                       = mediaType === 'tv'
      ? await TmdbApi.getTvNetworks(tmdbId)
      : await TmdbApi.getWatchProviders(mediaType, tmdbId);
    Logger.i('DoubanSource', `播放平台桥接命中（douban=${id} tmdb=${tmdbId} n=${providers.length}）`);
    return providers;
  }

  /**
   * 从 logos 页 HTML 挑一个 logo：正则捕 `image.tmdb.org/t/p/original/{path}"…{宽}x{高}`。
   * PNG 优先（端侧 Image 对 svg 兼容性一般，与 TmdbApi.getLogoUrl 同口径）；
   * 同档重复条目（缩略图 + 原图）按首次出现去重。
   */
          static pickWebLogo(html        )         {
    // ★ 捕获组带上前导斜杠（2026-11-15 白板案）：TMDB API 侧 file_path 恒是 `/xxx.png`
    //   形态，消费端 tmdbRelCandidates 拼 `${host}/${sz}${relPath}` 就靠这个斜杠 ——
    //   网页路只捕文件名会拼出 `.../original{文件名}`（original 与文件名粘连，实测 404，
    //   AppImage 全候选失败 → 占位白板）。再留一道防御：无论如何保证 `/` 开头。
    const re = /image\.tmdb\.org\/t\/p\/original(\/[A-Za-z0-9_.-]+\.(?:png|jpe?g|webp))"[\s\S]{0,160}?(\d{2,5})x(\d{2,5})\s*</g;
    const seen              = new Set();
    let fallback         = '';
    let m                        ;
    while ((m = re.exec(html)) !== null) {
      const raw         = m[1];
      const path         = raw.startsWith('/') ? raw : `/${raw}`;
      if (!path || seen.has(path)) {
        continue;
      }
      seen.add(path);
      const w         = Number(m[2]);
      const h         = Number(m[3]);
      const ratio         = (Number.isFinite(w) && Number.isFinite(h) && w > 0 && h > 0) ? w / h : 0;
      const payload         = `${ratio > 0 ? `${path}|${ratio.toFixed(3)}` : path}`;
      if (path.endsWith('.png')) {
        return payload;
      }
      if (fallback.length === 0) {
        fallback = payload;
      }
    }
    return fallback;
  }

  /**
   * 评论列表（2026-11-15 补齐版）：**长评 + 短评合成序列，每页恒补齐 20 条**。
   *
   * ★ 探针实证（tools/_trash 2026-11-14 双探针）：
   *   - frodo /movie/{id}/reviews 的 total（15057）是假的，**start≥40 一律返回空** ——
   *     长评只有前 40 条；且多数影片长评不足 40 条，第 2 页就 <20；
   *   - frodo 短评以 /movie/{id}/interests 形态复活：实测可翻 120 条，形态
   *     { comment, rating{...}, user{...}, vote_count, create_time }。
   *
   * ★★ 为什么必须补齐（2026-11-15 二轮，id 修复后依旧「拿不全」的根因）：
   *   弹窗 done 判据 = **页 <20 收手** —— 长评第 2 页通常不足 20 条，在长评段
   *   就提前 done，短评段 120 条从未被拉过（「豆瓣评论又拿不全」真因；id 去重
   *   只是 bangumi 的同型病，豆瓣主病在这里）。所以源侧必须保证：**只要后面
   *   还有内容，每页都凑满 20 条**，页<20 才是真正的「全部拉完」信号。
   *
   * ★ 算法（长评耗尽点 memo 化，顺序访问语义下精确）：
   *   R = reviewTotals[id]（memo，undefined=未知）：
   *   - R 已知且 s≥R → 整页走 interests，offset = s − R（跨段无缝衔接）；
   *   - 否则拉 reviews(s,20)：满页直接回；不足页 → R = s+n 记 memo，
   *     剩余槽位用 interests(0, 20−n) 补齐（interests 段全局起点=R）。
   *   下一次请求 s+20 时 R 已知 → interests(s+20−R) 精准续接，零重叠零遗漏。
   */
  async getComments(_mediaType           , id        , start         = 0)                          {
    const s         = start < 0 ? 0 : start;
    const memoKey         = `${id}`;
    const rTotal                     = DoubanSource.reviewTotals.get(memoKey);
    if (rTotal !== undefined && s >= rTotal) {
      return DoubanSource.fetchInterestsPage(this, id, s - rTotal);
    }
    const d = await this.getJson(`/movie/${id}/reviews`, { start: `${s}`, count: '20' });
    const arr = DoubanJson.arr(d, 'reviews');
    const out                 = [];
    for (let i = 0; i < arr.length; i++) {
      out.push(DoubanSource.mapReview(DoubanJson.obj(arr[i]), s + i));
    }
    if (arr.length === DoubanSource.DOUBAN_COMMENT_PAGE) {
      return out;
    }
    // 长评在本页耗尽：记 memo，剩余槽位用短评头部补齐（interests 全局起点 = R）
    DoubanSource.reviewTotals.set(memoKey, s + arr.length);
    const pad                 = await DoubanSource.fetchInterestsRaw(this, id, 0,
      DoubanSource.DOUBAN_COMMENT_PAGE - out.length);
    Logger.i('DoubanSource', `评论页 start=${s} 长评=${out.length} 补短评=${pad.length}`);
    return out.concat(pad);
  }

  /** 长评耗尽点 memo（subject id → reviews 实际总量）：页补齐算法的跨页状态 */
          static          reviewTotals                      = new Map();

  /** 短评整页拉取（offset 为 interests 段内偏移） */
          static fetchInterestsPage(self              , id        , offset        )                          {
    return DoubanSource.fetchInterestsRaw(self, id, offset, DoubanSource.DOUBAN_COMMENT_PAGE);
  }

  /**
   * 短评拉取 + 过滤空标记：只收真有短评的条目（纯打分/标记无文字的不上界面）；
   * id 兜底 = interests 段内绝对下标（offset+i，跨页必唯一）。
   * offset≥120 显式给空（探针实证 start≥120 恒空，绝不陪跑）。
   */
          static fetchInterestsRaw(self              , id        , offset        ,
    need        )                          {
    if (need <= 0 || offset >= 120) {
      return Promise.resolve([]);
    }
    return self.getJson(`/movie/${id}/interests`, { start: `${offset}`, count: `${need}` })
      .then((d                        )                 => {
        const arr = DoubanJson.arr(d, 'interests');
        const out                 = [];
        for (let i = 0; i < arr.length; i++) {
          const x = DoubanJson.obj(arr[i]);
          if (DoubanJson.str(x, 'comment').trim().length === 0) {
            continue;
          }
          out.push(DoubanSource.mapInterest(x, offset + i));
        }
        return out;
      });
  }

  /** 长评页/短评页宽（frodo count 与页面步进同款 20） */
          static          DOUBAN_COMMENT_PAGE         = 20;

  /**
   * 长评 → MediaComment（title 进标题行；photos[] 直下发；hasFull=true 可拉全文）。
   * ★ id 兜底用全库绝对下标（offset+i，跨页必唯一）——frodo reviews 响应若缺 id 键，
   *   页内下标会在第 2 页从 0 重来，与第 1 页全同 → 弹窗 id 去重全判重（bangumi 同款案）。
   */
          static mapReview(r                        , abs        )               {
    const user = DoubanJson.obj(r, 'user');
    const rating = DoubanJson.ratingValue(r); // 0-5（无打分 = 0）
    const hasRating = DoubanJson.obj(r, 'rating') !== undefined
      && Object.keys(DoubanJson.obj(r, 'rating')).length > 0;
    const created = DoubanJson.str(r, 'create_time');
    return {
      id: `douban-review-${DoubanJson.str(r, 'id') || abs}`,
      author: DoubanJson.str(user, 'name'),
      avatar: DoubanJson.str(user, 'avatar'),
      title: DoubanJson.str(r, 'title'),
      content: DoubanJson.str(r, 'abstract'),
      date: created.length >= 16 ? created.slice(0, 16) : created,
      rating: hasRating && rating > 0 ? rating * 2 : -1,
      likes: DoubanJson.num(r, 'useful_count'),
      photos: DoubanSource.mapReviewPhotos(r),
      hasFull: true,
      replies: []
    }                ;
  }

  /**
   * 短评（interests 标记）→ MediaComment（无标题无配图、content 即全文、hasFull=false）。
   * ★★ id 修复（2026-11-15 二轮）：探针文档里 interests 响应形态只有
   *   { comment, rating, user, vote_count, create_time }——**没有 id 键**，旧版
   *   `douban-interest-${id}` 全部塌成 `douban-interest-` → 弹窗按 id 去重全判重，
   *   第 2 页起整页被吞（「豆瓣评论又拿不全」根因，与 bangumi 下标 id 案同型）。
   *   现在真实 id（若上游补了）优先，兜底全库绝对下标（offset+i，跨页必唯一）。
   */
          static mapInterest(x                        , abs        )               {
    const user = DoubanJson.obj(x, 'user');
    const rating = DoubanJson.ratingValue(x);
    const hasRating = DoubanJson.obj(x, 'rating') !== undefined
      && Object.keys(DoubanJson.obj(x, 'rating')).length > 0;
    const created = DoubanJson.str(x, 'create_time');
    return {
      id: `douban-interest-${DoubanJson.str(x, 'id') || abs}`,
      author: DoubanJson.str(user, 'name'),
      avatar: DoubanJson.str(user, 'avatar'),
      title: '',
      content: DoubanJson.str(x, 'comment').trim(),
      date: created.length >= 16 ? created.slice(0, 16) : created,
      rating: hasRating && rating > 0 ? rating * 2 : -1,
      likes: DoubanJson.num(x, 'vote_count'),
      hasFull: false,
      replies: []
    }                ;
  }

  /**
   * 长评配图映射（2026-11-14）：photos[] → MediaCommentPhoto[]。
   * 每项形态（探针实证）：{ id, description, image: { large: { url, width, height }, … } }。
   * 取 large 档（评论场景足够）；无 url 的项丢弃。description = 作者配图说明（可空）。
   */
          static mapReviewPhotos(r                        )                      {
    const arr = DoubanJson.arr(r, 'photos');
    const out                      = [];
    for (let i = 0; i < arr.length; i++) {
      const ph = DoubanJson.obj(arr[i]);
      const img = DoubanJson.obj(ph, 'image');
      const large = DoubanJson.obj(img, 'large');
      const url = DoubanJson.str(large, 'url');
      if (url.length === 0) {
        continue;
      }
      out.push({
        url: url,
        width: DoubanJson.num(large, 'width'),
        height: DoubanJson.num(large, 'height'),
        caption: DoubanJson.str(ph, 'description').trim()
      }                     );
    }
    return out;
  }

  /**
   * 评论全文（2026-11-14）：frodo /review/{commentId}（免鉴权，探针实测 200）。
   * ★ 页面传回的 commentId 是合成 id（`douban-review-1000369`）—— 必须剥前缀再拼 URL，
   *   上一版直接拼 `/review/douban-review-…` → 404 → 展开永远失败回落摘要（真机实锤）。
   * 返回 content 的 HTML 清洗文本（保段落换行）；失败由 DataHub 串行兜底语义处理，
   * 页面 catch 后回落摘要展开，绝不静默给摘要冒充全文。
   */
  async getCommentFull(_mediaType           , _id        , commentId        )                  {
    const rawId         = commentId.startsWith('douban-review-')
      ? commentId.substring('douban-review-'.length)
      : commentId;
    Logger.i('DoubanSource', `评论全文拉取 commentId=${commentId} → rawId=${rawId}`);
    if (rawId.length === 0) {
      return Promise.reject(new Error('豆瓣评论全文不支持：commentId 缺失'));
    }
    const d = await this.getJson(`/review/${rawId}`, {});
    const html = DoubanJson.str(d, 'content');
    Logger.i('DoubanSource', `评论全文响应 rawId=${rawId} content=${html.length}B`);
    if (html.length === 0) {
      return Promise.reject(new Error('豆瓣评论全文不支持：content 为空'));
    }
    const text         = DoubanSource.cleanReviewHtml(html);
    Logger.i('DoubanSource', `评论全文清洗完成 rawId=${rawId} → ${text.length} 字`);
    return text;
  }

  /**
   * 长评正文 HTML → 段落文本：</p>→空行、<br>→换行、剥标签、解实体、压多余空行。
   * 豆瓣长评 content 是 <div id='content'><p>…</p>…</div> 形态（探针实证），
   * 无 <img>（图抽在 photos[] 字段，由 mapReviewPhotos 单独处理）。
   */
          static cleanReviewHtml(html        )         {
    let t         = html.replace(/<br\s*\/?>/gi, '\n');
    t = t.replace(/<\/p>/gi, '\n\n');
    t = t.replace(/<[^>]+>/g, '');
    const entities             = [
      ['&nbsp;', ' '], ['&amp;', '&'], ['&lt;', '<'], ['&gt;', '>'],
      ['&quot;', '"'], ['&#39;', '\''], ['&hellip;', '…'], ['&mdash;', '—']
    ];
    for (let i = 0; i < entities.length; i++) {
      t = t.split(entities[i][0]).join(entities[i][1]);
    }
    t = t.replace(/[ \t]+\n/g, '\n');
    t = t.replace(/\n{3,}/g, '\n\n');
    return t.trim();
  }

  /**
   * 剧集全季（2026-09-15 接线）：frodo /movie/{id}/seasons 返回同系列**兄弟季**的
   * 独立 subject 列表（不含自身；电影/单季剧 = 空数组）。
   * - 兄弟季标题即季号载体（'第二季'/'权力的游戏 第八季'）→ SeasonNumberParser.explicit
   *   解析，解析不出的兄弟条目跳过；豆瓣不返回集数 → episodeCount=0；
   * - 兄弟列表不含自身 → 用详情标题 parse 出当前季号补一条（与兄弟去重防御）；
   * - 端点失败 / 空数组 → 回退详情合成的单季（旧行为）。
   */
  async getSeasons(id        )                        {
    const detail = await this.getDetail('tv', id);
    let siblings               = [];
    try {
      const arr = await this.getJsonArray(`/movie/${id}/seasons`, {});
      for (let i = 0; i < arr.length; i++) {
        const s = DoubanJson.obj(arr[i]);
        const title = DoubanJson.str(s, 'title');
        const num = SeasonNumberParser.explicit(title);
        if (num <= 0) {
          continue;
        }
        const poster = DoubanJson.largeUrl(s, 'pic');
        siblings.push({
          seasonNumber: num,
          episodeCount: 0, // 兄弟季不返回集数
          name: title,
          posterPath: poster.length > 0 ? poster : DoubanJson.str(s, 'cover_url'),
          overview: DoubanJson.str(s, 'card_subtitle'),
          // ★ 兄弟季是**独立 subject**：必须带自己的 id，切季时才能查到那一季
          scopeId: DoubanJson.num(s, 'id'),
          baseTitle: SeasonNumberParser.split(title).baseTitle
        });
      }
    } catch (e) {
      Logger.w('DoubanSource', `全季列表失败 ${id} → 回退合成单季: ${(e         ).message}`);
    }
    if (siblings.length === 0) {
      return detail.seasons ?? [];
    }
    const curNum = SeasonNumberParser.parse(detail.title ?? '');
    const curCount = (detail.seasons !== undefined && detail.seasons.length > 0)
      ? detail.seasons[0].episodeCount : 0;
    const out               = [];
    for (let i = 0; i < siblings.length; i++) {
      if (siblings[i].seasonNumber !== curNum) {
        out.push(siblings[i]);
      }
    }
    out.push({
      seasonNumber: curNum, episodeCount: curCount,
      name: detail.title ?? '', posterPath: detail.posterPath, overview: '',
      // ★ 当前季的标识 = 本页详情自己的 id（切回本季时用它）
      scopeId: id,
      baseTitle: SeasonNumberParser.split(detail.title ?? '').baseTitle
    });
    out.sort((a            , b            ) => a.seasonNumber - b.seasonNumber);
    return out;
  }

  /**
   * 分集列表 —— ★★ 2026-10-15 起是**豆瓣底座的分集总入口**（编排从上层上收至此）。
   *
   * 背景：豆瓣没有分集端点（frodo `/tv/{id}/episodes`、rexxar 双通道、`/movie/{id}/episodes`
   * 实测全 404），但它**每条剧集详情都带 `episodes_count`（总集数）**，且实测准确
   * （鬼灭之刃 26、葬送的芙莉莲 28、庆余年第一季 46、权力的游戏第一季 10）。
   *
   * 编排（★ 2026-11-15 用户定版：360/TVmaze 标题匹配删除——不准；分集只走 imdb 精确反查）：
   *   ① season>0 → imdb（豆瓣页面 PoW 抓取优先/wikidata 兜底）→ **Simkl 分集反查**
   *      （零模糊：`/search/id?imdb=` → `/tv|anime/episodes/{simklId}`，见 SimklEpisodes）；
   *   ② Simkl 无映射/该季无集 → 本源按 `episodes_count` **合成**「第1集…第N集」
   *      —— 有集可选 ≫ 选集页空白（永不空手的最后保证）。
   * 上层不再有竞速链：TMDB 条目拿自己的 id 直取（TmdbApiSource.getSeasonEpisodes），
   * 豆瓣条目来源锁定到本方法。
   *
   * ★ 为什么这里的 id 一定是豆瓣 id（否则就会串片）：分集槽位带 src 请求一律**来源
   *   锁定**（RouteTable 默认 lockSource=true），而**全表非默认来源标记只有 `source: 'douban'`**
   *   → 走到本方法时 id 必是豆瓣 subject id。本方法也只读**自己**的详情，不做任何跨底座 id 映射。
   * ★ 集数缺失/守卫放弃时 **throw 带「不支持」语义的拒绝而不是返回空数组**
   *   （2026-10-10 二十三诊，配合分集槽位 allowEmpty=false）：返回 [] 会被 DataHub
   *   记为 EMPTY 源故障、累进熔断计数 —— 而"这部电影本来就没有集/守卫拒绝合成"
   *   不是豆瓣的故障，连累的是整个豆瓣底座（它同时供着首页/详情）。DataHub 对
   *   message 含「不支持」的错误豁免熔断记账（能力边界约定），且 reject 不写缓存。
   */
  async getSeasonEpisodes(id        , season        , titleHint         )                         {
    // ⓪ Simkl imdb 精确反查路：豆瓣 id →（豆瓣桌面页 PoW 抓取优先/wikidata 兜底）
    //   → IMDb → Simkl 全剧分集（按季过滤）。360/TVmaze 的标题匹配已删（2026-11-15
    //   用户定版「不准」）——id 反查零模糊，不再保留标题竞速这条不准的路。
    //   ★ 只对 tv 形态（season>0）发起；映射/反查任一落空 → 静默降级集数合成。
    if (season > 0) {
      const imdbId         = await DoubanImdbBridge.imdbOf(id)
        .catch((e        )         => {
          Logger.w('DoubanSource', `imdb 反查映射失败（降级集数合成） douban=${id}: ${(e         ).message}`);
          return '';
        });
      if (imdbId.length > 0) {
        const eps                = await SimklEpisodes.episodesByImdb(imdbId, season)
          .catch((e        )                => {
            Logger.w('DoubanSource', `Simkl 分集反查失败 imdb=${imdbId}: ${(e         ).message}`);
            return [];
          });
        if (eps.length > 0) {
          Logger.i('DoubanSource', `Simkl 分集命中 ${eps.length} 集（douban=${id} imdb=${imdbId} 第 ${season} 季）`);
          return eps;
        }
        Logger.i('DoubanSource', `Simkl 分集空（imdb=${imdbId} 第 ${season} 季无集/无映射）→ 降级集数合成`);
      }
    }
    // ① 合成兜底：按 episodes_count 造「第1集…第N集」
    const hint         = (titleHint ?? '').trim();
    const data = await this.getJson(`/movie/${id}`, {});
    // ★★ 季号自检（2026-09-19，本条专治「切第二季拿到第一季」）—— **先于标题自检执行**
    //   （2026-10-10 二十三诊调序）：豆瓣一条目 = 一季，传进来的 id 只对应**它自己那一季**。
    //   上层若沿用详情页的 id 切季（历史行为：id 不随 s 变），这里会拿 S1 的 subject 去满足
    //   "season=2" 的请求 → 先拿 /seasons 找到**真正那一季**的 subject。
    //   ★ 为什么必须调序：旧顺序里标题自检先跑，而页面传的 hint 是「基础名 第N季」——
    //     当 id 还是基础名 subject（scopeId 缺失/历史续看恢复）时，SourceTitleMatch 的
    //     季号守卫（候选没写季号 + 请求≥第2季 → 0 分）会在**纠正之前**把本可修复的场景
    //     拒成空数组。自检挪到纠正后、对**纠正后**的条目执行，两道自检各司其职。
    //   找不到就如实拒绝（宁可不给，也不把 S1 的 20 集标成 S2 的集）。
    let data2                         = data;
    const ownSeason         = SeasonNumberParser.parse(DoubanJson.str(data, 'title'));
    const wantSeason         = season > 0 ? season : 1;
    if (ownSeason !== wantSeason) {
      const fixed = await this.resolveSeasonSubject(id, wantSeason);
      if (fixed === undefined) {
        Logger.w('DoubanSource', `分集兜底放弃：subject ${id} 是第 ${ownSeason} 季，`
          + `请求第 ${wantSeason} 季且兄弟季里找不到对应条目（不拿本季集数冒充）`);
        return Promise.reject(new Error(`豆瓣分集合成不支持：subject ${id} 为第 ${ownSeason} 季，`
          + `请求第 ${wantSeason} 季且兄弟季里找不到对应条目`));
      }
      data2 = fixed.detail;
      Logger.i('DoubanSource', `分集兜底已纠正季号：请求第 ${wantSeason} 季 → `
        + `改用 subject ${fixed.id}（「${fixed.detail['title']}」，原 id ${id} 为第 ${ownSeason} 季）`);
    }
    // ★ 命名空间自检（把"这 id 一定是豆瓣的"从约定变成代码）：取回的详情标题必须与调用方
    //   给的剧名对得上。**对纠正后的条目做**（见上）—— 到这里 id 必是豆瓣 subject id
    //   （全表非默认来源标记只有 `source: 'douban'`，见分集槽位的来源锁定说明），
    //   这道自检只防「将来新增底座忘了维护分集链」时拿不相干影片的集数填选集页。
    if (hint.length > 0) {
      const hitTitle         = DoubanJson.str(data2, 'title');
      const score         = SourceTitleMatch.score(hitTitle,
        DoubanJson.str(data2, 'original_title'), hint);
      if (score <= 0) {
        Logger.w('DoubanSource', `分集兜底放弃：subject ${id} 标题「${hitTitle}」`
          + `与请求剧名「${hint}」不同源（跨命名空间自检）`);
        return Promise.reject(new Error(`豆瓣分集合成不支持：subject ${id} 标题「${hitTitle}」`
          + `与请求剧名「${hint}」不同源（跨命名空间自检）`));
      }
    }
    const count         = DoubanJson.num(data2, 'episodes_count');
    if (count <= 0 || count > DoubanSource.SYNTH_EPISODE_MAX) {
      Logger.i('DoubanSource', `分集兜底不适用：subject ${id} 集数=${count}（电影 / 豆瓣未标集数 / 异常大）`);
      return Promise.reject(new Error(`豆瓣分集合成不支持：subject ${id} 未提供可用集数(${count})`));
    }
    const out                = [];
    for (let i = 1; i <= count; i++) {
      out.push({
        episodeNumber: i,
        name: `第${i}集`,
        overview: '',
        stillPath: '',   // 豆瓣详情不下发分集剧照 → 页面走占位图（SeasonPage 已有分支）
        airDate: '',
        seasonNumber: season
      });
    }
    Logger.i('DoubanSource', `⚠ 无真分集来源 → 按豆瓣集数**合成** ${count} 集`
      + `（subject ${id}，第 ${season} 季；集名只有序号，这是预期内的降级）`);
    return out;
  }

  /**
   * 按季号在**同系列兄弟季**里找出真正那一季的 subject（找不到返回 undefined）。
   *
   * 用途：把「切季时沿用了别的季的 id」这一历史错配就地纠正 —— 上层传 id + season，
   * 本方法保证最终读的是 season 那一季的条目。全程只用豆瓣自己的数据（/movie/{id}/seasons），
   * 不跨底座、不做 id 猜测。
   *
   * ★ 兄弟季列表**不含自身**，故自身命中时由调用方短路（ownSeason === wantSeason）。
   * ★ 只认 `explicit`（标题明确写出季号）的条目：没写季号的条目是基础剧名，
   *   用匹配它去满足"第 N 季"就是串季（与 SourceTitleMatch 的季号守卫同一口径）。
   */
          async resolveSeasonSubject(id        , wantSeason        ) 
                                                                        {
    let arr           = [];
    try {
      arr = await this.getJsonArray(`/movie/${id}/seasons`, {});
    } catch (e) {
      Logger.w('DoubanSource', `季号纠正放弃：/seasons 失败 ${id}: ${(e         ).message}`);
      return undefined;
    }
    for (let i = 0; i < arr.length; i++) {
      const s = DoubanJson.obj(arr[i]);
      const sid         = DoubanJson.num(s, 'id');
      if (sid <= 0) {
        continue;
      }
      if (SeasonNumberParser.explicit(DoubanJson.str(s, 'title')) !== wantSeason) {
        continue;
      }
      try {
        const detail = await this.getJson(`/movie/${sid}`, {});
        return { id: sid, detail: detail };
      } catch (e) {
        Logger.w('DoubanSource', `季号纠正放弃：取兄弟季详情失败 ${sid}: ${(e         ).message}`);
        return undefined;
      }
    }
    return undefined;
  }

  async getCredits(_mediaType           , id        )                       {
    const data = await this.getJson(`/movie/${id}/celebrities`, {});
    const cast                   = [];
    const crew                   = [];
    const actors = DoubanJson.arr(data, 'actors');
    for (let i = 0; i < actors.length; i++) {
      const a = DoubanJson.obj(actors[i]);
      cast.push({
        id: DoubanJson.num(a, 'id'), source: 'douban',
        name: DoubanJson.str(a, 'name'),
        character: DoubanJson.str(a, 'character'),
        order: i, profilePath: DoubanJson.largeUrl(a, 'avatar')
      });
    }
    const directors = DoubanJson.arr(data, 'directors');
    for (let i = 0; i < directors.length; i++) {
      const d = DoubanJson.obj(directors[i]);
      crew.push({
        id: DoubanJson.num(d, 'id'), source: 'douban',
        name: DoubanJson.str(d, 'name'),
        job: 'Director', department: 'Directing',
        profilePath: DoubanJson.largeUrl(d, 'avatar')
      });
    }
    return { cast: cast, crew: crew };
  }

  /* ==================== 影人能力 ==================== */

  async fetchPersonDetail(id        )                            {
    const data = await this.getJson(`/celebrity/${id}`, {});
    const extra = DoubanJson.obj(data, 'extra');
    // 解析规则全在 PersonInfoParser（零依赖纯函数 → tools/person_info_test.mjs 直接跑真身）：
    // short_info = '职业 空格分隔 / 代表作串'，其余在 extra.info 的键值对里。
    const parsed                   = PersonInfoParser.parse(
      DoubanJson.arr(extra, 'info'), DoubanJson.str(extra, 'short_info'));
    const latin         = DoubanJson.str(data, 'latin_title');
    return {
      id: id, source: 'douban',
      name: DoubanJson.str(data, 'title'),
      profilePath: DoubanJson.personCover(data),
      biography: '', // frodo 影人接口无简介字段
      birthday: parsed.birthday, deathday: '',
      placeOfBirth: parsed.placeOfBirth, gender: parsed.gender,
      // 已知领域：只留「职业」段（旧实现塞了整串 short_info → 页面那个胶囊里
      // 会把职业和代表作糊成一大坨）。页面优先用 professions 渲染多标签，此处是兜底。
      knownForDepartment: parsed.professions.length > 0 ? parsed.professions.join(' ') : '',
      alsoKnownAs: parsed.alsoKnownAs, popularity: 0,
      professions: parsed.professions,
      knownForText: parsed.knownForText,
      latinName: latin,
      imdbId: parsed.imdbId,
      family: parsed.family
    };
  }

  async fetchPersonCredits(id        )                              {
    const data = await this.getJson(`/celebrity/${id}/works`, {
      'start': '0', 'count': '50', 'sort': 'year'
    });
    const works = DoubanJson.arr(data, 'works');
    const out                     = [];
    for (let i = 0; i < works.length; i++) {
      const w = DoubanJson.obj(works[i]);
      const work = DoubanJson.obj(w, 'work');
      const roles = DoubanJson.strArray(w, 'roles');
      const r = DoubanRoleParser.parse(roles);
      out.push({
        id: DoubanJson.num(work, 'id'), source: 'douban',
        title: DoubanJson.str(work, 'title'),
        character: r.character,
        job: r.job,
        department: r.department,
        isCast: r.isCast,
        posterPath: DoubanJson.coverUrl(work),
        mediaType: (DoubanJson.str(work, 'subtype') === 'tv' ? 'tv' : 'movie')             ,
        releaseDate: DoubanJson.str(work, 'year'),
        popularity: 0,
        voteAverage: DoubanJson.ratingValue(work),
        voteCount: DoubanJson.ratingCount(work)
      });
    }
    return out;
  }

  /**
   * roles 串的解析规则见 `DoubanRoleParser`（拆成零依赖模块 → tools/douban_role_test.mjs
   * 能直接 import 真身跑断言，不必维护镜像实现）。此处只做「豆瓣字段 → TmdbPersonCredit」的搬运。
   */

  /**
   * 影人照片集（frodo `/celebrity/{id}/photos`，2026-09-16 实测接线）。
   *
   * 这是**用户上传的影人图**（相册），不是影片图库：周星驰 1471 张、冷门影人 0 张
   * （`total:0` 时 `photos` 为空数组，页面整段不渲染 —— 这是正常状态，不是失败）。
   *
   * 只取 24 张：横向照片墙一次渲染几十张，每张 PixelMap 解出来 w×h×4B，
   * 大档（788×1000）会直接吃掉几百 MB；缩略图由页面用 `ImageHosts.doubanPhotoTier` 降到 `s` 档，
   * 这里存的是**最大档地址**（`image.large`），供全屏查看器与「保存原图」用。
   */
  async fetchPersonPhotos(id        )                            {
    const data = await this.getJson(`/celebrity/${id}/photos`, { 'start': '0', 'count': '24' });
    const photos = DoubanJson.arr(data, 'photos');
    const out                   = [];
    for (let i = 0; i < photos.length; i++) {
      const p = DoubanJson.obj(photos[i]);
      // largeUrl 三种形态全覆盖（string / {large:{url}} / {url}）——与影片 /photos 同一套取值；
      // large 缺失（异常形态）时退 normal，绝不因为档位缺失丢掉整张照片
      let url = DoubanJson.largeUrl(p, 'image');
      if (url.length === 0) {
        url = DoubanJson.largeUrl(DoubanJson.obj(p, 'image'), 'normal');
      }
      if (url.length === 0) {
        continue;
      }
      const large = DoubanJson.obj(DoubanJson.obj(p, 'image'), 'large');
      const w = DoubanJson.num(large, 'width');
      const h = DoubanJson.num(large, 'height');
      // 宽高比给页面算缩略图宽度用（豆瓣照片横竖都有）；缺失时按 3:4 兜底
      out.push({ path: url, aspectRatio: (w > 0 && h > 0) ? w / h : 0.75 });
    }
    return out;
  }

  /* ==================== 图片能力 ==================== */

  async getPosters(_mediaType           , id        )                            {
    return this.fetchPhotos(id, true);
  }

  async getBackdrops(_mediaType           , id        )                            {
    return this.fetchPhotos(id, false);
  }

          async fetchPhotos(id        , portrait         )                            {
    const data = await this.getJson(`/movie/${id}/photos`, { 'start': '0', 'count': '50' });
    const photos = DoubanJson.arr(data, 'photos');
    const out                   = [];
    for (let i = 0; i < photos.length; i++) {
      const p = DoubanJson.obj(photos[i]);
      const large = DoubanJson.obj(DoubanJson.obj(p, 'image'), 'large');
      const w = DoubanJson.num(large, 'width');
      const h = DoubanJson.num(large, 'height');
      const url = DoubanJson.hq(DoubanJson.str(large, 'url'));
      if (url.length === 0) {
        continue;
      }
      const ratio = h > 0 ? w / h : 0;
      // 海报 = 竖图（ratio<1）；剧照 = 横图（ratio>1）；豆瓣图库不区分海报/剧照，按宽高比分流
      if (portrait ? ratio < 1 : ratio >= 1) {
        out.push({ path: url, aspectRatio: ratio > 0 ? ratio : (portrait ? 0.666 : 1.778) });
      }
    }
    return out;
  }

  /**
   * 视频列表（2026-12-25 升级）：豆瓣详情 `/movie/{id}` 只带 1 条主预告片，
   * 完整视频在独立端点 `/movie/{id}/trailers`（type A 预告片 / B 片段 / C 花絮 / MV），
   * 另有 `/movie/{id}/videos` 的影评剪辑 / 解说视频（UGC）。两路并发取齐后按 id 去重，
   * 全部映射进统一 TrailerClip 契约，供影视详情预告片舱与发现页广场大屏共用。
   * 每条均带 `video_url` 直链（vt 与 sv 系列 doubanio.com mp4）与 `cover_url` 封面；
   * 两路皆空或皆失败时回落详情 trailers，保证弱网/老数据仍有一条主预告片。
   */
  async getTrailers(_mediaType           , id        )                         {
    const out                = [];
    const seen = new Set        ();
    const pushRow = (raw                    , prefix        , official         , fallbackType        )       => {
      const t = DoubanJson.obj(raw);
      const directUrl = DoubanJson.str(t, 'video_url');
      if (!/^https?:\/\//i.test(directUrl)) {
        return;
      }
      const rowId = DoubanJson.str(t, 'id');
      if (rowId.length === 0 || seen.has(prefix + rowId)) {
        return;
      }
      seen.add(prefix + rowId);
      const typeName = DoubanJson.str(t, 'type_name');
      const title = DoubanJson.str(t, 'title');
      out.push({
        key: rowId,
        title: title.length > 0 ? title : (official ? '预告片' : '视频'),
        site: 'Douban',
        type: typeName.length > 0 ? typeName : fallbackType,
        official: official,
        watchUrl: DoubanJson.str(t, 'sharing_url'),
        thumb: DoubanJson.hq(DoubanJson.str(t, 'cover_url')),
        directUrl: directUrl
      });
    };
    // ★ 真机 2026-12-25 教训：host.http 桥在 worker 侧同步阻塞，并发请求实际串行，
    //   且单次失败要吃「常规超时 + ECH 兜底 4s」。故三路严格串行 + 短超时，
    //   最坏总耗时 < PluginEngine.call 的 20s 硬超时，避免拖垮同批所有 intent。
    const officialRes = await this.getJson(`/movie/${id}/trailers`, {}, 5000).catch(()       => null);
    if (officialRes !== null) {
      const officialRows = DoubanJson.arr(officialRes, 'trailers');
      for (let i = 0; i < officialRows.length; i++) {
        pushRow(officialRows[i], 't_', true, '预告片');
      }
      // 补充路：UGC 影评剪辑/解说，尽力而为，失败静默跳过不影响官方视频返回。
      const videoRes = await this.getJson(`/movie/${id}/videos`, {}, 4000).catch(()       => null);
      if (videoRes !== null) {
        const videoRows = DoubanJson.arr(videoRes, 'videos');
        for (let i = 0; i < videoRows.length; i++) {
          pushRow(videoRows[i], 'v_', false, '剪辑');
        }
      }
    } else {
      // 主路失败回落详情自带 1 条主预告片，保证弱网仍有视频。
      const detailRes = await this.getJson(`/movie/${id}`, {}, 5000).catch(()       => null);
      if (detailRes !== null) {
        const detailRows = DoubanJson.arr(detailRes, 'trailers');
        for (let i = 0; i < detailRows.length; i++) {
          pushRow(detailRows[i], 't_', true, '预告片');
        }
      }
    }
    return out;
  }

  /* ==================== 筛选（discover：rexxar recommend 主路 + j 通道兜底） ==================== */

  /**
   * 双通道 discover（2026-09-18 升级）：
   * - **无任何筛选条件**（仅排序/翻页）→ 直接走 j 通道（默认「热门」池 500 条；
   *   recommend 的无条件态是豆瓣默认推荐小池，实测 total 常年仅个位数，体验回退）；
   * - 带类型/地区/语言/年份任一条件 → rexxar `/{type}/recommend` 主路（能力全景见类头
   *   「筛选」条目：类型多选 AND/地区/精确年份/四档排序）；请求层失败退 j 兜底。
   * ★ 能力边界类错误（某类型词/跨年区间不可表达）在 recommend 内直接 reject，**不退 j**：
   *   j 通道同样表达不了这些组合，退过去只会换一条错误消息。
   */
  async discover(mediaType                , params                )                       {
    const noFilter = (params.withGenres ?? '').length === 0
      && (params.region ?? '').length === 0 && (params.withOriginalLanguage ?? '').length === 0
      && (params.releaseDateGte ?? '').length === 0 && (params.releaseDateLte ?? '').length === 0;
    if (noFilter) {
      return this.discoverJ(mediaType, params);
    }
    try {
      return await this.discoverRecommend(mediaType, params);
    } catch (e) {
      const msg = (e         ).message ?? '';
      if (msg.indexOf('豆瓣筛选不支持') >= 0) {
        throw e; // 能力边界：j 通道也表达不了，直接上抛（DataHub 不计熔断）
      }
      Logger.w('DoubanSource', `recommend 通道失败（${msg}），退 j 通道`);
      return this.discoverJ(mediaType, params);
    }
  }

  /**
   * 主路：rexxar recommend。参数映射（探针依据 2026-09-18）：
   * - withGenres（TMDB id，可含 ',' 与 '|' 组）→ 豆瓣类型词，多词 = AND（`{"类型":"喜剧,爱情"}`）；
   * - region（TMDB country code）→ 豆瓣地区词；无 region 但 withOriginalLanguage='zh' →
   *   近似映射「华语」（华语 ⊇ 大陆/香港/台湾，HomeContent 国产分区语义，注释即约定）；
   * - releaseDateGte/Lte **同一年** → 年份词直接进 tags（`tags=喜剧,2024` 实测精确有效；
   *   跨年区间/单边日期豆瓣无法表达 → reject）；
   * - sortBy → T综合排序(默认)/U近期热度/R最新/S高分。
   * 分页：count=20/start=(page-1)*20；筛选池上限约 500 条，翻到底自然返回空数组。
   */
          async discoverRecommend(mediaType                , params                )                       {
    const type = mediaType === 'tv' ? 'tv' : 'movie';
    const words           = [];
    const genres = params.withGenres ?? '';
    if (genres.length > 0) {
      const parts = genres.split(',');
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i].trim();
        if (p.length === 0) {
          continue;
        }
        const w = DoubanSource.tagOf(type, p);
        if (w.length === 0) {
          throw new Error(`豆瓣筛选不支持该类型(${p})`);
        }
        if (words.indexOf(w) < 0) {
          words.push(w);
        }
      }
    }
    const regionCode = params.region ?? '';
    const lang = params.withOriginalLanguage ?? '';
    let region = '';
    if (regionCode.length > 0) {
      region = DoubanSource.REGION_WORDS.get(regionCode) ?? '';
      if (region.length === 0) {
        throw new Error(`豆瓣筛选不支持该地区(${regionCode})`);
      }
    } else if (lang === 'zh') {
      region = '华语';
    }
    const gte = params.releaseDateGte ?? '';
    const lte = params.releaseDateLte ?? '';
    let yearTag = '';
    if (gte.length > 0 && lte.length > 0) {
      const yg = gte.substring(0, 4);
      const yl = lte.substring(0, 4);
      if (/^\d{4}$/.test(yg) && yg === yl) {
        yearTag = yg;
      } else {
        throw new Error('豆瓣筛选不支持：跨年日期区间');
      }
    } else if (gte.length > 0 || lte.length > 0) {
      throw new Error('豆瓣筛选不支持：单边日期条件');
    }
    let sort = 'T';
    const sb = params.sortBy ?? '';
    if (sb.startsWith('vote_average') || sb.startsWith('vote_count')) {
      sort = 'S';
    } else if (sb.startsWith('primary_release_date') || sb.startsWith('first_air_date')) {
      sort = 'R';
    } else if (sb.startsWith('popularity')) {
      sort = 'U';
    }
    const cats                         = {};
    const tags           = [];
    if (words.length > 0) {
      cats['类型'] = words.join(',');
      tags.push(...words);
    }
    if (region.length > 0) {
      cats['地区'] = region;
      tags.push(region);
    }
    if (yearTag.length > 0) {
      tags.push(yearTag);
    }
    return this.recommendByWords(mediaType, cats, tags, sort, params.page ?? 1);
  }

  /**
   * 兜底：j 通道 /search_subjects（2026-09-15 接线）。
   * 能力边界（越界一律 reject，绝不静默给错数据）：仅 单类型(tag) + 排序(sort) + 翻页；
   * 地区/语言、年份、多类型 AND 均不可表达。
   */
          async discoverJ(mediaType                , params                )                       {
    const type = mediaType === 'tv' ? 'tv' : 'movie';
    if ((params.region ?? '').length > 0 || (params.withOriginalLanguage ?? '').length > 0) {
      return Promise.reject(new Error('豆瓣筛选不支持：地区/语言条件'));
    }
    if ((params.releaseDateGte ?? '').length > 0 || (params.releaseDateLte ?? '').length > 0) {
      return Promise.reject(new Error('豆瓣筛选不支持：年份条件'));
    }
    const genres = params.withGenres ?? '';
    let tag = '热门';
    if (genres.length > 0) {
      if (genres.indexOf(',') >= 0) {
        return Promise.reject(new Error('豆瓣筛选不支持：多类型组合'));
      }
      const mapped = DoubanSource.tagOf(type, genres);
      if (mapped.length === 0) {
        return Promise.reject(new Error(`豆瓣筛选不支持该类型(${genres})`));
      }
      tag = mapped;
    }
    let sort = 'recommend';
    const sb = params.sortBy ?? '';
    if (sb === 'vote_average.desc' || sb === 'vote_count.desc') {
      sort = 'rank';
    } else if (sb === 'primary_release_date.desc' || sb === 'first_air_date.desc') {
      sort = 'time';
    }
    const page = params.page ?? 1;
    const qp                         = {
      'type': type, 'tag': tag, 'sort': sort,
      'page_limit': `${DoubanSource.PAGE_SIZE}`,
      'page_start': `${(page - 1) * DoubanSource.PAGE_SIZE}`
    };
    const data = await this.getJJson('/search_subjects', qp);
    const items = DoubanJson.arr(data, 'subjects');
    const out              = [];
    for (let i = 0; i < items.length; i++) {
      const m = DoubanJson.mapJSubject(DoubanJson.obj(items[i]), mediaType);
      if (m !== undefined) {
        out.push(m);
      }
    }
    return out;
  }

  /** TMDB genre id（含 '|' 组）→ 豆瓣 tag；词表按 type 分两份（两通道词表完全不同） */
          static tagOf(type        , genres        )         {
    if (type === 'tv') {
      return DoubanSource.TV_TAGS.get(genres) ?? '';
    }
    return DoubanSource.MOVIE_TAGS.get(genres) ?? '';
  }

  /** movie 通道 tag 词表（FilterPage 全部 17 个类型药丸逐一实测有数据） */
          static buildMovieTags()                      {
    const m                      = new Map();
    m.set('28', '动作'); m.set('12', '冒险'); m.set('35', '喜剧'); m.set('80', '犯罪');
    m.set('18', '剧情'); m.set('10751', '家庭'); m.set('14', '奇幻'); m.set('36', '历史');
    m.set('27', '恐怖'); m.set('10402', '音乐'); m.set('9648', '悬疑'); m.set('10749', '爱情');
    m.set('878', '科幻'); m.set('16', '动画'); m.set('10770', '电视电影'); m.set('53', '惊悚');
    m.set('10752', '战争'); m.set('37', '西部');
    return m;
  }

  /**
   * tv 通道类型词（rexxar recommend 实测 tv 类型词全有效；j 通道仅 综艺/纪录片 两个形态词）。
   * 词表 = m.douban.com/tv explore「电视剧 21 词 + 综艺 4 词」（2026-09-18 探针全过）。
   * 无映射的 TMDB id（新闻 10763/肥皂剧 10766/儿童 10762）→ 调用方显式 reject。
   */
          static buildTvTags()                      {
    const m                      = new Map();
    m.set('10764|10767', '综艺'); m.set('99', '纪录片'); m.set('16', '动画');
    m.set('35', '喜剧'); m.set('10749', '爱情'); m.set('9648', '悬疑'); m.set('878', '科幻');
    m.set('80', '犯罪'); m.set('27', '恐怖'); m.set('36', '历史'); m.set('10752', '战争');
    m.set('10759', '动作'); m.set('12', '冒险'); m.set('18', '剧情'); m.set('14', '奇幻');
    m.set('53', '惊悚'); m.set('10751', '家庭'); m.set('10768', '战争');
    return m;
  }

          static          MOVIE_TAGS                      = DoubanSource.buildMovieTags();
          static          TV_TAGS                      = DoubanSource.buildTvTags();

  /**
   * 地区 code → 豆瓣地区词（recommend 的 selected_categories.地区）。
   * 词表与 FilterPage REGIONS 一一对应（12 个非空 code 全在豆瓣 movie/tv 词表内）。
   */
          static buildRegionWords()                      {
    const m                      = new Map();
    m.set('ZH', '华语');
    m.set('CN', '中国大陆'); m.set('US', '美国'); m.set('KR', '韩国'); m.set('JP', '日本');
    m.set('GB', '英国'); m.set('FR', '法国'); m.set('DE', '德国'); m.set('IN', '印度');
    m.set('HK', '中国香港'); m.set('TW', '中国台湾'); m.set('TH', '泰国'); m.set('ES', '西班牙');
    return m;
  }

          static          REGION_WORDS                      = DoubanSource.buildRegionWords();

  /**
   * IMDB 反查豆瓣 subject：api.douban.com POST /v2/movie/imdb/{tt id}（旧 v2 通道，
   * 2026-09-15 复测可用；探针见 tools/douban_expand_probe.py probe_imdb）。
   * 返回豆瓣 subject id；v2 的 id 字段是完整 URL（…/movie/27199894），尾部数字才是 id。
   * 找不到 / 格式非法 / 请求失败返回 0（调用方自行兜底，本方法不抛错）。
   */
  async searchByImdb(imdbId        )                  {
    const t = imdbId.trim();
    if (!/^tt\d+$/.test(t)) {
      return 0;
    }
    const form                         = { 'apikey': DoubanSource.V2_KEY };
    const headers                         = {
      'Referer': 'https://movie.douban.com/',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    };
    try {
      const text = await HttpClient.postForm(`${DoubanSource.V2_BASE}/movie/imdb/${t}`, form, headers);
      const data = JSON.parse(text)                          ;
      const rawId = DoubanJson.str(data, 'id');
      const m = /(\d+)\s*$/.exec(rawId);
      return m !== null ? Number(m[1]) : 0;
    } catch (e) {
      Logger.w('DoubanSource', `IMDB 反查失败 ${t}: ${(e         ).message}`);
      return 0;
    }
  }

  /**
   * 影人搜索：j/subject_suggest 联想通道（2026-09-15 实测）。
   * frodo/rexxar 的 /search/celebrity|celebrities 均 404，suggest 是唯一公开影人检索通道：
   * 中文/英文/部分名都能命中，混排 movie/tv/celebrity —— 只取 type==='celebrity'。
   * 联想语义无翻页 → 恒单页；命中不了影人返回空页（不是 reject，搜索页正常空态）。
   *
   * ★ 作品补全（2026-09-16）：联想条目只有 `{id,title,img,sub_title(外文名),url}`
   *   —— **没有任何作品信息**，于是搜索页演员行右侧的「作品」轮播只有一个灰占位块。
   *   这里按每个影人一次 `/celebrity/{id}/works` 补 knownFor/knownForItems（见 fillKnownFor）。
   */
  async searchPerson(query        , _page         )                                {
    const q = query.trim();
    if (q.length === 0) {
      return { page: 1, results: [], totalResults: 0, totalPages: 1 };
    }
    const arr = await this.getJArray('/subject_suggest', { 'q': q });
    const out               = [];
    for (let i = 0; i < arr.length; i++) {
      const s = DoubanJson.obj(arr[i]);
      if (DoubanJson.str(s, 'type') !== 'celebrity') {
        continue;
      }
      out.push({
        id: Number(DoubanJson.str(s, 'id')), source: 'douban',
        name: DoubanJson.str(s, 'title'),
        profilePath: DoubanJson.hq(DoubanJson.str(s, 'img')),
        knownForDepartment: '', popularity: 0, knownFor: '', knownForItems: []
      });
    }
    await this.fillKnownFor(out);
    return { page: 1, results: out, totalResults: out.length, totalPages: 1 };
  }

  /**
   * 给影人搜索结果补「知名作品」。
   *
   * 每个影人一次 `/celebrity/{id}/works`：
   * - **不要指望 sort 取到"代表作"** —— 2026-09-16 实测 sort=year/rating/vote/time 里
   *   前三档返回的是**同一批**（豆瓣默认相关度序），只有 time 是真的按时间倒序（给出的多是
   *   尚未上映的项目）。故直接取默认序前几条，与详情页「知名作品」同一数据源、观感一致。
   * - 并发用有界池（≤4）而非裸 Promise.all：一次联想可能命中多个同名影人；
   * - 单个影人失败/无作品只留空（搜索页照常展示整行，只是那行的作品 banner 为灰占位）；
   * - `KNOWN_FOR_MAX_PERSON` 限住额外请求数（联想同一关键词通常只回 1~2 个影人）。
   */
          async fillKnownFor(persons              )                {
    const limit         = Math.min(persons.length, DoubanSource.KNOWN_FOR_MAX_PERSON);
    const tasks                                       = [];
    for (let i = 0; i < limit; i++) {
      const id         = persons[i].id;
      tasks.push(async ()                          => {
        const data = await this.getJson(`/celebrity/${id}/works`, {
          'start': '0', 'count': `${DoubanSource.KNOWN_FOR_FETCH}`
        });
        return DoubanJson.mapPersonWorks(DoubanJson.arr(data, 'works'));
      });
    }
    if (tasks.length === 0) {
      return;
    }
    const res                                    = await ConcurrentPool.run                (tasks, 4);
    for (let i = 0; i < limit; i++) {
      const items                 = res[i] ?? [];
      if (items.length === 0) {
        continue;
      }
      persons[i].knownForItems = items.slice(0, DoubanSource.KNOWN_FOR_ITEMS);
      // 连接规则见 DoubanExtraParser.joinTitles（跳空标题并向后补足到 3 个）
      persons[i].knownFor = DoubanExtraParser.joinTitles(
        items.map((it              ) => it.title), 3);
    }
  }

  /**
   * 豆瓣「合集搜索」：**二阶聚合**（豆瓣无片单搜索端点，见 CollectionSearchRank 注释）。
   *
   * ① 一阶：用关键词搜出 N 部影视当种子（电影+剧集混排扩大召回面）；
   * ② 二阶：逐种子反查 `/movie/{id}/collections`（= 本片被收进了哪些豆列），
   *    得到每个种子的相关片单；
   * ③ 合并去重后经 CollectionSearchRank 按「共现 + 片单名与关键词/种子名文本重叠」排序，
   *    取前 COLL_SEARCH_MAX 条当合集搜索结果返回。
   *
   * ★ 全程不消费跨底座 id：种子来自豆瓣 `/search/movie`、反查来自豆瓣 `/movie/{id}/collections`，
   *   结果全是豆瓣豆列（纯数字 id）→ 与 TMDB 合集是两套命名空间，绝不会串片。
   * 结果统一打 `source: 'douban'` + `badge: '片单'`，页面零底座判断。
   * 封面是装饰性数据：只给首屏量级（COLL_SEARCH_COVER_FILL）补，其余走几何占位。
   */
  async searchCollection(query        , _page         )                                    {
    const q         = (query ?? '').trim();
    if (q.length === 0) {
      return { page: 1, results: [], totalResults: 0, totalPages: 1 };
    }
    // 一阶：搜种子
    const seeds                                  = await this.searchCollectionSeeds(q);
    if (seeds.length === 0) {
      return { page: 1, results: [], totalResults: 0, totalPages: 1 };
    }
    // 二阶：逐种子反查相关片单
    const batches                  = [];
    const tasks                             = seeds.map(
      (s                               , idx        )                        => {
        return ()                => this.searchCollectionSeedPlaylists(s.id, idx, s.title, batches);
      });
    await ConcurrentPool.run      (tasks, DoubanSource.COLL_SEARCH_CONCURRENCY);
    // 合并排序（rank 只要求至少一个非空 batch）
    const ranked                     = CollectionSearchRank.rank(batches, q);
    const top                     = ranked.slice(0, DoubanSource.COLL_SEARCH_MAX);
    const cols                   = top.map((r                  )                 => this.rankedToCollection(r));
    await this.fillSearchCollectionCovers(cols);
    Logger.i('DoubanSource', `合集搜索「${q}」：${seeds.length} 种子 → ${ranked.length} 候选 → 返回 ${cols.length} 条`);
    return { page: 1, results: cols, totalResults: ranked.length, totalPages: 1 };
  }

  /** 一阶：搜种子（电影+剧集各取前 COLL_SEARCH_SEED_PER_TYPE，合计 ≤ COLL_SEARCH_SEEDS） */
          async searchCollectionSeeds(q        )                                           {
    try {
      const page                      = await this.search(q, 1);
      const items              = page.results;
      const movies              = items.filter((m           ) => m.mediaType === 'movie')
        .slice(0, DoubanSource.COLL_SEARCH_SEED_PER_TYPE);
      const tvs              = items.filter((m           ) => m.mediaType === 'tv')
        .slice(0, DoubanSource.COLL_SEARCH_SEED_PER_TYPE);
      const out                                  = [];
      for (const m of movies) {
        if (out.length >= DoubanSource.COLL_SEARCH_SEEDS) { break; }
        out.push({ id: m.id, title: m.title });
      }
      for (const t of tvs) {
        if (out.length >= DoubanSource.COLL_SEARCH_SEEDS) { break; }
        out.push({ id: t.id, title: t.title });
      }
      return out;
    } catch (e) {
      Logger.w('DoubanSource', `合集搜索一阶种子失败: ${(e         ).message}`);
      return [];
    }
  }

  /** 二阶单种子：反查 `/movie/{id}/collections` → RankPlaylist[]，推入 batches（抖动失败则该种子不给） */
          async searchCollectionSeedPlaylists(id        , idx        , title        , out                 )                {
    try {
      const items           = await this.collectionsItems(id);
      const playlists                 = this.rawItemsToRankPlaylists(items);
      out.push({ seedIndex: idx, seedTitle: title, playlists });
    } catch (e) {
      Logger.w('DoubanSource', `合集搜索反查种子 ${id} 片单失败: ${(e         ).message}`);
    }
  }

  /** 把 `/movie/{id}/collections` 原始 items 抽成 RankPlaylist[]（只取纯数字豆列 id + 标题 + 作者 + 收录时间） */
          rawItemsToRankPlaylists(items          )                 {
    const out                 = [];
    for (let i = 0; i < items.length; i++) {
      const it                         = DoubanJson.obj(items[i]);
      const dl                         = DoubanJson.obj(it, 'doulist');
      const id         = DoubanJson.num(dl, 'id');
      const name         = DoubanJson.str(dl, 'title');
      if (!(id > 0) || name.length === 0) {
        continue; // 脏数据/字母 slug（榜单型）→ 交给 CollectionSearchRank 的 !(id>0) 防线，这里先过滤
      }
      out.push({
        id: id,
        name: name,
        ownerName: DoubanJson.str(DoubanJson.obj(dl, 'owner'), 'name'),
        updateTime: DoubanJson.str(it, 'time')
      });
    }
    return out;
  }

  /** RankedCollection → TmdbCollection（标注豆瓣来源，页面零底座判断） */
          rankedToCollection(r                  )                 {
    return {
      key: r.id.toString(),
      name: r.name,
      id: r.id,
      posterPath: '',
      backdropPath: '',
      overview: '',
      mediaType: 'collection',
      parts: [],
      source: 'douban',
      ownerName: r.ownerName,
      updateTime: r.updateTime,
      itemCount: 0,
      badge: '片单',
      slug: ''
    };
  }

  /** 给首屏量级补封面（装饰性，失败留空走占位）。其余条目不补，避免一次二十几个 /doulist 往返 */
          async fillSearchCollectionCovers(cols                  )                {
    const need                   = cols.slice(0, DoubanSource.COLL_SEARCH_COVER_FILL);
    if (need.length === 0) {
      return;
    }
    const tasks                             = need.map((c                )                        => {
      return ()                => this.fillOneSearchCollectionCover(c).catch(() => { /* 装饰性，失败留空 */ });
    });
    await ConcurrentPool.run      (tasks, DoubanSource.COVER_CONCURRENCY);
  }

          async fillOneSearchCollectionCover(c                )                {
    const text         = await HttpClient.getString({
      url: `${DoubanSource.BASE}/doulist/${c.id}`,
      params: this.withKey({}),
      headers: DoubanSource.HEADERS,
      connectTimeout: DoubanSource.COVER_TIMEOUT_MS,
      readTimeout: DoubanSource.COVER_TIMEOUT_MS
    });
    const d                         = JSON.parse(text)                          ;
    const cover         = DoubanExtraParser.playlistCover(DoubanJson.largeUrl(d, 'cover_url'));
    c.posterPath = cover;
    c.backdropPath = cover;
    c.itemCount = Math.max(0, DoubanJson.num(d, 'items_count'));
    // 片单介绍（desc）只在 /doulist/{id} 详情下发：借补封面的同一往返带回（2026-11-20 用户：
    // 搜索页片单行的简介区不该空着——作者在聚合时已有 ownerName，介绍从这补）。
    const desc         = DoubanJson.str(d, 'desc');
    if (desc.length > 0) {
      c.overview = desc;
    }
  }

  fetchPopularPeople(_page         , _region         )                        {
    return Promise.reject(new Error('豆瓣无热门影人榜'));
  }

  /**
   * 片单当合集：/doulist/{id} 详情 + /doulist/{id}/items 条目（frodo 通道，与榜单同 headers/apiKey）。
   * 条目只取 type==='movie'|'tv'（subject id 在 target_id），50/页、最多 4 页防超长片单拖慢详情页。
   * `source: 'douban'` 供合集详情页页脚署名（不许在豆瓣片单下写「数据来源于 TMDB」）。
   *
   * @param maxItems 只要这么多部作品（可选，0/缺省 = 全量）。搜索页合集行只画前 3 部 banner，
   *   传 3 时条目分页**取够即停**：常规豆列 1 次 /items 请求就够（而非恒翻到 4 页），
   *   这是"十几条豆列同时补作品"不把豆瓣打到 403 的关键（见 fetchDoulistItems）。
   */
  async fetchCollection(id        , maxItems         )                                {
    const d = await this.getJson(`/doulist/${id}`, {});
    const parts = await this.fetchDoulistItems(id, maxItems);
    const cover = DoubanJson.hq(DoubanJson.str(d, 'cover_url'));
    return {
      id: id,
      source: 'douban',
      name: DoubanJson.str(d, 'title'),
      overview: DoubanJson.str(d, 'desc'),
      backdropPath: cover,
      posterPath: cover,
      parts: parts
    };
  }

  /**
   * 豆列条目（分页 50/条）。
   * @param maxItems >0 时取够这么多**作品**就停 —— 注意是"取够"而非"取满一页"：
   *   条目里混着 photo/note/music 等非影视项（下方过滤），按条数截会截短真实作品数，
   *   故先累加合格项、达上限再 break。
   */
          async fetchDoulistItems(id        , maxItems         )                       {
    const out              = [];
    const pageSize = 50;
    const want         = maxItems !== undefined && maxItems > 0 ? maxItems : 0;
    let total = 0;
    for (let page = 0; page < 4; page++) {
      const data = await this.getJson(`/doulist/${id}/items`, {
        'start': `${page * pageSize}`, 'count': `${pageSize}`
      });
      total = DoubanJson.num(data, 'total');
      const items = DoubanJson.arr(data, 'items');
      for (let i = 0; i < items.length; i++) {
        const it = DoubanJson.obj(items[i]);
        const t = DoubanJson.str(it, 'type');
        if (t !== 'movie' && t !== 'tv') {
          continue; // 剔除 photo/note/music 等混入条目
        }
        const sid = DoubanJson.str(it, 'target_id');
        if (sid.length === 0) {
          continue;
        }
        const title = DoubanJson.str(it, 'title');
        const cover = DoubanJson.hq(DoubanJson.str(it, 'cover_url'));
        out.push({
          id: Number(sid), source: 'douban',
          title: title,
          originalTitle: title,
          overview: '',
          posterPath: cover, backdropPath: cover,
          voteAverage: DoubanJson.ratingValue(it),
          releaseDate: '',
          mediaType: (t === 'tv' ? 'tv' : 'movie')             ,
          voteCount: DoubanJson.ratingCount(it)
        });
      }
      if (want > 0 && out.length >= want) {
        break; // 只要前几部 → 不再往后翻页（长片单可省掉 3 次往返）
      }
      if ((page + 1) * pageSize >= total || items.length < pageSize) {
        break;
      }
    }
    return out;
  }

  /**
   * 相关推荐（2026-11-15 接线）：frodo `/movie/{id}/recommendations` 实测可用。
   * ★ 旧笔记「/recommend 404」指的是 rexxar 详情推荐端点——frodo 的
   *   「/recommendations」（豆瓣网页端「喜欢这部电影的人也喜欢」同源）是另一个端点，
   *   端上 python 探针实证：movie/tv 条目都可用（剧集走 /movie/ 前缀同样 200，
   *   与 awards 惯例一致）；老条目部分 404（与 /reviews 同型）→ 失败即 reject，
   *   页面 catch 后隐藏区块，绝不静默空列表。
   * - 响应是**裸数组**（非 {items,total} 包裹），start 分页参数被服务端忽略——
   *   单页最多 20 条（count=20 实测满页），不做翻页。
   * - 条目形态：{ id, title, pic:{large,normal}, rating:{value(0-10),count},
   *   card_subtitle（首段=年份）, type:'movie'|'tv', uri }。
   */
  async getRecommendations(_mediaType           , id        )                                {
    const arr = await this.getJsonArray(`/movie/${id}/recommendations`,
      { 'start': '0', 'count': '20' });
    const out                       = [];
    for (let i = 0; i < arr.length; i++) {
      const it = DoubanJson.obj(arr[i]);
      const rawId = DoubanJson.str(it, 'id');
      const title = DoubanJson.str(it, 'title');
      if (rawId.length === 0 || title.length === 0) {
        continue;
      }
      // card_subtitle 首段是年份（'2026 / 中国大陆 / 剧情 …'）；取不到给空（卡片按无年份渲染）
      const cs = DoubanJson.str(it, 'card_subtitle');
      const year         = cs.length >= 4 && /^\d{4}/.test(cs) ? cs.substring(0, 4) : '';
      const mt            = DoubanJson.str(it, 'type') === 'tv' ? 'tv' : 'movie';
      out.push({
        id: Number(rawId),
        source: 'douban',
        title: title,
        originalTitle: title,
        overview: '',
        posterPath: DoubanJson.largeUrl(it, 'pic'),
        backdropPath: '',
        voteAverage: DoubanJson.ratingValue(it),
        releaseDate: year,
        mediaType: mt,
        voteCount: DoubanJson.ratingCount(it)
      }                      );
    }
    return out;
  }

  /**
   * 奖项：frodo 主机没有该端点，走 **m.douban.com/rexxar** 网页端通道（2026-09-14 实测可用，
   * 剧集 subject 用 /movie/ 前缀也直接 200，无需跟 302）。
   * 结构：awards[] = { ceremony:{id,title,url,year,...}, categories:[{category:{title}, is_won, celebrities}] }
   * → 每个奖项类目映射成一条 TmdbAward（won/is_won，ceremony 用典礼名，href 用典礼页地址）。
   *
   * ★ 2026-09-16 补 ceremonyId：豆瓣典礼有**独立详情节** `/ceremony/{id}`（见 fetchAwardCeremony），
   *   页面据此把奖项行变成可点条目 → 进「奖项详情页」看该典礼的完整获奖名单。
   */
  async getAwards(_mediaType           , id        )                       {
    const data = await this.getRexxarJson(`/movie/${id}/awards`, id, { 'start': '0', 'count': '20' });
    const groups = DoubanJson.arr(data, 'awards');
    const out              = [];
    for (let i = 0; i < groups.length; i++) {
      const g = DoubanJson.obj(groups[i]);
      const ceremony = DoubanJson.obj(g, 'ceremony');
      const ceremonyName = DoubanJson.str(ceremony, 'title');
      const ceremonyHref = DoubanJson.str(ceremony, 'url');
      const ceremonyId = DoubanJson.num(ceremony, 'id');
      const cats = DoubanJson.arr(g, 'categories');
      for (let j = 0; j < cats.length; j++) {
        const c = DoubanJson.obj(cats[j]);
        const catTitle = DoubanJson.str(DoubanJson.obj(c, 'category'), 'title');
        if (catTitle.length === 0) {
          continue;
        }
        out.push({
          won: DoubanJson.bool(c, 'is_won'),
          category: catTitle,
          categoryHref: '',
          ceremony: ceremonyName,
          ceremonyHref: ceremonyHref,
          ceremonyId: ceremonyId
        });
      }
    }
    return out;
  }

  getAwardCeremony(_href        )                                   {
    return Promise.reject(new Error('豆瓣不支持 TMDB 网页端颁奖典礼（href 命名空间，仅 TMDB 提供）'));
  }

  /**
   * 颁奖典礼详情（frodo `/ceremony/{id}`，2026-09-16 实测；rexxar 同路径也可用，走 frodo 免跟跳）。
   *
   * 结构：`{title, number, year, location, start_time, end_time, pic, prizes[], ceremonies[]}`，
   * 其中 `prizes[] = {title, categories:[{title, results:[{title, info, uri}]}]}` 是**完整获奖名单**
   * （主竞赛组 title 为空串、其它组如「其他」），`results[].uri` 形如
   * `douban://douban.com/movie|tv|celebrity/<id>` → 页面可直接导航（见 DoubanJson.awardResultOf）。
   * 不存在的典礼 id → 接口 404；**个别确实存在的 id 豆瓣侧仍会 500**（实测 45362）——
   * 两种都让本方法抛错、页面显示失败态（DataHub 对 5xx 会重试一次并记一次熔断）。
   * 实况分布复核（2026-09-16，把整份真实响应喂给 DoubanExtraParser）：
   * 第67/69 届奥斯卡的 56 条 results 的 uri **全部解析成功、零丢弃**。
   */
  async fetchAwardCeremony(id        )                                   {
    const data = await this.getJson(`/ceremony/${id}`, {});
    // 配图不在 results[] 里（那边只有 {info,title,uri}）→ 两条**彼此独立**的补充通道并行发出：
    //  · 影视条目 → 典礼自带的「获奖名单」榜单，一次请求换整届（见 fetchCeremonyCovers）；
    //  · 影人条目 → 榜单里没有影人，逐条打 /celebrity/{id}（见 fetchCeremonyPersonCovers）。
    // 两者都是装饰性数据：失败/超时只返回空映射，页面走几何占位，绝不影响正文。
    const both                        = await Promise.all([
      this.fetchCeremonyCovers(data),
      this.fetchCeremonyPersonCovers(data)
    ]);
    return DoubanJson.mapCeremony(data, id, both[0], both[1]);
  }

  /**
   * 典礼「获奖名单」榜单 → `影视 id → 封面` 映射（⭐ 奖项详情页配图的唯一数据源）。
   *
   * 为什么要绕这一步：`/ceremony/{id}` 的 `results[]` 是 `{info,title,uri}` —— **一个图字段都没有**。
   * 而典礼自带一个（或多个）豆瓣官方榜单 `playlists[].id`（形如 `ECCU6UF4I`
   * 「第96届奥斯卡金像奖获奖名单」），它的条目 `/subject_collection/{slug}/items` 里
   * 每条都带 `pic.large`。**一次请求就能把整届获奖影片的封面拿全**（2026-09-16 实测
   * 第67届奥斯卡 14/14、第48届英国电影学院奖 26/26、第52届金球奖 5/5），
   * 而"逐条打 /movie/{id}"要几十个往返且大概率被限流。
   *
   * ★ 只在第一份**合格**榜单上取（拿到非空映射就停）：一届典礼的 playlists 是同一批片子的
   *   不同切法（获奖名单 / 提名名单），取第一份即可，多打只是白耗往返。
   * ★ slug 资格必须过 `isChartSlug`：数字 id 是**豆列**，打到 /subject_collection 必然失败；
   *   绝不用"失败再换通道"的猜测式兜底（见 DoubanExtraParser.isChartSlug 注释）。
   * ★ 这里失败**不影响正文**：配图是装饰性数据，取不到就返回空映射（页面显示无图名单）。
   */
          async fetchCeremonyCovers(ceremony                        )                               {
    const covers                      = new Map();
    const lists           = DoubanJson.arr(ceremony, 'playlists');
    for (let i = 0; i < lists.length; i++) {
      if (covers.size > 0) {
        break;
      }
      const slug         = DoubanJson.str(DoubanJson.obj(lists[i]), 'id');
      if (!DoubanExtraParser.isChartSlug(slug)) {
        continue;
      }
      let items           = [];
      try {
        items = await this.chartItems(slug, DoubanSource.CEREMONY_CHART_ITEMS);
      } catch (e) {
        Logger.w('DoubanSource', `[diag] 典礼榜单 ${slug} 取数失败（该届名单无封面）: ${(e         ).message}`);
        continue;
      }
      for (let j = 0; j < items.length; j++) {
        const it                         = DoubanJson.obj(items[j]);
        const row = DoubanExtraParser.collectionCoverRow(
          DoubanJson.str(it, 'uri'), DoubanJson.largeUrl(it, 'pic'), DoubanJson.str(it, 'cover_url'));
        if (row !== undefined) {
          // 键用**裸数字**而不是「类型#id」：豆瓣对剧集 subject 也常用 /movie/ 前缀
          // （源码多处已注明），同一部剧在榜单 uri 与结果 uri 里的类型词可能不一致；
          // 而豆瓣 subject id 是全局唯一的（movie/tv 共用一个号段）→ 裸 id 既不会撞车，
          // 也不会因为类型词不一致而对不上。
          covers.set(`${row.id}`, row.cover);
        }
      }
    }
    Logger.i('DoubanSource', `[diag] 典礼 ${DoubanJson.str(ceremony, 'title')} 封面映射 ${covers.size} 条`);
    return covers;
  }

  /**
   * 典礼名单里的**影人头像**映射（`影人 id → 头像 URL`）。
   *
   * 为什么要单独一条通道：`/ceremony/{id}` 的影人条目（最佳男主角…）只有 `{info,title,uri}`，
   * 而典礼自带的「获奖名单」榜单里**只有影视条目** —— 影人头像在典礼数据里根本不存在。
   * 唯一来源是逐条打 `/celebrity/{id}`（2026-09-30 实测 8 届典礼 88 个影人：
   * `cover.normal` / `cover.large` **88/88 都有图**，`cover_img` 是扁平的 `{url,width,height}`）。
   *
   * 代价与克制（三条一起构成"装饰性数据的上限"，缺任何一条都可能把页面拖死）：
   *  · 一届典礼的影人 6~15 人（实测）→ 一次页面多 4~15 个往返 ⇒ 并发 4、上限 24；
   *  · 整体时间预算 CEREMONY_PERSON_BUDGET_MS：到点就用手上已拿到的部分开工，
   *    绝不让这批"锦上添花"的数据把整页卡在 loading 上；
   *  · 单个失败/超时只丢那一个影人（ConcurrentPool 逐任务隔离），整条通道异常也只是"无图"。
   *
   * ★ 键用**裸影人 id**：豆瓣影人 id 与 subject id 是两套命名空间 ⇒ 影人表与影视表各自成表、
   *   互不查询（awardResultOf 按 kind 二选一取表）。把两种 id 混进一张表迟早串图。
   */
          async fetchCeremonyPersonCovers(ceremony                        )                               {
    const covers                      = new Map();
    try {
      const ids           = DoubanJson.collectAwardPersonIds(DoubanJson.arr(ceremony, 'prizes'));
      if (ids.length === 0) {
        return covers;
      }
      const max         = Math.min(ids.length, DoubanSource.CEREMONY_PERSON_MAX);
      const tasks                             = [];
      for (let i = 0; i < max; i++) {
        const pid         = ids[i];
        tasks.push(async ()                => {
          const d                         = await this.getJson(`/celebrity/${pid}`, {},
            DoubanSource.CEREMONY_PERSON_TIMEOUT_MS);
          // 占位图与脏地址统一走 playlistCover（与影视封面同一判据）；空则不放行 → 该影人走几何占位
          const cover         = DoubanExtraParser.playlistCover(DoubanJson.personThumb(d));
          if (cover.length > 0) {
            // 边跑边写：预算到点时"已经拿到几个就是几个"
            covers.set(`${pid}`, cover);
          }
        });
      }
      const pool                =
        ConcurrentPool.run      (tasks, DoubanSource.CEREMONY_PERSON_CONCURRENCY).then(()       => {});
      
      await pool;
      Logger.i('DoubanSource',
        `[diag] 典礼 ${DoubanJson.str(ceremony, 'title')} 影人头像映射 ${covers.size}/${max} 条`);
    } catch (e) {
      Logger.w('DoubanSource', `[diag] 影人头像补取异常（名单照常渲染，无图走占位）: ${(e         ).message}`);
    }
    return covers;
  }

  /**
   * 官方榜单条目（`/subject_collection/{slug}/items`）。
   * ⚠️ 该端点接受大 count（实测 count=100 一次给全）→ 不分页，一次取够。
   */
          async chartItems(slug        , max        )                    {
    const data                         = await this.getJson(`/subject_collection/${slug}/items`,
      { 'start': '0', 'count': `${max}` });
    return DoubanJson.arr(data, 'subject_collection_items');
  }

  /**
   * 榜单卡片封面兜底：榜单自身的 `cover_url` 拿不到时，退回首条目的海报。
   *
   * 为什么需要：榜单的 `cover_url` 有两类形态 ——
   *   · `/dae/screenshot/image/v2/html/cos_…/chart_cover_url`（实时生成的榜单专用封面，稳定）；
   *   · `/img/files/file-…jpeg`（Top250 这类**历史静态文件**，实测更容易被豆瓣的反爬
   *     JS 挑战页拦下：返回 `200 + text/html` 的混淆脚本，图片组件只能显示占位块）。
   * 兜底用首条目海报（`pic.large`）本身是张真图，比空白占位强；拿不到空的就继续往下试几条，
   * 全拿不到才返回空串（页面走几何占位）。
   *
   * ⚠️ 这只是**装饰性**兜底：不改变任何 id 语义，也不影响点击去处。
   */
          chartCoverFallback(items          )         {
    for (let i = 0; i < items.length; i++) {
      const cover = DoubanExtraParser.playlistCover(
        DoubanJson.largeUrl(DoubanJson.obj(items[i]), 'pic'));
      if (cover.length > 0) {
        return cover;
      }
    }
    return '';
  }

  /* ==================== 发现页下沉区块（合集 / 奖项） ==================== */

  /**
   * 发现页「精选合集」·豆瓣侧：豆瓣官方榜单（种子表见 network/DiscoverSeeds.ts）。
   *
   * ★ 为什么是官方榜单而不是社区豆列：豆列没有"列表"端点（`/doulist/list`、
   *   `/doulist/recommend` 实测 400），只能从某部片的 `/movie/{id}/collections` 反查，
   *   而反查出来的多是 0 关注、标题形如「待看 / 50 / 我的电影日记」的私人清单 ——
   *   凑成"精选"区块会很难看。官方榜单（Top250 / 每周口碑 / 实时热门）有正规标题、
   *   简介、合并封面且条目有序，语义与 TMDB 的「官方合集」等价，是这一区最合适的供给。
   *
   * ⚠️ 卡片带 `slug` 而**不是**可用的数字 id：榜单是字母 slug 命名空间，
   *   点击进合集详情页必须把它透传下去（COLLECTION_DETAIL 的 slug 参数），
   *   拿它去打 /doulist 或 TMDB 都是必然失败。
   * ★ 单条失败只丢该张卡（ConcurrentPool 内自兜），不影响整行。
   */
  async fetchDiscoverCollections()                            {
    const tasks                                       = [];
    for (let i = 0; i < DOUBAN_COLLECTION_SEEDS.length; i++) {
      const seed                  = DOUBAN_COLLECTION_SEEDS[i];
      tasks.push(async ()                          => {
        const d                         = await this.getJson(`/subject_collection/${seed.slug}`, {});
        const title         = DoubanJson.str(d, 'title');
        const desc         = DoubanJson.str(d, 'description');
        let cover         = DoubanExtraParser.playlistCover(DoubanJson.str(d, 'cover_url'));
        // 封面包不全（榜单自带的静态封面易被反爬挑战页拦下）→ 退回首条目海报。
        // ★ 只在真拿不到时才多打这一次，正常路径零额外往返。
        if (cover.length === 0) {
          cover = this.chartCoverFallback(await this.chartItems(seed.slug, DoubanSource.CHART_COVER_FALLBACK_ITEMS));
        }
        return {
          key: seed.slug,
          // 远端标题优先（豆瓣会改名，如「一周口碑电影榜」），取不到才退回种子兜底名，
          // 保证卡片不出现空白标题
          name: title.length > 0 ? title : seed.name,
          id: 0,
          slug: seed.slug,
          posterPath: cover,
          backdropPath: cover,
          overview: desc.length > 0 ? desc : seed.overview,
          mediaType: 'collection',
          parts: [],
          source: 'douban',
          badge: '榜单',
          itemCount: DoubanJson.num(d, 'total')
        };
      });
    }
    const res                                    =
      await ConcurrentPool.run                (tasks, DoubanSource.DISCOVER_FANOUT);
    return res.filter((x                            )          => x !== undefined)                    ;
  }

  /**
   * 发现页「奖项」·豆瓣侧：精选颁奖典礼（种子表见 network/DiscoverSeeds.ts）。
   *
   * ★ 豆瓣没有「典礼列表」端点（`/ceremony/list`、`/movie/ceremony/list`、`/awards`
   *   实测 404，rexxar 通道同样 404；`?ids=` 批量、Range 截断也都不支持）
   *   → 只能按显式 id 清单逐个取。
   *
   * ★★ 2026-09-30 提速改造（本方法的主线）：**反查优先 + 直取补缺**。
   *   原来 8 个种子全部走 `/ceremony/{id}`，而该端点**服务端恒慢**（实测 2.3~6.3s/次，
   *   同主机其它端点仅 160~250ms）→ 整行要等约 5~6s，用户看到的是长时间"加载中…"。
   *   现在先并发跑「覆盖片」反查（`/movie/{id}/awards`，60~400ms/次，一次带出多个
   *   典礼简表，清单与实测覆盖关系写在 DOUBAN_AWARD_COVER_SEEDS），实测 **2 次即覆盖 8/8、
   *   约 0.34s（≈18×）**；只有没被覆盖到的种子才回落 `/ceremony/{id}`。
   *
   * ⚠️ 反查是**加速通道而非真理**：它按 id 白名单过滤（absorbCeremonies），漏掉的典礼
   *   一定走直取。所以覆盖片清单哪天失效，最坏只是退回改造前的速度，**不会丢卡片**。
   *
   * ⚠️ 为什么剩下的直取仍保留（而不是用反查的"其它奖项"补齐）：行的内容口径由
   *   DOUBAN_AWARD_SEEDS 独家决定 —— 拿奥本海默的 20 条奖项去凑行，会把电影节小奖、
   *   往届老奖一起塞进来，行就不是"精选典礼"了。
   *
   * ★ 直取那份响应与 AwardDetailPage 取的是同一个端点 → 用户点进去时 DataHub 的
   *   DETAIL_TTL 缓存直接命中，零额外网络。（反查只带出简表，详情页仍需直取一次，
   *   但它走 AWARD_CEREMONY 槽位、有 2 分钟缓存，且是"点进去才付"的钱。）
   */
  async fetchDiscoverAwards()                                    {
    const t0         = Date.now();
    // 种子 id 白名单 + 兜底名表（反查响应里混着该片的全部奖项，必须按白名单过滤）
    const want           = [];
    const names                      = new Map();
    for (let i = 0; i < DOUBAN_AWARD_SEEDS.length; i++) {
      const seed                     = DOUBAN_AWARD_SEEDS[i];
      want.push(seed.id);
      names.set(seed.id, seed.name);
    }
    const byId                                      = new Map();
    // 第一段：覆盖片反查（并发，且「集齐即收工」——见 revLookupCeremonies 注释）
    await this.revLookupCeremonies(want, names, byId);
    const fastMs         = Date.now() - t0;
    // 第二段：没被带出来的种子，回落直取（并发限流沿用 DISCOVER_FANOUT）
    const miss                             = [];
    for (let i = 0; i < DOUBAN_AWARD_SEEDS.length; i++) {
      const seed                     = DOUBAN_AWARD_SEEDS[i];
      if (byId.has(seed.id)) {
        continue;
      }
      miss.push(async ()                => {
        const d                         = await this.getJson(`/ceremony/${seed.id}`, {});
        byId.set(seed.id, DoubanJson.mapCeremonyBrief(d, seed.id, seed.name));
      });
    }
    if (miss.length > 0) {
      await ConcurrentPool.run      (miss, DoubanSource.DISCOVER_FANOUT);
    }
    // 按种子表顺序拼行（顺序即产品语义：一眼看出覆盖面；且跨次加载行序稳定，
    // 不与 ForEach 的 key 打架）
    const out                           = [];
    for (let i = 0; i < DOUBAN_AWARD_SEEDS.length; i++) {
      const v                                     = byId.get(DOUBAN_AWARD_SEEDS[i].id);
      if (v !== undefined) {
        out.push(v);
      }
    }
    Logger.i('DoubanSource', `[diag] 发现页奖项 ${out.length} 条：反查 ${fastMs}ms `
      + `（覆盖 ${DOUBAN_AWARD_SEEDS.length - miss.length}/${DOUBAN_AWARD_SEEDS.length}）`
      + ` + 直取补缺 ${miss.length} 次，合计 ${Date.now() - t0}ms`);
    return out;
  }

  /**
   * 覆盖片反查：并发跑 `DOUBAN_AWARD_COVER_SEEDS` 的 `/movie/{id}/awards`，
   * 命中的典礼简表收进 byId（按 want 白名单过滤）。
   *
   * ★ 为什么不用 ConcurrentPool：这里要的是「**集齐即收工**」。池是整批 await，
   *   一个跑得慢的覆盖片会把整行拖到它回来为止 —— 而这个端点虽有 60~400ms 的常态，
   *   实测也出现过 3.9~4.4s 的长尾（`利益区域`、`美国小说`、奥本海默首跑）。
   *   所以逐个挂 then，任一次返回后只要 `want` 已集齐就立刻 resolve，
   *   把长尾挡在用户感知之外（在途请求照常跑完，其结果不再影响本次拼行）。
   *
   * ★ 覆盖片整体失败（断网等）不抛错：全部 finish 后正常 resolve → 第二段的直取
   *   会把 8 个种子全捞回来，行为退回改造前，页面不会因此变空。
   */
          async revLookupCeremonies(want          , names                     ,
    byId                                     )                {
    const seeds                         = DOUBAN_AWARD_COVER_SEEDS;
    if (seeds.length === 0) {
      return;
    }
    await new Promise      ((resolve                   ) => {
      let settled         = 0;
      let resolved          = false;
      for (let i = 0; i < seeds.length; i++) {
        const seed                       = seeds[i];
        const finish = ()       => {
          settled = settled + 1;
          // 全部到齐、或 want 已集齐 → 收工（后者是常态：2 张覆盖片就够 8/8）
          if (!resolved && (settled >= seeds.length || DoubanSource.coversAll(byId, want))) {
            resolved = true;
            resolve();
          }
        };
        this.getJson(`/movie/${seed.id}/awards`,
          { 'start': '0', 'count': `${DoubanSource.AWARD_LIST_COUNT}` })
          .then((d                        )       => {
            DoubanSource.absorbCeremonies(d, want, names, byId);
            finish();
          })
          .catch((e        )       => {
            // 覆盖片是加速通道，失败只降速不掉内容（第二段直取兜底）→ 不向上抛
            Logger.w('DoubanSource', `奖项覆盖片 ${seed.name}(${seed.id}) 反查失败，`
              + `该典礼回落到直取: ${(e         ).message}`);
            finish();
          });
      }
    });
  }

  /** byId 是否已覆盖 want 全体（「集齐即收工」的判据） */
          static coversAll(byId                                     , want          )          {
    for (let i = 0; i < want.length; i++) {
      if (!byId.has(want[i])) {
        return false;
      }
    }
    return true;
  }

  /**
   * 把一次覆盖片反查响应里**属于种子清单**的典礼收进 byId。
   *
   * ★ 必须按 id 白名单过滤：响应是该片的全部奖项（奥本海默实测 20 条 / total=34），
   *   不过滤就会把电影节小奖、往届老奖一起塞进「奖项」行。
   * ★ 字段直接复用 mapCeremonyBrief：反查下发的 `ceremony` 对象与 `/ceremony/{id}`
   *   **同构**（id 在反查里是**字符串**、pic 是同一张图，只是签名参数不同）——
   *   mapCeremonyBrief 走 `DoubanJson.num` 已兼容字符串 id，海报走同一个
   *   `ceremonyPoster`（含"豆瓣默认占位图 → 空串"的归一化），两条路径结论一致。
   */
          static absorbCeremonies(d                        , want          ,
    names                     , byId                                     )       {
    const awards           = DoubanJson.arr(d, 'awards');
    for (let i = 0; i < awards.length; i++) {
      const c                         = DoubanJson.obj(awards[i], 'ceremony');
      const id         = DoubanJson.num(c, 'id');
      if (id <= 0 || byId.has(id) || want.indexOf(id) < 0) {
        continue;
      }
      byId.set(id, DoubanJson.mapCeremonyBrief(c, id, names.get(id) ?? ''));
    }
  }

  /**
   * 官方榜单 → 合集详情（发现页豆瓣榜单卡片的落地页）。
   *
   * ★ slug 与豆列数字 id 是**两套命名空间**，两者之间绝不能互相兜底：数字打到
   *   `/subject_collection` 必然失败；slug 打进 `/doulist/{id}` 更糟（URL 里非数字段
   *   会让豆瓣返回另一个错误页，而如果哪天 slug 变了纯数字就会**静默命中另一个豆列**）。
   *   所以入口先做 `isChartSlug` 资格校验，不合格直接 reject（页面显示失败态）。
   */
  async fetchCollectionBySlug(slug        )                                {
    if (!DoubanExtraParser.isChartSlug(slug)) {
      return Promise.reject(new Error(`非法榜单 slug: ${slug}（豆瓣榜单 id 必须是字母串）`));
    }
    const d                         = await this.getJson(`/subject_collection/${slug}`, {});
    const items           = await this.chartItems(slug, DoubanSource.CHART_ITEMS_MAX);
    let cover         = DoubanExtraParser.playlistCover(DoubanJson.str(d, 'cover_url'));
    if (cover.length === 0) {
      // items 已经在手上，兜底零成本（见 chartCoverFallback 注释）
      cover = this.chartCoverFallback(items);
    }
    return {
      // 榜单是字母 slug，塞不进数字 id → 留 0（页面只用 slug 的解析结果，不靠它做键）
      id: 0,
      source: 'douban',
      name: DoubanJson.str(d, 'title'),
      overview: DoubanJson.str(d, 'description'),
      backdropPath: cover,
      posterPath: cover,
      parts: DoubanJson.mapChartItems(items)
    };
  }

  /**
   * 影视相关合集：frodo `/movie/{id}/collections`（2026-09-16 实测，frodo / rexxar 双通道均可）。
   *
   * 结构：`{total, start, count, items:[{doulist:{id,title,owner{name},list_type,...}, time}]}`
   * —— `items[].doulist.id` 就是合集（豆列）id，可直接喂给 `fetchCollection`（App 内当合集消费）。
   *
   * ★ 该端点只给「标题 + 作者 + 更新时间」，**不含封面**；封面与条目数在 `/doulist/{id}` 里，
   *   故拿到列表后还要逐条补一跳（fillPlaylistCovers）—— 这部分是装饰性数据，慢归慢，
   *   失败也不影响列表本身（详见该方法注释）。
   * 剧集 subject 同样走 `/movie/{id}/...` 前缀（实测 200），故忽略 mediaType。
   */
  async fetchRelatedCollections(_mediaType           , id        )                          {
    const items           = await this.collectionsItems(id);
    const out                 = DoubanJson.mapPlaylists(items);
    await this.fillPlaylistCovers(out);
    return out;
  }

  /**
   * `/movie/{id}/collections` 取 items（空列表换参数重试一次）。
   *
   * ★ 这个端点有服务端分页抖动（2026-09-16 多轮实测，tools/douban_collections_probe.py）：
   *   同一 id、同一请求头，`total` 明明是几万，`items` 却回 `[]`；**同一 id 前后两次
   *   结果可以不一致**（霸王别姬首测空、复测 20 条），`hidden_all_collections` 恒为
   *   false（不是豆瓣的"刻意隐藏"），换通道 / 换 count 都能"重启"分页 —— 典型的
   *   多后端节点不一致，不是参数错、也不是限流。
   *   → 空则用**另一组参数**（start=1）重试一次：既换到别的后端节点，又避免把完全
   *     相同的请求再喂给刚刚返回空的那个节点。仍空才按「真的没有相关合集」返回
   *     （页面据此整段不渲染）。
   */
          async collectionsItems(id        )                    {
    const first           = await this.collectionsRaw(id, 0);
    if (first.length > 0) {
      return first;
    }
    Logger.w('DoubanSource', `[diag] /movie/${id}/collections 空 items → 换参数重试一次`);
    
    return await this.collectionsRaw(id, 1);
  }

  /** 单次拉 `/movie/{id}/collections` 并取出原始 items（重试策略在外层） */
          async collectionsRaw(id        , start        )                    {
    const text         = await HttpClient.getString({
      url: `${DoubanSource.BASE}/movie/${id}/collections`,
      params: this.withKey({ 'start': `${start}`, 'count': `${DoubanSource.RELATED_COLLECTION_COUNT}` }),
      headers: DoubanSource.HEADERS, connectTimeout: 12000, readTimeout: 12000
    });
    const data                         = JSON.parse(text)                          ;
    const items           = DoubanJson.arr(data, 'items');
    Logger.i('DoubanSource', `[diag] collections start=${start} total=${DoubanJson.num(data, 'total')} count=${DoubanJson.num(data, 'count')} items=${items.length}`);
    return items;
  }

  /**
   * 逐条补合集封面 + 条目数（`/doulist/{id}`）。
   *
   * 为什么愿意多花这些往返：列表端点的 doulist 节点只有 `{id,title,owner,url,...}`，
   * **没有封面**；封面（豆瓣自己拼的合并封面 `nenya.doubanio.com/dae/merged_cover/...`，
   * 带签名，拼不出）与 `items_count` 只在合集详情里 → 列表要有封面就绕不开这一跳。
   *
   * 失败等级：单条失败 / 超时只让该条 cover 留空（页面走几何占位），绝不影响整列表 ——
   * 封面是装饰性数据，不能因为一条 404 让整个「相关合集」区块消失。
   */
          async fillPlaylistCovers(list                )                {
    if (list.length === 0) {
      return;
    }
    const tasks                             = [];
    for (let i = 0; i < list.length; i++) {
      const p               = list[i];
      tasks.push(async ()                => {
        const text         = await HttpClient.getString({
          url: `${DoubanSource.BASE}/doulist/${p.id}`,
          params: this.withKey({}),
          headers: DoubanSource.HEADERS,
          connectTimeout: DoubanSource.COVER_TIMEOUT_MS,
          readTimeout: DoubanSource.COVER_TIMEOUT_MS
        });
        const d                         = JSON.parse(text)                          ;
        p.cover = DoubanExtraParser.playlistCover(DoubanJson.largeUrl(d, 'cover_url'));
        p.itemCount = Math.max(0, DoubanJson.num(d, 'items_count'));
      });
    }
    // 池内自兜异常（失败位记日志、不中断其余任务），故这里不需要 try/catch
    await ConcurrentPool.run      (tasks, DoubanSource.COVER_CONCURRENCY);
  }

  /* ==================== HTTP 基建 ==================== */

  /**
   * GET JSON（自动处理 302）：豆瓣对剧集 subject 会把 /movie/{id} 302 到 /rexxar/tv/{id}，
   * 而网络栈对 302 的跟跳行为随版本有差异 → 解析失败/报错时显式探测 Location 再取一次。
   */
  /**
   * @param timeoutMs 连接/读取超时（缺省 12s）。只有**纯列表装饰数据**的补取才该调短
   *   （如典礼影人头像，见 CEREMONY_PERSON_TIMEOUT_MS）—— 正文取数的超时口径保持统一。
   */
          async getJson(path        , params                        ,
    timeoutMs         = 12000)                                  {
    const url = `${DoubanSource.BASE}${path}`;
    let text = '';
    try {
      text = await HttpClient.getString({
        url: url, params: this.withKey(params), headers: DoubanSource.HEADERS,
        connectTimeout: timeoutMs, readTimeout: timeoutMs
      });
    } catch (e) {
      // 302 被网络栈当错误抛出（HTTP 302）→ 探测 Location 显式跟跳
      const probe = await HttpClient.probeRedirect(url, DoubanSource.HEADERS);
      if (probe.location.length === 0) {
        throw e;
      }
      text = await HttpClient.getString({
        url: probe.location, params: this.withKey({}), headers: DoubanSource.HEADERS,
        connectTimeout: timeoutMs, readTimeout: timeoutMs
      });
    }
    const t = text.trimStart();
    if (t.startsWith('{')) {
      return JSON.parse(text)                          ;
    }
    // 拿到 302 中转 HTML 而非 JSON → 从中提取跳转地址再取一次
    const m = /https?:\/\/[^\s'"<]+/.exec(text);
    if (m === null) {
      throw new Error(`豆瓣响应非 JSON: ${path}`);
    }
    const retry = await HttpClient.getString({
      url: m[0], headers: DoubanSource.HEADERS,
      connectTimeout: timeoutMs, readTimeout: timeoutMs
    });
    return JSON.parse(retry)                          ;
  }

          withKey(params                        )                         {
    const out                         = {};
    const ks           = Object.keys(params);
    for (let i = 0; i < ks.length; i++) {
      out[ks[i]] = params[ks[i]];
    }
    out['apiKey'] = this.apiKey;
    return out;
  }

  /**
   * GET JSON · 网页端 j 通道（movie.douban.com/j，discover 筛选用）。
   * 与 frodo 不同：免 apiKey，浏览器 UA + 本站 Referer 即可（2026-09-15 实测连 Referer
   * 都不校验，带上只为稳妥）；响应恒为 JSON 对象，非 JSON 视为失败。
   */
          async getJJson(path        , params                        )                                  {
    const headers                         = {
      'Referer': 'https://movie.douban.com/',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    };
    const text = await HttpClient.getString({
      url: `${DoubanSource.J_BASE}${path}`, params: params, headers: headers,
      connectTimeout: 12000, readTimeout: 12000
    });
    const t = text.trimStart();
    if (t.startsWith('{')) {
      return JSON.parse(text)                          ;
    }
    throw new Error(`豆瓣 j 通道响应非 JSON: ${path}`);
  }

  /**
   * GET JSON 数组 · frodo 通道：/movie/{id}/seasons 这类顶层是数组的端点（getJson 只收对象）。
   * 剧集 subject 此处不会 302，无需 getJson 那套跟跳兑底。
   */
          async getJsonArray(path        , params                        )                    {
    const text = await HttpClient.getString({
      url: `${DoubanSource.BASE}${path}`, params: this.withKey(params), headers: DoubanSource.HEADERS,
      connectTimeout: 12000, readTimeout: 12000
    });
    const t = text.trimStart();
    if (t.startsWith('[')) {
      return JSON.parse(text)            ;
    }
    throw new Error(`豆瓣响应非 JSON 数组: ${path}`);
  }

  /** GET JSON 数组 · j 通道（subject_suggest 联想，顶层即数组） */
          async getJArray(path        , params                        )                    {
    const headers                         = {
      'Referer': 'https://movie.douban.com/',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    };
    const text = await HttpClient.getString({
      url: `${DoubanSource.J_BASE}${path}`, params: params, headers: headers,
      connectTimeout: 12000, readTimeout: 12000
    });
    const t = text.trimStart();
    if (t.startsWith('[')) {
      return JSON.parse(text)            ;
    }
    throw new Error(`豆瓣 j 通道响应非 JSON 数组: ${path}`);
  }

  /**
   * GET JSON · rexxar 网页端通道（m.douban.com，无需 apiKey）。
   *
   * 与 frodo 的差异：鉴权方式是 **Referer 必须指向 m.douban.com 的对应条目页**（实测
   * 指向该 subject 自己的页面即可），不验证 apiKey；端点只有 frodo 没有的能力才走这里
   * （当前只有奖项 /awards）。其余（302 跟跳、非 JSON 兜底）与 getJson 同款处理。
   */
          async getRexxarJson(path        , subjectId        ,
    params                        , referer         )                                  {
    const headers                         = {
      'Referer': referer ?? `https://m.douban.com/movie/subject/${subjectId}/`,
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    };
    const url = `${DoubanSource.REXXAR_BASE}${path}`;
    const text = await HttpClient.getString({
      url: url, params: params, headers: headers,
      connectTimeout: 12000, readTimeout: 12000
    });
    const t = text.trimStart();
    if (t.startsWith('{')) {
      return JSON.parse(text)                          ;
    }
    throw new Error(`豆瓣 rexxar 响应非 JSON: ${path}`);
  }
}


// 豆瓣插件 —— invoke 分发（由 build_douban_plugin.mjs 拼在机译体之后）。

var __source = new DoubanSource();

/** 统一实体 source 改写：插件内部恒为 manifest.id，宿主 sanitize 校验通过；App 侧适配器再改回 'douban'。 */
function stamp(v) {
  if (Array.isArray(v)) {
    for (var i = 0; i < v.length; i++) stamp(v[i]);
    return v;
  }
  if (v && typeof v === 'object') {
    if (typeof v.id === 'number' || typeof v.id === 'string') v.source = SOURCE;
    var ks = Object.keys(v);
    for (var k = 0; k < ks.length; k++) {
      var x = v[ks[k]];
      if (x && typeof x === 'object' && ks[k] !== 'ext') stamp(x);
    }
  }
  return v;
}
function numOf(v) {
  if (typeof v === 'number') return v;
  var n = Number(v);
  return isFinite(n) ? n : 0;
}
function strOf(v) { return typeof v === 'string' ? v : (v === undefined || v === null ? '' : String(v)); }
function failure(code, message) {
  return { error: { code: code, message: message, retryable: code === 'NETWORK' || code === 'TIMEOUT' } };
}
function ok(data, meta) {
  var r = { data: stamp(data === undefined ? [] : data) };
  if (meta) r.meta = meta;
  return r;
}
async function call(fn) {
  try {
    return await fn();
  } catch (e) {
    return failure('NETWORK', '豆瓣插件异常: ' + (e && e.message ? e.message : String(e)));
  }
}
function pageNo(p) {
  var n = numOf(p);
  return n > 0 ? Math.floor(n) : 1;
}
function mediaTypeOf(p) { return strOf(p) === 'tv' ? 'tv' : 'movie'; }

/** 应用每次请求携带的配置（applyConfig 是同步接口，故配置随信封下发，立即生效）。 */
function applyParams(p) {
  if (typeof p.apiKey === 'string' && p.apiKey.trim().length > 0) apiKey = p.apiKey.trim();
  if (typeof p.tmdbToken === 'string') tmdbToken = p.tmdbToken.trim();
  __source.apiKey = apiKey;
}

function toResource(m, kind) {
  if (!m || typeof m !== 'object') return m;
  var images = {};
  if (m.posterPath) images.poster = m.posterPath;
  if (m.backdropPath && m.backdropPath !== m.posterPath) images.backdrop = m.backdropPath;
  if (m.profilePath) images.avatar = m.profilePath;
  var r = {
    id: String(m.id), source: SOURCE, type: kind || m.mediaType || 'movie',
    title: m.title || m.name || '', actions: {
      primary: { kind: 'openDetail', intent: 'view.detail',
        params: { id: m.id, mediaType: m.mediaType || 'movie', source: SOURCE } }
    }
  };
  if (m.originalTitle) r.originalTitle = m.originalTitle;
  if (m.overview) r.overview = m.overview;
  if (typeof m.voteAverage === 'number') r.rating = m.voteAverage;
  if (m.releaseDate && m.releaseDate.length >= 4) r.year = Number.parseInt(m.releaseDate.slice(0, 4), 10);
  if (images.poster || images.backdrop || images.avatar) r.images = images;
  r.ext = m;
  return r;
}
function resources(list, kind) {
  var out = [];
  if (!Array.isArray(list)) return out;
  for (var i = 0; i < list.length; i++) out.push(toResource(list[i], kind));
  return out;
}
function viewOf(id, scope, blocks, header) {
  var v = { id: SOURCE + ':' + scope + ':' + id, blocks: blocks };
  if (header) v.header = header;
  return v;
}
function blockOf(kind, key, title, intent, params) {
  return { kind: kind, key: key, title: title, ref: { intent: intent, params: params } };
}

async function invoke(request) {
  var intent = request && request.intent ? request.intent : '';
  var p = (request && request.params) || {};
  var ctx = (request && request.context) || {};
  if (ctx.source && ctx.source !== SOURCE && ctx.source !== APP_SOURCE
    && ctx.source.indexOf('douban') < 0) {
    return failure('UNSUPPORTED', '豆瓣插件拒绝来源 ' + ctx.source);
  }
  applyParams(p);

  if (intent === 'config.apply') return ok([]);
  if (intent === 'capabilities.refresh') return ok(PluginManifest.capabilities.slice());
  if (intent === 'media.ids') {
    return await call(async function () {
      return ok(await resolveIds(numOf(p.id)), { cacheTtlMs: 86400000 });
    });
  }
  if (intent === 'media.ids.lookup') {
    return await call(async function () { return ok(await resolveIds(numOf(p.id))); });
  }
  if (intent === 'media.ids.reverse') {
    return await call(async function () { return ok(await doubanIdFromTmdb(numOf(p.id))); });
  }

  if (intent === 'media.sections') {
    return await call(async function () { return ok(await __source.pageSections(strOf(p.scope) || 'home')); });
  }
  if (intent === 'media.filters') {
    return await call(async function () { return ok(await __source.pageFilters()); });
  }
  if (intent === 'media.detailBlocks') {
    return ok(__source.detailBlocks(mediaTypeOf(p.mediaType)));
  }
  if (intent === 'media.personBlocks') { return ok(__source.personBlocks()); }
  if (intent === 'media.searchTabs') { return ok(__source.searchTabs()); }
  if (intent === 'media.capabilities') { return ok(__source.capabilities()); }

  if (intent === 'media.section' || intent === 'section.items') {
    return await call(async function () { return ok(await __source.fetchSection(p.spec || {})); });
  }

  if (intent === 'view.home' || intent === 'view.discover') {
    return await call(async function () {
      var scope = intent === 'view.home' ? 'home' : 'discover';
      var sections = await __source.pageSections(scope);
      var blocks = [];
      for (var i = 0; i < sections.length; i++) {
        var s = sections[i];
        blocks.push(blockOf('mediaRow', s.key, s.title || '', 'media.section', { spec: s }));
      }
      return { view: viewOf(scope, scope, blocks) };
    });
  }
  if (intent === 'view.detail') {
    return await call(async function () {
      var id = numOf(p.id), mt = mediaTypeOf(p.mediaType);
      var d = await __source.getDetail(mt, id);
      var defs = __source.detailBlocks(mt);
      var blocks = [];
      for (var i = 0; i < defs.length; i++) {
        var b = defs[i];
        var kind = 'text';
        if (b.kind === 'credits') kind = 'credits';
        else if (b.kind === 'seasons') kind = 'schedule';
        else if (b.kind === 'comments') kind = 'mediaRow';
        blocks.push(blockOf(kind, b.key, b.title || '', 'media.detailBlock',
          { key: b.key, id: id, mediaType: mt }));
      }
      return { view: viewOf(String(id), 'detail', blocks, toResource(d, mt)) };
    });
  }
  if (intent === 'view.person') {
    return await call(async function () {
      var id = numOf(p.id);
      var d = await __source.fetchPersonDetail(id);
      var defs = __source.personBlocks();
      var blocks = [];
      for (var i = 0; i < defs.length; i++) {
        var b = defs[i];
        blocks.push(blockOf(b.kind === 'known_for' || b.kind === 'filmography' ? 'mediaRow' : 'text',
          b.key, b.title || '', 'media.personBlock', { key: b.key, id: id }));
      }
      return { view: viewOf(String(id), 'person', blocks, toResource(d, 'person')) };
    });
  }
  if (intent === 'view.search') {
    var tabs = __source.searchTabs();
    var vb = [];
    for (var i = 0; i < tabs.length; i++) {
      vb.push(blockOf('filterPanel', 'tab:' + tabs[i].key, tabs[i].title,
        tabs[i].key === 'person' ? 'media.searchPerson' :
          (tabs[i].key === 'collection' ? 'media.searchCollection' : 'media.search'),
        { q: strOf(p.q), page: 1 }));
    }
    return { view: viewOf('search', 'search', vb) };
  }

  // ---- 数据意图（与 MediaDataSource 方法一一对应）----
  var id = numOf(p.id);
  var mt = mediaTypeOf(p.mediaType);
  switch (intent) {
    case 'media.trending':
      return await call(async function () { return ok(await __source.fetchTrending('all', pageNo(p.page))); });
    case 'media.popular':
      return await call(async function () { return ok(await __source.fetchPopular(mt, pageNo(p.page))); });
    case 'media.topRated':
      return await call(async function () { return ok(await __source.fetchTopRated(mt, pageNo(p.page))); });
    case 'media.discover':
      return await call(async function () { return ok(await __source.discover(mt, p.query || {})); });
    case 'media.search':
      return await call(async function () { return ok(await __source.search(strOf(p.q), pageNo(p.page))); });
    case 'media.searchByType':
      return await call(async function () {
        return ok(await __source.searchByType(strOf(p.q), mt, pageNo(p.page)));
      });
    case 'media.searchPerson':
      return await call(async function () { return ok(await __source.searchPerson(strOf(p.q), pageNo(p.page))); });
    case 'media.searchCollection':
      return await call(async function () { return ok(await __source.searchCollection(strOf(p.q), pageNo(p.page))); });
    case 'media.detail':
      return await call(async function () { return ok(await __source.getDetail(mt, id)); });
    case 'media.seasonEpisodes':
      return await call(async function () {
        return ok(await __source.getSeasonEpisodes(id, numOf(p.season), strOf(p.titleHint)));
      });
    case 'media.seasons':
      return await call(async function () { return ok(await __source.getSeasons(id)); });
    case 'media.credits':
      return await call(async function () { return ok(await __source.getCredits(mt, id)); });
    case 'media.personPopular':
      return await call(async function () { return ok(await __source.fetchPopularPeople(pageNo(p.page), strOf(p.region))); });
    case 'media.personDetail':
      return await call(async function () { return ok(await __source.fetchPersonDetail(id)); });
    case 'media.personCredits':
      return await call(async function () { return ok(await __source.fetchPersonCredits(id)); });
    case 'media.personPhotos':
      return await call(async function () { return ok(await __source.fetchPersonPhotos(id)); });
    case 'media.collection':
      return await call(async function () { return ok(await __source.fetchCollection(id, numOf(p.maxItems))); });
    case 'media.collectionBySlug':
      return await call(async function () { return ok(await __source.fetchCollectionBySlug(strOf(p.slug))); });
    case 'media.discoverCollections':
      return await call(async function () { return ok(await __source.fetchDiscoverCollections()); });
    case 'media.discoverAwards':
      return await call(async function () { return ok(await __source.fetchDiscoverAwards()); });
    case 'media.recommendations':
      return await call(async function () { return ok(await __source.getRecommendations(mt, id)); });
    case 'media.awards':
      return await call(async function () { return ok(await __source.getAwards(mt, id)); });
    case 'media.awardCeremony':
      return await call(async function () { return ok(await __source.getAwardCeremony(strOf(p.href))); });
    case 'media.ceremony':
      return await call(async function () { return ok(await __source.fetchAwardCeremony(id)); });
    case 'media.relatedCollections':
      return await call(async function () { return ok(await __source.fetchRelatedCollections(mt, id)); });
    case 'media.posters':
      return await call(async function () { return ok(await __source.getPosters(mt, id)); });
    case 'media.backdrops':
      return await call(async function () { return ok(await __source.getBackdrops(mt, id)); });
    case 'media.comments':
      return await call(async function () {
        return ok(await __source.getComments(mt, id, numOf(p.start)));
      });
    case 'media.commentFull':
      return await call(async function () {
        return ok(await __source.getCommentFull(mt, id, strOf(p.commentId)));
      });
    case 'media.logo':
      return await call(async function () {
        return ok(await __source.getLogo(mt, id, strOf(p.origLang), strOf(p.variant) || 'large'));
      });
    case 'media.watchProviders':
      return await call(async function () { return ok(await __source.getWatchProviders(mt, id)); });
    case 'media.trailers':
      return await call(async function () { return ok(await __source.getTrailers(mt, id)); });
    case 'media.detailBlock':
      return await call(async function () {
        var key = strOf(p.key);
        if (key === 'credits') return ok(await __source.getCredits(mt, id));
        if (key === 'seasons') return ok(await __source.getSeasons(id));
        if (key === 'comments') return ok(await __source.getComments(mt, id, numOf(p.start)));
        if (key === 'posters') return ok(await __source.getPosters(mt, id));
        if (key === 'backdrops') return ok(await __source.getBackdrops(mt, id));
        if (key === 'recs') return ok(await __source.getRecommendations(mt, id));
        if (key === 'awards') return ok(await __source.getAwards(mt, id));
        if (key === 'playlists') return ok(await __source.fetchRelatedCollections(mt, id));
        if (key === 'tagline' || key === 'bio') return ok(await __source.getDetail(mt, id));
        return ok([]);
      });
    case 'media.personBlock':
      return await call(async function () {
        var key = strOf(p.key);
        if (key === 'photos') return ok(await __source.fetchPersonPhotos(id));
        if (key === 'known_for' || key === 'filmography') return ok(await __source.fetchPersonCredits(id));
        return ok(await __source.fetchPersonDetail(id));
      });
    default:
      return failure('UNSUPPORTED', '豆瓣插件未实现意图 ' + intent);
  }
}

// Flat catalog entry. The legacy dispatcher remains available to earlier hosts.
var PluginCatalog = (function () {
  function item(row, type) {
    return { id: String(row.id), type: type || row.mediaType, title: row.title || row.name,
      summary: row.overview || row.biography, image: row.posterPath || row.profilePath || row.cover,
      backdrop: row.backdropPath, releaseDate: row.releaseDate || row.birthday,
      originalTitle: row.originalTitle || row.latinName, originalLanguage: row.originalLanguage,
      subtitle: row.knownForDepartment, rating: row.voteAverage, imdbId: row.imdbId,
      ownerName: row.ownerName, updateTime: row.updateTime, itemCount: row.itemCount };
  }

  function award(row) {
    return Object.assign(item(row, 'award'), { year: row.year, number: row.number,
      location: row.location, startTime: row.startTime, endTime: row.endTime });
  }

  function tmdbImage(path, size) {
    return path && path.startsWith('/') ? 'https://image.tmdb.org/t/p/' + size + path : path;
  }

  function page(rows, n, more, type) {
    return { data: rows.map(function (row) { return item(row, type); }), nextCursor: more ? String(n + 1) : undefined };
  }

  function rows(items, type) {
    return { data: items.map(function (row) { return { item: item(row, type) }; }) };
  }

  var videoLists = [
    { id: 'popular-movie', name: '热门电影', category: 'movie', load: function (n) { return __source.fetchPopular('movie', n); } },
    { id: 'popular-tv', name: '热门剧集', category: 'tv', load: function (n) { return __source.fetchPopular('tv', n); } },
    { id: 'top-movie', name: '豆瓣高分电影', category: 'movie', load: function (n) { return __source.fetchTopRated('movie', n); } },
    { id: 'top-tv', name: '豆瓣高分剧集', category: 'tv', load: function (n) { return __source.fetchTopRated('tv', n); } },
    { id: 'chinese-movie', name: '华语电影', category: 'movie', fixed: { region: 'ZH' } },
    { id: 'chinese-tv', name: '华语剧集', category: 'tv', fixed: { region: 'ZH' } },
    { id: 'anime', name: '动漫', category: 'anime' },
    { id: 'variety', name: '综艺', category: 'variety' },
    { id: 'documentary', name: '纪录片', category: 'doc' }
  ];
  var categories = __source.filterSpecs();

  function categoryFor(id) {
    return categories.find(function (value) { return value.key === id; });
  }

  function queryCategory(category, filters, n) {
    return __source.fetchFilterPage(Object.assign({}, filters, category.fixed, { page: String(n) }));
  }

  function fields(tab, fixed) {
    return tab.dims.filter(function (dim) { return !fixed || !(dim.key in fixed); }).map(function (dim) {
      return { key: dim.key, label: dim.title, options: dim.options };
    });
  }

  async function loadCharts() {
    var charts = await ConcurrentPool.run(DOUBAN_COLLECTION_SEEDS.map(function (seed) {
      return async function () {
        var sourceRows = await __source.chartItems(seed.slug, 4);
        var entries = DoubanJson.mapChartItems(sourceRows).map(function (row, index) {
          return { rank: index + 1, item: item(row) };
        });
        return { id: seed.slug, type: 'chart', title: seed.name, detail: false, entries: entries };
      };
    }), 3);
    return { data: charts.filter(function (chart) { return chart && chart.entries.length > 0; }) };
  }

  async function loadList(id, query) {
    if (id === 'douban-charts') return await loadCharts();
    if (id === 'award-ceremonies') return { data: (await __source.fetchDiscoverAwards()).map(award) };
    if (id === 'featured-doulists') {
      return page(await __source.fetchRelatedCollections('movie', 1292052), 1, false, 'collection');
    }
    var list = videoLists.find(function (value) { return value.id === id; });
    var category = categoryFor(list.category);
    var n = pageNo(query.cursor);
    var filters = Object.assign({}, query.filters, list.fixed);
    var result = list.load && Object.keys(filters).length === 0 ? await list.load(n) :
      await queryCategory(category, filters, n);
    return page(result, n, result.length >= 20, category.fixed.mediaType);
  }

  async function search(query) {
    var n = pageNo(query.cursor);
    var type = query.types[0];
    var result = type === 'person' ? await __source.searchPerson(query.keyword, n) :
      type === 'collection' ? await __source.searchCollection(query.keyword, n) :
      type === 'movie' || type === 'tv' ? await __source.searchByType(query.keyword, type, n) : await __source.search(query.keyword, n);
    return page(result.results, n, n < result.totalPages, type);
  }

  var ceremonyRequests = new Map();
  function ceremony(id) {
    if (!ceremonyRequests.has(id)) {
      if (ceremonyRequests.size >= 4) ceremonyRequests.delete(ceremonyRequests.keys().next().value);
      ceremonyRequests.set(id, __source.fetchAwardCeremony(id).catch(function (error) {
        ceremonyRequests.delete(id);
        throw error;
      }));
    }
    return ceremonyRequests.get(id);
  }

  async function loadDetail(ref) {
    var id = Number(ref.id);
    if (ref.type === 'person') return { item: item(await __source.fetchPersonDetail(id), 'person'), parts: ['works', 'photos'] };
    if (ref.type === 'collection') return { item: item(await __source.fetchCollection(id, 1), 'collection'), parts: ['works'] };
    if (ref.type === 'award') return { item: award(await ceremony(id)), parts: ['prizes', 'ceremonies'] };
    var detail = await __source.getDetail(ref.type, id);
    return { item: item(detail, ref.type), tagline: detail.tagline, status: detail.status,
      duration: (detail.episodeRunTime || [])[0], genres: (detail.genres || []).map(function (value) { return value.name; }),
      parts: (ref.type === 'tv' ? ['seasons', 'episodes'] : []).concat('cast', 'posters', 'backdrops', 'trailers',
        'recommendations', 'awards', 'collections', 'comments', tmdbToken ? ['logos', 'providers'] : []) };
  }

  function pictures(items) {
    return { data: items.map(function (row) { return { image: row.path, aspectRatio: row.aspectRatio }; }) };
  }

  async function loadDetailPart(ref, part, query) {
    var id = Number(ref.id);
    var type = ref.type;
    switch (part) {
      case 'cast': {
        var credits = await __source.getCredits(type, id);
        return { data: credits.cast.map(function (row) { return { item: item(row, 'person'), role: row.character }; })
          .concat(credits.crew.map(function (row) { return { item: item(row, 'person'), role: row.job, department: row.department }; })) };
      }
      case 'seasons': return { data: (await __source.getSeasons(id)).map(function (row) {
        return { seasonNumber: row.seasonNumber, episodeCount: row.episodeCount, title: row.name, text: row.overview,
          image: row.posterPath, baseTitle: row.baseTitle,
          item: row.scopeId ? { id: String(row.scopeId), type: 'tv', title: row.name } : undefined };
      }) };
      case 'episodes': return { data: (await __source.getSeasonEpisodes(id, query.season ?? 1, query.titleHint)).map(function (row) {
        return { episodeNumber: row.episodeNumber, title: row.name, text: row.overview, image: row.stillPath, date: row.airDate };
      }) };
      case 'works': {
        if (type === 'collection') return rows(await __source.fetchDoulistItems(id, query.limit));
        return { data: (await __source.fetchPersonCredits(id)).map(function (row) {
          return { item: item(row), role: row.isCast ? row.character : row.job, department: row.isCast ? undefined : row.department };
        }) };
      }
      case 'prizes': return { data: (await ceremony(id)).prizeGroups.flatMap(function (group) {
        return group.categories.flatMap(function (category) {
          return category.results.map(function (result) {
            return { group: group.title, category: category.title, won: result.won, text: result.info,
              item: { id: String(result.id), type: result.kind, title: result.title, image: result.cover } };
          });
        });
      }) };
      case 'ceremonies': return { data: (await ceremony(id)).siblings.map(function (row) { return { item: award(row) }; }) };
      case 'photos': return pictures(await __source.fetchPersonPhotos(id));
      case 'posters': return pictures(await __source.getPosters(type, id));
      case 'backdrops': return pictures(await __source.getBackdrops(type, id));
      case 'recommendations': return rows(await __source.getRecommendations(type, id));
      case 'collections': return rows(await __source.fetchRelatedCollections(type, id), 'collection');
      case 'awards': return { data: (await __source.getAwards(type, id)).map(function (row) {
        return { title: row.category, text: row.ceremony, won: row.won, categoryHref: row.categoryHref,
          item: row.ceremonyId > 0 ? { id: String(row.ceremonyId), type: 'award', title: row.ceremony } : undefined };
      }) };
      case 'trailers': return { data: (await __source.getTrailers(type, id)).map(function (row) {
        return { id: row.key, title: row.title, text: row.site, image: row.thumb, url: row.watchUrl,
          directUrl: row.directUrl, clipType: row.type, official: row.official };
      }) };
      case 'comments': {
        var offset = Number(query.cursor || 0);
        var comments = await __source.getComments(type, id, offset);
        return { data: comments.map(function (row) {
          return { id: row.id, author: row.author, title: row.title, text: row.content, image: row.avatar,
            date: row.date, rating: row.rating, likes: row.likes, photos: row.photos, hasFull: row.hasFull };
        }), nextCursor: comments.length === 20 ? String(offset + comments.length) : undefined };
      }
      case 'logos': {
        var logo = (await __source.getLogo(type, id, query.language || '', query.variant || 'large')).split('|');
        return { data: logo[0] ? [{ image: tmdbImage(logo[0], 'w500'), aspectRatio: Number(logo[1]) || 0 }] : [] };
      }
      case 'providers': return { data: (await __source.getWatchProviders(type, id)).map(function (row) {
        return { id: String(row.providerId), title: row.name, image: tmdbImage(row.logoPath, 'w92') };
      }) };
      default: throw new Error('未知的豆瓣详情项');
    }
  }

  return {
    lists: videoLists.map(function (list) {
      var category = categoryFor(list.category);
      return { id: list.id, type: category.fixed.mediaType, name: list.name, filters: fields(category, list.fixed) };
    }).concat([
      { id: 'douban-charts', name: '豆瓣榜单', type: 'chart' },
      { id: 'featured-doulists', name: '豆瓣片单', type: 'collection' },
      { id: 'award-ceremonies', name: '奖项典礼', type: 'award' }
    ]),
    filterCategories: categories.map(function (category) {
      return { id: category.key, name: category.title, type: category.fixed.mediaType, filters: fields(category) };
    }),
    loadList: loadList, search: search, loadDetail: loadDetail, loadDetailPart: loadDetailPart,
    configure: function (values) {
      apiKey = DEFAULT_KEY;
      tmdbToken = '';
      applyParams(values);
      ceremonyRequests.clear();
    },
    searchTypes: [{ value: 'movie', label: '电影' }, { value: 'tv', label: '剧集' },
      { value: 'person', label: '人物' }, { value: 'collection', label: '片单' }],
    filter: async function (id, query) {
      var category = categoryFor(id);
      var n = pageNo(query.cursor);
      var result = await queryCategory(category, query.filters, n);
      return page(result, n, result.length >= 20, category.fixed.mediaType);
    }
  };
})();
