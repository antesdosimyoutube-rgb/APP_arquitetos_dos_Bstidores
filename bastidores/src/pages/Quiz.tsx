import { useEffect, useRef, useState } from "react";
import type { ModelKey } from "../data/models";
import { QUESTIONS, BLOCKS, shuffleAnswers, type Answer } from "../data/questions";

interface QuizProps {
  name: string;
  blockIndex: number;
  questionIndexInBlock: number;
  answers: Record<number, ModelKey>;
  shuffledAnswers: Record<number, Answer[]>;
  onAnswer: (questionId: number, model: ModelKey) => void;
  onNextQuestion: () => void;
  onBlockComplete: () => void;
  onAllComplete: () => void;
  onShuffleInit: (questionId: number, answers: Answer[]) => void;
}

export default function Quiz({
  blockIndex,
  questionIndexInBlock,
  answers,
  shuffledAnswers,
  onAnswer,
  onNextQuestion,
  onBlockComplete,
  onAllComplete,
  onShuffleInit
}: QuizProps) {
  const block = BLOCKS[blockIndex];
  const blockQuestions = QUESTIONS.filter(q => q.block === block.key);
  const question = blockQuestions[questionIndexInBlock];

  const [selected, setSelected] = useState<ModelKey | null>(null);
  const [animating, setAnimating] = useState(false);
  const [questionVisible, setQuestionVisible] = useState(true);
  const prevQuestionId = useRef<number | undefined>(undefined);

  // Initialize shuffled answers for this question
  useEffect(() => {
    if (question && !shuffledAnswers[question.id]) {
      onShuffleInit(question.id, shuffleAnswers(question.answers));
    }
  }, [question?.id]);

  // Animate question transitions
  useEffect(() => {
    if (prevQuestionId.current !== undefined && prevQuestionId.current !== question?.id) {
      setQuestionVisible(false);
      const t = setTimeout(() => {
        setSelected(null);
        setAnimating(false);
        setQuestionVisible(true);
      }, 200);
      return () => clearTimeout(t);
    }
    prevQuestionId.current = question?.id;
    return undefined;
  }, [question?.id]);

  if (!question) return null;

  const displayAnswers = shuffledAnswers[question.id] || question.answers;

  const totalQuestions = 40;
  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round((answeredCount / totalQuestions) * 100);

  const handleSelect = (model: ModelKey) => {
    if (selected || animating) return;
    setSelected(model);
    onAnswer(question.id, model);
    setAnimating(true);

    setTimeout(() => {
      const isLastInBlock = questionIndexInBlock >= blockQuestions.length - 1;
      const isLastBlock = blockIndex >= BLOCKS.length - 1;

      if (isLastInBlock && isLastBlock) {
        onAllComplete();
      } else if (isLastInBlock) {
        onBlockComplete();
      } else {
        onNextQuestion();
      }
    }, 500);
  };

  return (
    <div className="min-h-screen flex flex-col px-5 py-8" style={{ background: "#0A0A0A" }}>

      {/* Progress — always visible, no animation */}
      <div className="flex flex-col gap-2 mb-8">
        <div className="flex justify-between items-center">
          <span className="text-xs" style={{ color: "#C8A35F", opacity: 0.8 }}>
            {block.emoji} {block.label}
          </span>
          <span className="text-xs" style={{ color: "#F5F5F5", opacity: 0.35 }}>
            {answeredCount + 1} de {totalQuestions}
          </span>
        </div>
        <div className="w-full rounded-full overflow-hidden" style={{ height: "2px", background: "rgba(200,163,95,0.1)" }}>
          <div
            className="h-full"
            style={{
              width: `${progressPct}%`,
              background: "linear-gradient(90deg, #a07a3a, #C8A35F)",
              transition: "width 0.6s ease"
            }}
          />
        </div>
        <div className="flex gap-1">
          {blockQuestions.map((_, i) => (
            <div
              key={i}
              className="flex-1 rounded-full"
              style={{
                height: "3px",
                background: i < questionIndexInBlock
                  ? "#C8A35F"
                  : i === questionIndexInBlock
                  ? "rgba(200,163,95,0.5)"
                  : "rgba(200,163,95,0.12)",
                transition: "background 0.4s ease"
              }}
            />
          ))}
        </div>
      </div>

      {/* Question + Answers — animated per question */}
      <div
        className="flex-1 flex flex-col"
        style={{
          opacity: questionVisible ? 1 : 0,
          transform: questionVisible ? "translateY(0)" : "translateY(10px)",
          transition: "opacity 0.2s ease, transform 0.2s ease"
        }}
      >
        <div className="mb-8">
          <p className="text-xs tracking-[0.15em] uppercase mb-4" style={{ color: "#C8A35F", opacity: 0.5 }}>
            Pergunta {questionIndexInBlock + 1} · {block.label}
          </p>
          <h2
            className="text-lg font-light leading-relaxed"
            style={{ color: "#F5F5F5", lineHeight: "1.7" }}
          >
            {question.text}
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {displayAnswers.map((answer, i) => {
            const isSelected = selected === answer.model;
            const isOther = selected !== null && selected !== answer.model;

            return (
              <button
                key={`${question.id}-${i}`}
                onClick={() => handleSelect(answer.model)}
                disabled={!!selected}
                className="w-full text-left px-5 py-4 rounded-lg text-sm leading-relaxed"
                style={{
                  background: isSelected ? "rgba(200,163,95,0.12)" : "rgba(255,255,255,0.03)",
                  border: isSelected
                    ? "1px solid rgba(200,163,95,0.6)"
                    : "1px solid rgba(255,255,255,0.07)",
                  color: isOther ? "rgba(245,245,245,0.25)" : "#F5F5F5",
                  opacity: isOther ? 0.4 : 1,
                  transform: isSelected ? "scale(1.01)" : "scale(1)",
                  transition: "all 0.25s ease"
                }}
              >
                <span className="text-xs mr-3" style={{ color: "rgba(200,163,95,0.4)" }}>
                  {String.fromCharCode(65 + i)}
                </span>
                {answer.text}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 text-center">
        <p className="text-xs" style={{ color: "#F5F5F5", opacity: 0.2 }}>
          Escolha o que você realmente faria
        </p>
      </div>
    </div>
  );
}
