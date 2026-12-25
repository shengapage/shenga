/**
 * ============================================================================
 * 站点集中配置文件（public/config.js → 构建后位于 dist/config.js）
 * ----------------------------------------------------------------------------
 * 所有商家宣传文案、微信号、二维码图片路径、悬浮覆盖设置及目标原网站白名单
 * 均集中在此文件，部署后可直接编辑此文件生效，无需重新编译！
 * ============================================================================
 */
(function (global) {
  'use strict';

  global.APP_CONFIG = {
    /**
     * 1. 目标原网站配置（严格安全白名单）
     * ------------------------------------------------------------------------
     * 仅允许提取、加载并跳转至此处指定的原网站，拦截一切未知域名与非法参数。
     * 示例原链接：https://nian.585oc.cn/tv#token=DEMO8866AA
     */
    target: {
      allowedOrigin: 'https://nian.585oc.cn',
      allowedPath: '/tv',
      tokenParam: 'token',
      tokenPattern: '^[A-Za-z0-9_-]{4,64}$',
      displayName: '官方核销服务页'
    },

    /**
     * 2. 部署与液态玻璃覆盖模式配置
     * ------------------------------------------------------------------------
     * baseUrl 留空 "" 时自动识别当前部署地址（兼容 GitHub Pages 子路径及自定义域名）。
     *
     * displayMode:
     * - 'overlay' : 全屏加载原网站，使用液态玻璃浮层直接覆盖原网站顶部/底部区域（非镜像）
     * - 'landing' : 液态玻璃引流落地页 + 官方直达卡片（适合域名暂未加入原站 iframe 白名单时）
     */
    site: {
      baseUrl: 'https://shenga.uk/',
      buyerTitle: '专属核销通道 · 加客服微 SHENGA009 领腾讯周号',
      merchantTitle: '卡密链接批量生成台 · 商家端',
      displayMode: 'landing',
      overlay: {
        // 悬浮主引流卡片停靠位置：'top'（覆盖原站顶部）或 'bottom'（覆盖原站底部）
        position: 'top',
        // 是否在主引流卡后方增加柔和羽化遮罩，无缝覆盖原网站顶部元素
        edgeVeil: true,
        // 首次打开时是否默认折叠成顶部极简液态玻璃胶囊
        defaultCollapsed: false,
        // 是否显示底部液态玻璃快捷操作栏（含「刷新」「隐藏浮层」「原网页打开」）
        showBottomDock: true
      }
    },

    /**
     * 3. 商家宣传文案配置（买家端液态玻璃名片展示）
     */
    brand: {
      name: '升啊~',
      monogram: '升啊',
      // 单短词，用于 GlassBadge 流动玻璃徽标（建议 2~4 字）
      badge: '赠周号',
      // 主宣传文案
      headline: '加客服微 SHENGA009 免费赠送腾讯周号一个',
      // 辅助说明（留简短精炼，突出主文案）
      description: '扫码或一键复制微信号添加客服，即可免费领取腾讯周号福利，售后问题随时联系。',
      // 核心卖点（留空数组则不显示）
      highlights: [
        '免费赠送腾讯周号一个',
        '售后问题一对一及时处理'
      ],
      notice: '',
      footerText: ''
    },

    /**
     * 4. 微信引流与二维码配置
     */
    contact: {
      wechatId: 'SHENGA009',
      wechatLabel: '客服微信号',
      copyButtonText: '复制微信',
      copiedText: '已复制微信号',
      // 相对路径，自动兼容 GitHub Pages 子路径（已裁剪压缩为 280x280 纯二维码 PNG，约 4.4 KB）
      qrImage: './assets/images/wechat-qr.png',
      qrCaption: '扫码或放大',
      qrModalTip: '手机端可直接长按二维码识别添加，或截屏后打开微信扫一扫',
      serviceHours: '四川 成都 · 客服在线'
    },

    /**
     * 5. 商家端工具默认配置
     */
    merchant: {
      defaultDeduplicate: true,
      exportFilenamePrefix: 'promo-links',
      githubConfigEditUrl: 'https://github.com/shengapage/shenga/edit/main/public/config.js',
      githubRepo: {
        owner: 'shengapage',
        repo: 'shenga',
        branch: 'main',
        configPath: 'public/config.js'
      },
      sampleInput: [
        'https://nian.585oc.cn/tv#token=DEMO8866AA',
        'https://nian.585oc.cn/tv#token=ABC123',
        'XK9M4P7Q2L',
        'VIP2026_DEMO01'
      ].join('\n')
    }
  };
})(window);
