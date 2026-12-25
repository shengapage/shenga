export interface AppConfig {
  target: {
    allowedOrigin: string;
    allowedPath: string;
    tokenParam: string;
    tokenPattern: string;
    displayName: string;
  };
  site: {
    baseUrl: string;
    buyerTitle: string;
    merchantTitle: string;
    displayMode: 'overlay' | 'embed' | 'landing';
    overlay?: {
      position?: 'top' | 'bottom';
      edgeVeil?: boolean;
      defaultCollapsed?: boolean;
      showBottomDock?: boolean;
    };
  };
  brand: {
    name: string;
    monogram: string;
    badge: string;
    headline: string;
    description: string;
    highlights: string[];
    notice: string;
    footerText: string;
  };
  contact: {
    wechatId: string;
    wechatLabel: string;
    copyButtonText: string;
    copiedText: string;
    qrImage: string;
    qrCaption: string;
    qrModalTip: string;
    serviceHours: string;
  };
  merchant: {
    defaultDeduplicate: boolean;
    exportFilenamePrefix: string;
    githubConfigEditUrl?: string;
    githubRepo?: {
      owner: string;
      repo: string;
      branch: string;
      configPath: string;
    };
    sampleInput: string;
  };
}

declare global {
  interface Window {
    APP_CONFIG?: Partial<AppConfig>;
  }
}

export function getAppConfig(): AppConfig {
  const raw = (typeof window !== 'undefined' && window.APP_CONFIG) || {};
  return {
    target: {
      allowedOrigin: 'https://nian.585oc.cn',
      allowedPath: '/tv',
      tokenParam: 'token',
      tokenPattern: '^[A-Za-z0-9_-]{4,64}$',
      displayName: '官方核销服务页',
      ...(raw.target || {})
    },
    site: {
      baseUrl: 'https://shenga.uk/',
      buyerTitle: '专属核销通道 · 加客服微 SHENGA009 领腾讯周号',
      merchantTitle: '卡密链接批量生成台 · 商家端',
      displayMode: 'landing',
      ...(raw.site || {}),
      overlay: {
        position: 'top',
        edgeVeil: true,
        defaultCollapsed: false,
        showBottomDock: true,
        ...((raw.site && raw.site.overlay) || {})
      }
    },
    brand: {
      name: '升啊~',
      monogram: '升啊',
      badge: '赠周号',
      headline: '加客服微 SHENGA009 免费赠送腾讯周号一个',
      description: '扫码或一键复制微信号添加客服，即可免费领取腾讯周号福利，售后问题随时联系。',
      highlights: ['免费赠送腾讯周号一个', '售后问题一对一及时处理'],
      notice: '',
      footerText: '',
      ...(raw.brand || {})
    },
    contact: {
      wechatId: 'SHENGA009',
      wechatLabel: '客服微信号',
      copyButtonText: '复制微信',
      copiedText: '已复制微信号',
      qrImage: './assets/images/wechat-qr.png',
      qrCaption: '扫码或放大',
      qrModalTip: '手机端可直接长按二维码识别添加，或截屏后打开微信扫一扫',
      serviceHours: '四川 成都 · 客服在线',
      ...(raw.contact || {})
    },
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
      ].join('\n'),
      ...(raw.merchant || {})
    }
  };
}
