import { useState } from "react";
import { MODELS, type ModelKey } from "../data/models";
import { BLOCKS, type BlockKey } from "../data/questions";
import { generateInterpretacao, getAreaDetail, type Results } from "../lib/scoring";

interface ResultsProps {
  results: Results;
  onReset: () => void;
}

const BLOCK_EMOJIS: Record<BlockKey, string> = {
  pessoas: "👥",
  emocoes: "❤️",
  dinheiro: "💰",
  visao: "🧠",
  problemas: "⚡",
  futuro: "🧭"
};

const BLOCK_LABELS: Record<BlockKey, string> = {
  pessoas: "Pessoas",
  emocoes: "Emoções",
  dinheiro: "Dinheiro",
  visao: "Visão",
  problemas: "Problemas",
  futuro: "Futuro"
};

export default function ResultsPage({ results, onReset }: ResultsProps) {
  const { name, blockResults, overallDominant, overallSecondary } = results;
  const interpretacao = generateInterpretacao(results);
  const [expandedBlock, setExpandedBlock] = useState<BlockKey | null>(null);
  const [copied, setCopied] = useState(false);

  const dominant = MODELS[overallDominant];
  const secondary = overallSecondary ? MODELS[overallSecondary] : null;

  const handleShare = async () => {
    // Always share the app's root URL — never results, params, or personal data
    const appUrl = window.location.origin + "/";
    const shareText = `Acabei de concluir uma experiência chamada Bastidores.\n\nEla apresenta alguns modelos que costumam aparecer por trás das nossas decisões, emoções, relacionamentos e escolhas do dia a dia.\n\nAchei interessante e lembrei de você.`;
    const clipboardText = `${shareText}\n\nFaça a experiência:\n\n${appUrl}`;

    if (navigator.share) {
      try {
        // Pass url explicitly so the browser never appends the current page URL automatically
        await navigator.share({
          title: "Bastidores — Arquitetura Humana",
          text: shareText,
          url: appUrl
        });
      } catch {}
    } else {
      try {
        await navigator.clipboard.writeText(clipboardText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } catch {}
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center px-5 py-10 fade-in" style={{ background: "#0A0A0A" }}>
      <div className="w-full max-w-md flex flex-col gap-10">

        {/* Header */}
        <div className="text-center">
          <p className="text-xs tracking-[0.2em] uppercase mb-4" style={{ color: "#C8A35F", opacity: 0.5 }}>
            Sua Leitura Está Concluída
          </p>
          <p className="text-base font-light leading-relaxed" style={{ color: "#F5F5F5", opacity: 0.8 }}>
            {name}, os resultados não definem quem você é.
          </p>
          <p className="text-sm mt-3 leading-relaxed" style={{ color: "#F5F5F5", opacity: 0.45 }}>
            Eles apenas mostram alguns dos modelos que parecem estar mais presentes na forma como você interpreta, decide e age neste momento.
          </p>
          <p className="text-sm mt-3 leading-relaxed" style={{ color: "#F5F5F5", opacity: 0.45 }}>
            Aquilo que pode ser percebido pode ser reorganizado.
          </p>
          <p className="text-sm mt-3" style={{ color: "#C8A35F", opacity: 0.7 }}>
            Bem-vindo aos Bastidores.
          </p>
        </div>

        {/* Mapa Oficial — GRANDE, elemento central */}
        <div className="flex flex-col items-center gap-3">
          <p className="text-xs tracking-[0.15em] uppercase" style={{ color: "#C8A35F", opacity: 0.35 }}>
            Mapa dos Modelos
          </p>
          <img
            src="/mapa-modelos.jpeg"
            alt="Mapa dos 7 Modelos Mentais"
            className="w-full rounded-2xl"
            style={{ display: "block", maxWidth: "100%" }}
          />
        </div>

        <div className="gold-line w-full" />

        {/* Resultado por área — com tap para detalhe */}
        <div>
          <p className="text-xs tracking-[0.15em] uppercase mb-1" style={{ color: "#C8A35F", opacity: 0.5 }}>
            Resultado por área
          </p>
          <p className="text-xs mb-4" style={{ color: "#F5F5F5", opacity: 0.25 }}>
            Toque em uma área para saber mais
          </p>
          <div className="flex flex-col gap-2">
            {blockResults.map(br => {
              const model = MODELS[br.dominant];
              const isOpen = expandedBlock === br.block;
              const detail = getAreaDetail(br.block, br.dominant);

              return (
                <div key={br.block}>
                  <button
                    onClick={() => setExpandedBlock(isOpen ? null : br.block)}
                    className="w-full text-left px-4 py-3 rounded-lg transition-all duration-200"
                    style={{
                      background: isOpen ? "rgba(200,163,95,0.07)" : "rgba(255,255,255,0.03)",
                      border: isOpen
                        ? `1px solid rgba(200,163,95,0.25)`
                        : "1px solid rgba(255,255,255,0.06)"
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm" style={{ color: "#F5F5F5", opacity: 0.7 }}>
                        {BLOCK_EMOJIS[br.block]} {BLOCK_LABELS[br.block]}
                      </span>
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{ background: model.color }}
                        />
                        <span className="text-sm font-medium" style={{ color: model.color }}>
                          {model.name}
                        </span>
                        <span
                          className="text-xs ml-1 transition-transform duration-200"
                          style={{
                            color: "#C8A35F",
                            opacity: 0.5,
                            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                            display: "inline-block"
                          }}
                        >
                          ↓
                        </span>
                      </div>
                    </div>

                    {isOpen && detail && (
                      <p
                        className="text-xs mt-3 leading-relaxed slide-up"
                        style={{ color: "#F5F5F5", opacity: 0.55 }}
                      >
                        {detail}
                      </p>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modelo predominante */}
        <div
          className="rounded-xl px-5 py-5"
          style={{
            background: "rgba(200,163,95,0.05)",
            border: "1px solid rgba(200,163,95,0.18)"
          }}
        >
          <p className="text-xs tracking-[0.15em] uppercase mb-3" style={{ color: "#C8A35F", opacity: 0.5 }}>
            Modelo predominante
          </p>
          <div className="flex items-center gap-3 mb-2">
            <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: dominant.color }} />
            <h2 className="text-2xl font-light" style={{ color: dominant.color }}>
              {dominant.name}
            </h2>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "#F5F5F5", opacity: 0.6 }}>
            {dominant.description}
          </p>

          {secondary && (
            <div className="mt-5 pt-5" style={{ borderTop: "1px solid rgba(200,163,95,0.1)" }}>
              <p className="text-xs tracking-[0.12em] uppercase mb-2" style={{ color: "#F5F5F5", opacity: 0.3 }}>
                Modelo secundário
              </p>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: secondary.color }} />
                <span className="text-base font-light" style={{ color: secondary.color }}>
                  {secondary.name}
                </span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "#F5F5F5", opacity: 0.45 }}>
                {secondary.description}
              </p>
            </div>
          )}
        </div>

        {/* Interpretação */}
        <div>
          <p className="text-xs tracking-[0.15em] uppercase mb-4" style={{ color: "#C8A35F", opacity: 0.5 }}>
            Interpretação
          </p>
          <div
            className="rounded-xl px-5 py-5"
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.06)"
            }}
          >
            {interpretacao.split("\n\n").map((para, i) => (
              <p
                key={i}
                className={`text-sm leading-relaxed ${i > 0 ? "mt-4" : ""}`}
                style={{
                  color: "#F5F5F5",
                  opacity: para.includes("não define") || para.includes("neste momento") ? 0.4 : 0.7
                }}
              >
                {para}
              </p>
            ))}
          </div>
        </div>

        <div className="gold-line w-full" />

        {/* 1º BOTÃO — CTA Principal */}
        <a
          href="https://beacons.ai/arquitetosdosbastidores"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-4 rounded-lg text-sm font-medium tracking-wide flex items-center justify-center gap-3 transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
          style={{
            background: "#C8A35F",
            color: "#0A0A0A",
            letterSpacing: "0.05em"
          }}
        >
          Explorar os 7 Modelos Mentais
        </a>

        {/* 2º BOTÃO — Compartilhar (verde WhatsApp) */}
        <button
          onClick={handleShare}
          className="w-full py-4 rounded-lg text-sm font-medium tracking-wide flex items-center justify-center gap-3 transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
          style={{
            background: "#25D366",
            color: "#0A0A0A",
            letterSpacing: "0.05em"
          }}
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="18" cy="5" r="3"/>
            <circle cx="6" cy="12" r="3"/>
            <circle cx="18" cy="19" r="3"/>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
          </svg>
          {copied ? "Link copiado!" : "Compartilhar Experiência"}
        </button>

        {/* Continue Explorando */}
        <div className="text-center">
          <p className="text-xs tracking-[0.15em] uppercase mb-3" style={{ color: "#C8A35F", opacity: 0.4 }}>
            Continue Explorando os Bastidores
          </p>
          <p className="text-sm leading-relaxed mb-6" style={{ color: "#F5F5F5", opacity: 0.4 }}>
            Esta experiência é apenas uma porta de entrada. Os Bastidores aparecem todos os dias nas conversas, decisões, emoções, relacionamentos, dinheiro e escolhas da vida real.
          </p>

          <div className="flex flex-col gap-3">
            {/* 3º — Instagram */}
            <a
              href="https://www.instagram.com/arquitetosdosbastidores"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 py-3 rounded-lg text-sm transition-all duration-300 hover:opacity-80"
              style={{
                background: "rgba(225,48,108,0.07)",
                border: "1px solid rgba(225,48,108,0.22)",
                color: "#F5F5F5"
              }}
            >
              <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="url(#ig-gradient)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <defs>
                  <linearGradient id="ig-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#f09433"/>
                    <stop offset="25%" stopColor="#e6683c"/>
                    <stop offset="50%" stopColor="#dc2743"/>
                    <stop offset="75%" stopColor="#cc2366"/>
                    <stop offset="100%" stopColor="#bc1888"/>
                  </linearGradient>
                </defs>
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="url(#ig-gradient)" stroke="none"/>
              </svg>
              Explorar no Instagram
            </a>

            {/* 4º — TikTok */}
            <a
              href="https://www.tiktok.com/@arquitetosdosbastidores"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 py-3 rounded-lg text-sm transition-all duration-300 hover:opacity-80"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "#F5F5F5"
              }}
            >
              <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.35 6.35 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.58a8.22 8.22 0 0 0 4.83 1.54V6.68a4.85 4.85 0 0 1-1.06-.01z"/>
              </svg>
              Explorar no TikTok
            </a>

            {/* 5º — YouTube */}
            <a
              href="https://youtube.com/@arquitetosdosbastidores"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 py-3 rounded-lg text-sm transition-all duration-300 hover:opacity-80"
              style={{
                background: "rgba(255,0,0,0.07)",
                border: "1px solid rgba(255,0,0,0.18)",
                color: "#F5F5F5"
              }}
            >
              <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="#FF0000">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              Explorar no YouTube
            </a>
          </div>
        </div>

        <div className="pb-6 text-center">
          <button
            onClick={onReset}
            className="text-xs underline transition-opacity hover:opacity-50"
            style={{ color: "#F5F5F5", opacity: 0.2 }}
          >
            Reiniciar experiência
          </button>
        </div>
      </div>
    </div>
  );
}
