import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  GlassActionButton,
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

  const renderCollapsedPill = () => (
    <div id="promo-collapsed-pill" className="inline-flex items-center">
      <GlassButtonGroup aria-label="快捷客服胶囊" size="md">
        <GlassButtonGroupItem
          id="mini-copy-wechat-btn"
          className="text-neutral-900"
          onClick={handleCopyWechatSimple}
        >
          <WechatIcon className="w-4 h-4 text-emerald-600" />
          <span>{copiedMini ? '已复制' : `客服 ${config.contact.wechatId}`}</span>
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
  );

  /**
   * 精简紧凑版商家液态玻璃引流卡（保留全部宣传说明与卖点，紧凑排版把视觉主比重留给下方核心核销卡）：
   * - 保留品牌、内嵌「赠周号」胶囊、主文案、说明文字、核心卖点、可放大二维码与一键复制液滴按钮
   * - 严禁覆写玻璃按钮高度 h-*，底部交互行统一使用 size="sm"(32px)
   */
  const renderPromoCard = (floating: boolean, collapsible = true) => (
    <div className={floating ? 'relative w-full max-w-[430px] md:max-w-[460px]' : 'relative w-full'}>
      <GlassCard
        id="promo-glass-card"
        blur={3}
        tint={floating ? 0.8 : 0.76}
        className="w-full px-3.5 py-3 sm:px-4 sm:py-3.5 flex flex-col gap-2"
      >
        {/* 顶栏：紧凑单行（品牌头像 + 名称/地区 + 内嵌赠周号徽章） */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              id="brand-monogram"
              className="inline-flex items-center justify-center w-6.5 h-6.5 rounded-full bg-neutral-900 text-white text-[10px] font-bold shrink-0"
            >
              {config.brand.monogram}
            </span>
            <div className="min-w-0 flex items-baseline gap-1.5 truncate">
              <span
                id="brand-name"
                className="text-[13.5px] font-bold tracking-tight text-neutral-900 shrink-0"
              >
                {config.brand.name}
              </span>
              {config.contact.serviceHours && (
                <span className="text-[10.5px] text-neutral-500 truncate">
                  {config.contact.serviceHours}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {shortBadge && (
              <span
                id="brand-badge"
                className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-600/20 whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                {shortBadge}
              </span>
            )}
            {collapsible && (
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
        </div>

        {/* 中部紧凑双栏：左（主标题 + 完整说明 + 两条卖点） / 右（紧凑二维码缩略卡） */}
        <div className="grid grid-cols-[minmax(0,1fr)_76px] gap-2.5 items-center">
          <div className="min-w-0 flex flex-col gap-1">
            <h1
              id="promo-headline"
              className="m-0 text-[14px] sm:text-[14.5px] font-bold leading-snug tracking-tight text-neutral-900"
            >
              {config.brand.headline}
            </h1>
            {config.brand.description && (
              <p
                id="promo-desc"
                className="m-0 text-[11px] leading-snug text-neutral-600"
              >
                {config.brand.description}
              </p>
            )}
            {highlights.length > 0 && (
              <ul className="m-0 p-0 list-none flex flex-wrap gap-x-2.5 gap-y-0.5">
                {highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="inline-flex items-center gap-1 text-[11px] text-neutral-700"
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
            className="group flex flex-col items-center w-[76px] p-1 rounded-[15px] bg-white ring-1 ring-black/8 shadow-xs hover:ring-emerald-500/40 active:scale-[0.97] transition cursor-pointer"
          >
            <img
              id="qr-thumb"
              src={config.contact.qrImage}
              alt={`${config.brand.name}微信二维码`}
              className="w-[64px] h-[74px] object-contain rounded-[10px] bg-white"
            />
            <span className="mt-0.5 text-[9.5px] text-neutral-500 group-hover:text-emerald-700 leading-none">
              {config.contact.qrCaption}
            </span>
          </button>
        </div>

        {/* 底部紧凑交互行（严格 32px size="sm"：微信号在左 + GlassActionButton 液滴按钮在右） */}
        <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-black/[0.05]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-emerald-500/12 text-emerald-700 shrink-0">
              <WechatIcon className="w-[15px] h-[15px]" />
            </span>
            <div className="min-w-0 flex items-baseline gap-1.5 truncate">
              <span className="text-[11px] text-neutral-500 shrink-0">{config.contact.wechatLabel}</span>
              <span
                id="wechat-id"
                className="font-mono-num text-[13.5px] font-bold text-neutral-900 truncate select-all"
              >
                {config.contact.wechatId}
              </span>
            </div>
          </div>

          <GlassActionButton
            id="copy-wechat-btn"
            material="tinted"
            size="sm"
            className="bg-emerald-600 text-white font-semibold shrink-0"
            icon={<CopyIcon />}
            pendingLabel="复制中"
            successLabel="已复制"
            errorLabel="重试"
            resetAfter={2200}
            onAction={handleCopyWechatAction}
          >
            {config.contact.copyButtonText}
          </GlassActionButton>
        </div>
      </GlassCard>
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
                {collapsed ? renderCollapsedPill() : renderPromoCard(true, true)}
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
        {renderPromoCard(false, false)}

        <GlassCard
          id="state-view"
          blur={3}
          tint={0.78}
          className="w-full px-6 py-7 sm:px-7 sm:py-8 flex flex-col gap-5 sm:gap-6"
        >
          <div className="flex flex-col items-center text-center gap-3">
            <div
              className={`w-14 h-14 rounded-[20px] flex items-center justify-center shrink-0 ring-1 ${
                isValidLanding
                  ? 'bg-emerald-500/14 text-emerald-700 ring-emerald-600/15'
                  : isInvalid
                    ? 'bg-red-500/14 text-red-600 ring-red-600/15'
                    : 'bg-amber-500/14 text-amber-700 ring-amber-600/15'
              }`}
            >
              {isValidLanding ? (
                <ShieldCheckIcon className="w-7 h-7" />
              ) : isInvalid ? (
                <AlertIcon className="w-7 h-7" />
              ) : (
                <InfoIcon className="w-7 h-7" />
              )}
            </div>
            <div className="min-w-0">
              <h2
                id="state-title"
                className="m-0 text-[21px] sm:text-[22px] font-bold tracking-tight text-neutral-900"
              >
                {isValidLanding
                  ? '专属核销通道已就绪'
                  : isInvalid
                    ? '卡密参数格式无效'
                    : '请使用完整专属链接访问'}
              </h2>
              {!isValidLanding && (
                <p
                  id="state-desc"
                  className="m-0 mt-2 text-[13.5px] leading-relaxed text-neutral-600"
                >
                  {isInvalid
                    ? '链接中的卡密包含不允许的字符或长度异常，系统已拦截跳转以保障安全。请联系上方客服微信核实。'
                    : '当前地址未携带卡密参数，无法连接核销页。请使用商家发送的完整链接，或复制上方微信号联系客服。'}
                </p>
              )}
            </div>
          </div>

          {isValidLanding && tokenState.targetUrl && (
            <>
              <div className="rounded-[20px] bg-black/[0.035] ring-1 ring-black/[0.06] px-5 py-4 flex flex-col items-center gap-1.5 text-center">
                <span className="text-[12px] font-medium text-neutral-500">当前卡密凭证</span>
                <span
                  id="meta-token-value"
                  className="font-mono-num text-[21px] sm:text-[23px] font-bold tracking-[0.06em] text-neutral-950 select-all break-all"
                >
                  {tokenState.token}
                </span>
              </div>

              <GlassButton
                id="state-cta-link"
                material="tinted"
                size="xl"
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
                  立即前往核销页
                </a>
              </GlassButton>
            </>
          )}
        </GlassCard>
      </main>

      {qrDialog}
      <GlassToaster side="bottom" align="center" labels={{ less: '收起', clear: '清空' }} />
    </div>
  );
}
