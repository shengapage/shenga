import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  GlassActionButton,
  GlassBadge,
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassCard,
  setGlassTempo
} from '@/components/liquid-glass';
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle
} from '@/components/liquid-glass/glass-dialog';
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast';
import { LiquidBackdrop } from '@/components/LiquidBackdrop';
import {
  AlertIcon,
  ArrowUpRightIcon,
  ChevronUpIcon,
  CopyIcon,
  EyeOffIcon,
  InfoIcon,
  QrIcon,
  RefreshIcon,
  ShieldCheckIcon,
  WechatIcon
} from '@/components/Icons';
import { getAppConfig } from '@/lib/config';
import { copyText, extractTokenFromLocation, getTargetSpec } from '@/lib/core.js';

export function BuyerApp() {
  const config = useMemo(() => getAppConfig(), []);
  const targetSpec = useMemo(() => getTargetSpec(config), [config]);

  const [tokenState, setTokenState] = useState(() =>
    extractTokenFromLocation(window.location, config)
  );
  const [collapsed, setCollapsed] = useState<boolean>(
    Boolean(config.site.overlay?.defaultCollapsed)
  );
  const [overlayHidden, setOverlayHidden] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [copiedMini, setCopiedMini] = useState(false);
  const [frameKey, setFrameKey] = useState(0);
  const [frameLoading, setFrameLoading] = useState(true);

  const loadTimerRef = useRef<number | null>(null);
  const miniTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setGlassTempo('quick');
    if (config.site.buyerTitle) {
      document.title = config.site.buyerTitle;
    }
  }, [config.site.buyerTitle]);

  useEffect(() => {
    const onHashChange = () => {
      setTokenState(extractTokenFromLocation(window.location, config));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [config]);

  const isOverlayMode =
    config.site.displayMode !== 'landing' && tokenState.status === 'valid';

  useEffect(() => {
    if (!isOverlayMode) return;
    setFrameLoading(true);
    if (loadTimerRef.current) window.clearTimeout(loadTimerRef.current);
    loadTimerRef.current = window.setTimeout(() => setFrameLoading(false), 2400);
    return () => {
      if (loadTimerRef.current) window.clearTimeout(loadTimerRef.current);
    };
  }, [isOverlayMode, tokenState.targetUrl, frameKey]);

  /** 返回真实 Promise 供 GlassActionButton 液滴融合态驱动 */
  const handleCopyWechatAction = useCallback(async () => {
    const wechatId = (config.contact.wechatId || '').trim();
    if (!wechatId) {
      toast.error('暂未配置微信号');
      throw new Error('empty wechat');
    }
    const ok = await copyText(wechatId);
    if (!ok) {
      toast.error('复制失败，请长按微信号手动复制');
      throw new Error('copy failed');
    }
    toast.success(`${config.contact.copiedText || '已复制微信号'}：${wechatId}`);
  }, [config.contact.copiedText, config.contact.wechatId]);

  const handleCopyWechatSimple = useCallback(async () => {
    const wechatId = (config.contact.wechatId || '').trim();
    if (!wechatId) {
      toast.error('暂未配置微信号');
      return;
    }
    const ok = await copyText(wechatId);
    if (ok) {
      setCopiedMini(true);
      toast.success(`${config.contact.copiedText || '已复制微信号'}：${wechatId}`);
      if (miniTimerRef.current) window.clearTimeout(miniTimerRef.current);
      miniTimerRef.current = window.setTimeout(() => setCopiedMini(false), 1800);
    } else {
      toast.error('复制失败，请长按微信号手动复制');
    }
  }, [config.contact.copiedText, config.contact.wechatId]);

  const handleReloadFrame = useCallback(() => {
    setFrameKey((k) => k + 1);
    toast('正在重新加载官方原网页…');
  }, []);

  const overlayPos = config.site.overlay?.position === 'bottom' ? 'bottom' : 'top';
  const showEdgeVeil = config.site.overlay?.edgeVeil !== false;
  const showBottomDock = config.site.overlay?.showBottomDock !== false;
  const highlights = (config.brand.highlights || []).filter(Boolean);
  const shortBadge = (config.brand.badge || '').trim().slice(0, 4);

  const qrDialog = (
    <GlassDialog open={qrOpen} onOpenChange={setQrOpen}>
      <GlassDialogContent className="w-[min(92vw,372px)]">
        <GlassDialogTitle className="text-center text-base font-bold text-neutral-900">
          {config.brand.name} · 微信二维码
        </GlassDialogTitle>
        <GlassDialogDescription className="text-center text-xs text-neutral-600">
          {config.brand.headline}
        </GlassDialogDescription>

        <div className="my-4 flex flex-col items-center gap-3">
          <div className="w-[232px] max-h-[300px] rounded-[22px] bg-white p-2 shadow-sm ring-1 ring-black/8 overflow-hidden flex items-center justify-center">
            <img
              id="qr-modal-img"
              src={config.contact.qrImage}
              alt={`${config.brand.name}微信二维码`}
              className="w-full h-auto max-h-[280px] object-contain rounded-xl"
            />
          </div>

          <div className="w-full flex items-center justify-between gap-2 rounded-full bg-emerald-500/10 ring-1 ring-emerald-600/20 pl-4 pr-1.5 py-1">
            <div className="min-w-0 flex items-center gap-2">
              <WechatIcon className="w-4 h-4 text-emerald-600 shrink-0" />
              <div className="min-w-0 leading-tight">
                <div className="text-[11px] text-neutral-600">{config.contact.wechatLabel}</div>
                <div
                  id="qr-modal-wechat-id"
                  className="font-mono-num text-[13px] font-bold text-neutral-900 truncate select-all"
                >
                  {config.contact.wechatId}
                </div>
              </div>
            </div>
            <GlassButton
              id="qr-modal-copy-btn"
              material="tinted"
              size="sm"
              className="bg-emerald-600 text-white font-semibold shrink-0"
              onClick={handleCopyWechatSimple}
            >
              {copiedMini ? '已复制' : config.contact.copyButtonText}
            </GlassButton>
          </div>

          <p className="m-0 text-[11.5px] text-neutral-500 text-center">
            {config.contact.qrModalTip}
          </p>
        </div>

        <GlassDialogFooter>
          <GlassDialogClose id="qr-modal-close">关闭</GlassDialogClose>
        </GlassDialogFooter>
      </GlassDialogContent>
    </GlassDialog>
  );

  /**
   * 严格遵循 bilalgursen/liquid-glass 官方规范的商家悬浮液态玻璃卡片：
   * - GlassCard 保持默认 blur={3} 与 tint={0.78}，让卡片边缘真实折射底层色彩
   * - 卡片右上角悬挂单短词流动玻璃徽标 GlassBadge（赠周号）
   * - 主操作采用本屏唯一 GlassActionButton（液滴箭头点击融合 + 勾选 + 弹性回弹）
   * - 严禁覆写玻璃按钮高度 h-*，全行统一使用 size="sm" 或 size="md"
   */
  const renderPromoCard = (floating: boolean) => (
    <div className={floating ? 'relative w-full max-w-[430px] md:max-w-[460px]' : 'relative w-full'}>
      <GlassCard
        id="promo-glass-card"
        blur={3}
        tint={floating ? 0.8 : 0.76}
        className="w-full p-4 flex flex-col gap-3"
      >
        {/* 顶栏：品牌头像 + 名称 + 图标收起按钮（统一 size="sm" 32px 行） */}
        <div className="flex items-center justify-between gap-2 pr-14">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              id="brand-monogram"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-neutral-900 text-white text-[11px] font-bold shrink-0"
            >
              {config.brand.monogram}
            </span>
            <div className="min-w-0 leading-tight">
              <div
                id="brand-name"
                className="text-[14.5px] font-bold tracking-tight text-neutral-900 truncate"
              >
                {config.brand.name}
              </div>
              {config.contact.serviceHours && (
                <div className="text-[11px] text-neutral-500 truncate">
                  {config.contact.serviceHours}
                </div>
              )}
            </div>
          </div>

          {floating && (
            <GlassButton
              id="toggle-promo-btn"
              material="tinted"
              size="sm"
              className="w-8 !px-0 bg-white text-neutral-700 shrink-0"
              icon={<ChevronUpIcon />}
              aria-label="收起引流名片"
              onClick={() => setCollapsed(true)}
            />
          )}
        </div>

        {/* 中部：左主文案 + 右真实微信二维码缩略图 */}
        <div className="grid grid-cols-[minmax(0,1fr)_92px] gap-3 items-center">
          <div className="min-w-0 flex flex-col gap-1.5">
            <h1
              id="promo-headline"
              className="m-0 text-[16px] sm:text-[17px] font-bold leading-snug tracking-tight text-neutral-900"
            >
              {config.brand.headline}
            </h1>
            {config.brand.description && (
              <p
                id="promo-desc"
                className="m-0 text-[12px] leading-relaxed text-neutral-600 line-clamp-2"
              >
                {config.brand.description}
              </p>
            )}
            {highlights.length > 0 && (
              <ul className="m-0 p-0 list-none flex flex-wrap gap-x-3 gap-y-1">
                {highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="inline-flex items-center gap-1.5 text-[11.5px] text-neutral-700"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            id="qr-card-btn"
            type="button"
            onClick={() => setQrOpen(true)}
            aria-label="放大查看商家微信二维码"
            className="group flex flex-col items-center w-[92px] p-1.5 rounded-[18px] bg-white ring-1 ring-black/8 shadow-xs hover:ring-emerald-500/40 active:scale-[0.97] transition cursor-pointer"
          >
            <img
              id="qr-thumb"
              src={config.contact.qrImage}
              alt={`${config.brand.name}微信二维码`}
              className="w-[78px] h-[94px] object-contain rounded-xl bg-white"
            />
            <span className="mt-1 text-[10.5px] text-neutral-500 group-hover:text-emerald-700 leading-none">
              {config.contact.qrCaption}
            </span>
          </button>
        </div>

        {/* 底部主交互行（严格 40px size="md"，微信号信息在左 + GlassActionButton 液滴按钮在右） */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-emerald-500/12 text-emerald-700 shrink-0">
              <WechatIcon className="w-[18px] h-[18px]" />
            </span>
            <div className="min-w-0 leading-tight">
              <div className="text-[11px] text-neutral-500">{config.contact.wechatLabel}</div>
              <div
                id="wechat-id"
                className="font-mono-num text-[14px] font-bold text-neutral-900 truncate select-all"
              >
                {config.contact.wechatId}
              </div>
            </div>
          </div>

          <GlassActionButton
            id="copy-wechat-btn"
            material="tinted"
            size="md"
            className="bg-emerald-600 text-white font-semibold shrink-0"
            icon={<CopyIcon />}
            pendingLabel="复制中"
            successLabel="已复制"
            errorLabel="重试复制"
            resetAfter={2200}
            onAction={handleCopyWechatAction}
          >
            {config.contact.copyButtonText}
          </GlassActionButton>
        </div>
      </GlassCard>

      {/* 原版 GlassBadge 流动玻璃短词徽标，悬停卡片时文字自动加速流过折射玻璃 */}
      {shortBadge && (
        <GlassBadge className="absolute -top-2 right-3 bg-emerald-600 text-white shadow-sm">
          {shortBadge}
        </GlassBadge>
      )}
    </div>
  );

  // ============================================================================
  // 模式一：全屏原网站底层 + 液态玻璃悬浮覆盖（覆盖原站顶部/底部，非镜像）
  // ============================================================================
  if (isOverlayMode && tokenState.targetUrl) {
    return (
      <div className="relative w-screen h-[100dvh] overflow-hidden select-none">
        <LiquidBackdrop />

        {/* 原网站 100% 全屏铺满底层 */}
        <iframe
          key={frameKey}
          id="target-frame"
          src={tokenState.targetUrl}
          title={targetSpec.displayName}
          referrerPolicy="no-referrer"
          allow="camera; microphone; fullscreen; clipboard-write"
          allowFullScreen
          onLoad={() => setFrameLoading(false)}
          className="fixed inset-0 z-10 w-full h-full border-0 bg-transparent"
        />

        {frameLoading && (
          <div
            id="frame-loading"
            className="fixed inset-0 z-20 pointer-events-none flex items-center justify-center"
          >
            <GlassCard blur={4} tint={0.85} className="rounded-full px-5 py-2.5 flex items-center gap-2.5">
              <span className="w-4 h-4 rounded-full border-2 border-neutral-900/20 border-t-neutral-900 animate-spin" />
              <span className="text-xs font-medium text-neutral-800">
                正在安全连接 {targetSpec.allowedHost}…
              </span>
            </GlassCard>
          </div>
        )}

        {!overlayHidden ? (
          <>
            {/* 主引流覆盖区：覆盖原网站顶部（或底部）区域 */}
            <header
              aria-label="商家液态玻璃引流覆盖栏"
              className={`fixed inset-x-0 z-30 pointer-events-none flex flex-col items-center px-3 ${
                overlayPos === 'bottom'
                  ? 'bottom-0 pb-[calc(14px+env(safe-area-inset-bottom,0px))] pt-6'
                  : 'top-0 pt-[calc(14px+env(safe-area-inset-top,0px))] pb-6'
              } ${
                showEdgeVeil
                  ? overlayPos === 'bottom'
                    ? 'overlay-bottom-veil'
                    : 'overlay-top-veil'
                  : ''
              }`}
            >
              <div className="pointer-events-auto w-full flex justify-center">
                {collapsed ? (
                  /* 折叠态：统一 40px size="md" GlassButtonGroup 灵动胶囊 */
                  <div id="promo-collapsed-pill" className="inline-flex items-center">
                    <GlassButtonGroup aria-label="快捷客服胶囊" size="md">
                      <GlassButtonGroupItem
                        id="mini-copy-wechat-btn"
                        className="text-neutral-900"
                        onClick={handleCopyWechatSimple}
                      >
                        <WechatIcon className="w-4 h-4 text-emerald-600" />
                        <span>{copiedMini ? '已复制' : `复制 ${config.contact.wechatId}`}</span>
                      </GlassButtonGroupItem>
                      <GlassButtonGroupSeparator />
                      <GlassButtonGroupItem
                        id="mini-qr-btn"
                        aria-label="打开微信二维码"
                        reveal="二维码"
                        className="text-neutral-800"
                        onClick={() => setQrOpen(true)}
                      >
                        <QrIcon className="w-4 h-4" />
                      </GlassButtonGroupItem>
                      <GlassButtonGroupSeparator />
                      <GlassButtonGroupItem
                        id="expand-promo-btn"
                        className="text-neutral-900"
                        onClick={() => setCollapsed(false)}
                      >
                        展开
                      </GlassButtonGroupItem>
                    </GlassButtonGroup>
                  </div>
                ) : (
                  renderPromoCard(true)
                )}
              </div>
            </header>

            {/* 底部悬浮液态玻璃操作行（严格 40px size="md"，gap-2 = 8px） */}
            {showBottomDock && (
              <div
                aria-label="原网页快捷操作栏"
                className={`fixed inset-x-0 z-30 pointer-events-none flex justify-center px-3 ${
                  overlayPos === 'bottom'
                    ? 'top-0 pt-[calc(12px+env(safe-area-inset-top,0px))]'
                    : 'bottom-0 pb-[calc(16px+env(safe-area-inset-bottom,0px))]'
                }`}
              >
                <div className="pointer-events-auto flex items-center gap-2">
                  <GlassButtonGroup aria-label="原网页工具" size="md">
                    <GlassButtonGroupItem
                      id="reload-frame-btn"
                      aria-label="刷新原网页"
                      reveal="刷新"
                      className="text-neutral-800"
                      onClick={handleReloadFrame}
                    >
                      <RefreshIcon className="w-4 h-4" />
                    </GlassButtonGroupItem>
                    <GlassButtonGroupSeparator />
                    <GlassButtonGroupItem
                      id="hide-overlay-btn"
                      aria-label="隐藏悬浮名片"
                      reveal="隐藏"
                      className="text-neutral-800"
                      onClick={() => {
                        setOverlayHidden(true);
                        toast('已隐藏浮层，点击右下角「客服」可随时呼出');
                      }}
                    >
                      <EyeOffIcon className="w-4 h-4" />
                    </GlassButtonGroupItem>
                  </GlassButtonGroup>

                  <GlassButton
                    id="direct-open-link"
                    material="tinted"
                    size="md"
                    asChild
                    className="bg-neutral-900 text-white font-semibold"
                    icon={<ArrowUpRightIcon />}
                    iconPosition="end"
                  >
                    <a
                      href={tokenState.targetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      referrerPolicy="no-referrer"
                    >
                      原网页打开
                    </a>
                  </GlassButton>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="fixed right-3.5 bottom-[calc(18px+env(safe-area-inset-bottom,0px))] z-30">
            <GlassButton
              id="restore-overlay-btn"
              material="tinted"
              size="md"
              className="bg-emerald-600 text-white font-semibold"
              icon={<WechatIcon />}
              onClick={() => setOverlayHidden(false)}
            >
              客服
            </GlassButton>
          </div>
        )}

        {qrDialog}
        <GlassToaster side="top" align="center" labels={{ less: '收起', clear: '清空' }} />
      </div>
    );
  }

  // ============================================================================
  // 模式二：液态玻璃落地页（landing 模式 / 无卡密 / 非法参数安全拦截）
  // ============================================================================
  const isValidLanding = tokenState.status === 'valid' && Boolean(tokenState.targetUrl);
  const isInvalid = tokenState.status === 'invalid';

  return (
    <div className="relative min-h-[100dvh] flex flex-col items-center justify-center px-4 py-[calc(28px+env(safe-area-inset-top,0px))] pb-[calc(32px+env(safe-area-inset-bottom,0px))]">
      <LiquidBackdrop />

      <main className="relative z-10 w-full max-w-[460px] flex flex-col gap-4">
        {renderPromoCard(false)}

        <GlassCard
          id="state-view"
          blur={3}
          tint={0.76}
          className="w-full p-5 flex flex-col gap-4"
        >
          <div className="flex items-start gap-3">
            <div
              className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                isValidLanding
                  ? 'bg-emerald-500/15 text-emerald-700'
                  : isInvalid
                    ? 'bg-red-500/15 text-red-600'
                    : 'bg-amber-500/15 text-amber-700'
              }`}
            >
              {isValidLanding ? (
                <ShieldCheckIcon className="w-5 h-5" />
              ) : isInvalid ? (
                <AlertIcon className="w-5 h-5" />
              ) : (
                <InfoIcon className="w-5 h-5" />
              )}
            </div>
            <div className="min-w-0">
              <h2
                id="state-title"
                className="m-0 text-[16px] font-bold tracking-tight text-neutral-900"
              >
                {isValidLanding
                  ? '专属核销通道已就绪'
                  : isInvalid
                    ? '卡密参数格式无效'
                    : '请使用完整专属链接访问'}
              </h2>
              <p
                id="state-desc"
                className="m-0 mt-1 text-[13px] leading-relaxed text-neutral-600"
              >
                {isValidLanding
                  ? '卡密已通过本地安全白名单校验，点击下方按钮即可直达官方服务页面，无需重新输入。'
                  : isInvalid
                    ? '链接中的卡密包含不允许的字符或长度异常，系统已拦截跳转以保障安全。请联系上方客服微信核实。'
                    : '当前地址未携带卡密参数，无法连接官方核销页。请使用商家发送的完整链接，或复制上方微信号联系客服。'}
              </p>
            </div>
          </div>

          {isValidLanding && tokenState.targetUrl && (
            <>
              <div className="rounded-2xl bg-black/[0.04] ring-1 ring-black/[0.06] px-3.5 py-2.5 space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-neutral-500 shrink-0">当前卡密凭证</span>
                  <span
                    id="meta-token-value"
                    className="font-mono-num font-bold text-neutral-900 truncate select-all"
                  >
                    {tokenState.token}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-neutral-500 shrink-0">白名单目标页</span>
                  <span className="font-mono-num font-medium text-neutral-700 truncate">
                    {targetSpec.allowedOrigin}
                    {targetSpec.allowedPath}
                  </span>
                </div>
              </div>

              <GlassButton
                id="state-cta-link"
                material="tinted"
                size="lg"
                asChild
                className="w-full bg-neutral-900 text-white font-semibold"
                icon={<ArrowUpRightIcon />}
                iconPosition="end"
              >
                <a
                  href={tokenState.targetUrl}
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                >
                  立即前往官方核销页
                </a>
              </GlassButton>
            </>
          )}

          <p className="m-0 text-[11.5px] leading-relaxed text-neutral-500 text-center">
            {config.brand.notice}
          </p>
        </GlassCard>

        <footer className="text-center text-[11.5px] text-neutral-600">
          {config.brand.footerText}
          {config.contact.serviceHours ? ` · ${config.contact.serviceHours}` : ''}
        </footer>
      </main>

      {qrDialog}
      <GlassToaster side="bottom" align="center" labels={{ less: '收起', clear: '清空' }} />
    </div>
  );
}
