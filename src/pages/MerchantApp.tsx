import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button';
import { GlassButton } from '@/components/liquid-glass/glass-button';
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator
} from '@/components/liquid-glass/glass-button-group';
import { GlassCounter } from '@/components/liquid-glass/glass-counter';
import { GlassTabs } from '@/components/liquid-glass/glass-tabs';
import { setGlassTempo } from '@/components/liquid-glass/engine';
import { Switch } from '@/components/liquid-glass/controls/Switch';
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle
} from '@/components/liquid-glass/glass-dialog';
import { GlassInput } from '@/components/liquid-glass/glass-input';
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast';
import { LiquidBackdrop } from '@/components/LiquidBackdrop';
import {
  ArrowUpRightIcon,
  CopyIcon,
  DownloadIcon,
  GlobeIcon,
  ShieldCheckIcon,
  SparklesIcon
} from '@/components/Icons';
import { getAppConfig } from '@/lib/config';
import {
  buildPromoUrl,
  commitBaseUrlToGitHub,
  commitTargetToGitHub,
  copyText,
  detectBaseUrl,
  downloadTxt,
  getTargetSpec,
  normalizeBaseUrl,
  parseBatchInput,
  parseTargetUrlSpec
} from '@/lib/core.js';

type OutputView = 'text' | 'list';
type DomainTab = 'target' | 'base';

/**
 * 商家端批量生成台（严格遵循 bilalgursen/liquid-glass 官方 references/layout.md 规范）：
 * 1. Glass on the controls, plain panels：控件全套使用液态玻璃，双栏容器使用简洁平底面板
 * 2. One height per row：每行玻璃控件统一使用 size="md"(40px) 或 size="sm"(32px)，绝不覆写 h-*
 * 3. Give clear glass something to bend：顶栏悬浮于 SVG 彩色光影之上用 clear 玻璃，浅色面板内用 tinted 玻璃
 * 4. One GlassActionButton per screen：一键复制全部作为核心液滴融合主按钮
 * 5. Fill the screen：桌面端全屏双栏内部滚动，手机端自然单列适配
 */
