import type { ModelKey } from "./models";

export interface Answer {
  text: string;
  model: ModelKey;
}

export interface Question {
  id: number;
  block: BlockKey;
  text: string;
  answers: Answer[];
}

export type BlockKey = "pessoas" | "emocoes" | "dinheiro" | "visao" | "problemas" | "futuro";

export interface Block {
  key: BlockKey;
  label: string;
  emoji: string;
  questionCount: number;
  reflection: string;
}

export const BLOCKS: Block[] = [
  {
    key: "pessoas",
    label: "Pessoas",
    emoji: "👥",
    questionCount: 7,
    reflection: "Você já percebeu que a mesma situação pode gerar leituras completamente diferentes em pessoas diferentes?"
  },
  {
    key: "emocoes",
    label: "Emoções",
    emoji: "❤️",
    questionCount: 7,
    reflection: "O que costuma acontecer dentro de você quando algo foge do que você esperava?"
  },
  {
    key: "dinheiro",
    label: "Dinheiro",
    emoji: "💰",
    questionCount: 6,
    reflection: "Existe alguma forma de lidar com dinheiro que você reconhece como sua, mas nunca parou para nomear?"
  },
  {
    key: "visao",
    label: "Visão",
    emoji: "🧠",
    questionCount: 6,
    reflection: "Quando você descobre que entendeu algo diferente do que realmente aconteceu, o que costuma vir primeiro?"
  },
  {
    key: "problemas",
    label: "Problemas",
    emoji: "⚡",
    questionCount: 7,
    reflection: "Você costuma notar como age diante de um problema enquanto ele está acontecendo, ou só depois que passa?"
  },
  {
    key: "futuro",
    label: "Futuro",
    emoji: "🧭",
    questionCount: 7,
    reflection: ""
  }
];

