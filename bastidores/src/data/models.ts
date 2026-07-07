export type ModelKey = "reacao" | "defesa" | "aprovacao" | "controle" | "exploracao" | "construcao" | "leitura";

export interface Model {
  key: ModelKey;
  name: string;
  color: string;
  emoji: string;
  description: string;
  keywords: string[];
}

export const MODELS: Record<ModelKey, Model> = {
  reacao: {
    key: "reacao",
    name: "Reação",
    color: "#E05252",
    emoji: "🔴",
    description: "Atualmente você tende a operar no Modelo Reação.\n\nIsso faz com que suas decisões aconteçam antes da reflexão. Você pode agir por impulso, reagir emocionalmente, entrar em conflitos desnecessários e se arrepender depois. Quanto mais tempo permanece nesse padrão, mais difícil se torna agir com intenção.",
    keywords: ["Rapidez", "Ação imediata", "Movimento"]
  },
  defesa: {
    key: "defesa",
    name: "Defesa",
    color: "#E07A30",
    emoji: "🟠",
    description: "Atualmente você tende a operar no Modelo Defesa.\n\nVocê tende a enxergar riscos antes das oportunidades. O medo de errar, a desconfiança e a necessidade constante de proteção podem impedir novas experiências e limitar seu crescimento.",
    keywords: ["Proteção", "Preservação", "Segurança"]
  },
  aprovacao: {
    key: "aprovacao",
    name: "Aprovação",
    color: "#D4C040",
    emoji: "🟡",
    description: "Atualmente você tende a operar no Modelo Aprovação.\n\nGrande parte das suas decisões pode estar sendo influenciada pela necessidade de aceitação. Isso dificulta estabelecer limites, dizer \"não\" e agir de acordo com aquilo que realmente faz sentido para você.",
    keywords: ["Conexão", "Pertencimento", "Reconhecimento"]
  },
  controle: {
    key: "controle",
    name: "Controle",
    color: "#52A86B",
    emoji: "🟢",
    description: "Atualmente você tende a operar no Modelo Controle.\n\nVocê sente necessidade de controlar situações, pessoas ou resultados. Quando algo sai do planejado, surge ansiedade, tensão e dificuldade para lidar com imprevistos.",
    keywords: ["Organização", "Previsibilidade", "Ordem"]
  },
  exploracao: {
    key: "exploracao",
    name: "Exploração",
    color: "#4A8FC7",
    emoji: "🔵",
    description: "Atualmente você tende a operar no Modelo Exploração.\n\nVocê busca novidades o tempo todo, muda facilmente de direção e começa mais coisas do que consegue concluir. A falta de foco pode impedir que seus projetos realmente avancem.",
    keywords: ["Curiosidade", "Descoberta", "Possibilidades"]
  },
  construcao: {
    key: "construcao",
    name: "Construção",
    color: "#5A7AC7",
    emoji: "🔷",
    description: "Atualmente você tende a operar no Modelo Construção.\n\nVocê sente necessidade de organizar tudo e fazer sempre da melhor forma. Isso pode gerar excesso de cobrança, perfeccionismo, dificuldade para finalizar projetos e sensação constante de que nunca está bom o suficiente.",
    keywords: ["Criação", "Execução", "Realização"]
  },
  leitura: {
    key: "leitura",
    name: "Leitura",
    color: "#9B6EC7",
    emoji: "🟣",
    description: "Atualmente você tende a operar no Modelo Leitura.\n\nVocê observa tanto as situações que acaba adiando decisões importantes. Pensar demais, analisar tudo e esperar o momento perfeito pode fazer você perder oportunidades e permanecer parado enquanto a vida continua acontecendo.",
    keywords: ["Observação", "Atenção", "Paciência"]
  }
};

export const MODEL_LIST: Model[] = Object.values(MODELS);
