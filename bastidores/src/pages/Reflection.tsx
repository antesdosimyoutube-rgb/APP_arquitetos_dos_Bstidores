interface ReflectionProps {
  blockIndex: number;
  reflection: string;
  nextBlockLabel: string;
  nextBlockEmoji: string;
  onContinue: () => void;
}

export default function Reflection({
  blockIndex,
  reflection,
  nextBlockLabel,
  nextBlockEmoji,
  onContinue
}: ReflectionProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 fade-in" style={{ background: "#0A0A0A" }}>
      <div className="w-full max-w-sm flex flex-col items-center gap-10">

        {/* Block counter */}
        <div className="flex items-center gap-2">
          {[0, 1, 2, 3, 4, 5].map(i => (
            <div
              key={i}
              className="rounded-full transition-all duration-500"
              style={{
                width: i <= blockIndex ? "20px" : "6px",
                height: "6px",
                background: i <= blockIndex ? "#C8A35F" : "rgba(200,163,95,0.2)"
              }}
            />
          ))}
        </div>

        {/* Reflection text */}
        <div className="text-center">
          <p className="text-xs tracking-[0.2em] uppercase mb-6" style={{ color: "#C8A35F", opacity: 0.5 }}>
            Uma observação
          </p>
          <p
            className="text-lg font-light leading-relaxed slide-up"
            style={{ color: "#F5F5F5", opacity: 0.85, lineHeight: "1.8" }}
          >
            {reflection}
          </p>
        </div>

        <div className="gold-line w-16" />

        {/* Next block preview */}
        <div className="text-center">
          <p className="text-xs mb-1" style={{ color: "#F5F5F5", opacity: 0.3 }}>
            A seguir
          </p>
          <p className="text-sm" style={{ color: "#C8A35F", opacity: 0.7 }}>
            {nextBlockEmoji} {nextBlockLabel}
          </p>
        </div>

        <button
          onClick={onContinue}
          className="w-full py-3 rounded-lg text-sm font-medium tracking-widest uppercase transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
          style={{
            background: "rgba(200,163,95,0.1)",
            border: "1px solid rgba(200,163,95,0.3)",
            color: "#C8A35F",
            letterSpacing: "0.12em"
          }}
        >
          Continuar
        </button>
      </div>
    </div>
  );
}
