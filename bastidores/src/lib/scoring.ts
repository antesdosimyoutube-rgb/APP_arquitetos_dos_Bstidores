import type { ModelKey } from "../data/models";
import type { BlockKey } from "../data/questions";

export type Answers = Record<number, ModelKey>;

export interface BlockResult {
  block: BlockKey;
  dominant: ModelKey;
  counts: Record<ModelKey, number>;
}

export interface Results {
  name: string;
  blockResults: BlockResult[];
  overallDominant: ModelKey;
  overallSecondary: ModelKey | null;
  answers: Answers;
}

import { QUESTIONS, BLOCKS } from "../data/questions";

export function computeResults(name: string, answers: Answers): Results {
  const blockResults: BlockResult[] = [];

  for (const block of BLOCKS) {
    const blockQuestions = QUESTIONS.filter(q => q.block === block.key);
    const counts: Record<string, number> = {};

    for (const q of blockQuestions) {
      const chosen = answers[q.id];
      if (chosen) {
        counts[chosen] = (counts[chosen] || 0) + 1;
      }
    }

    const dominant = (Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "reacao") as ModelKey;

    blockResults.push({
      block: block.key,
      dominant,
      counts: counts as Record<ModelKey, number>
    });
  }

  // Leitura unlock rule: Leitura only shows if user has ≥4 areas at Exploração or above
  const EXPLORACAO_OR_ABOVE: ModelKey[] = ["exploracao", "construcao", "leitura"];
  const areasAtExploracaoOrAbove = blockResults.filter(br =>
    EXPLORACAO_OR_ABOVE.includes(br.dominant)
  ).length;

  if (areasAtExploracaoOrAbove < 4) {
    for (const br of blockResults) {
      if (br.dominant === "leitura") {
        br.dominant = "exploracao";
      }
    }
  }

  // Calculate overallDominant from the FINAL block results (after Leitura rule).
  // Never use raw answer counts — they can surface blocked models.
  const dominantInBlocks: Record<string, number> = {};
  for (const br of blockResults) {
    dominantInBlocks[br.dominant] = (dominantInBlocks[br.dominant] || 0) + 1;
  }

  const sortedBlocks = Object.entries(dominantInBlocks).sort((a, b) => b[1] - a[1]);
  const overallDominant = (sortedBlocks[0]?.[0] || "reacao") as ModelKey;

  let overallSecondary: ModelKey | null = null;
  const dominantCount = sortedBlocks[0]?.[1] || 0;
  const secondEntry = sortedBlocks[1];

  if (
    secondEntry &&
    secondEntry[1] >= 2 &&
    secondEntry[1] >= dominantCount * 0.7
  ) {
    overallSecondary = secondEntry[0] as ModelKey;
  }

  return {
    name,
    blockResults,
    overallDominant,
    overallSecondary,
    answers
  };
}

export function generateInterpretacao(results: Results): string {
  const { overallDominant, overallSecondary, blockResults } = results;

  const dominantAreas = blockResults
    .filter(br => br.dominant === overallDominant)
    .map(br => br.block);

  const areaNames: Record<BlockKey, string> = {
    pessoas: "relacionamentos",
    emocoes: "emoções",
    dinheiro: "dinheiro",
    visao: "forma de enxergar situações",
    problemas: "problemas",
    futuro: "decisões sobre o futuro"
  };

  const modelPhrases: Record<ModelKey, string> = {
    reacao: "resposta rápida e movimento imediato diante do que aparece",
    defesa: "proteção do que considera importante e cautela diante do novo",
    aprovacao: "conexão com as pessoas e atenção ao que os outros sentem",
    controle: "organização, previsibilidade e redução de incertezas",
    exploracao: "curiosidade e abertura para caminhos diferentes",
    construcao: "transformar intenção em ação e focar no que pode ser construído",
    leitura: "observar antes de concluir e prestar atenção no que está por trás"
  };

  const areaList = dominantAreas.map(a => areaNames[a]).join(", ");
  const phrase = modelPhrases[overallDominant];

  let text = `Em diferentes momentos desta leitura aparecem formas de operação ligadas a ${phrase}.`;

  if (areaList) {
    text += ` Isso apareceu com mais frequência em ${areaList}.`;
  }

  if (overallSecondary) {
    const secPhrase = modelPhrases[overallSecondary];
    text += `\n\nTambém aparecem, em alguns momentos, formas ligadas a ${secPhrase}.`;
  }

  text += `\n\nIsso não define quem você é.\n\nApenas mostra alguns dos modelos que parecem estar mais presentes neste momento.`;

  return text;
}

