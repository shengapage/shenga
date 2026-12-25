import { useEffect, useState } from 'react';

type ToastModule = typeof import('@/components/liquid-glass/glass-toast');

let modPromise: Promise<ToastModule> | null = null;
let loadedMod: ToastModule | null = null;
const mountListeners = new Set<() => void>();
let toasterMounted = false;
const mountedResolvers: Array<() => void> = [];

export function preloadGlassToast(): Promise<ToastModule> {
  if (!modPromise) {
    modPromise = import('@/components/liquid-glass/glass-toast').then((m) => {
      loadedMod = m;
      mountListeners.forEach((fn) => fn());
      return m;
    });
  }
  return modPromise;
}

function waitForToasterMount(): Promise<void> {
  if (toasterMounted) return Promise.resolve();
  return new Promise((resolve) => {
    mountedResolvers.push(resolve);
    // Fallback so toast call never hangs
    window.setTimeout(resolve, 180);
  });
}

export async function showGlassToast(kind: 'info' | 'success' | 'error', message: string) {
  const m = await preloadGlassToast();
  await waitForToasterMount();
  if (kind === 'success') m.toast.success(message);
  else if (kind === 'error') m.toast.error(message);
  else m.toast(message);
}

export interface DeferredToasterProps {
  side?: 'top' | 'bottom';
  align?: 'start' | 'center' | 'end';
  labels?: { less?: string; clear?: string };
}

export function DeferredToaster({ side = 'bottom', align = 'center', labels }: DeferredToasterProps) {
  const [mod, setMod] = useState<ToastModule | null>(() => loadedMod);

  useEffect(() => {
    const onLoad = () => {
      if (loadedMod) setMod(() => loadedMod);
    };
    mountListeners.add(onLoad);

    let idleId: number | null = null;
    let timerId: number | null = null;
    const trigger = () => {
      void preloadGlassToast();
    };
    if (!loadedMod) {
      if (typeof window !== 'undefined') {
        const w = window as Window & {
          requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        };
        if (w.requestIdleCallback) {
          idleId = w.requestIdleCallback(trigger, { timeout: 900 });
        } else {
          timerId = window.setTimeout(trigger, 500);
        }
      }
    }

    return () => {
      mountListeners.delete(onLoad);
      if (idleId !== null && 'cancelIdleCallback' in window) {
        (window as Window & { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(idleId);
      }
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    if (!mod) return;
    toasterMounted = true;
    while (mountedResolvers.length > 0) {
      mountedResolvers.shift()?.();
    }
  }, [mod]);

  if (!mod) return null;
  const { GlassToaster } = mod;
  return <GlassToaster side={side} align={align} labels={labels} />;
}
