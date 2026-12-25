import { UserRole } from '../types';

export interface RoleTheme {
  role: UserRole;
  number: string;
  eyebrow: string;
  label: string;
  surfaceBg: string;
  accentBg: string;
  accentHex: string;
  chartPrimary: string;
  chartSecondary: string;
  pillClass: string;
  activeNavClass: string;
  activeBarBg: string;
  iconBgClass: string;
  focusClass: string;
  badgeClass: string;
}

const themes: Record<UserRole, RoleTheme> = {
  builder: {
    role: 'builder',
    number: '01',
    eyebrow: '01 / For Builders',
    label: 'Builder',
    surfaceBg: 'bg-[#dcecdf]',
    accentBg: 'bg-[#95c96a]',
    accentHex: '#95c96a',
    chartPrimary: '#4d8b31',
    chartSecondary: '#95c96a',
    pillClass: 'bg-[#dcecdf] text-[#1f4d28] border-[#b8d8be]',
    activeNavClass: 'bg-[#dcecdf]/80 text-gray-950 dark:bg-[#95c96a]/15 dark:text-[#b7e494]',
    activeBarBg: 'bg-[#4d8b31]',
    iconBgClass: 'bg-[#dcecdf] text-[#1f4d28] dark:bg-[#95c96a]/20 dark:text-[#b7e494]',
    focusClass: 'focus:ring-[#4d8b31]/25 focus:border-[#4d8b31]',
    badgeClass: 'bg-[#4d8b31]',
  },
  broker: {
    role: 'broker',
    number: '02',
    eyebrow: '02 / For Brokers',
    label: 'Broker',
    surfaceBg: 'bg-[#e1e7f6]',
    accentBg: 'bg-[#9aaedc]',
    accentHex: '#9aaedc',
    chartPrimary: '#4f6cb8',
    chartSecondary: '#9aaedc',
    pillClass: 'bg-[#e1e7f6] text-[#263c73] border-[#c2cde9]',
    activeNavClass: 'bg-[#e1e7f6]/85 text-gray-950 dark:bg-[#9aaedc]/15 dark:text-[#bac8eb]',
    activeBarBg: 'bg-[#4f6cb8]',
    iconBgClass: 'bg-[#e1e7f6] text-[#263c73] dark:bg-[#9aaedc]/20 dark:text-[#bac8eb]',
    focusClass: 'focus:ring-[#4f6cb8]/25 focus:border-[#4f6cb8]',
    badgeClass: 'bg-[#4f6cb8]',
  },
  investor: {
    role: 'investor',
    number: '03',
    eyebrow: '03 / For Investors',
    label: 'Investor',
    surfaceBg: 'bg-[#efe2d5]',
    accentBg: 'bg-[#d8a46f]',
    accentHex: '#d8a46f',
    chartPrimary: '#b04f2f',
    chartSecondary: '#d8a46f',
    pillClass: 'bg-[#efe2d5] text-[#6d3c16] border-[#dec5ad]',
    activeNavClass: 'bg-[#efe2d5]/90 text-gray-950 dark:bg-[#d8a46f]/15 dark:text-[#ebc096]',
    activeBarBg: 'bg-[#b04f2f]',
    iconBgClass: 'bg-[#efe2d5] text-[#6d3c16] dark:bg-[#d8a46f]/20 dark:text-[#ebc096]',
    focusClass: 'focus:ring-[#b04f2f]/25 focus:border-[#b04f2f]',
    badgeClass: 'bg-[#b04f2f]',
  },
};

export const getRoleTheme = (role?: UserRole): RoleTheme => themes[role || 'broker'];
