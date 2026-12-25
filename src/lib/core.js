/**
 * CardBridge 核心引擎（ES Module，纯前端内存运行，绝不持久化任何卡密）
 * - 严格目标域名白名单校验，防止开放重定向与非法链接
 * - 自动识别当前部署根路径（兼容 GitHub Pages 子路径与自定义域名）
 * - 批量解析原始链接与纯卡密、去重与行级错误定位
 * - 移动端兼容剪贴板复制与内存 TXT 导出
 */

const DEFAULT_TARGET = {
  allowedOrigin: 'https://nian.585oc.cn',
  allowedPath: '/tv',
  tokenParam: 'token',
  tokenPattern: '^[A-Za-z0-9_-]{4,64}$',
  displayName: '官方核销服务页'
};

export function getTargetSpec(config) {
  const target = (config && config.target) || {};
  const rawOrigin =
    typeof target.allowedOrigin === 'string' && target.allowedOrigin.trim()
      ? target.allowedOrigin.trim()
      : DEFAULT_TARGET.allowedOrigin;

  let parsedOrigin;
  try {
    parsedOrigin = new URL(rawOrigin);
  } catch {
    parsedOrigin = new URL(DEFAULT_TARGET.allowedOrigin);
  }

  if (parsedOrigin.protocol !== 'https:' && parsedOrigin.protocol !== 'http:') {
    parsedOrigin = new URL(DEFAULT_TARGET.allowedOrigin);
  }

  let rawPath =
    typeof target.allowedPath === 'string' && target.allowedPath.trim()
      ? target.allowedPath.trim()
      : DEFAULT_TARGET.allowedPath;
  if (!rawPath.startsWith('/')) {
    rawPath = '/' + rawPath;
  }
  if (rawPath.length > 1 && rawPath.endsWith('/')) {
    rawPath = rawPath.slice(0, -1);
  }

  const tokenParam =
    typeof target.tokenParam === 'string' && /^[A-Za-z0-9_-]+$/.test(target.tokenParam.trim())
      ? target.tokenParam.trim()
      : DEFAULT_TARGET.tokenParam;

  let tokenRegex;
  try {
    tokenRegex = new RegExp(target.tokenPattern || DEFAULT_TARGET.tokenPattern);
  } catch {
    tokenRegex = new RegExp(DEFAULT_TARGET.tokenPattern);
  }

  return {
    allowedOrigin: parsedOrigin.origin,
    allowedHost: parsedOrigin.host,
    allowedPath: rawPath,
    tokenParam,
    tokenRegex,
    displayName: target.displayName || DEFAULT_TARGET.displayName
  };
}

export function isValidToken(token, config) {
  if (typeof token !== 'string' || !token || token !== token.trim()) {
    return false;
  }
  const spec = getTargetSpec(config);
  return spec.tokenRegex.test(token);
}

function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function extractParamFromQueryString(queryText, paramName) {
  if (!queryText || typeof queryText !== 'string') {
    return null;
  }
  const cleaned = queryText.replace(/^[#/?]+/, '');
  if (!cleaned) {
    return null;
  }

  const parts = cleaned.split('&');
  for (let i = 0; i < parts.length; i++) {
    const seg = parts[i];
    if (!seg) continue;
    const eqIdx = seg.indexOf('=');
    if (eqIdx === -1) continue;
    const key = seg.slice(0, eqIdx).replace(/^[/!?]+/, '');
    if (key === paramName) {
      return safeDecode(seg.slice(eqIdx + 1).trim());
    }
  }
  return null;
}

export function buildTargetUrl(token, config) {
  if (!isValidToken(token, config)) {
    return null;
  }
  const spec = getTargetSpec(config);
  const built = `${spec.allowedOrigin}${spec.allowedPath}#${spec.tokenParam}=${encodeURIComponent(token)}`;

  try {
    const verified = new URL(built);
    if (verified.origin !== spec.allowedOrigin) {
      return null;
    }
    const verifiedPath =
      verified.pathname.length > 1 && verified.pathname.endsWith('/')
        ? verified.pathname.slice(0, -1)
        : verified.pathname;
    if (verifiedPath !== spec.allowedPath) {
      return null;
    }
    return verified.href;
  } catch {
    return null;
  }
}

export function extractTokenFromLocation(locationObj, config) {
  const spec = getTargetSpec(config);
  const hash = (locationObj && locationObj.hash) || '';
  const search = (locationObj && locationObj.search) || '';

  let rawToken = extractParamFromQueryString(hash, spec.tokenParam);
  if (rawToken === null) {
    rawToken = extractParamFromQueryString(search, spec.tokenParam);
  }

  if (rawToken === null || rawToken === '') {
    return { status: 'missing', token: null, rawToken: null, targetUrl: null };
  }

  if (!isValidToken(rawToken, config)) {
    return { status: 'invalid', token: null, rawToken, targetUrl: null };
  }

  const targetUrl = buildTargetUrl(rawToken, config);
  if (!targetUrl) {
    return { status: 'invalid', token: null, rawToken, targetUrl: null };
  }

  return { status: 'valid', token: rawToken, rawToken, targetUrl };
}

export function normalizeBaseUrl(rawInput) {
  if (typeof rawInput !== 'string') {
    return null;
  }
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return null;
  }

  let candidate = trimmed;
  if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(candidate)) {
    candidate = 'https://' + candidate;
  }

  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return null;
  }

  let pathname = parsed.pathname || '/';
  pathname = pathname.replace(/\/(index|merchant|admin)\.html?$/i, '/');
  pathname = pathname.replace(/\/(merchant|admin)$/i, '/');
  if (!pathname.endsWith('/')) {
    pathname += '/';
  }
  pathname = pathname.replace(/\/{2,}/g, '/');

  return parsed.origin + pathname;
}

