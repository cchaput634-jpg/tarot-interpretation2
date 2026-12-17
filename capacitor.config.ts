import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.grimoire.sorcierehermetique',
  appName: 'Grimoire Tarot II',
  webDir: 'dist',
  android: {
    backgroundColor: '#0E0C0B',
  },
  plugins: {
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#0E0C0B',
    },
  },
};

export default config;
