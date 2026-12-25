import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import vm from 'node:vm';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * 构建/开发时自动读取 public/config.js：
 * 1. 自动给 index.html / merchant.html 中的 ./config.js?v=... 注入基于内容哈希的版本号，避免修改配置后浏览器读到旧缓存
 * 2. 自动把 target.allowedOrigin / allowedPath / tokenParam / wechatId / qrImage 同步到 index.html 首屏直出壳与 preconnect
 *    → 以后只需修改 public/config.js 里的 1 行网址并提交，全站自动同步，零手工漂移
 */
function syncExternalConfigHtml(): Plugin {
  const configPath = resolve(__dirname, 'public/config.js');

  function readExternalConfig() {
    const code = readFileSync(configPath, 'utf8');
    const hash = createHash('sha256').update(code).digest('hex').slice(0, 8);
    const sandbox: { window: { APP_CONFIG?: Record<string, any> } } = { window: {} };
    vm.runInNewContext(code, sandbox);
    const cfg = sandbox.window.APP_CONFIG || {};
    const target = cfg.target || {};
    const contact = cfg.contact || {};

    let origin = 'https://nian.585oc.cn';
    try {
      const u = new URL(String(target.allowedOrigin || origin).trim());
      if (u.protocol === 'https:' || u.protocol === 'http:') origin = u.origin;
    } catch {
      // keep fallback
    }

    let path = String(target.allowedPath || '/tv').trim();
    if (!path.startsWith('/')) path = '/' + path;
    if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);

    const param = /^[A-Za-z0-9_-]+$/.test(String(target.tokenParam || '').trim())
      ? String(target.tokenParam).trim()
      : 'token';
    const pattern = String(target.tokenPattern || '^[A-Za-z0-9_-]{4,64}$');
    const wechat = String(contact.wechatId || 'SHENGA009').trim();
    const qr = String(contact.qrImage || './assets/images/wechat-qr.png').trim();

    return { hash, origin, path, param, pattern, wechat, qr };
  }

  return {
    name: 'sync-external-config-html',
    transformIndexHtml(html) {
      const c = readExternalConfig();
      const bootJson = JSON.stringify({
        origin: c.origin,
        path: c.path,
        param: c.param,
        pattern: c.pattern,
        wechat: c.wechat,
        qr: c.qr
      }).replace(/</g, '\\u003c');

      return html
        .replace(/(\.\/config\.js)(?:\?v=[A-Za-z0-9_-]+)?/g, `$1?v=${c.hash}`)
        .replace(
          /(<link\s+rel="preconnect"\s+href=")[^"]+("\s+crossorigin>)/i,
          `$1${c.origin}$2`
        )
        .replace(
          /(<link\s+rel="preload"\s+as="image"\s+href=")[^"]+(")/i,
          `$1${c.qr}$2`
        )
        .replace(
          /\/\*__BOOT_CFG__\*\/[\s\S]*?\/\*__END_BOOT_CFG__\*\//,
          `/*__BOOT_CFG__*/${bootJson}/*__END_BOOT_CFG__*/`
        );
    }
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), syncExternalConfigHtml()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        merchant: resolve(__dirname, 'merchant.html'),
        notfound: resolve(__dirname, '404.html')
      }
    }
  }
});
