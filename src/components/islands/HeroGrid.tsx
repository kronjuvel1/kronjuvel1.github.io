import { useEffect, useState } from "react";
import DotGrid from "../react-bits/DotGrid";
import { usePaletteColors } from "./usePaletteColor";

/** The hero's interactive dot field (React Bits DotGrid), tinted from the active palette. */
export default function HeroGrid() {
  const { base, active } = usePaletteColors({ base: "line-strong", active: "power" });
  const [reduce, setReduce] = useState(false);
  useEffect(() => setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  return (
    <DotGrid
      dotSize={3}
      gap={26}
      baseColor={base}
      activeColor={active}
      proximity={150}
      shockRadius={260}
      shockStrength={4}
      glow={0.4}
      fade={0.9}
      opacity={0.9}
      intro={!reduce}
      mouseInteraction={!reduce}
      clickShock={!reduce}
    />
  );
}