export function MerchantApp() {
  const baseConfig = useMemo(() => getAppConfig(), []);
  const [savedTargetOverride, setSavedTargetOverride] = useState<{
    allowedOrigin: string;
    allowedPath: string;
    tokenParam: string;
  } | null>(null);
  const [savedBaseUrlOverride, setSavedBaseUrlOverride] = useState<string>('');

  const config = useMemo(() => {
    if (!savedTargetOverride && !savedBaseUrlOverride) {
      return baseConfig;
    }
    const nextTarget = savedTargetOverride
      ? { ...baseConfig.target, ...savedTargetOverride }
      : baseConfig.target;
    const nextSite = savedBaseUrlOverride
      ? { ...baseConfig.site, baseUrl: savedBaseUrlOverride }
      : baseConfig.site;
    const nextSample = savedTargetOverride
      ? [
          `${nextTarget.allowedOrigin}${nextTarget.allowedPath}#${nextTarget.tokenParam}=DEMO8866AA`,
          `${nextTarget.allowedOrigin}${nextTarget.allowedPath}#${nextTarget.tokenParam}=ABC123`,
          'XK9M4P7Q2L',
          'VIP2026_DEMO01'
        ].join('\n')
      : baseConfig.merchant.sampleInput;
    return {
      ...baseConfig,
      target: nextTarget,
      site: nextSite,
      merchant: {
        ...baseConfig.merchant,
        sampleInput: nextSample
      }
    };
  }, [baseConfig, savedBaseUrlOverride, savedTargetOverride]);

  const targetSpec = useMemo(() => getTargetSpec(config), [config]);
  const detected = useMemo(() => detectBaseUrl(window.location, config), [config]);

  const [overrideBaseUrl, setOverrideBaseUrl] = useState('');
  const [domainDialogOpen, setDomainDialogOpen] = useState(false);
  const [domainTab, setDomainTab] = useState<DomainTab>('target');
  const [domainDraft, setDomainDraft] = useState('');
  const [domainError, setDomainError] = useState('');
  const [targetDraft, setTargetDraft] = useState('');
  const [githubToken, setGithubToken] = useState('');
  const [showToken, setShowToken] = useState(false);
  const [targetSaving, setTargetSaving] = useState(false);
  const [targetFeedback, setTargetFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [domainSaving, setDomainSaving] = useState(false);
  const [domainFeedback, setDomainFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const [rawInput, setRawInput] = useState('');
  const [deduplicate, setDeduplicate] = useState<boolean>(
    config.merchant.defaultDeduplicate !== false
  );
  const [outputView, setOutputView] = useState<OutputView>('text');
  const [copiedRowIndex, setCopiedRowIndex] = useState<number | null>(null);

  const outputPanelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setGlassTempo('quick');
    if (config.site.merchantTitle) {
      document.title = config.site.merchantTitle;
    }
  }, [config.site.merchantTitle]);

  const activeBaseUrl = overrideBaseUrl || detected.baseUrl;

  const batchResult = useMemo(
    () =>
      parseBatchInput(rawInput, activeBaseUrl, config, {
        deduplicate
      }),
    [rawInput, activeBaseUrl, config, deduplicate]
  );

  const outputLinesText = useMemo(
    () => batchResult.items.map((item) => item.generatedUrl).join('\n'),
    [batchResult.items]
  );

  const inputLineCount = useMemo(
    () =>
      rawInput
        .split(/\r?\n/)
        .filter((line) => line.trim().length > 0).length,
    [rawInput]
  );

  const sourceTagLabel = overrideBaseUrl
    ? '临时自定义域名'
    : detected.source === 'config'
      ? 'config.js 固定配置'
      : detected.isLocalFile
        ? '本地预览'
        : '自动识别';

  const handleOpenDomainDialog = useCallback(() => {
    setDomainDraft(overrideBaseUrl || (detected.isLocalFile ? '' : detected.baseUrl));
    setDomainError('');
    setDomainFeedback(null);
    setTargetDraft(`${targetSpec.allowedOrigin}${targetSpec.allowedPath}`);
    setTargetFeedback(null);
    setShowToken(false);
    setDomainTab('target');
    setDomainDialogOpen(true);
  }, [
    detected.baseUrl,
    detected.isLocalFile,
    overrideBaseUrl,
    targetSpec.allowedOrigin,
    targetSpec.allowedPath
  ]);

  const handleApplyDomain = useCallback(() => {
    const trimmed = domainDraft.trim();
    if (!trimmed) {
      setOverrideBaseUrl('');
      setDomainDialogOpen(false);
      toast.success(
        detected.source === 'config'
          ? `已恢复默认域名 ${detected.baseUrl}`
          : '已恢复自动识别当前部署地址'
      );
      return;
    }
    const normalized = normalizeBaseUrl(trimmed);
    if (!normalized) {
      setDomainError('域名格式无效，请输入如 https://shenga.uk/ 或 https://name.github.io/repo/');
      return;
    }
    setOverrideBaseUrl(normalized);
    setDomainError('');
    setDomainDialogOpen(false);
    toast.success(`已临时切换生成域名为 ${normalized}`);
  }, [detected.baseUrl, detected.source, domainDraft]);

  const handleResetDomain = useCallback(() => {
    setOverrideBaseUrl('');
    setDomainDraft('');
    setDomainError('');
    setDomainDialogOpen(false);
    toast(
      detected.source === 'config'
        ? `已恢复默认域名 ${detected.baseUrl}`
        : '已恢复自动识别当前部署地址'
    );
  }, [detected.baseUrl, detected.source]);

  const handleSaveBaseUrlDirect = useCallback(async () => {
    const normalized = normalizeBaseUrl(domainDraft);
    if (!normalized) {
      setDomainError('域名格式无效，请输入如 https://shenga.uk/ 或 https://name.github.io/repo/');
      return;
    }
    if (!githubToken.trim()) {
      setDomainFeedback({ type: 'error', text: '永久保存请粘贴 GitHub 仓库令牌；如仅临时测试请点「临时应用」' });
      return;
    }
    const repoInfo = config.merchant.githubRepo || {
      owner: 'shengapage',
      repo: 'shenga',
      branch: 'main',
      configPath: 'public/config.js'
    };

    setDomainSaving(true);
    setDomainError('');
    setDomainFeedback(null);
    try {
      const res = await commitBaseUrlToGitHub({
        owner: repoInfo.owner,
        repo: repoInfo.repo,
        branch: repoInfo.branch,
        configPath: repoInfo.configPath,
        token: githubToken,
        baseUrl: normalized
      });
      if (!res.ok) {
        setDomainFeedback({ type: 'error', text: res.error || '提交失败，请重试' });
        toast.error(res.error || '提交失败');
        return;
      }
      setSavedBaseUrlOverride(normalized);
      setOverrideBaseUrl('');
      setGithubToken('');
      setShowToken(false);
      setDomainFeedback({ type: 'success', text: res.message || '已永久保存买家端域名' });
      toast.success(res.message || '已永久保存买家端域名，约 30 秒自动生效');
    } finally {
      setDomainSaving(false);
    }
  }, [config.merchant.githubRepo, domainDraft, githubToken]);

  const parsedTargetDraft = useMemo(
    () => parseTargetUrlSpec(targetDraft),
    [targetDraft]
  );

  const handleSaveTargetDirect = useCallback(async () => {
    if (!parsedTargetDraft.ok) {
      setTargetFeedback({ type: 'error', text: parsedTargetDraft.reason });
      return;
    }
    if (!githubToken.trim()) {
      setTargetFeedback({ type: 'error', text: '请粘贴你的 GitHub 仓库令牌' });
      return;
    }
    const repoInfo = config.merchant.githubRepo || {
      owner: 'shengapage',
      repo: 'shenga',
      branch: 'main',
      configPath: 'public/config.js'
    };

    setTargetSaving(true);
    setTargetFeedback(null);
    try {
      const res = await commitTargetToGitHub({
        owner: repoInfo.owner,
        repo: repoInfo.repo,
        branch: repoInfo.branch,
        configPath: repoInfo.configPath,
        token: githubToken,
        targetSpec: parsedTargetDraft
      });
      if (!res.ok) {
        setTargetFeedback({ type: 'error', text: res.error || '提交失败，请重试' });
        toast.error(res.error || '提交失败');
        return;
      }
      setSavedTargetOverride({
        allowedOrigin: parsedTargetDraft.allowedOrigin,
        allowedPath: parsedTargetDraft.allowedPath,
        tokenParam: parsedTargetDraft.tokenParam
      });
      setGithubToken('');
      setShowToken(false);
      setTargetFeedback({ type: 'success', text: res.message || '已提交更新' });
      toast.success(res.message || '已提交更新，约 30 秒自动生效');
    } finally {
      setTargetSaving(false);
    }
  }, [config.merchant.githubRepo, githubToken, parsedTargetDraft]);

  const handleFillSample = useCallback(() => {
    setRawInput(config.merchant.sampleInput);
    toast.success('已填入演示数据（含原链接与纯卡密）');
  }, [config.merchant.sampleInput]);

  const handleClear = useCallback(() => {
    setRawInput('');
    toast('已清空输入与结果，未保留任何卡密');
  }, []);

  const handleGenerateClick = useCallback(() => {
    if (!rawInput.trim()) {
      toast.error('请先输入原始链接或纯卡密');
      return;
    }
    if (batchResult.stats.validCount > 0) {
      const extra =
        batchResult.stats.errorCount > 0
          ? `，跳过 ${batchResult.stats.errorCount} 项异常`
          : '';
      toast.success(`已生成 ${batchResult.stats.validCount} 条新链接${extra}`);
      if (window.innerWidth < 1024 && outputPanelRef.current) {
        outputPanelRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      toast.error('未识别到有效链接或卡密，请检查异常提示');
    }
  }, [batchResult.stats.errorCount, batchResult.stats.validCount, rawInput]);

  const handleCopyAllAction = useCallback(async () => {
    if (!outputLinesText) {
      toast.error('暂无可复制的生成结果');
      throw new Error('empty');
    }
    const ok = await copyText(outputLinesText);
    if (!ok) {
      toast.error('复制失败，请手动全选文本框复制');
      throw new Error('copy failed');
    }
    toast.success(`已一键复制全部 ${batchResult.items.length} 条新链接`);
  }, [batchResult.items.length, outputLinesText]);

  const handleExportTxt = useCallback(() => {
    if (!outputLinesText) return;
    const filename = downloadTxt(outputLinesText + '\n', config.merchant.exportFilenamePrefix);
    if (filename) {
      toast.success(`已导出 TXT 文件：${filename}`);
    } else {
      toast.error('当前浏览器不支持文件导出，请使用一键复制');
    }
  }, [config.merchant.exportFilenamePrefix, outputLinesText]);

  const handleCopySingle = useCallback(async (url: string, idx: number) => {
    const ok = await copyText(url);
    if (ok) {
      setCopiedRowIndex(idx);
      toast.success('已复制该条新链接');
      window.setTimeout(() => {
        setCopiedRowIndex((prev) => (prev === idx ? null : prev));
      }, 1300);
    } else {
      toast.error('复制失败，请手动复制');
    }
  }, []);

  const previewHomeHref = detected.isLocalFile ? detected.baseUrl : './';
  const hasOutput = batchResult.items.length > 0;
  const sampleSourceExample = `${targetSpec.allowedOrigin}${targetSpec.allowedPath}#${targetSpec.tokenParam}=ABC123`;
  const sampleTargetExample = `${activeBaseUrl}#${targetSpec.tokenParam}=ABC123`;

  return (
    <div className="relative min-h-[100dvh] lg:h-[100dvh] lg:overflow-hidden flex flex-col">
      <LiquidBackdrop />

      {/* 顶栏：悬浮在彩色 SVG 光影画布之上，玻璃控件统一 40px (size="md")，间距 gap-2 */}
      <header className="relative z-20 shrink-0 px-4 pt-[calc(12px+env(safe-area-inset-top,0px))] pb-2">
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-2.5">
          {/* 左侧品牌标题 */}
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-full bg-neutral-900 text-white text-xs font-bold inline-flex items-center justify-center shrink-0">
              {config.brand.monogram}
            </span>
            <div className="min-w-0 leading-tight">
              <h1 className="m-0 text-[15.5px] font-bold tracking-tight text-neutral-900 truncate">
                卡密链接批量生成台
              </h1>
              <div className="flex items-center gap-1.5 text-[11.5px] text-neutral-600">
                <span>{config.brand.name}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                  <ShieldCheckIcon className="w-3.5 h-3.5" />
                  不保存卡密
                </span>
              </div>
            </div>
          </div>

          {/* 中央核心视图切换：GlassTabs 滑动折射放大镜（40px md，悬浮彩色背景上） */}
          <GlassTabs<OutputView>
            aria-label="输出视图切换"
            size="md"
            value={outputView}
            onValueChange={setOutputView}
            options={[
              { value: 'text', label: '纯净文本' },
              { value: 'list', label: '明细列表' }
            ]}
          />

          {/* 右侧工具组：统一 40px md，使用 clear 玻璃直接折射后方彩色 SVG 丝带 */}
          <div className="flex items-center gap-2">
            <GlassButtonGroup aria-label="站点导航与域名配置" size="md" material="clear">
              <GlassButtonGroupItem
                id="toggle-domain-btn"
                className="text-neutral-900"
                onClick={handleOpenDomainDialog}
              >
                <GlobeIcon className="w-4 h-4 text-neutral-700" />
                <span>调整域名</span>
              </GlassButtonGroupItem>
              <GlassButtonGroupSeparator />
              <GlassButtonGroupItem asChild className="text-neutral-900">
                <a
                  id="preview-home-link"
                  href={previewHomeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>买家页</span>
                  <ArrowUpRightIcon className="w-4 h-4" />
                </a>
              </GlassButtonGroupItem>
            </GlassButtonGroup>
          </div>
        </div>
      </header>

      {/* 主双栏区域：桌面端填满视口并各自内部滚动（Fill the screen），面板为简洁平底承托液态玻璃控件 */}
      <main className="relative z-10 flex-1 min-h-0 max-w-[1200px] w-full mx-auto px-4 py-2 pb-[calc(16px+env(safe-area-inset-bottom,0px))] flex flex-col gap-3">
        {/* 部署基准地址信息条（简洁平底面板） */}
        <section
          aria-label="当前部署地址"
          className="plain-panel shrink-0 rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
        >
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="font-semibold text-neutral-600">买家端基准地址</span>
            <code
              id="deploy-url-text"
              className="font-mono-num font-bold px-2.5 py-0.5 rounded-full bg-black/[0.06] text-neutral-900 break-all"
            >
              {activeBaseUrl}
            </code>
            <span
              id="deploy-source-tag"
              className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                detected.isLocalFile && !overrideBaseUrl
                  ? 'bg-amber-500/15 text-amber-800'
                  : 'bg-emerald-500/12 text-emerald-700'
              }`}
            >
              {sourceTagLabel}
            </span>
          </div>

          <div className="text-neutral-500">
            拉起交付白名单：
            <code id="target-origin-text" className="font-mono-num font-semibold text-neutral-800">
              {targetSpec.allowedHost}
              {targetSpec.allowedPath}
            </code>
          </div>
        </section>

        {/* 双栏主工作区 */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-2 gap-3">
          {/* 左栏：批量输入面板 */}
          <section
            aria-label="输入原始链接或纯卡密"
            className="plain-panel rounded-[24px] p-4 flex flex-col min-h-0 gap-3"
          >
            <div className="flex items-center justify-between gap-2 shrink-0">
              <div>
                <h2 className="m-0 text-[15px] font-bold tracking-tight text-neutral-900">
                  1. 输入原始链接或纯卡密
                </h2>
                <p className="m-0 text-xs text-neutral-500">
                  每行一条或混合粘贴，自动提取 Token
                </p>
              </div>

              <GlassButtonGroup size="sm" aria-label="输入快捷操作">
                <GlassButtonGroupItem
                  id="fill-sample-btn"
                  className="text-neutral-900"
                  onClick={handleFillSample}
                >
                  <SparklesIcon className="w-3.5 h-3.5 text-emerald-600" />
                  <span>填入示例</span>
                </GlassButtonGroupItem>
                <GlassButtonGroupSeparator />
                <GlassButtonGroupItem
                  id="clear-all-btn"
                  className="text-neutral-700"
                  onClick={handleClear}
                >
                  清空
                </GlassButtonGroupItem>
              </GlassButtonGroup>
            </div>

            <div className="flex-1 min-h-0 flex flex-col">
              <label htmlFor="batch-input" className="sr-only">
                输入原始链接或纯卡密
              </label>
              <textarea
                id="batch-input"
                value={rawInput}
                onChange={(e) => setRawInput(e.target.value)}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                placeholder={`支持原始链接与纯卡密混合粘贴：\n${sampleSourceExample}\n${targetSpec.allowedOrigin}${targetSpec.allowedPath}#${targetSpec.tokenParam}=DEMO8866AA\nDEMO8866AA`}
                className="plain-textarea font-mono-num w-full flex-1 min-h-[220px] rounded-2xl p-3.5 text-[12.5px] leading-relaxed text-neutral-900 placeholder:text-neutral-400 resize-none"
              />
            </div>

            <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 pt-0.5">
              <Switch
                checked={deduplicate}
                onChange={setDeduplicate}
                label="自动去除重复卡密"
                color="#059669"
                size="sm"
              />

              <div className="flex items-center gap-3">
                <span id="input-line-counter" className="font-mono-num text-xs text-neutral-500">
                  已输入 {inputLineCount} 行
                </span>
                <GlassButton
                  id="generate-btn"
                  material="tinted"
                  size="md"
                  className="bg-neutral-900 text-white font-semibold"
                  onClick={handleGenerateClick}
                >
                  生成新链接
                </GlassButton>
              </div>
            </div>
          </section>

          {/* 右栏：批量结果面板 */}
          <section
            ref={outputPanelRef}
            id="output-panel"
            aria-label="批量生成结果"
            className="plain-panel rounded-[24px] p-4 flex flex-col min-h-0 gap-3"
          >
            {/* 头部 + 滚轮计数指标 */}
            <div className="shrink-0 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="m-0 text-[15px] font-bold tracking-tight text-neutral-900">
                  2. 批量生成结果
                </h2>
                <p className="m-0 text-xs text-neutral-500">
                  纯净格式，可直接发货或导入发卡平台
                </p>
              </div>

              <div className="flex items-center gap-3 text-xs" aria-live="polite">
                <div className="flex items-center gap-1">
                  <span className="text-neutral-500">有效</span>
                  <span
                    id="stat-valid"
                    className={`font-mono-num text-base font-bold ${
                      batchResult.stats.validCount > 0 ? 'text-emerald-600' : 'text-neutral-900'
                    }`}
                  >
                    <GlassCounter value={batchResult.stats.validCount} />
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-neutral-500">去重</span>
                  <span id="stat-dup" className="font-mono-num text-base font-bold text-neutral-900">
                    <GlassCounter value={batchResult.stats.duplicateCount} />
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-neutral-500">异常</span>
                  <span
                    id="stat-err"
                    className={`font-mono-num text-base font-bold ${
                      batchResult.stats.errorCount > 0 ? 'text-red-600' : 'text-neutral-900'
                    }`}
                  >
                    <GlassCounter value={batchResult.stats.errorCount} />
                  </span>
                </div>
              </div>
            </div>

            {/* 核心操作行：统一 40px size="md"，gap-2 = 8px；浅色面板上均用 material="tinted" */}
            <div className="shrink-0 flex flex-wrap items-center gap-2">
              <GlassActionButton
                id="copy-all-btn"
                material="tinted"
                size="md"
                disabled={!hasOutput}
                icon={<CopyIcon />}
                pendingLabel="复制中"
                successLabel="已复制全部"
                errorLabel="复制失败"
                resetAfter={2000}
                className="bg-emerald-600 text-white font-semibold"
                onAction={handleCopyAllAction}
              >
                一键复制全部
              </GlassActionButton>

              <GlassButton
                id="export-txt-btn"
                material="tinted"
                size="md"
                disabled={!hasOutput}
                icon={<DownloadIcon />}
                className="bg-white text-neutral-900 font-semibold"
                onClick={handleExportTxt}
              >
                导出 TXT
              </GlassButton>
            </div>

            {/* 可滚动输出主体 */}
            <div className="flex-1 min-h-0 flex flex-col gap-2.5 overflow-hidden">
              {!hasOutput ? (
                <div
                  id="empty-output"
                  className="flex-1 min-h-[180px] rounded-2xl border border-dashed border-black/15 bg-white/50 px-4 py-8 flex flex-col items-center justify-center text-center text-xs text-neutral-500 leading-relaxed"
                >
                  <div className="text-[13.5px] font-semibold text-neutral-700 mb-1">
                    等待输入原始链接或纯卡密
                  </div>
                  在左侧粘贴原始链接（如 {sampleSourceExample}）或纯卡密，此处将实时生成引流新链接。
                </div>
              ) : outputView === 'text' ? (
                <textarea
                  id="output-text"
                  readOnly
                  wrap="off"
                  spellCheck={false}
                  aria-label="批量生成的新链接"
                  value={outputLinesText}
                  className="plain-textarea font-mono-num w-full flex-1 min-h-[180px] rounded-2xl p-3.5 text-[12.5px] leading-relaxed text-neutral-900 whitespace-pre overflow-x-auto resize-none"
                />
              ) : (
                <div
                  id="result-list"
                  className="flex-1 min-h-[180px] overflow-y-auto flex flex-col gap-2 pr-0.5"
                >
                  {batchResult.items.map((item) => {
                    const previewUrl =
                      buildPromoUrl(activeBaseUrl, item.token, config) || item.generatedUrl;
                    const isRowCopied = copiedRowIndex === item.index;
                    return (
                      <div
                        key={`${item.index}-${item.token}`}
                        className="rounded-2xl bg-white/90 border border-black/[0.07] px-3.5 py-2.5 flex flex-col gap-1.5 shrink-0"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="font-mono-num text-[11px] font-semibold text-neutral-400">
                              #{item.index < 10 ? `0${item.index}` : item.index}
                            </span>
                            <span className="font-mono-num text-xs font-bold px-2 py-0.5 rounded-md bg-black/[0.06] text-neutral-900 truncate">
                              {item.token}
                            </span>
                            <span
                              className={`text-[10.5px] font-semibold px-1.5 py-0.5 rounded-md shrink-0 ${
                                item.sourceType === 'url'
                                  ? 'bg-emerald-500/12 text-emerald-700'
                                  : 'bg-black/[0.06] text-neutral-600'
                              }`}
                            >
                              {item.sourceType === 'url' ? '原链接' : '纯卡密'}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleCopySingle(item.generatedUrl, item.index)}
                              className="h-7 px-3 rounded-full bg-neutral-900/6 hover:bg-neutral-900/12 text-xs font-semibold text-neutral-900 transition cursor-pointer"
                            >
                              {isRowCopied ? '已复制' : '复制'}
                            </button>
                            <a
                              href={previewUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="h-7 px-2.5 rounded-full bg-emerald-500/12 hover:bg-emerald-500/20 text-xs font-semibold text-emerald-800 inline-flex items-center transition"
                            >
                              预览 ↗
                            </a>
                          </div>
                        </div>

                        <div className="font-mono-num text-[11.5px] text-neutral-600 break-all leading-snug">
                          {item.generatedUrl}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {batchResult.errors.length > 0 && (
                <div
                  id="error-panel"
                  className="shrink-0 rounded-2xl bg-red-50 border border-red-200/80 px-3.5 py-2.5"
                >
                  <div className="text-xs font-bold text-red-700 mb-1">
                    以下 {batchResult.errors.length} 项未能识别，已自动跳过：
                  </div>
                  <ul className="m-0 p-0 list-none space-y-1 max-h-24 overflow-y-auto text-xs text-red-900">
                    {batchResult.errors.map((err, i) => (
                      <li key={i} className="break-all leading-relaxed">
                        <span className="font-mono-num inline-block text-[11px] font-bold px-1.5 mr-1.5 rounded bg-red-600/12 text-red-700">
                          第 {err.line} 行
                        </span>
                        {err.reason} — {err.raw}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* 转换示例与零存储底栏 */}
        <footer className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-1 text-[11.5px] text-neutral-600">
          <div className="flex flex-wrap items-center gap-1.5">
            <span>转换示例：</span>
            <code className="font-mono-num px-2 py-0.5 rounded bg-white/70 text-neutral-800">
              {sampleSourceExample}
            </code>
            <span>→</span>
            <code className="font-mono-num px-2 py-0.5 rounded bg-white/80 text-emerald-800 font-semibold">
              {sampleTargetExample}
            </code>
          </div>
          <span className="text-neutral-500">纯浏览器内存运算 · 刷新即清空 · 绝不保存卡密</span>
        </footer>
      </main>

      {/* 统一域名与拉起网址设置弹窗（方案 B：粘贴新网址 + 最小权限 GitHub 令牌直接保存并自动部署） */}
      <GlassDialog open={domainDialogOpen} onOpenChange={setDomainDialogOpen}>
        <GlassDialogContent className="w-[min(94vw,470px)]">
          <GlassDialogTitle className="text-base font-bold text-neutral-900">
            域名与拉起网址设置
          </GlassDialogTitle>
          <GlassDialogDescription className="text-xs text-neutral-600 leading-relaxed">
            {domainTab === 'target'
              ? '粘贴新交付网址与你的仓库最小权限令牌，点保存即可直接更新全站配置（仅持有令牌者可改，防外人恶意篡改）。'
              : '默认使用 config.js 中配置的买家端域名，此处仅用于本次页面临时切换生成域名，刷新即恢复。'}
          </GlassDialogDescription>

          {/* 弹窗内标签切换：默认「拉起交付网址」/「买家端域名」 */}
          <div
            role="tablist"
            aria-label="域名设置分类"
            className="mt-3 grid grid-cols-2 gap-1 rounded-full bg-black/[0.06] p-1"
          >
            <button
              id="domain-tab-target"
              type="button"
              role="tab"
              aria-selected={domainTab === 'target'}
              onClick={() => setDomainTab('target')}
              className={`h-8 rounded-full text-xs font-semibold transition cursor-pointer ${
                domainTab === 'target'
                  ? 'bg-white text-neutral-900 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              拉起交付网址
            </button>
            <button
              id="domain-tab-base"
              type="button"
              role="tab"
              aria-selected={domainTab === 'base'}
              onClick={() => setDomainTab('base')}
              className={`h-8 rounded-full text-xs font-semibold transition cursor-pointer ${
                domainTab === 'base'
                  ? 'bg-white text-neutral-900 shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              买家端域名
            </button>
          </div>

          {domainTab === 'target' ? (
            <>
              <div className="my-4 space-y-3">
                <div>
                  <label
                    htmlFor="new-target-input"
                    className="block text-xs font-semibold text-neutral-700 mb-1.5"
                  >
                    1. 新交付链接或网址（自动提取域名与路径）
                  </label>
                  <GlassInput
                    id="new-target-input"
                    type="url"
                    value={targetDraft}
                    onValueChange={(val: string) => {
                      setTargetDraft(val);
                      if (targetFeedback) setTargetFeedback(null);
                    }}
                    placeholder="https://nian.585oc.cn/tv#token=XXX"
                    clearLabel="清除网址"
                    aria-label="新的交付网址"
                    autoComplete="off"
                  />
                </div>

                {!parsedTargetDraft.ok ? (
                  <p className="m-0 text-xs text-red-600 font-medium">{parsedTargetDraft.reason}</p>
                ) : (
                  <div className="rounded-xl bg-emerald-500/10 ring-1 ring-emerald-600/20 px-3 py-2 text-[11.5px] text-neutral-800 flex flex-wrap gap-x-4 gap-y-1">
                    <span>
                      域名：<strong className="font-mono-num text-emerald-800">{parsedTargetDraft.allowedOrigin}</strong>
                    </span>
                    <span>
                      路径：<strong className="font-mono-num text-emerald-800">{parsedTargetDraft.allowedPath}</strong>
                    </span>
                    <span>
                      参数：<strong className="font-mono-num text-emerald-800">{parsedTargetDraft.tokenParam}</strong>
                    </span>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="github-token-input"
                    className="block text-xs font-semibold text-neutral-700 mb-1.5"
                  >
                    2. GitHub 仓库令牌（仅本次提交使用，绝不保存）
                  </label>
                  <div className="flex items-center gap-1.5 rounded-2xl bg-white/90 ring-1 ring-black/10 px-3 h-10 focus-within:ring-2 focus-within:ring-emerald-600/35">
                    <input
                      id="github-token-input"
                      type={showToken ? 'text' : 'password'}
                      value={githubToken}
                      onChange={(e) => {
                        setGithubToken(e.target.value);
                        if (targetFeedback) setTargetFeedback(null);
                      }}
                      placeholder="粘贴 github_pat_... 令牌"
                      autoComplete="off"
                      spellCheck={false}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          void handleSaveTargetDirect();
                        }
                      }}
                      className="min-w-0 flex-1 bg-transparent border-0 outline-none font-mono-num text-xs text-neutral-900 placeholder:text-neutral-400"
                    />
                    <button
                      type="button"
                      onClick={() => setShowToken((v) => !v)}
                      className="shrink-0 px-2 py-1 rounded-lg text-[11px] font-medium text-neutral-500 hover:text-neutral-900 hover:bg-black/5 transition cursor-pointer"
                    >
                      {showToken ? '隐藏' : '显示'}
                    </button>
                  </div>
                </div>

                {targetFeedback && (
                  <div
                    id="target-save-feedback"
                    role="status"
                    className={`rounded-xl px-3 py-2 text-xs font-medium leading-relaxed ${
                      targetFeedback.type === 'success'
                        ? 'bg-emerald-500/12 text-emerald-800 ring-1 ring-emerald-600/20'
                        : 'bg-red-500/10 text-red-700 ring-1 ring-red-600/20'
                    }`}
                  >
                    {targetFeedback.text}
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-500">
                  <span>保存后约 30 秒自动重新构建上线（旧链接同步生效）</span>
                  {config.merchant.githubConfigEditUrl && (
                    <a
                      href={config.merchant.githubConfigEditUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 text-neutral-600 hover:text-neutral-900 underline underline-offset-2"
                    >
                      手动编辑 ↗
                    </a>
                  )}
                </div>
              </div>

              <GlassDialogFooter>
                <GlassDialogClose>关闭</GlassDialogClose>
                <GlassButton
                  id="save-target-btn"
                  material="tinted"
                  size="md"
                  disabled={!parsedTargetDraft.ok || !githubToken.trim() || targetSaving}
                  className="bg-emerald-600 text-white font-semibold"
                  onClick={handleSaveTargetDirect}
                >
                  {targetSaving ? '保存提交中…' : '直接保存并部署'}
                </GlassButton>
              </GlassDialogFooter>
            </>
          ) : (
            <>
              <div className="my-4 space-y-3">
                <div>
                  <label
                    htmlFor="custom-domain-input"
                    className="block text-xs font-semibold text-neutral-700 mb-1.5"
                  >
                    1. 买家端基准域名（生成的新链接将使用此前缀）
                  </label>
                  <GlassInput
                    id="custom-domain-input"
                    type="url"
                    value={domainDraft}
                    onValueChange={(val: string) => {
                      setDomainDraft(val);
                      if (domainError) setDomainError('');
                      if (domainFeedback) setDomainFeedback(null);
                    }}
                    placeholder="https://shenga.uk/"
                    clearLabel="清除域名"
                    aria-label="买家端基准域名"
                    autoComplete="off"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        if (githubToken.trim()) void handleSaveBaseUrlDirect();
                        else handleApplyDomain();
                      }
                    }}
                  />
                  {domainError && (
                    <p className="m-0 mt-1.5 text-xs text-red-600 font-medium">{domainError}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="domain-github-token-input"
                    className="block text-xs font-semibold text-neutral-700 mb-1.5"
                  >
                    2. GitHub 仓库令牌（仅「永久保存」需要，临时测试可留空）
                  </label>
                  <div className="flex items-center gap-1.5 rounded-2xl bg-white/90 ring-1 ring-black/10 px-3 h-10 focus-within:ring-2 focus-within:ring-emerald-600/35">
                    <input
                      id="domain-github-token-input"
                      type={showToken ? 'text' : 'password'}
                      value={githubToken}
                      onChange={(e) => {
                        setGithubToken(e.target.value);
                        if (domainFeedback) setDomainFeedback(null);
                      }}
                      placeholder="粘贴 github_pat_... 令牌（可选）"
                      autoComplete="off"
                      spellCheck={false}
                      className="min-w-0 flex-1 bg-transparent border-0 outline-none font-mono-num text-xs text-neutral-900 placeholder:text-neutral-400"
                    />
                    <button
                      type="button"
                      onClick={() => setShowToken((v) => !v)}
                      className="shrink-0 px-2 py-1 rounded-lg text-[11px] font-medium text-neutral-500 hover:text-neutral-900 hover:bg-black/5 transition cursor-pointer"
                    >
                      {showToken ? '隐藏' : '显示'}
                    </button>
                  </div>
                </div>

                {domainFeedback && (
                  <div
                    id="domain-save-feedback"
                    role="status"
                    className={`rounded-xl px-3 py-2 text-xs font-medium leading-relaxed ${
                      domainFeedback.type === 'success'
                        ? 'bg-emerald-500/12 text-emerald-800 ring-1 ring-emerald-600/20'
                        : 'bg-red-500/10 text-red-700 ring-1 ring-red-600/20'
                    }`}
                  >
                    {domainFeedback.text}
                  </div>
                )}

                {overrideBaseUrl && (
                  <div className="flex items-center justify-between text-[11px] text-neutral-500">
                    <span>当前为临时预览域名（刷新页面自动还原）</span>
                    <button
                      id="reset-domain-btn"
                      type="button"
                      onClick={handleResetDomain}
                      className="text-neutral-700 hover:text-neutral-950 underline underline-offset-2 cursor-pointer"
                    >
                      恢复默认域名
                    </button>
                  </div>
                )}
              </div>

              <GlassDialogFooter>
                <GlassButton
                  id="apply-domain-btn"
                  size="md"
                  disabled={domainSaving}
                  onClick={handleApplyDomain}
                >
                  临时应用
                </GlassButton>
                <GlassButton
                  id="save-domain-btn"
                  material="tinted"
                  size="md"
                  disabled={!domainDraft.trim() || !githubToken.trim() || domainSaving}
                  className="bg-emerald-600 text-white font-semibold"
                  onClick={handleSaveBaseUrlDirect}
                >
                  {domainSaving ? '保存提交中…' : '永久保存并部署'}
                </GlassButton>
              </GlassDialogFooter>
            </>
          )}
        </GlassDialogContent>
      </GlassDialog>

      <GlassToaster side="bottom" align="center" labels={{ less: '收起', clear: '清空' }} />
    </div>
  );
}
