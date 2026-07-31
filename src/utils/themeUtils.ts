export type ThemeColor = 'green' | 'red' | 'pink' | 'brown';

export const THEME_STYLES: Record<ThemeColor, {
  border: string;
  badge: string;
  icon: string;
  titleHover: string;
  shadow: string;
  accentBar: string;
  bgGradient: string;
  pillBg: string;
}> = {
  green: {
    border: 'border-emerald-500/50 hover:border-emerald-400',
    badge: 'bg-emerald-950/90 text-emerald-400 border-emerald-700/60',
    icon: 'text-emerald-400',
    titleHover: 'group-hover:text-emerald-400',
    shadow: 'hover:shadow-xl hover:shadow-emerald-500/20',
    accentBar: 'bg-emerald-500',
    bgGradient: 'bg-gradient-to-b from-emerald-950/30 to-slate-900',
    pillBg: 'bg-emerald-500/20 text-emerald-300'
  },
  red: {
    border: 'border-red-500/50 hover:border-red-400',
    badge: 'bg-red-950/90 text-red-400 border-red-700/60',
    icon: 'text-red-400',
    titleHover: 'group-hover:text-red-400',
    shadow: 'hover:shadow-xl hover:shadow-red-500/20',
    accentBar: 'bg-red-500',
    bgGradient: 'bg-gradient-to-b from-red-950/30 to-slate-900',
    pillBg: 'bg-red-500/20 text-red-300'
  },
  pink: {
    border: 'border-pink-500/50 hover:border-pink-400',
    badge: 'bg-pink-950/90 text-pink-400 border-pink-700/60',
    icon: 'text-pink-400',
    titleHover: 'group-hover:text-pink-400',
    shadow: 'hover:shadow-xl hover:shadow-pink-500/20',
    accentBar: 'bg-pink-500',
    bgGradient: 'bg-gradient-to-b from-pink-950/30 to-slate-900',
    pillBg: 'bg-pink-500/20 text-pink-300'
  },
  brown: {
    border: 'border-amber-700/60 hover:border-amber-500',
    badge: 'bg-amber-950/90 text-amber-400 border-amber-700/60',
    icon: 'text-amber-400',
    titleHover: 'group-hover:text-amber-400',
    shadow: 'hover:shadow-xl hover:shadow-amber-500/20',
    accentBar: 'bg-amber-600',
    bgGradient: 'bg-gradient-to-b from-amber-950/30 to-slate-900',
    pillBg: 'bg-amber-600/20 text-amber-300'
  }
};
