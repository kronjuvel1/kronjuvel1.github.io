import { useEffect, useState } from "react";

const read = (name: string, fallback: string) => {
  if (typeof window === "undefined") return fallback;
  const v = getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim();
  return v || fallback;
};

/**
 * The current value of palette colors (--color-*), kept in sync with the header's Palette menu
 * and the device's light/dark setting. Canvas and WebGL components need real hex values, not var().
 */
export function usePaletteColors<K extends string>(names: Record<K, string>): Record<K, string> {
  const [colors, setColors] = useState(names);
  useEffect(() => {
    const update = () =>
      setColors(Object.fromEntries(Object.entries(names).map(([k, n]) => [k, read(n as string, (names as Record<string, string>)[k])])) as Record<K, string>);
    update();
    window.addEventListener("palettechange", update);
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    mq.addEventListener("change", update);
    return () => {
      window.removeEventListener("palettechange", update);
      mq.removeEventListener("change", update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return colors;
}
