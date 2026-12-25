import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import * as bridge from '../src/lib/core.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function loadExternalConfig() {
  const sandbox = { window: {} };
  const configCode = fs.readFileSync(path.join(rootDir, 'public/config.js'), 'utf8');
  vm.runInNewContext(configCode, sandbox);
  return JSON.parse(JSON.stringify(sandbox.window.APP_CONFIG));
}

const config = loadExternalConfig();

test('自动识别当前部署地址：兼容自定义域名、GitHub Pages 子路径及本地文件', () => {
  const autoConfig = structuredClone(config);
  autoConfig.site.baseUrl = '';

  assert.deepEqual(
    bridge.detectBaseUrl({ protocol: 'https:', origin: 'https://shop.example.com', pathname: '/merchant.html' }, autoConfig),
    { baseUrl: 'https://shop.example.com/', source: 'auto', isLocalFile: false }
  );

  assert.deepEqual(
    bridge.detectBaseUrl({ protocol: 'https:', origin: 'https://shop.example.com', pathname: '/merchant' }, autoConfig),
    { baseUrl: 'https://shop.example.com/', source: 'auto', isLocalFile: false }
  );

  assert.deepEqual(
    bridge.detectBaseUrl({ protocol: 'https:', origin: 'https://alice.github.io', pathname: '/vip-promo/merchant.html' }, autoConfig),
    { baseUrl: 'https://alice.github.io/vip-promo/', source: 'auto', isLocalFile: false }
  );

  assert.deepEqual(
    bridge.detectBaseUrl({ protocol: 'https:', origin: 'https://alice.github.io', pathname: '/vip-promo/merchant' }, autoConfig),
    { baseUrl: 'https://alice.github.io/vip-promo/', source: 'auto', isLocalFile: false }
  );

  assert.deepEqual(
    bridge.detectBaseUrl({ protocol: 'https:', origin: 'https://example.com', pathname: '/a/b/index.html' }, autoConfig),
    { baseUrl: 'https://example.com/a/b/', source: 'auto', isLocalFile: false }
  );

  assert.deepEqual(
    bridge.detectBaseUrl({ protocol: 'file:', href: 'file:///Users/demo/site/merchant.html' }, autoConfig),
    { baseUrl: 'file:///Users/demo/site/index.html', source: 'local-file', isLocalFile: true }
  );

  // 默认配置固定输出自定义域名 https://shenga.uk/（即使从本地 file:// 或旧域名打开）
  assert.deepEqual(
    bridge.detectBaseUrl({ protocol: 'file:', href: 'file:///Users/demo/site/merchant.html' }, config),
    { baseUrl: 'https://shenga.uk/', source: 'config', isLocalFile: false }
  );
  assert.deepEqual(
    bridge.detectBaseUrl({ protocol: 'https:', origin: 'https://shengapage.github.io', pathname: '/shenga/merchant.html' }, config),
    { baseUrl: 'https://shenga.uk/', source: 'config', isLocalFile: false }
  );

  const customCfg = structuredClone(config);
  customCfg.site.baseUrl = 'https://custom.domain.cn/promo';
  assert.deepEqual(
    bridge.detectBaseUrl({ protocol: 'https:', origin: 'https://other.github.io', pathname: '/repo/merchant.html' }, customCfg),
    { baseUrl: 'https://custom.domain.cn/promo/', source: 'config', isLocalFile: false }
  );
});

