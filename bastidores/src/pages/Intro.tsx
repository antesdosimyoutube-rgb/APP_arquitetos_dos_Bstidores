import { useState, useEffect } from "react";

interface IntroProps {
  name: string;
  onContinue: () => void;
}

const LINES = [
  "A seguir, 40 situações reais.",
  "Nenhuma resposta certa.",
  "Nenhuma resposta errada.",
  "Apenas escolha o que você realmente faria."
];

export default function Intro({ name, onContinue }: IntroProps) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    LINES.forEach((_, i) => {
      timers.push(
        setTimeout(() => setVisibleLines(i + 1), 600 + i * 700)
      );
    });

    timers.push(
      setTimeout(() => setShowButton(true), 600 + LINES.length * 700 + 300)
    );

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-8 py-12"
      style={{ background: "#0A0A0A" }}
    >
      <div className="w-full max-w-sm flex flex-col items-center gap-10">

        {/* Greeting */}
        <div
          className="text-center"
          style={{
            opacity: visibleLines >= 1 ? 1 : 0,
            transform: visibleLines >= 1 ? "translateY(0)" : "translateY(8px)",
            transition: "opacity 0.5s ease, transform 0.5s ease"
          }}
        >
          <p className="text-xs tracking-[0.2em] uppercase mb-2" style={{ color: "#C8A35F", opacity: 0.5 }}>
            Tudo pronto
          </p>
          <p className="text-xl font-light" style={{ color: "#F5F5F5" }}>
            {name}
          </p>
        </div>

        <div
          style={{
            opacity: visibleLines >= 1 ? 1 : 0,
            transition: "opacity 0.6s ease 0.3s"
          }}
        >
          <div className="gold-line w-16" />
        </div>

        {/* Animated lines */}
        <div className="flex flex-col gap-4 text-center">
          {LINES.map((line, i) => (
            <p
              key={i}
              className="text-base font-light leading-relaxed"
              style={{
                color: i === LINES.length - 1 ? "#F5F5F5" : "#F5F5F5",
                opacity: visibleLines > i ? (i === LINES.length - 1 ? 0.85 : 0.45) : 0,
                transform: visibleLines > i ? "translateY(0)" : "translateY(6px)",
                transition: "opacity 0.5s ease, transform 0.5s ease"
              }}
            >
              {line}
            </p>
          ))}
        </div>

        {/* Button */}
        <div
          style={{
            opacity: showButton ? 1 : 0,
            transform: showButton ? "translateY(0)" : "translateY(8px)",
            transition: "opacity 0.5s ease, transform 0.5s ease",
            width: "100%"
          }}
        >
          <button
            onClick={onContinue}
            className="w-full py-4 rounded-lg text-sm font-medium transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
            style={{
              background: "#C8A35F",
              color: "#0A0A0A",
              letterSpacing: "0.18em"
            }}
          >
            COMEÇAR
          </button>
        </div>

      </div>
    </div>
  );
}
