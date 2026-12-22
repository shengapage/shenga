# 卡密引流链接转换与买家展示页（Liquid Glass 液态玻璃 · 纯静态 GitHub Pages 版）

本项目是一套**零后端、零数据库、可直接部署到 GitHub Pages** 的商业级纯静态网站方案，完整集成开源 [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass)（MIT）**WebGL2 光学折射液态玻璃组件体系**，重点适配手机端体验，同时完美兼容 GitHub Pages 子路径（`https://用户名.github.io/仓库名/`）与自定义域名。

- **买家端（`index.html`）**：采用**全屏原网站底层 + 液态玻璃悬浮覆盖**设计（直接覆盖原网站顶部/底部区域而非镜像或挤压原站），展示商家宣传文案、微信号、一键复制微信号（带折射果冻按压与模糊过渡动效）、微信二维码缩略卡与 Apple 风格 `GlassDialog` 放大弹窗，并支持一键折叠为灵动岛胶囊或隐藏浮层。
- **商家端（`merchant.html`）**：采用 `GlassCard`、`GlassButton`、`GlassTabs`（滑动放大镜透镜）、`Switch`（液态膨胀开关）、`GlassCounter`（滚轮数字）、`GlassDialog` + `GlassInput` 与 `GlassToaster` 打造的高级批量生成台，支持原始链接/纯卡密混合输入、自动识别当前部署地址、去重、一键复制与纯内存导出 TXT。

---

## 一、目录结构说明

```text
promo-link-site/
├── public/
│   ├── config.js                     # 【核心配置文件】所有文案、微信号、二维码、覆盖位置与原站白名单
│   ├── .nojekyll                     # 禁用 Jekyll
│   └── assets/images/wechat-qr.svg   # 示例微信二维码（可直接替换为商家真实图片）
├── dist/                             # 已构建好的纯静态成品目录（可直接上传任意静态托管/GitHub Pages）
│   ├── index.html                    # 买家端入口（访问格式：https://你的域名/#token=ABC123）
│   ├── merchant.html                 # 商家端批量生成工具
│   ├── 404.html                      # 404 兜底页（自动保留 #token 参数）
│   ├── config.js                     # 外置明文配置文件（改完即生效，无需重新编译！）
│   ├── .nojekyll
│   └── assets/                       # 打包后的静态资源与二维码图片
├── src/
│   ├── components/liquid-glass/      # 原样引入的 bilalgursen/liquid-glass WebGL2 组件源码（MIT）
│   ├── lib/core.js                   # 核心校验、域名白名单、路径识别、批量解析与导出引擎
│   ├── pages/BuyerApp.tsx            # 买家端全屏液态玻璃悬浮覆盖页面
│   └── pages/MerchantApp.tsx         # 商家端批量生成台页面
├── .github/workflows/deploy-pages.yml# GitHub Actions 自动构建并部署到 GitHub Pages
├── CNAME.example                     # 自定义域名绑定示例
└── tests/core.test.mjs               # 核心功能与零存储隐私自动化单元测试
```

---

## 二、快速修改商家信息（无需重编译！）

无论交付整套源码仓库，还是只交付 `dist/` 纯静态文件夹，商家都只需修改 **`config.js`** 和替换二维码图片：

1. **替换微信二维码**：把真实微信二维码（`.png` / `.jpg` / `.webp`）放入 `public/assets/images/`（若直接改成品则放入 `dist/assets/images/`），并在 `config.js` 中修改 `contact.qrImage`。
2. **修改宣传文案与微信号**：直接编辑 `public/config.js`（成品目录对应 `dist/config.js`）：
   - `brand.name` / `brand.monogram` / `brand.badge` / `brand.headline` / `brand.description` / `brand.highlights`
   - `contact.wechatId` / `contact.serviceHours` / `contact.qrImage`
   - `target.allowedOrigin` / `target.allowedPath`（白名单原网站，默认 `https://gg.xia.ink/tv`）

