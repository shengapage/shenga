/**
 * 100% 可被 bilalgursen/liquid-glass 的 dom-snapshot.ts 真实采样的光影画布：
 * 使用纯内联 SVG 渐变波浪与柔和色斑（不含任何 CSS filter: blur 或 conic-gradient），
 * 让页面上的每一块 GlassCard、GlassButton、GlassActionButton、GlassTabs、GlassButtonGroup
 * 边缘都产生极具苹果液态玻璃质感的真实光学弯曲与折光层次。
 */
export function LiquidBackdrop() {
  return (
    <div className="liquid-backdrop" aria-hidden="true">
      <svg
        className="w-full h-full object-cover"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="lg-sky" cx="20%" cy="18%" r="55%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.46" />
            <stop offset="55%" stopColor="#60a5fa" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lg-jade" cx="82%" cy="22%" r="50%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.42" />
            <stop offset="52%" stopColor="#34d399" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lg-cobalt" cx="72%" cy="84%" r="54%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.38" />
            <stop offset="58%" stopColor="#818cf8" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lg-ribbon-a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#10b981" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="lg-ribbon-b" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#bae6fd" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#a7f3d0" stopOpacity="0.24" />
          </linearGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#lg-sky)" />
        <rect width="1440" height="900" fill="url(#lg-jade)" />
        <rect width="1440" height="900" fill="url(#lg-cobalt)" />

        {/* 清晰柔顺的折光弧带——给液态玻璃边缘提供可肉眼看见的真实透镜弯曲参照 */}
        <path
          d="M-80 220 C 260 60, 580 340, 960 170 C 1180 72, 1340 160, 1520 110 L 1520 340 C 1280 410, 1020 260, 740 390 C 420 540, 140 310, -80 420 Z"
          fill="url(#lg-ribbon-a)"
        />
        <path
          d="M-60 640 C 240 480, 620 740, 1040 560 C 1240 475, 1380 540, 1520 500 L 1520 780 C 1220 840, 880 680, 520 800 C 260 885, 80 780, -60 840 Z"
          fill="url(#lg-ribbon-b)"
        />
        <circle cx="240" cy="170" r="140" fill="#ffffff" fillOpacity="0.26" />
        <circle cx="1180" cy="240" r="170" fill="#a7f3d0" fillOpacity="0.22" />
        <circle cx="1060" cy="720" r="190" fill="#bfdbfe" fillOpacity="0.24" />
      </svg>
    </div>
  );
}
