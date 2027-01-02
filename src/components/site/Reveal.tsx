import type { ReactNode } from "react";
import { useEffect } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/utils";
import { useReveal } from "@/hooks/use-reveal";

export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "span" | "header" | "figure";
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  useEffect(() => {
    const element = ref.current;
    if (!element || !visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(element, { clearProps: "all" });
      return;
    }
    const tween = gsap.fromTo(
      element,
      { autoAlpha: 0, y: 34, filter: "blur(8px)" },
      {
        autoAlpha: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1.05,
        delay: delay / 1000,
        ease: "power4.out",
        overwrite: "auto",
      },
    );
    return () => { tween.kill(); };
  }, [visible, delay, ref]);

  const Comp = Tag as "div";
  return (
    <Comp ref={ref} className={cn("reveal", visible && "is-visible", className)}>
      {children}
    </Comp>
  );
}
