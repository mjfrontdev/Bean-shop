import { useEffect } from 'react';
import { useThemeStore } from '../store/useThemeStore';

export function useThemeEffect() {
  const dark = useThemeStore((s) => s.dark);
  useEffect(() => {
    if (dark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [dark]);
}