export const QUESTIONS: Question[] = [
  // === BLOCO 1: PESSOAS (7) ===
  {
    id: 1,
    block: "pessoas",
    // Q1: A4 mudou de "Manda uma segunda mensagem mais direta" para "Liga para ele diretamente"
    // → diferencia de A1 (que também manda mensagem)
    text: "Você manda uma mensagem importante para um amigo e ele não responde em horas, mesmo tendo visto. O que você faz?",
    answers: [
      { text: "Manda outra mensagem perguntando se está tudo bem.", model: "aprovacao" },
      { text: "Fica de olho para ver se ele está respondendo outras pessoas.", model: "defesa" },
      { text: "Deixa para lá e espera ver o que acontece.", model: "controle" },
      { text: "Liga para ele diretamente.", model: "reacao" }
    ]
  },
  {
    id: 2,
    block: "pessoas",
    // Q2: Pergunta encurtada de 28 para 18 palavras
    text: "Um colega te interrompe no meio de uma fala sua no trabalho. O que passa pela sua cabeça?",
    answers: [
      { text: "Pensa em como vai retomar a palavra sem criar confusão.", model: "controle" },
      { text: "Sente uma irritação imediata e fica com vontade de rebater na hora.", model: "reacao" },
      { text: "Fica quieto e vai notando como esse colega age com as outras pessoas também.", model: "leitura" },
      { text: "Se pergunta se fez algo que fez ele não querer te ouvir.", model: "aprovacao" }
    ]
  },
  {
    id: 3,
    block: "pessoas",
    text: "No almoço de família, sua mãe comenta na frente de todos que você deveria ter feito escolhas diferentes na vida. O que você faz?",
    answers: [
      { text: "Responde na hora, deixando claro que discorda.", model: "reacao" },
      // A2: diferenciado de A4 — foco no peso emocional, não na análise
      { text: "Fica quieto, mas aquilo te pesa e não sai da sua cabeça.", model: "defesa" },
      { text: "Muda de assunto para não deixar a situação pesada.", model: "aprovacao" },
      // A4: "ruminando" → "tentando entender"
      { text: "Ouve, não reage, e fica tentando entender o que ela quis dizer com aquilo.", model: "leitura" }
    ]
  },
  {
    id: 4,
    block: "pessoas",
    text: "Uma amiga te pede um favor importante, mas você já está sobrecarregado. O que você faz?",
    answers: [
      { text: "Diz que está ocupado e sugere outra pessoa que possa ajudá-la.", model: "controle" },
      { text: "Aceita mesmo sem querer, com medo de decepcioná-la.", model: "aprovacao" },
      { text: "Pergunta mais sobre o que ela precisa antes de dar qualquer resposta.", model: "exploracao" },
      { text: "Fala diretamente que não pode no momento.", model: "reacao" }
    ]
  },
  {
    id: 5,
    block: "pessoas",
    text: "Seu chefe passa por você no corredor sem te cumprimentar, quando sempre costuma fazer isso. O que você pensa?",
    answers: [
      { text: "Fica se perguntando o que pode ter feito de errado.", model: "aprovacao" },
      // A2: menos obviamente "a resposta certa"
      { text: "Não dá muita importância. Provavelmente não tem nada a ver com você.", model: "controle" },
      { text: "Começa a prestar mais atenção no comportamento dele pelo resto do dia.", model: "leitura" },
      { text: "Sente aquela tensão de não saber o que está acontecendo.", model: "defesa" }
    ]
  },
  {
    id: 6,
    block: "pessoas",
    text: "Num grupo de WhatsApp, uma discussão começa a esquentar entre dois conhecidos seus. O que você faz?",
    answers: [
      { text: "Entra na conversa para tentar equilibrar os dois lados.", model: "aprovacao" },
      { text: "Lê tudo sem falar nada, só acompanhando como cada um está agindo.", model: "leitura" },
      { text: "Silencia o grupo por um tempo para não ser impactado.", model: "defesa" },
      { text: "Manda uma mensagem pedindo que a conversa pare ali.", model: "reacao" }
    ]
  },
  {
    id: 7,
    block: "pessoas",
    text: "Você percebe que um amigo está se afastando sem dar nenhuma explicação. O que você faz?",
    answers: [
      { text: "Fala diretamente com ele perguntando o que está acontecendo.", model: "reacao" },
      { text: "Espera ele tomar a iniciativa de se aproximar.", model: "defesa" },
      { text: "Fica repassando as últimas conversas tentando entender onde as coisas mudaram.", model: "leitura" },
      { text: "Faz algo para mostrar que ainda está por perto, sem pressionar.", model: "aprovacao" }
    ]
  },

  // === BLOCO 2: EMOÇÕES (7) ===
  {
    id: 8,
    block: "emocoes",
    text: "Você recebe uma notícia ruim de surpresa, no meio de um dia normal. Qual é a sua primeira reação?",
    answers: [
      { text: "Sente um impacto forte e precisa de um tempo sozinho para cair a ficha.", model: "defesa" },
      { text: "Já começa a pensar no que pode fazer para mudar a situação.", model: "construcao" },
      { text: "Expressa o que sente na hora, sem segurar.", model: "reacao" },
      // A4: mais analítico, menos parecido com A1
      { text: "Fica pensando no que essa notícia muda concretamente na sua vida.", model: "leitura" }
    ]
  },
  {
    id: 9,
    block: "emocoes",
    text: "Você está ansioso antes de uma apresentação importante. Como você lida com isso?",
    answers: [
      { text: "Revisa tudo de novo só para ter certeza de que está preparado.", model: "controle" },
      // A2: linguagem menos abstrata
      { text: "Fica se perguntando de onde vem esse nervosismo e o que está por trás dele.", model: "leitura" },
      { text: "Conversa com alguém próximo para se sentir mais tranquilo.", model: "aprovacao" },
      // A4: menos "conselho de coach", mais humano
      { text: "Sente o nervosismo, mas vai em frente assim mesmo.", model: "construcao" }
    ]
  },
  {
    id: 10,
    block: "emocoes",
    text: "Você acorda em um dia sem nenhum motivo aparente para se sentir mal. O que você faz com isso?",
    answers: [
      { text: "Ignora e segue o dia normalmente.", model: "reacao" },
      // A2: foco no estado emocional, não na investigação
      { text: "Fica em alerta, com a sensação de que algo não está certo.", model: "defesa" },
      // A3: comportamento mais observacional, menos ansioso
      { text: "Vai prestando atenção na sensação ao longo do dia para tentar entendê-la.", model: "leitura" },
      { text: "Organiza o dia de forma mais leve para não se sobrecarregar.", model: "controle" }
    ]
  },
  {
    id: 11,
    block: "emocoes",
    text: "Uma situação com seu irmão te deixa com raiva. Como você costuma agir quando esse sentimento aparece?",
    answers: [
      { text: "Fala o que pensa na hora, mesmo que com tom mais alto.", model: "reacao" },
      { text: "Se afasta para não agravar a situação.", model: "defesa" },
      // A3: "ruminando" → "repassando"
      { text: "Fica repassando o que aconteceu antes de dizer qualquer coisa.", model: "leitura" },
      { text: "Procura alguém de confiança para desabafar.", model: "aprovacao" }
    ]
  },
  {
    id: 12,
    block: "emocoes",
    text: "Você está com muitas coisas ao mesmo tempo e sente que está no limite. O que você faz?",
    answers: [
      { text: "Para tudo, anota o que precisa ser feito e define uma ordem.", model: "controle" },
      { text: "Continua empurrando, achando que vai passar.", model: "reacao" },
      { text: "Pede ajuda para alguma pessoa de confiança.", model: "aprovacao" },
      // A4: diferenciado de A1 — foco em execução, não em organização
      { text: "Escolhe uma coisa para focar primeiro e vai resolvendo por partes.", model: "construcao" }
    ]
  },
  {
    id: 13,
    block: "emocoes",
    text: "Você recebe um elogio inesperado do seu professor ou chefe, na frente de todos. Como você se sente?",
    answers: [
      { text: "Contente, mas com um leve desconforto por ser o centro das atenções.", model: "defesa" },
      { text: "Satisfeito e já pensando em como manter esse resultado.", model: "construcao" },
      { text: "Um calor por dentro, percebendo que o esforço foi reconhecido.", model: "aprovacao" },
      // A4: diferenciado de A2 — foco em encerrar o momento, não em construir
      { text: "Agradece e rapidamente prefere mudar de assunto.", model: "controle" }
    ]
  },
  {
    id: 14,
    block: "emocoes",
    text: "Você está em uma festa com pessoas que conhece, mas se sente sozinho mesmo assim. O que você faz com isso?",
    answers: [
      { text: "Se aproxima de alguém e tenta puxar uma conversa.", model: "aprovacao" },
      { text: "Fica olhando em volta, meio que acompanhando as interações sem entrar nelas.", model: "leitura" },
      { text: "Decide ir embora mais cedo.", model: "defesa" },
      // A4: diferenciado de A3 — curiosidade sobre a própria sensação, não fuga
      { text: "Fica curioso sobre por que está se sentindo assim mesmo rodeado de gente.", model: "exploracao" }
    ]
  },

  // === BLOCO 3: DINHEIRO (6) ===
  {
    id: 15,
    block: "dinheiro",
    text: "Uma despesa inesperada aparece no fim do mês e você não estava preparado. O que você faz?",
    answers: [
      { text: "Resolve na hora usando o que tiver disponível.", model: "reacao" },
      // A2: menos "conselho financeiro óbvio"
      { text: "Olha o que tem disponível e vê onde pode cortar para compensar.", model: "controle" },
      { text: "Pede ajuda a alguém de confiança.", model: "aprovacao" },
      { text: "Fica em alerta, preocupado com o que mais pode aparecer.", model: "defesa" }
    ]
  },
  {
    id: 16,
    block: "dinheiro",
    text: "Você recebe um dinheiro extra que não estava esperando. O que você faz com ele?",
    answers: [
      { text: "Guarda tudo para ter uma reserva de segurança.", model: "defesa" },
      // A2: menos abstrato, mais concreto
      { text: "Coloca em algo específico que já tem em mente.", model: "construcao" },
      { text: "Pesquisa as melhores opções antes de decidir.", model: "exploracao" },
      { text: "Paga algo que estava pendente e organiza o restante.", model: "controle" }
    ]
  },
  {
    id: 17,
    block: "dinheiro",
    text: "Um colega de trabalho te pede para emprestar dinheiro dizendo que vai devolver no mês seguinte. O que você faz?",
    answers: [
      { text: "Empresta sem pensar muito, por não querer deixá-lo na mão.", model: "aprovacao" },
      { text: "Pergunta mais sobre a situação antes de responder.", model: "exploracao" },
      // A3: removida a parte que revelava a motivação interna do modelo
      { text: "Diz que não tem como ajudar agora.", model: "defesa" },
      { text: "Fala diretamente o que pode ou não pode fazer.", model: "reacao" }
    ]
  },
  {
    id: 18,
    block: "dinheiro",
    // Q18: "retorno alto em pouco tempo" sinalizava golpe óbvio → neutralizado
    text: "Alguém te apresenta uma oportunidade de investimento que promete bons resultados. Como você reage?",
    answers: [
      { text: "Pesquisa bastante antes de considerar qualquer coisa.", model: "exploracao" },
      { text: "Desconfia e prefere não demonstrar interesse.", model: "defesa" },
      { text: "Pergunta a alguém de confiança o que acha.", model: "aprovacao" },
      { text: "Avalia se faz sentido para o seu momento e o que teria que abrir mão.", model: "construcao" }
    ]
  },
  {
    id: 19,
    block: "dinheiro",
    text: "Você vê algo que quer muito, mas o valor está além do que planejou gastar. O que acontece?",
    answers: [
      // A1: menos negativamente codificado
      { text: "Acaba comprando e decide lidar com o orçamento depois.", model: "reacao" },
      { text: "Não compra. Se não estava no planejamento, não é para agora.", model: "controle" },
      { text: "Pesquisa se consegue o mesmo por um preço menor.", model: "exploracao" },
      { text: "Começa a pensar em como pode chegar até esse valor com o tempo.", model: "construcao" }
    ]
  },
  {
    id: 20,
    block: "dinheiro",
    text: "A conta de energia chega mais alta do que o normal, e você não sabe por quê. O que você faz?",
    answers: [
      { text: "Começa a lembrar o que mudou na rotina do último mês para entender.", model: "leitura" },
      { text: "Paga e decide economizar mais nos próximos meses.", model: "controle" },
      // A3: "manifesta isso" → mais concreto e menos negativo
      { text: "Fica irritado e reclama da conta com alguém em casa.", model: "reacao" },
      { text: "Fica preocupado se vai ter mais surpresas assim daqui pra frente.", model: "defesa" }
    ]
  },

  // === BLOCO 4: VISÃO (6) ===
  {
    id: 21,
    block: "visao",
    text: "Você e seu namorado/namorada assistem ao mesmo filme e no final têm opiniões completamente opostas sobre o que aconteceu. O que você pensa?",
    answers: [
      { text: "Fica curioso para entender o que cada um viu de diferente.", model: "exploracao" },
      // A2: diferenciado de A1 — observação do comportamento, não curiosidade passiva
      { text: "Observa como cada um defende a própria versão do que viu.", model: "leitura" },
      { text: "Tenta mostrar que sua leitura faz mais sentido.", model: "reacao" },
      { text: "Fica um pouco desconfortável por não estarem alinhados.", model: "aprovacao" }
    ]
  },
  {
    id: 22,
    block: "visao",
    text: "Você descobre que uma situação que tinha entendido de um jeito era, na verdade, bem diferente do que você imaginou. Como você reage?",
    answers: [
      { text: "Assume rapidamente e age para corrigir o que puder.", model: "reacao" },
      { text: "Sente um incômodo e precisa de um tempo para aceitar.", model: "defesa" },
      { text: "Começa a pensar no que te fez entender diferente.", model: "leitura" },
      // A4: diferenciado de A1 — foco no que ainda é possível fazer, não na correção imediata
      { text: "Ajusta o entendimento e foca no que ainda dá para fazer.", model: "construcao" }
    ]
  },
  {
    id: 23,
    block: "visao",
    text: "Um vizinho, que sempre foi simpático, passa a ser frio com você sem nenhuma explicação. O que você conclui?",
    answers: [
      { text: "Que você deve ter feito algo sem perceber.", model: "aprovacao" },
      // A2: menos "resposta de terapeuta"
      { text: "Que pode estar acontecendo alguma coisa com ele que você não sabe.", model: "leitura" },
      { text: "Que é melhor manter distância para não criar confusão.", model: "defesa" },
      { text: "Que vai perguntar diretamente o que aconteceu.", model: "reacao" }
    ]
  },
  {
    id: 24,
    block: "visao",
    text: "Você lê uma notícia que contradiz algo que você sempre acreditou. Como você reage?",
    answers: [
      // A1: menos "obviamente correto" no contexto de fake news
      { text: "Procura outras fontes antes de mudar de ideia.", model: "exploracao" },
      { text: "Fica resistente e procura razões para questionar a notícia.", model: "defesa" },
      { text: "Para e fica pensando no que isso muda na sua forma de ver o assunto.", model: "leitura" },
      { text: "Compartilha com alguém para ouvir o que pensam.", model: "aprovacao" }
    ]
  },
  {
    id: 25,
    block: "visao",
    text: "Você faz um comentário e a outra pessoa entende de um jeito que não era o que você quis dizer. O que você sente?",
    answers: [
      { text: "Frustração e vontade de explicar logo o que quis dizer.", model: "reacao" },
      { text: "Preocupação com o que a pessoa está pensando de você agora.", model: "aprovacao" },
      { text: "Curiosidade sobre o que fez ela entender dessa forma.", model: "exploracao" },
      // A4: menos "manual de comunicação", mais humano
      { text: "Vontade de explicar melhor, mas prefere aguardar o momento.", model: "controle" }
    ]
  },
  {
    id: 26,
    block: "visao",
    text: "Você começa a notar que um familiar sempre reage da mesma forma em situações de pressão. O que você faz com isso?",
    answers: [
      { text: "Vai guardando isso na cabeça e prestando mais atenção nas próximas vezes.", model: "leitura" },
      { text: "Pensa em como se preparar para quando acontecer de novo.", model: "controle" },
      { text: "Conversa com outra pessoa para ver se ela também notou.", model: "aprovacao" },
      // A4: mais ativo — diferenciado de A1 que apenas observa
      { text: "Sente vontade de perguntar para ele o que acontece quando está sob pressão.", model: "exploracao" }
    ]
  },

  // === BLOCO 5: PROBLEMAS (7) ===
  {
    id: 27,
    block: "problemas",
    text: "O carro estraga no caminho para uma reunião importante. O que você faz?",
    answers: [
      { text: "Age imediatamente: chama um transporte, avisa quem precisa ser avisado.", model: "reacao" },
      { text: "Entra em contato com quem vai te aguardar e explica o que aconteceu.", model: "aprovacao" },
      // A3: diferenciado de A1 — calma e avaliação, não ação imediata
      { text: "Mantém a calma, mapeia as opções e decide o que faz mais sentido.", model: "controle" },
      { text: "Fica frustrado por um momento e depois foca no que ainda dá para fazer.", model: "construcao" }
    ]
  },
  {
    id: 28,
    block: "problemas",
    text: "Um projeto que você estava conduzindo no trabalho vai por água abaixo. O que você faz?",
    answers: [
      { text: "Fica pensando no que levou aquilo a dar errado antes de qualquer outra coisa.", model: "leitura" },
      { text: "Já começa a pensar no que pode ser refeito ou corrigido.", model: "construcao" },
      // A3: menos negativamente codificado
      { text: "Sente o peso da situação e precisa de um tempo para se recompor.", model: "defesa" },
      { text: "Conversa com a equipe para entender o que cada um viveu.", model: "aprovacao" }
    ]
  },
  {
    id: 29,
    block: "problemas",
    text: "Você e sua esposa/marido têm uma briga mais séria sobre algo que já aconteceu antes. O que você faz?",
    answers: [
      { text: "Tenta resolver na hora, mesmo que os ânimos estejam altos.", model: "reacao" },
      // A2: menos "conselho de terapeuta de casal"
      { text: "Prefere parar por agora e retomar quando estiver mais frio.", model: "controle" },
      { text: "Fica se perguntando por que esse mesmo assunto continua voltando.", model: "leitura" },
      { text: "Cede para não deixar a situação pior.", model: "aprovacao" }
    ]
  },
  {
    id: 30,
    block: "problemas",
    text: "Você fica doente justamente no dia de um compromisso muito importante. O que você faz?",
    answers: [
      // A1: menos negativamente enquadrado
      { text: "Vai mesmo assim, mesmo se sentindo mal.", model: "reacao" },
      // A2: menos "obviamente a resposta certa"
      { text: "Avisa que não vai conseguir ir e descansa.", model: "defesa" },
      { text: "Tenta resolver parte do compromisso de forma remota.", model: "construcao" },
      { text: "Reagenda e já se programa para não deixar acontecer de novo.", model: "controle" }
    ]
  },
  {
    id: 31,
    block: "problemas",
    text: "Dois amigos seus entram em conflito e pedem que você tome partido. O que você faz?",
    answers: [
      { text: "Diz claramente que não vai tomar partido de nenhum dos dois.", model: "reacao" },
      { text: "Ouve os dois lados separadamente antes de qualquer coisa.", model: "leitura" },
      { text: "Tenta ajudar os dois a chegarem a um acordo.", model: "construcao" },
      // A4: removida a parte que revelava a motivação do modelo
      { text: "Se afasta e deixa os dois resolverem entre si.", model: "defesa" }
    ]
  },
  {
    id: 32,
    block: "problemas",
    text: "Você comete um erro no trabalho que afeta outras pessoas. O que você faz?",
    answers: [
      // A1: diferenciado de A3 — ênfase nas pessoas afetadas, não na correção
      { text: "Assume o erro na hora e pede desculpa a quem foi afetado.", model: "reacao" },
      // A2: "remoendo" → linguagem mais simples
      { text: "Sente muito mal-estar e não consegue parar de pensar no que aconteceu.", model: "defesa" },
      { text: "Foca em reparar o que deu para reparar.", model: "construcao" },
      { text: "Conversa com quem foi afetado para entender o que mudou para eles.", model: "leitura" }
    ]
  },
  {
    id: 33,
    block: "problemas",
    text: "Algo que você planejou com cuidado simplesmente não funciona. O que passa pela sua cabeça?",
    answers: [
      { text: "Frustração imediata. Você se dedicou e não era para acontecer isso.", model: "reacao" },
      { text: "Já começa a pensar em como ajustar para a próxima tentativa.", model: "construcao" },
      // A3: "ruminando" → linguagem mais simples
      { text: "Fica tentando entender o que não funcionou como esperado.", model: "leitura" },
      { text: "Fica com receio de tentar de novo.", model: "defesa" }
    ]
  },

  // === BLOCO 6: FUTURO (7) ===
  {
    id: 34,
    block: "futuro",
    text: "Você começa a pensar em mudar de área profissional depois de anos na mesma. O que domina seus pensamentos?",
    answers: [
      // A1: menos negativamente enquadrado
      { text: "A preocupação de abrir mão do que você já tem.", model: "defesa" },
      { text: "A curiosidade pelo que pode descobrir em outro caminho.", model: "exploracao" },
      { text: "O que vai precisar fazer para isso acontecer na prática.", model: "construcao" },
      { text: "O que as pessoas próximas vão achar dessa decisão.", model: "aprovacao" }
    ]
  },
  {
    id: 35,
    block: "futuro",
    text: "A ideia de morar em outra cidade por uma boa oportunidade aparece de forma inesperada. O que você sente?",
    answers: [
      { text: "Uma mistura de empolgação com medo do desconhecido.", model: "exploracao" },
      { text: "A necessidade de avaliar bem antes de qualquer decisão.", model: "controle" },
      { text: "Resistência por conta de tudo que deixaria para trás.", model: "defesa" },
      // A4: menos "resposta ideal de coach de vida"
      { text: "Curiosidade sobre o que muda de verdade na sua vida se você aceitar.", model: "leitura" }
    ]
  },
  {
    id: 36,
    block: "futuro",
    text: "Alguém te pergunta como você se imagina daqui a cinco anos. Como você costuma responder?",
    answers: [
      { text: "Com uma visão clara do que quer construir até lá.", model: "construcao" },
      { text: "Com incerteza, porque muita coisa pode mudar.", model: "exploracao" },
      { text: "Com uma imagem de estabilidade e segurança.", model: "defesa" },
      // A4: diferenciado de A2 — foco em observar o que está acontecendo, não em incerteza
      { text: "Com atenção para o que está acontecendo agora e para onde isso aponta.", model: "leitura" }
    ]
  },
  {
    id: 37,
    block: "futuro",
    text: "Uma boa oportunidade aparece do nada, mas exige uma decisão rápida. O que você faz?",
    answers: [
      { text: "Decide na hora. Quando sente que é certo, age.", model: "reacao" },
      { text: "Pede um prazo mínimo para pensar antes de responder.", model: "controle" },
      { text: "Conversa com alguém de confiança antes de decidir.", model: "aprovacao" },
      { text: "Avalia rapidamente os prós e contras e age.", model: "construcao" }
    ]
  },
  {
    id: 38,
    block: "futuro",
    text: "Você precisa tomar uma decisão financeira que vai impactar os próximos anos da sua vida. Como você aborda isso?",
    answers: [
      // A1: diferenciado de A2 — comparação de opções, não planejamento interno
      { text: "Pesquisa bastante e compara informações antes de decidir qualquer coisa.", model: "exploracao" },
      // A2: ênfase em só agir quando se sentir seguro
      { text: "Monta um planejamento completo e só age quando se sente seguro.", model: "controle" },
      { text: "Conversa com quem já passou por algo parecido.", model: "aprovacao" },
      { text: "Foca no que essa decisão vai construir para o futuro.", model: "construcao" }
    ]
  },
  {
    id: 39,
    block: "futuro",
    text: "Você tem uma ideia que quer colocar em prática, mas ainda não começou. O que está te segurando?",
    answers: [
      { text: "O medo de que não funcione e você se arrependa.", model: "defesa" },
      { text: "A falta de um caminho claro de como executar.", model: "controle" },
      { text: "Ainda não explorou a ideia o suficiente para ter certeza.", model: "exploracao" },
      // A4: corrigida contradição com a premissa da pergunta
      { text: "Só o tempo necessário para organizar como vai executar.", model: "construcao" }
    ]
  },
  {
    id: 40,
    block: "futuro",
    // Questão: "quem você está se tornando" → linguagem mais concreta
    text: "Você percebe que um hábito antigo já não faz mais sentido para o que você busca hoje. O que você faz?",
    answers: [
      // A1: diferenciado de A2 — decisão imediata sem gradação
      { text: "Para com ele logo. Se não faz mais sentido, não tem por que continuar.", model: "reacao" },
      // A2: foco em substituição planejada
      { text: "Define o que vai substituir e começa a colocar em prática aos poucos.", model: "construcao" },
      { text: "Fica alguns dias prestando mais atenção antes de decidir.", model: "leitura" },
      { text: "Sente uma resistência porque esse hábito também te dá uma certa segurança.", model: "defesa" }
    ]
  }
];

export function getBlockQuestions(blockKey: BlockKey): Question[] {
  return QUESTIONS.filter(q => q.block === blockKey);
}

export function shuffleAnswers(answers: Answer[]): Answer[] {
  const shuffled = [...answers];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
