import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#14241f',
        muted: '#4a5d55',
        pine: { DEFAULT: '#1f5c4a', dark: '#143f33' },
        moss: '#4f8a6e',
        mist: '#f3f6f2',
        line: '#dbe4dc',
        amber: { DEFAULT: '#f2b766', ink: '#8a4b0f' },
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', '"Segoe UI"', '"PingFang TC"', '"Noto Sans TC"', '"Noto Sans CJK TC"', '"Microsoft JhengHei"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