/**
 * 解析商家粘贴的新交付拉起链接（仅用于商家端生成 config.js 配置片段，绝不直接写入买家链接参数）
 * 示例输入：
 * - https://nian.585oc.cn/tv#token=GNMVFM2MUC
 * - https://nian.585oc.cn/tv
 * - nian.585oc.cn/tv
 */
export function parseTargetUrlSpec(rawInput) {
  if (typeof rawInput !== 'string') {
    return { ok: false, reason: '请输入有效的交付网址' };
  }
  const trimmed = rawInput.trim().replace(/[，。；、）】」"'`]+$/, '');
  if (!trimmed) {
    return { ok: false, reason: '请输入新的交付网址' };
  }
  if (/[\s<>]/.test(trimmed)) {
    return { ok: false, reason: '网址不能包含空格或非法字符' };
  }

  let candidate = trimmed;
  if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(candidate)) {
    candidate = 'https://' + candidate;
  }

  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    return { ok: false, reason: '网址格式不正确，请输入如 https://nian.585oc.cn/tv#token=XXX' };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { ok: false, reason: '仅允许 https:// 或 http:// 协议网址' };
  }
  if (parsed.username || parsed.password) {
    return { ok: false, reason: '网址中不允许包含账号密码凭证' };
  }
  if (!parsed.hostname || !parsed.hostname.includes('.')) {
    return { ok: false, reason: '请输入完整的有效域名（例如 nian.585oc.cn）' };
  }

  let allowedPath = parsed.pathname || '/';
  if (!allowedPath.startsWith('/')) {
    allowedPath = '/' + allowedPath;
  }
  if (allowedPath.length > 1 && allowedPath.endsWith('/')) {
    allowedPath = allowedPath.slice(0, -1);
  }
  if (!/^\/[A-Za-z0-9._~/@-]*$/.test(allowedPath)) {
    return { ok: false, reason: '路径包含不支持的特殊字符' };
  }

  let tokenParam = 'token';
  const paramSource = parsed.hash || parsed.search || '';
  if (paramSource) {
    const cleaned = paramSource.replace(/^[#/?]+/, '');
    const firstSeg = cleaned.split('&').find((s) => s.includes('='));
    if (firstSeg) {
      const key = firstSeg.slice(0, firstSeg.indexOf('=')).replace(/^[/!?]+/, '').trim();
      if (/^[A-Za-z0-9_-]{1,32}$/.test(key)) {
        tokenParam = key;
      }
    }
  }

  return {
    ok: true,
    allowedOrigin: parsed.origin,
    allowedHost: parsed.host,
    allowedPath,
    tokenParam
  };
}

export function formatTargetConfigSnippet(parsedSpec, displayName = '官方核销服务页') {
  const safeName = String(displayName || '官方核销服务页').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  return [
    '    target: {',
    `      allowedOrigin: '${parsedSpec.allowedOrigin}',`,
    `      allowedPath: '${parsedSpec.allowedPath}',`,
    `      tokenParam: '${parsedSpec.tokenParam}',`,
    "      tokenPattern: '^[A-Za-z0-9_-]{4,64}$',",
    `      displayName: '${safeName}'`,
    '    },'
  ].join('\n');
}

export function patchConfigJsTarget(originalContent, parsedSpec) {
  if (typeof originalContent !== 'string' || !parsedSpec || !parsedSpec.ok) {
    return null;
  }
  const targetBlockRe = /(target\s*:\s*\{[\s\S]*?\})/;
  if (!targetBlockRe.test(originalContent)) {
    return null;
  }

  let updated = originalContent.replace(targetBlockRe, (block) => {
    let next = block;
    next = next.replace(
      /(allowedOrigin\s*:\s*)(['"])[^'"]*\2/,
      `$1'${parsedSpec.allowedOrigin}'`
    );
    next = next.replace(
      /(allowedPath\s*:\s*)(['"])[^'"]*\2/,
      `$1'${parsedSpec.allowedPath}'`
    );
    next = next.replace(
      /(tokenParam\s*:\s*)(['"])[^'"]*\2/,
      `$1'${parsedSpec.tokenParam}'`
    );
    return next;
  });

  const demoPrefix = `${parsedSpec.allowedOrigin}${parsedSpec.allowedPath}#${parsedSpec.tokenParam}=`;
  updated = updated.replace(
    /https?:\/\/[A-Za-z0-9.-]+(?:\/[A-Za-z0-9._~/@-]*)?#[A-Za-z0-9_-]+=(DEMO8866AA|ABC123)/g,
    `${demoPrefix}$1`
  );

  if (
    !updated.includes(`allowedOrigin: '${parsedSpec.allowedOrigin}'`) ||
    !updated.includes(`allowedPath: '${parsedSpec.allowedPath}'`) ||
    !updated.includes(`tokenParam: '${parsedSpec.tokenParam}'`)
  ) {
    return null;
  }

  return updated;
}

function encodeUtf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decodeBase64ToUtf8(b64) {
  const binary = atob(String(b64 || '').replace(/\s+/g, ''));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

/**
 * 方案 B：使用商家本人的最小权限 GitHub 细粒度令牌直接提交更新 public/config.js
 * - 令牌仅在本次内存请求中使用，绝不写入任何浏览器存储或日志
 * - 仅修改 target 配置段，提交后自动触发 GitHub Actions 约 30 秒重新构建部署
 */
export async function commitTargetToGitHub({
  owner,
  repo,
  branch = 'main',
  configPath = 'public/config.js',
  token,
  targetSpec
}) {
  const cleanToken = typeof token === 'string' ? token.trim() : '';
  if (!cleanToken) {
    return { ok: false, error: '请输入 GitHub 最小权限令牌' };
  }
  if (!targetSpec || !targetSpec.ok) {
    return { ok: false, error: (targetSpec && targetSpec.reason) || '交付网址格式无效' };
  }

  const endpoint = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${configPath}`;
  const headers = {
    Authorization: `Bearer ${cleanToken}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28'
  };

  let getRes;
  try {
    getRes = await fetch(`${endpoint}?ref=${encodeURIComponent(branch)}`, { headers });
  } catch {
    return { ok: false, error: '无法连接 GitHub API，请检查网络连接后重试' };
  }

  if (getRes.status === 401) {
    return { ok: false, error: '令牌无效或已过期，请检查是否复制完整' };
  }
  if (getRes.status === 403) {
    return { ok: false, error: '令牌权限不足（需包含该仓库 Contents 读写权限）' };
  }
  if (!getRes.ok) {
    return { ok: false, error: `读取线上配置失败（HTTP ${getRes.status}）` };
  }

  const fileData = await getRes.json();
  const originalText = decodeBase64ToUtf8(fileData.content);
  const updatedText = patchConfigJsTarget(originalText, targetSpec);

  if (!updatedText) {
    return { ok: false, error: '未能匹配 public/config.js 中的 target 配置段' };
  }

  if (updatedText === originalText) {
    return {
      ok: true,
      unchanged: true,
      message: '线上配置已是该拉起网址，无需重复提交'
    };
  }

  let putRes;
  try {
    putRes = await fetch(endpoint, {
      method: 'PUT',
      headers: {
        ...headers,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: `chore: update delivery target to ${targetSpec.allowedHost}${targetSpec.allowedPath}`,
        content: encodeUtf8ToBase64(updatedText),
        sha: fileData.sha,
        branch
      })
    });
  } catch {
    return { ok: false, error: '提交到 GitHub 时网络中断，请稍后重试' };
  }

  if (putRes.status === 401) {
    return { ok: false, error: '令牌认证失败，请核对令牌内容' };
  }
  if (putRes.status === 403) {
    return { ok: false, error: '令牌没有写入权限，请确认已开启 Contents: Read and write' };
  }
  if (putRes.status === 409) {
    return { ok: false, error: '仓库刚有新提交导致版本冲突，请再点一次「直接保存」即可' };
  }
  if (!putRes.ok) {
    return { ok: false, error: `提交更新失败（HTTP ${putRes.status}）` };
  }

  const putData = await putRes.json();
  const commitSha = (putData && putData.commit && putData.commit.sha ? putData.commit.sha : '').slice(0, 7);
  return {
    ok: true,
    unchanged: false,
    commitSha,
    message: `已直接提交更新（${commitSha || 'OK'}），约 30 秒后全站自动构建生效`
  };
}

export function patchConfigJsBaseUrl(originalContent, normalizedBaseUrl) {
  if (typeof originalContent !== 'string' || typeof normalizedBaseUrl !== 'string') {
    return null;
  }
  const normalized = normalizeBaseUrl(normalizedBaseUrl);
  if (!normalized) {
    return null;
  }
  const siteBlockRe = /(site\s*:\s*\{[\s\S]*?baseUrl\s*:\s*)(['"])[^'"]*\2/;
  if (!siteBlockRe.test(originalContent)) {
    return null;
  }
  const updated = originalContent.replace(siteBlockRe, `$1'${normalized}'`);
  if (!updated.includes(`baseUrl: '${normalized}'`)) {
    return null;
  }
  return updated;
}

/**
 * 方案 B：使用同一最小权限 GitHub 令牌永久更新 public/config.js 中的 site.baseUrl（买家端生成域名）
 */
export async function commitBaseUrlToGitHub({
  owner,
  repo,
  branch = 'main',
  configPath = 'public/config.js',
  token,
  baseUrl
}) {
  const cleanToken = typeof token === 'string' ? token.trim() : '';
  if (!cleanToken) {
    return { ok: false, error: '请输入 GitHub 最小权限令牌' };
  }
  const normalized = normalizeBaseUrl(baseUrl);
  if (!normalized) {
    return { ok: false, error: '买家端域名格式无效，请输入如 https://shenga.uk/' };
  }

  const endpoint = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${configPath}`;
  const headers = {
    Authorization: `Bearer ${cleanToken}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28'
  };

  let getRes;
  try {
    getRes = await fetch(`${endpoint}?ref=${encodeURIComponent(branch)}`, { headers });
  } catch {
    return { ok: false, error: '无法连接 GitHub API，请检查网络连接后重试' };
  }

  if (getRes.status === 401) {
    return { ok: false, error: '令牌无效或已过期，请检查是否复制完整' };
  }
  if (getRes.status === 403) {
    return { ok: false, error: '令牌权限不足（需包含该仓库 Contents 读写权限）' };
  }
  if (!getRes.ok) {
    return { ok: false, error: `读取线上配置失败（HTTP ${getRes.status}）` };
  }

  const fileData = await getRes.json();
  const originalText = decodeBase64ToUtf8(fileData.content);
  const updatedText = patchConfigJsBaseUrl(originalText, normalized);

  if (!updatedText) {
    return { ok: false, error: '未能匹配 public/config.js 中的 site.baseUrl 配置' };
  }

  if (updatedText === originalText) {
    return {
      ok: true,
      unchanged: true,
      baseUrl: normalized,
      message: '线上配置已是该买家端域名，无需重复提交'
    };
  }

  let putRes;
  try {
    putRes = await fetch(endpoint, {
      method: 'PUT',
      headers: {
        ...headers,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: `chore: update buyer baseUrl to ${normalized}`,
        content: encodeUtf8ToBase64(updatedText),
        sha: fileData.sha,
        branch
      })
    });
  } catch {
    return { ok: false, error: '提交到 GitHub 时网络中断，请稍后重试' };
  }

  if (putRes.status === 401) {
    return { ok: false, error: '令牌认证失败，请核对令牌内容' };
  }
  if (putRes.status === 403) {
    return { ok: false, error: '令牌没有写入权限，请确认已开启 Contents: Read and write' };
  }
  if (putRes.status === 409) {
    return { ok: false, error: '仓库刚有新提交导致版本冲突，请再点一次保存重试' };
  }
  if (!putRes.ok) {
    return { ok: false, error: `提交更新失败（HTTP ${putRes.status}）` };
  }

  const putData = await putRes.json();
  const commitSha = (putData && putData.commit && putData.commit.sha ? putData.commit.sha : '').slice(0, 7);
  return {
    ok: true,
    unchanged: false,
    baseUrl: normalized,
    commitSha,
    message: `已永久保存买家端域名（${commitSha || 'OK'}），约 30 秒后全站构建生效`
  };
}

export function detectBaseUrl(locationObj, config) {
  const configured =
    config && config.site && typeof config.site.baseUrl === 'string'
      ? config.site.baseUrl.trim()
      : '';

  if (configured) {
    const normalizedConfigured = normalizeBaseUrl(configured);
    if (normalizedConfigured) {
      return { baseUrl: normalizedConfigured, source: 'config', isLocalFile: false };
    }
  }

  if (!locationObj) {
    return { baseUrl: 'https://example.com/', source: 'fallback', isLocalFile: false };
  }

  if (locationObj.protocol === 'file:') {
    const href = String(locationObj.href || '').split('#')[0].split('?')[0];
    const fileBase = href.replace(/[^/]*$/, 'index.html');
    return { baseUrl: fileBase, source: 'local-file', isLocalFile: true };
  }

  const origin = locationObj.origin || '';
  let pathname = locationObj.pathname || '/';

  if (/\/[^/]+\.html?$/i.test(pathname)) {
    pathname = pathname.replace(/\/[^/]+\.html?$/i, '/');
  } else if (/\/(merchant|admin)\/?$/i.test(pathname)) {
    pathname = pathname.replace(/\/(merchant|admin)\/?$/i, '/');
  } else if (!pathname.endsWith('/')) {
    pathname = pathname + '/';
  }

  pathname = pathname.replace(/\/{2,}/g, '/');
  if (!pathname.startsWith('/')) {
    pathname = '/' + pathname;
  }

  return { baseUrl: origin + pathname, source: 'auto', isLocalFile: false };
}

export function buildPromoUrl(baseUrl, token, config) {
  if (!baseUrl || !isValidToken(token, config)) {
    return null;
  }
  const spec = getTargetSpec(config);
  return `${baseUrl}#${spec.tokenParam}=${encodeURIComponent(token)}`;
}

export function parseSourceUrl(rawUrl, config) {
  const spec = getTargetSpec(config);
  const cleaned = rawUrl.trim().replace(/[，。；、）】」"'`]+$/, '');
  const candidate = /^https?:\/\//i.test(cleaned) ? cleaned : 'https://' + cleaned;

  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    return { ok: false, reason: '链接格式不正确' };
  }

  if ((parsed.protocol !== 'https:' && parsed.protocol !== 'http:') || parsed.host !== spec.allowedHost) {
    return { ok: false, reason: `非允许的原网站域名（仅支持 ${spec.allowedHost}）` };
  }

  const normPath =
    parsed.pathname.length > 1 && parsed.pathname.endsWith('/')
      ? parsed.pathname.slice(0, -1)
      : parsed.pathname;

  if (normPath !== spec.allowedPath) {
    return { ok: false, reason: `链接路径不匹配（应为 ${spec.allowedOrigin}${spec.allowedPath}）` };
  }

  let rawToken = extractParamFromQueryString(parsed.hash, spec.tokenParam);
  if (rawToken === null) {
    rawToken = extractParamFromQueryString(parsed.search, spec.tokenParam);
  }

  if (!rawToken) {
    return { ok: false, reason: `链接中未找到 ${spec.tokenParam} 参数` };
  }

  if (!isValidToken(rawToken, config)) {
    return { ok: false, reason: `提取的卡密格式不符合规则：${rawToken}` };
  }

  return { ok: true, token: rawToken, sourceType: 'url' };
}

export function parseBatchInput(rawText, baseUrl, config, options) {
  const spec = getTargetSpec(config);
  const deduplicate = !options || options.deduplicate !== false;
  const lines = typeof rawText === 'string' ? rawText.split(/\r?\n/) : [];

  const items = [];
  const duplicates = [];
  const errors = [];
  const seen = Object.create(null);
  let nonEmptyLines = 0;

  function pushValid(lineNumber, token, sourceType) {
    if (deduplicate && seen[token]) {
      duplicates.push({ line: lineNumber, token });
      return;
    }
    seen[token] = true;
    const promoUrl = buildPromoUrl(baseUrl, token, config);
    const targetUrl = buildTargetUrl(token, config);
    if (!promoUrl || !targetUrl) {
      errors.push({ line: lineNumber, raw: token, reason: '生成目标链接失败，请检查域名配置' });
      return;
    }
    items.push({
      index: items.length + 1,
      line: lineNumber,
      token,
      sourceType,
      generatedUrl: promoUrl,
      targetUrl
    });
  }

  for (let i = 0; i < lines.length; i++) {
    const lineNo = i + 1;
    const line = lines[i].trim();
    if (!line) continue;
    nonEmptyLines++;

    const urlMatches = line.match(/https?:\/\/[^\s,，;；|"'<>]+/gi);
    if (urlMatches && urlMatches.length > 0) {
      for (const match of urlMatches) {
        const parsedUrl = parseSourceUrl(match, config);
        if (parsedUrl.ok) {
          pushValid(lineNo, parsedUrl.token, 'url');
        } else {
          errors.push({ line: lineNo, raw: match, reason: parsedUrl.reason });
        }
      }
      continue;
    }

    const chunks = line.split(/[\s,，;；|]+/).filter(Boolean);
    for (const rawChunk of chunks) {
      const chunk = rawChunk.trim();
      if (!chunk) continue;

      if (/^[a-z0-9.-]+\.[a-z]{2,}\//i.test(chunk)) {
        const bareUrlRes = parseSourceUrl(chunk, config);
        if (bareUrlRes.ok) {
          pushValid(lineNo, bareUrlRes.token, 'url');
        } else {
          errors.push({ line: lineNo, raw: chunk, reason: bareUrlRes.reason });
        }
        continue;
      }

      if (chunk.includes('=')) {
        const extracted = extractParamFromQueryString(chunk, spec.tokenParam);
        if (extracted && isValidToken(extracted, config)) {
          pushValid(lineNo, extracted, 'token');
        } else {
          errors.push({ line: lineNo, raw: chunk, reason: `无法识别有效的 ${spec.tokenParam} 卡密` });
        }
        continue;
      }

      if (isValidToken(chunk, config)) {
        pushValid(lineNo, chunk, 'token');
      } else {
        errors.push({
          line: lineNo,
          raw: chunk,
          reason: `格式无效（请填写 ${spec.allowedHost} 原链接或合法纯卡密）`
        });
      }
    }
  }

  return {
    items,
    duplicates,
    errors,
    stats: {
      totalLines: nonEmptyLines,
      validCount: items.length,
      duplicateCount: duplicates.length,
      errorCount: errors.length
    }
  };
}

export async function copyText(text) {
  if (!text) return false;
  if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function' && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return fallbackCopyText(text);
    }
  }
  return fallbackCopyText(text);
}

function fallbackCopyText(text) {
  if (typeof document === 'undefined') return false;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', 'readonly');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);

  const selection = document.getSelection();
  const previousRange = selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null;

  textarea.focus();
  textarea.select();
  textarea.setSelectionRange(0, text.length);

  let success = false;
  try {
    success = document.execCommand('copy');
  } catch {
    success = false;
  }

  document.body.removeChild(textarea);
  if (previousRange && selection) {
    selection.removeAllRanges();
    selection.addRange(previousRange);
  }
  return success;
}

export function formatExportFilename(prefix, dateObj) {
  const d = dateObj || new Date();
  const pad = (n) => (n < 10 ? '0' + n : String(n));
  const stamp =
    d.getFullYear() +
    pad(d.getMonth() + 1) +
    pad(d.getDate()) +
    '-' +
    pad(d.getHours()) +
    pad(d.getMinutes()) +
    pad(d.getSeconds());
  const safePrefix = (prefix || 'promo-links').replace(/[^A-Za-z0-9_-]/g, '');
  return `${safePrefix || 'promo-links'}-${stamp}.txt`;
}

export function downloadTxt(content, prefix) {
  if (!content || typeof document === 'undefined' || typeof Blob === 'undefined') {
    return false;
  }
  const filename = formatExportFilename(prefix);
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return filename;
}
