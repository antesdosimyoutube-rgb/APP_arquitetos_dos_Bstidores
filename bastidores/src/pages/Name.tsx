import { useState } from "react";

interface NameProps {
  onContinue: (name: string) => void;
}

export default function Name({ onContinue }: NameProps) {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!name.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      onContinue(name.trim());
    }, 1800);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 fade-in" style={{ background: "#0A0A0A" }}>
      <div className="w-full max-w-sm flex flex-col items-center gap-10">

        {/* Top accent */}
        <div className="flex flex-col items-center gap-3">
          <div className="gold-line w-16" />
          <p className="text-xs tracking-[0.2em] uppercase" style={{ color: "#C8A35F", opacity: 0.6 }}>
            Antes de começar
          </p>
        </div>

        {!submitted ? (
          <>
            <div className="text-center">
              <h2 className="text-xl font-light leading-relaxed" style={{ color: "#F5F5F5" }}>
                Como podemos chamar você?
              </h2>
            </div>

            <div className="w-full flex flex-col gap-4">
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleSubmit()}
                placeholder="Seu nome..."
                autoFocus
                className="w-full bg-transparent py-3 px-0 text-base text-center outline-none focus:outline-none transition-all duration-300"
                style={{
                  borderBottom: "1px solid rgba(200,163,95,0.4)",
                  color: "#F5F5F5",
                  caretColor: "#C8A35F",
                  letterSpacing: "0.05em"
                }}
              />

              <button
                onClick={handleSubmit}
                disabled={!name.trim()}
                className="w-full py-3 rounded-lg text-sm font-medium tracking-widest uppercase transition-all duration-300 disabled:opacity-30 hover:opacity-90 active:scale-[0.98]"
                style={{
                  background: name.trim() ? "#C8A35F" : "rgba(200,163,95,0.2)",
                  color: "#0A0A0A",
                  letterSpacing: "0.15em"
                }}
              >
                Continuar
              </button>
            </div>

            <p className="text-xs text-center" style={{ color: "#F5F5F5", opacity: 0.3 }}>
              Apenas seu nome. Nada mais é solicitado.
            </p>
          </>
        ) : (
          <div className="text-center slide-up">
            <p className="text-xl font-light leading-relaxed" style={{ color: "#F5F5F5", opacity: 0.5 }}>
              Bem-vindo,
            </p>
            <h2 className="text-3xl font-light mt-1" style={{ color: "#C8A35F" }}>
              {name.trim()}.
            </h2>
            <p className="text-sm mt-6 leading-relaxed" style={{ color: "#F5F5F5", opacity: 0.4 }}>
              A leitura está prestes a começar.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