test('买家端 Token 提取与严格原网站白名单构建（严防 URL 参数篡改）', () => {
  const valid = bridge.extractTokenFromLocation({ hash: '#token=DEMO8866AA', search: '' }, config);
  assert.equal(valid.status, 'valid');
  assert.equal(valid.token, 'DEMO8866AA');
  assert.equal(valid.targetUrl, 'https://nian.585oc.cn/tv#token=DEMO8866AA');

  // 恶意用户在链接中注入 &to= / &target= / ?url= / ?redirect= 等参数时，必须全部忽略，严禁劫持跳转
  const tampered = bridge.extractTokenFromLocation(
    {
      hash: '#token=DEMO8866AA&to=https://evil.com/phish&target=evil.com',
      search: '?url=https://evil.com&redirect=https://evil.com/tv'
    },
    config
  );
  assert.equal(tampered.status, 'valid');
  assert.equal(tampered.targetUrl, 'https://nian.585oc.cn/tv#token=DEMO8866AA');

  const queryFallback = bridge.extractTokenFromLocation({ hash: '', search: '?token=ABC123' }, config);
  assert.equal(queryFallback.status, 'valid');
  assert.equal(queryFallback.targetUrl, 'https://nian.585oc.cn/tv#token=ABC123');

  const hashWithExtra = bridge.extractTokenFromLocation({ hash: '#/token=ABC_123&from=wx', search: '' }, config);
  assert.equal(hashWithExtra.status, 'valid');
  assert.equal(hashWithExtra.targetUrl, 'https://nian.585oc.cn/tv#token=ABC_123');

  const missing = bridge.extractTokenFromLocation({ hash: '', search: '' }, config);
  assert.equal(missing.status, 'missing');
  assert.equal(missing.targetUrl, null);

  for (const badHash of [
    '#token=javascript:alert(1)',
    '#token=../../etc/passwd',
    '#token=https://evil.com',
    '#token=<script>alert(1)</script>',
    '#token=ab'
  ]) {
    const res = bridge.extractTokenFromLocation({ hash: badHash, search: '' }, config);
    assert.equal(res.status, 'invalid', `should reject ${badHash}`);
    assert.equal(res.targetUrl, null);
  }
});

test('商家端批量解析：支持原链接、纯卡密混合、去重并拦截非指定域名', () => {
  const input = [
    'https://nian.585oc.cn/tv#token=DEMO8866AA',
    '订单备注：https://nian.585oc.cn/tv#token=ABC123',
    'DEMO8866AA',
    'http://nian.585oc.cn/tv#token=HTTP9988',
    'nian.585oc.cn/tv#token=BARE7766',
    'RAW_001, RAW-002',
    '#token=HASH5544',
    'https://gg.xia.ink/tv#token=OLD_DOMAIN1',
    'https://evil.example.com/tv#token=STOLEN1',
    'https://nian.585oc.cn/other#token=WRONGPATH',
    'https://nian.585oc.cn/tv',
    '无效中文卡密'
  ].join('\n');

  const baseUrl = 'https://shenga.uk/';
  const res = bridge.parseBatchInput(input, baseUrl, config, { deduplicate: true });

  assert.equal(res.stats.validCount, 7);
  assert.equal(res.stats.duplicateCount, 1);
  assert.equal(res.stats.errorCount, 5);

  assert.deepEqual(
    res.items.map((x) => x.generatedUrl),
    [
      'https://shenga.uk/#token=DEMO8866AA',
      'https://shenga.uk/#token=ABC123',
      'https://shenga.uk/#token=HTTP9988',
      'https://shenga.uk/#token=BARE7766',
      'https://shenga.uk/#token=RAW_001',
      'https://shenga.uk/#token=RAW-002',
      'https://shenga.uk/#token=HASH5544'
    ]
  );

  for (const item of res.items) {
    assert.ok(item.targetUrl.startsWith('https://nian.585oc.cn/tv#token='));
  }

  const resNoDedupe = bridge.parseBatchInput('DEMO8866AA\nhttps://nian.585oc.cn/tv#token=DEMO8866AA', baseUrl, config, {
    deduplicate: false
  });
  assert.equal(resNoDedupe.stats.validCount, 2);
  assert.equal(resNoDedupe.stats.duplicateCount, 0);
});

