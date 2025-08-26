"use client";

import Lottie, { type LottieRefCurrentProps } from "lottie-react";
import { useRef } from "react";

export function LottiePlayer({
  animationData,
  loop = true,
  className,
}: {
  animationData: object;
  loop?: boolean;
  className?: string;
}) {
  const ref = useRef<LottieRefCurrentProps>(null);
  return (
    <Lottie lottieRef={ref} animationData={animationData} loop={loop} className={className} />
  );
}
