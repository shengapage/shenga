import type { ReactNode } from 'react';
import { GlassButton } from '@/components/liquid-glass/glass-button';
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator
} from '@/components/liquid-glass/glass-button-group';
import { GlassCard } from '@/components/liquid-glass/glass-card';
import { LiquidBackdrop } from '@/components/LiquidBackdrop';
import {
  ArrowUpRightIcon,
  EyeOffIcon,
  QrIcon,
  RefreshIcon,
  WechatIcon
} from '@/components/Icons';
import type { AppConfig } from '@/lib/config';

export interface OverlayViewProps {
  config: AppConfig;
  targetUrl: string;
  targetDisplayName: string;
  allowedHost: string;
  frameKey: number;
  frameLoading: boolean;
  onFrameLoad: () => void;
  collapsed: boolean;
  onExpand: () => void;
  overlayHidden: boolean;
  onHideOverlay: () => void;
  onRestoreOverlay: () => void;
  copiedMini: boolean;
  onCopyWechatSimple: () => void;
  onOpenQr: () => void;
  onReloadFrame: () => void;
  promoCard: ReactNode;
  qrDialog: ReactNode;
  toaster: ReactNode;
}

export default function OverlayView({
  config,
  targetUrl,
  targetDisplayName,
  allowedHost,
  frameKey,
  frameLoading,
  onFrameLoad,
  collapsed,
  onExpand,
  overlayHidden,
  onHideOverlay,
  onRestoreOverlay,
  copiedMini,
  onCopyWechatSimple,
  onOpenQr,
  onReloadFrame,
  promoCard,
  qrDialog,
  toaster
}: OverlayViewProps) {
  const overlayPos = config.site.overlay?.position === 'bottom' ? 'bottom' : 'top';
  const showEdgeVeil = config.site.overlay?.edgeVeil !== false;
  const showBottomDock = config.site.overlay?.showBottomDock !== false;

  const collapsedPill = (
    <div id="promo-collapsed-pill" className="inline-flex items-center">
      <GlassButtonGroup aria-label="快捷客服胶囊" size="md">
        <GlassButtonGroupItem
          id="mini-copy-wechat-btn"
          className="text-neutral-900"
          onClick={onCopyWechatSimple}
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
          onClick={onOpenQr}
        >
          <QrIcon className="w-4 h-4" />
        </GlassButtonGroupItem>
        <GlassButtonGroupSeparator />
        <GlassButtonGroupItem
          id="expand-promo-btn"
          className="text-neutral-900"
          onClick={onExpand}
        >
          展开
        </GlassButtonGroupItem>
      </GlassButtonGroup>
    </div>
  );

  return (
    <div className="relative w-screen h-[100dvh] overflow-hidden select-none">
      <LiquidBackdrop />

      <iframe
        key={frameKey}
        id="target-frame"
        src={targetUrl}
        title={targetDisplayName}
        referrerPolicy="no-referrer"
        allow="camera; microphone; fullscreen; clipboard-write"
        allowFullScreen
        onLoad={onFrameLoad}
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
              正在安全连接 {allowedHost}…
            </span>
          </GlassCard>
        </div>
      )}

      {!overlayHidden ? (
        <>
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
              {collapsed ? collapsedPill : promoCard}
            </div>
          </header>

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
                    onClick={onReloadFrame}
                  >
                    <RefreshIcon className="w-4 h-4" />
                  </GlassButtonGroupItem>
                  <GlassButtonGroupSeparator />
                  <GlassButtonGroupItem
                    id="hide-overlay-btn"
                    aria-label="隐藏悬浮名片"
                    reveal="隐藏"
                    className="text-neutral-800"
                    onClick={onHideOverlay}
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
                    href={targetUrl}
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
            onClick={onRestoreOverlay}
          >
            客服
          </GlassButton>
        </div>
      )}

      {qrDialog}
      {toaster}
    </div>
  );
}
