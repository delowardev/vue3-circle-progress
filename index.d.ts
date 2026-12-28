import type { DefineComponent } from "vue";

export interface ShadowOptions {
  inset?: boolean;
  vertical?: number;
  horizontal?: number;
  blur?: number;
  opacity?: number;
  color?: string;
}

export interface CircleProgressProps {
  size?: number;
  borderWidth?: number;
  borderBgWidth?: number;
  fillColor?: string;
  emptyColor?: string;
  background?: string;
  className?: string;
  percent?: number;
  linecap?: string;
  transition?: number;
  isGradient?: boolean;
  gradient?: {
    angle?: number;
    startColor?: string;
    stopColor?: string;
  };
  isShadow?: boolean;
  shadow?: ShadowOptions;
  isBgShadow?: boolean;
  bgShadow?: ShadowOptions;
  viewport?: boolean;
  onViewport?: () => void;
  class?: string;
  showPercent?: boolean;
  unit?: string;
}

declare const CircleProgress: DefineComponent<CircleProgressProps>;
export default CircleProgress;
