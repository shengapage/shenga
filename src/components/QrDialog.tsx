import { GlassButton } from '@/components/liquid-glass/glass-button';
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle
} from '@/components/liquid-glass/glass-dialog';
import { WechatIcon } from '@/components/Icons';
import type { AppConfig } from '@/lib/config';

export interface QrDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  config: AppConfig;
  copiedMini: boolean;
  onCopyWechat: () => void;
}

export default function QrDialog({
  open,
  onOpenChange,
  config,
  copiedMini,
  onCopyWechat
}: QrDialogProps) {
  return (
    <GlassDialog open={open} onOpenChange={onOpenChange}>
      <GlassDialogContent className="w-[min(92vw,372px)]">
        <GlassDialogTitle className="text-center text-base font-bold text-neutral-900">
          {config.brand.name} · 微信二维码
        </GlassDialogTitle>
        <GlassDialogDescription className="text-center text-xs text-neutral-600">
          {config.brand.headline}
        </GlassDialogDescription>

        <div className="my-4 flex flex-col items-center gap-3">
          <div className="w-[232px] h-[232px] rounded-[22px] bg-white p-2.5 shadow-sm ring-1 ring-black/8 overflow-hidden flex items-center justify-center">
            <img
              id="qr-modal-img"
              src={config.contact.qrImage}
              alt={`${config.brand.name}微信二维码`}
              width={212}
              height={212}
              decoding="async"
              className="w-full h-full object-contain rounded-xl"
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
              onClick={onCopyWechat}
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
}