export function getAreaDetail(block: BlockKey, dominant: ModelKey): string {
  const details: Record<BlockKey, Record<ModelKey, string>> = {
    pessoas: {
      reacao: "Nas relações, você tende a se posicionar rapidamente quando algo acontece.",
      defesa: "Nas relações, você costuma proteger seu espaço e observar antes de se abrir.",
      aprovacao: "Nas relações, a conexão e a harmonia com as pessoas importam muito para você.",
      controle: "Nas relações, você prefere situações claras e previsíveis.",
      exploracao: "Nas relações, você gosta de entender as pessoas com curiosidade.",
      construcao: "Nas relações, você tende a focar no que pode ser feito a partir de cada situação.",
      leitura: "Nas relações, você costuma observar mais antes de tirar conclusões sobre as pessoas."
    },
    emocoes: {
      reacao: "Nas emoções, você tende a expressar o que sente de forma direta e imediata.",
      defesa: "Nas emoções, você costuma se proteger antes de deixar o que sente aparecer.",
      aprovacao: "Nas emoções, o reconhecimento e a conexão têm um peso importante.",
      controle: "Nas emoções, você prefere organizar o que sente antes de agir.",
      exploracao: "Nas emoções, você costuma querer entender de onde elas vêm.",
      construcao: "Nas emoções, você tende a focar no que pode fazer a partir do que sente.",
      leitura: "Nas emoções, você costuma ficar atento ao que está sentindo antes de reagir."
    },
    dinheiro: {
      reacao: "Com dinheiro, você tende a agir rapidamente quando algo aparece.",
      defesa: "Com dinheiro, a segurança e a reserva têm um peso grande nas suas decisões.",
      aprovacao: "Com dinheiro, as relações com as pessoas influenciam bastante suas escolhas.",
      controle: "Com dinheiro, você prefere planejamento e previsibilidade.",
      exploracao: "Com dinheiro, você costuma pesquisar e explorar opções antes de decidir.",
      construcao: "Com dinheiro, você tende a pensar no que cada decisão pode construir no longo prazo.",
      leitura: "Com dinheiro, você costuma analisar o contexto antes de agir."
    },
    visao: {
      reacao: "Na forma de enxergar situações, você costuma chegar a conclusões rapidamente.",
      defesa: "Na forma de enxergar situações, você tende a manter sua visão até ter razões claras para mudar.",
      aprovacao: "Na forma de enxergar situações, a opinião das pessoas ao redor tem peso para você.",
      controle: "Na forma de enxergar situações, você prefere clareza e consistência.",
      exploracao: "Na forma de enxergar situações, você costuma buscar mais de um ângulo antes de concluir.",
      construcao: "Na forma de enxergar situações, você foca no que pode ser feito a partir delas.",
      leitura: "Na forma de enxergar situações, você costuma ficar observando antes de chegar a uma conclusão."
    },
    problemas: {
      reacao: "Diante de problemas, você tende a agir antes de parar para analisar.",
      defesa: "Diante de problemas, você costuma se proteger e evitar o que pode piorar as coisas.",
      aprovacao: "Diante de problemas, as pessoas envolvidas têm um peso grande nas suas decisões.",
      controle: "Diante de problemas, você prefere organizar as opções antes de agir.",
      exploracao: "Diante de problemas, você costuma buscar caminhos diferentes.",
      construcao: "Diante de problemas, você foca no que pode ser feito para resolver ou melhorar.",
      leitura: "Diante de problemas, você costuma entender o que aconteceu antes de agir."
    },
    futuro: {
      reacao: "Pensando no futuro, você tende a agir quando sente que é certo, sem esperar.",
      defesa: "Pensando no futuro, a segurança e a preservação do que você tem têm bastante peso.",
      aprovacao: "Pensando no futuro, a opinião e a presença das pessoas próximas influenciam suas escolhas.",
      controle: "Pensando no futuro, você prefere planejamento e clareza sobre os próximos passos.",
      exploracao: "Pensando no futuro, a possibilidade de descobrir coisas novas te move.",
      construcao: "Pensando no futuro, você foca no que quer construir e como chegar lá.",
      leitura: "Pensando no futuro, você costuma observar os cenários antes de se comprometer com um caminho."
    }
  };

  return details[block]?.[dominant] || "";
}
