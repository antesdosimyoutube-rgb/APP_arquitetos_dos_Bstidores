interface HomeProps {
  onStart: () => void;
}

export default function Home({ onStart }: HomeProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 fade-in" style={{ background: "#000000" }}>
      <div className="w-full max-w-sm flex flex-col items-center gap-8">

        <img
          src="/logo-arquitetos.jpeg"
          alt="Arquitetos dos Bastidores"
          className="w-64 h-64 object-contain"
          style={{ background: "#000000" }}
        />

        <div className="text-center">
          <h1 className="text-2xl font-light tracking-wide" style={{ color: "#F5F5F5" }}>
            Painel da Arquitetura Humana
          </h1>
        </div>

        <div className="gold-line w-16" />

        <p className="text-sm text-center leading-relaxed px-2" style={{ color: "#F5F5F5", opacity: 0.6 }}>
          Uma experiência para observar os Bastidores da forma como você interpreta, decide e age.
        </p>

        <button
          onClick={onStart}
          className="w-full py-4 rounded-lg text-sm font-medium transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
          style={{
            background: "#C8A35F",
            color: "#0A0A0A",
            letterSpacing: "0.18em"
          }}
        >
          INICIAR LEITURA
        </button>
      </div>
    </div>
  );
}