### 悬浮覆盖模式（`overlay`）与直达模式（`landing`）说明

在 `config.js` 的 `site` 中可一键切换：
- **`displayMode: 'overlay'`（默认）**：
  - 原网站 100% 全屏铺满底层（不镜像、不克隆、不压缩），商家液态玻璃名片悬浮覆盖在原网站顶部（`overlay.position: 'top'`）或底部（`'bottom'`），`overlay.edgeVeil: true` 可柔和覆盖原站原有顶部/底部横幅元素。
  - 买家可点击名片右上角「收起」将其折叠为顶部极简液态玻璃胶囊，或点击底部「隐藏浮层」完全让出视野（右下角保留一颗极简「客服」水滴按钮随时呼出）。
  - 底部常驻液态玻璃「原网页打开 ↗」按钮：因为实测 `https://gg.xia.ink/tv` 返回了 `Content-Security-Policy: frame-ancestors https://vip.hyh12.cn` 与 `Permissions-Policy: camera=(self)`，若当前部署域名暂未加入原站内嵌白名单或需调用相机扫码，买家可一键直达原网页。
- **`displayMode: 'landing'`（可选）**：
  - 若客户暂无法申请上游 `frame-ancestors` 白名单，只需将 `config.js` 中 `displayMode` 改为 `'landing'`，买家端会自动展示高光流动液态玻璃背景下的双卡落地页（商家引流名片 + 官方校验通道直达卡片）。

---

## 三、商家端使用指南（`merchant.html`）

部署后商家访问：
- GitHub Pages 子路径：`https://<用户名>.github.io/<仓库名>/merchant.html`
- 自定义域名：`https://<你的域名>/merchant.html`

1. 页面顶部自动识别当前部署的买家端基准地址（也可点「调整域名」在弹窗中临时指定正式域名，刷新即还原）。
2. 在左侧输入原始链接（如 `https://gg.xia.ink/tv#token=HD6KE2W3RQ`）或纯卡密（如 `HD6KE2W3RQ`），支持混合多行粘贴。
3. 右侧自动提取 Token、去重、统计滚动数字，支持「纯净文本 / 明细列表」液态透镜切换、一键复制全部、单条复制与买家页抽查预览、以及一键导出 `.txt` 文件。
4. 若包含非指定原站域名或非法字符，自动跳过并标出精确行号与原因。

---

## 四、GitHub Pages 部署指南

### 方式一：推送源码仓库，GitHub Actions 自动构建发布（推荐）
1. 将本项目推送至 GitHub 仓库的 `main` 分支：
   ```bash
   git init
   git add .
   git commit -m "feat: liquid glass static promo site"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/<仓库名>.git
   git push -u origin main
   ```
2. 在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
3. 等待工作流自动执行完成即可访问。

### 方式二：直接上传 `dist/` 纯静态文件（零构建）
若客户不熟悉 Node.js，可直接将已生成的 `dist/` 目录内全部文件推送到 GitHub Pages 分支根目录，后续修改文案只需在线编辑 `config.js`。

### 绑定自定义域名（可选）
1. 按 GitHub Pages 要求添加 DNS 解析（`CNAME` 或 `A` 记录）。
2. 复制 `CNAME.example` 为 `CNAME` 并仅填写您的域名，推送后在 Settings → Pages 开启 **Enforce HTTPS**。

---

## 五、安全与本地测试命令

- **严格域名白名单**：仅允许加载与跳转至 `config.js` 指定的 `https://gg.xia.ink/tv`，拦截畸形 Token 与开放重定向。
- **零卡密持久化**：所有业务源码不调用 `localStorage`、`sessionStorage`、`document.cookie` 或 `indexedDB`，并设置 `referrerpolicy="no-referrer"`。

```bash
# 运行核心单元测试与隐私扫描
npm test

# 构建生产静态包 dist/
npm run build

# 本地预览静态成品
python3 -m http.server 8080 -d dist
```
