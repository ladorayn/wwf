// constants/colors.ts
export const Colors = {
  greenDark: '#1e3a26',
  green: '#264B32',
  greenSecondary: '#3A6047',
  greenLight: '#54745E',
  greenBgLight: '#3F624A',
  greenSmooth: '#F1F4ED',
  teal: '#1ABC9C',
  aqua: '#A3E6CC',
  mint: '#D5F2E3',

  orange: '#F68000',
  orangeLight: '#FEA946',
  yellow: '#FFC108',

  grayLight: '#EEF1EB',
  grayDark: '#7F8C8D',
  gray: '#B5C2BA',

  whiteBg: '#f5f5f5',
  white: '#FFFFFF',
  black: '#232323',

  blue: '#2296F3',
  blueLight: '#F3F4F5',

  red: '#DD4737',

  opacity: '#FFFFFF33',
  transparent: 'transparent',
} as const;

export type ColorName = keyof typeof Colors;
