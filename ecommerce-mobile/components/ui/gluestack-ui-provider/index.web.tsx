'use client';
import React, { useEffect, useLayoutEffect, useCallback } from 'react';
import { config } from './config';
import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { ToastProvider } from '@gluestack-ui/core/toast/creator';
import { setFlushStyles } from '@gluestack-ui/utils/nativewind-utils';
import { script } from './script';

export type ModeType = 'light' | 'dark' | 'system';

const variableStyleTagId = 'nativewind-style';

// Helper to create style tag
const createStyle = (styleTagId: string) => {
  const style = document.createElement('style');
  style.id = styleTagId;
  style.appendChild(document.createTextNode(''));
  return style;
};

// Safe hook for SSR
export const useSafeLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function GluestackUIProvider({
  mode = 'light',
  children,
}: {
  mode?: ModeType;
  children?: React.ReactNode;
}) {
  // Generate CSS variables
  let cssVariablesWithMode = '';
  Object.keys(config).forEach((configKey) => {
    cssVariablesWithMode +=
      configKey === 'dark' ? `\n.dark {\n` : `\n:root {\n;`
    const cssVariables = Object.keys(config[configKey as keyof typeof config]).reduce(
      (acc: string, curr: string) => {
        acc += `${curr}:${config[configKey as keyof typeof config][curr]}; `;
        return acc;
      },
      ''
    );
    cssVariablesWithMode +=` ${cssVariables}\n}`;
  });

  // Flush CSS variables for NativeWind
  setFlushStyles(cssVariablesWithMode);

  // Handle system dark mode changes
  const handleMediaQuery = useCallback((e: MediaQueryListEvent) => {
    script(e.matches ? 'dark' : 'light');
  }, []);

  // Apply class for light/dark mode
  useSafeLayoutEffect(() => {
    if (mode === 'system') return;
    const documentElement = document.documentElement;
    if (documentElement) {
      documentElement.classList.add(mode);
      documentElement.classList.remove(mode === 'light' ? 'dark' : 'light');
    }
  }, [mode]);

  // Apply system preference listener
  useSafeLayoutEffect(() => {
    if (mode !== 'system') return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const listener = (e: MediaQueryListEvent) => handleMediaQuery(e);
    media.addEventListener('change', listener);

    // Apply initial system mode
    handleMediaQuery(media as unknown as MediaQueryListEvent);

    return () => media.removeEventListener('change', listener);
  }, [handleMediaQuery, mode]);

  // Inject CSS variables
  useSafeLayoutEffect(() => {
    const head = document.head;
    let style = head.querySelector<HTMLStyleElement>(`#${variableStyleTagId}`);
    if (!style) {
      style = createStyle(variableStyleTagId);
      style.innerHTML = cssVariablesWithMode;
      head.appendChild(style);
    }
  }, []);

  return (
    <>
      <script
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: `(${script.toString()})('${mode}')`,
        }}
      />
      <OverlayProvider>
        <ToastProvider>{children}</ToastProvider>
      </OverlayProvider>
    </>
  );
}