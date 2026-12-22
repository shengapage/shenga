import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button';
import { GlassButton } from '@/components/liquid-glass/glass-button';
import { GlassCard } from '@/components/liquid-glass/glass-card';
import { setGlassTempo } from '@/components/liquid-glass/engine';
import { DeferredToaster, preloadGlassToast, showGlassToast } from '@/components/DeferredToaster';
import { LiquidBackdrop } from '@/components/LiquidBackdrop';
import {
  AlertIcon,
  ArrowUpRightIcon,
  ChevronUpIcon,
  CopyIcon,
  InfoIcon,
  ShieldCheckIcon,
  WechatIcon
} from '@/components/Icons';
import { getAppConfig } from '@/lib/config';
import { copyText, extractTokenFromLocation, getTargetSpec } from '@/lib/core.js';

const LazyQrDialog = lazy(() => import('@/components/QrDialog'));
const LazyOverlayView = lazy(() => import('@/components/OverlayView'));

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
  const [qrMounted, setQrMounted] = useState(false);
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

  const handleOpenQr = useCallback(() => {
    setQrMounted(true);
    setQrOpen(true);
  }, []);

  /** 返回真实 Promise 供 GlassActionButton 液滴融合态驱动 */
  const handleCopyWechatAction = useCallback(async () => {
    const wechatId = (config.contact.wechatId || '').trim();
    if (!wechatId) {
      void showGlassToast('error', '暂未配置微信号');
      throw new Error('empty wechat');
    }
    const ok = await copyText(wechatId);
    if (!ok) {
      void showGlassToast('error', '复制失败，请长按微信号手动复制');
      throw new Error('copy failed');
    }
    void showGlassToast('success', `${config.contact.copiedText || '已复制微信号'}：${wechatId}`);
  }, [config.contact.copiedText, config.contact.wechatId]);

  const handleCopyWechatSimple = useCallback(async () => {
    const wechatId = (config.contact.wechatId || '').trim();
    if (!wechatId) {
      void showGlassToast('error', '暂未配置微信号');
      return;
    }
    const ok = await copyText(wechatId);
    if (ok) {
      setCopiedMini(true);
      void showGlassToast('success', `${config.contact.copiedText || '已复制微信号'}：${wechatId}`);
      if (miniTimerRef.current) window.clearTimeout(miniTimerRef.current);
      miniTimerRef.current = window.setTimeout(() => setCopiedMini(false), 1800);
    } else {
      void showGlassToast('error', '复制失败，请长按微信号手动复制');
    }
  }, [config.contact.copiedText, config.contact.wechatId]);

  const handleReloadFrame = useCallback(() => {
    setFrameKey((k) => k + 1);
    void showGlassToast('info', '正在重新加载官方原网页…');
  }, []);

  const highlights = (config.brand.highlights || []).filter(Boolean);
  const shortBadge = (config.brand.badge || '').trim().slice(0, 4);

  const qrDialog = qrMounted ? (
    <Suspense fallback={null}>
      <LazyQrDialog
        open={qrOpen}
        onOpenChange={setQrOpen}
        config={config}
        copiedMini={copiedMini}
        onCopyWechat={handleCopyWechatSimple}
      />
    </Suspense>
  ) : null;

  /**
   * 精简紧凑版商家液态玻璃引流卡：
   * - 保留品牌、内嵌「赠周号」胶囊、说明文字、核心卖点、裁剪优化后的正方形二维码与一键复制液滴按钮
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

        {/* 中部紧凑双栏：左（完整说明 + 两条绿色卖点） / 右（裁剪后正方形二维码缩略卡） */}
        <div className="grid grid-cols-[minmax(0,1fr)_68px] gap-2.5 items-center">
          <div className="min-w-0 flex flex-col gap-1.5">
            {config.brand.description && (
              <p
                id="promo-desc"
                className="m-0 text-[11.5px] leading-snug text-neutral-700"
              >
                {config.brand.description}
              </p>
            )}
            {highlights.length > 0 && (
              <ul className="m-0 p-0 list-none flex flex-wrap gap-x-3 gap-y-0.5">
                {highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium text-neutral-800"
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
            onClick={handleOpenQr}
            onPointerEnter={() => {
              void import('@/components/QrDialog');
            }}
            aria-label="放大查看商家微信二维码"
            className="group flex flex-col items-center w-[68px] p-1 rounded-[13px] bg-white ring-1 ring-black/8 shadow-xs hover:ring-emerald-500/40 active:scale-[0.97] transition cursor-pointer"
          >
            <img
              id="qr-thumb"
              src={config.contact.qrImage}
              alt={`${config.brand.name}微信二维码`}
              width={56}
              height={56}
              decoding="async"
              fetchPriority="high"
              className="w-[56px] h-[56px] object-contain rounded-[8px] bg-white"
            />
            <span className="mt-1 text-[9.5px] text-neutral-500 group-hover:text-emerald-700 leading-none">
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
            onPointerDown={() => {
              void preloadGlassToast();
            }}
            onAction={handleCopyWechatAction}
          >
            {config.contact.copyButtonText}
          </GlassActionButton>
        </div>
      </GlassCard>
    </div>
  );

  // ============================================================================
  // 模式一：全屏原网站底层 + 液态玻璃悬浮覆盖（按需懒加载，落地页模式不下载此块）
  // ============================================================================
  if (isOverlayMode && tokenState.targetUrl) {
    return (
      <Suspense fallback={null}>
        <LazyOverlayView
          config={config}
          targetUrl={tokenState.targetUrl}
          targetDisplayName={targetSpec.displayName}
          allowedHost={targetSpec.allowedHost}
          frameKey={frameKey}
          frameLoading={frameLoading}
          onFrameLoad={() => setFrameLoading(false)}
          collapsed={collapsed}
          onExpand={() => setCollapsed(false)}
          overlayHidden={overlayHidden}
          onHideOverlay={() => {
            setOverlayHidden(true);
            void showGlassToast('info', '已隐藏浮层，点击右下角「客服」可随时呼出');
          }}
          onRestoreOverlay={() => setOverlayHidden(false)}
          copiedMini={copiedMini}
          onCopyWechatSimple={handleCopyWechatSimple}
          onOpenQr={handleOpenQr}
          onReloadFrame={handleReloadFrame}
          promoCard={renderPromoCard(true, true)}
          qrDialog={qrDialog}
          toaster={<DeferredToaster side="top" align="center" labels={{ less: '收起', clear: '清空' }} />}
        />
      </Suspense>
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
      <DeferredToaster side="bottom" align="center" labels={{ less: '收起', clear: '清空' }} />
    </div>
  );
}
