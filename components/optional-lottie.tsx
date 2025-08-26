"use client";

import { useEffect, useState } from "react";
import { LottiePlayer } from "@/components/lottie-player";

export function OptionalLottie({
  src = "/animations/hero.json",
  className,
  loop = true,
}: {
  src?: string;
  className?: string;
  loop?: boolean;
}) {
  const [data, setData] = useState<object | null>(null);

  useEffect(() => {
    let mounted = true;
    fetch(src)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (mounted) setData(json);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [src]);

  if (!data) return null;
  return <LottiePlayer animationData={data} loop={loop} className={className} />;
}
