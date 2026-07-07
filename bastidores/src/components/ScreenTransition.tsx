import { useEffect, useRef, useState, type ReactNode } from "react";

interface ScreenTransitionProps {
  screenKey: string;
  children: ReactNode;
}

export default function ScreenTransition({ screenKey, children }: ScreenTransitionProps) {
  const [visible, setVisible] = useState(true);
  const prevKeyRef = useRef(screenKey);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (screenKey === prevKeyRef.current) return;
    prevKeyRef.current = screenKey;

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setVisible(false);

    timeoutRef.current = setTimeout(() => {
      setVisible(true);
    }, 260);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [screenKey]);

  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(10px)",
        transition: "opacity 0.26s ease, transform 0.26s ease",
        minHeight: "100dvh"
      }}
    >
      {children}
    </div>
  );
}
