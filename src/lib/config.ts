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
      allowedOrigin: 'https://gg.xia.ink',
      allowedPath: '/tv',
      tokenParam: 'token',
      tokenPattern: '^[A-Za-z0-9_-]{4,64}$',
      displayName: '官方核销服务页',
      ...(raw.target || {})
    },
    site: {
      baseUrl: '',
      buyerTitle: '专属核销通道 · 加客服微 SHENGA009 领腾讯周号',
      merchantTitle: '卡密链接批量生成台 · 商家端',
      displayMode: 'overlay',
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
      notice: '本页面仅安全连接指定官方核销页面，不会保存或上传您的任何卡密。',
      footerText: '安全校验通道 · 仅直连指定官方服务页',
      ...(raw.brand || {})
    },
    contact: {
      wechatId: 'SHENGA009',
      wechatLabel: '客服微信号',
      copyButtonText: '复制微信',
      copiedText: '已复制微信号',
      qrImage: './assets/images/wechat-qr.jpg',
      qrCaption: '扫码或放大',
      qrModalTip: '手机端可直接长按二维码识别添加，或截屏后打开微信扫一扫',
      serviceHours: '四川 成都 · 客服在线',
      ...(raw.contact || {})
    },
    merchant: {
      defaultDeduplicate: true,
      exportFilenamePrefix: 'promo-links',
      sampleInput: [
        'https://gg.xia.ink/tv#token=HD6KE2W3RQ',
        'https://gg.xia.ink/tv#token=ABC123',
        'XK9M4P7Q2L',
        'VIP2026_DEMO01'
      ].join('\n'),
      ...(raw.merchant || {})
    }
  };
}
