import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Home from "./pages/Home";
import Name from "./pages/Name";
import Intro from "./pages/Intro";
import Quiz from "./pages/Quiz";
import Reflection from "./pages/Reflection";
import ResultsPage from "./pages/Results";
import ScreenTransition from "./components/ScreenTransition";
import { useAppState } from "./store";
import { BLOCKS } from "./data/questions";
import { computeResults } from "./lib/scoring";

const queryClient = new QueryClient();

function AppInner() {
  const {
    state,
    setScreen,
    setName,
    setAnswer,
    setShuffledAnswers,
    nextQuestion,
    goToNextBlock,
    goToReflection,
    goToResults,
    reset
  } = useAppState();

  const { screen, name, currentBlockIndex, currentQuestionIndexInBlock, answers, shuffledAnswers } = state;

  const handleStart = () => setScreen("name");

  const handleNameSubmit = (n: string) => {
    setName(n);
    setScreen("intro");
  };

  const handleBlockComplete = () => {
    const block = BLOCKS[currentBlockIndex];
    if (block.reflection) {
      goToReflection();
    } else {
      goToResults();
    }
  };

  const handleReflectionContinue = () => {
    goToNextBlock();
  };

  const handleAllComplete = () => {
    goToResults();
  };

  const results = computeResults(name, answers);

  // Key drives the screen transition animation
  const screenKey = screen === "quiz"
    ? `quiz-${currentBlockIndex}`
    : screen === "reflection"
    ? `reflection-${currentBlockIndex}`
    : screen;

  let content: React.ReactNode = null;

  if (screen === "home") {
    content = <Home onStart={handleStart} />;
  } else if (screen === "name") {
    content = <Name onContinue={handleNameSubmit} />;
  } else if (screen === "intro") {
    content = <Intro name={name} onContinue={() => setScreen("quiz")} />;
  } else if (screen === "quiz") {
    content = (
      <Quiz
        name={name}
        blockIndex={currentBlockIndex}
        questionIndexInBlock={currentQuestionIndexInBlock}
        answers={answers}
        shuffledAnswers={shuffledAnswers}
        onAnswer={setAnswer}
        onNextQuestion={nextQuestion}
        onBlockComplete={handleBlockComplete}
        onAllComplete={handleAllComplete}
        onShuffleInit={setShuffledAnswers}
      />
    );
  } else if (screen === "reflection") {
    const block = BLOCKS[currentBlockIndex];
    const nextBlock = BLOCKS[currentBlockIndex + 1];
    content = (
      <Reflection
        blockIndex={currentBlockIndex}
        reflection={block.reflection}
        nextBlockLabel={nextBlock?.label || ""}
        nextBlockEmoji={nextBlock?.emoji || ""}
        onContinue={handleReflectionContinue}
      />
    );
  } else if (screen === "results") {
    content = <ResultsPage results={results} onReset={reset} />;
  }

  return (
    <ScreenTransition screenKey={screenKey}>
      {content}
    </ScreenTransition>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppInner />
    </QueryClientProvider>
  );
}
