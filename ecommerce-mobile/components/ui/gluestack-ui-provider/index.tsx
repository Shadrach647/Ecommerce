import React, { useEffect, useState } from 'react';
import { View, ViewProps, Appearance, ColorSchemeName } from 'react-native';
import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { ToastProvider } from '@gluestack-ui/core/toast/creator';
import { config } from './config';

export type ModeType = 'light' | 'dark' | 'system';

export function GluestackUIProvider({
  mode = 'light',
  children,
  style,
}: {
  mode?: ModeType;
  children?: React.ReactNode;
  style?: ViewProps['style'];
}) {
  const [currentScheme, setCurrentScheme] = useState<'light' | 'dark'>(
    mode === 'dark'
      ? 'dark'
      : mode === 'light'
      ? 'light'
      : Appearance.getColorScheme() === 'dark'
      ? 'dark'
      : 'light'
  );

  // Listen for system changes
  useEffect(() => {
    if (mode !== 'system') return;

    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      if (colorScheme) setCurrentScheme(colorScheme as 'light' | 'dark');
    });

    return () => subscription.remove();
  }, [mode]);

  // Update when mode prop changes
  useEffect(() => {
    if (mode === 'system') return;
    setCurrentScheme(mode);
  }, [mode]);

  return (
    <View
      style={[
        config[currentScheme], // Use your theme config
        { flex: 1, height: '100%', width: '100%' },
        style,
      ]}
    >
      <OverlayProvider>
        <ToastProvider>{children}</ToastProvider>
      </OverlayProvider>
    </View>
  );
}