test('拉起交付网址解析器与安全拦截校验', () => {
  const parsed = bridge.parseTargetUrlSpec('https://nian.585oc.cn/tv#token=DEMO8866AA');
  assert.deepEqual(parsed, {
    ok: true,
    allowedOrigin: 'https://nian.585oc.cn',
    allowedHost: 'nian.585oc.cn',
    allowedPath: '/tv',
    tokenParam: 'token'
  });

  const bare = bridge.parseTargetUrlSpec('new.vendor.cn/redeem?code=XYZ999');
  assert.deepEqual(bare, {
    ok: true,
    allowedOrigin: 'https://new.vendor.cn',
    allowedHost: 'new.vendor.cn',
    allowedPath: '/redeem',
    tokenParam: 'code'
  });

  const snippet = bridge.formatTargetConfigSnippet(parsed);
  assert.ok(snippet.includes("allowedOrigin: 'https://nian.585oc.cn'"));
  assert.ok(snippet.includes("allowedPath: '/tv'"));
  assert.ok(!snippet.includes('DEMO8866AA'));

  // 验证直接补丁改写 public/config.js（方案 B 核心替换逻辑）
  const rawConfigText = fs.readFileSync(path.join(rootDir, 'public/config.js'), 'utf8');
  const patched = bridge.patchConfigJsTarget(rawConfigText, bare);
  assert.ok(patched && patched.includes("allowedOrigin: 'https://new.vendor.cn'"));
  assert.ok(patched && patched.includes("allowedPath: '/redeem'"));
  assert.ok(patched && patched.includes("tokenParam: 'code'"));
  assert.ok(patched && patched.includes('https://new.vendor.cn/redeem#code=DEMO8866AA'));
  // 确保不会误改微信号等其他配置
  assert.ok(patched && patched.includes("wechatId: 'SHENGA009'"));
  // 确保不会把令牌或敏感内容带进配置
  assert.ok(patched && !patched.includes('XYZ999'));
  // 确保改写后的 config.js 依然是合法可执行的 JS
  const sandbox = { window: {} };
  vm.runInNewContext(patched, sandbox);
  assert.equal(sandbox.window.APP_CONFIG.target.allowedOrigin, 'https://new.vendor.cn');
  assert.equal(sandbox.window.APP_CONFIG.target.allowedPath, '/redeem');
  assert.equal(sandbox.window.APP_CONFIG.target.tokenParam, 'code');

  // 验证直接补丁改写 site.baseUrl（买家端生成域名永久保存）
  const patchedBase = bridge.patchConfigJsBaseUrl(rawConfigText, 'vip.newdomain.uk');
  assert.ok(patchedBase && patchedBase.includes("baseUrl: 'https://vip.newdomain.uk/'"));
  assert.ok(patchedBase && patchedBase.includes("allowedOrigin: 'https://nian.585oc.cn'"));
  const baseSandbox = { window: {} };
  vm.runInNewContext(patchedBase, baseSandbox);
  assert.equal(baseSandbox.window.APP_CONFIG.site.baseUrl, 'https://vip.newdomain.uk/');
  assert.equal(bridge.patchConfigJsBaseUrl(rawConfigText, 'javascript:alert(1)'), null);

  for (const bad of [
    '',
    'javascript:alert(1)',
    'data:text/html,<script>alert(1)</script>',
    'https://user:pass@evil.com/tv',
    'https://localhost/tv',
    'https://evil.com/tv <script>'
  ]) {
    assert.equal(bridge.parseTargetUrlSpec(bad).ok, false, `should reject ${bad}`);
  }
});

test('自定义域名规范化与非法协议拦截', () => {
  assert.equal(bridge.normalizeBaseUrl('vip.myshop.com'), 'https://vip.myshop.com/');
  assert.equal(bridge.normalizeBaseUrl('https://user.github.io/repo/merchant.html'), 'https://user.github.io/repo/');
  assert.equal(bridge.normalizeBaseUrl('javascript:alert(1)'), null);
  assert.equal(bridge.normalizeBaseUrl(''), null);
});

test('TXT 导出文件名格式校验', () => {
  const fixedDate = new Date(2026, 11, 21, 9, 5, 3);
  assert.equal(bridge.formatExportFilename('promo-links', fixedDate), 'promo-links-20261221-090503.txt');
});

test('隐私静态扫描：全站业务源码不调用任何浏览器持久化存储 API', () => {
  const appFiles = [
    path.join(rootDir, 'public/config.js'),
    path.join(rootDir, 'src/lib/core.js'),
    path.join(rootDir, 'src/lib/config.ts'),
    path.join(rootDir, 'src/pages/BuyerApp.tsx'),
    path.join(rootDir, 'src/pages/MerchantApp.tsx')
  ];
  for (const file of appFiles) {
    const content = fs.readFileSync(file, 'utf8');
    const stripped = content
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\/\/.*$/gm, '');
    assert.equal(/\blocalStorage\b/.test(stripped), false, `${path.basename(file)} must not use localStorage`);
    assert.equal(/\bsessionStorage\b/.test(stripped), false, `${path.basename(file)} must not use sessionStorage`);
    assert.equal(/\bdocument\.cookie\b/.test(stripped), false, `${path.basename(file)} must not use document.cookie`);
    assert.equal(/\bindexedDB\b/.test(stripped), false, `${path.basename(file)} must not use indexedDB`);
  }
});
