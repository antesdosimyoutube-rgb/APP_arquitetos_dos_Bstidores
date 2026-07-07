import { useState, useCallback, useEffect } from "react";
import type { ModelKey } from "./data/models";
import type { Answer } from "./data/questions";

export type AppScreen =
  | "home"
  | "name"
  | "intro"
  | "quiz"
  | "reflection"
  | "results";

export interface AppState {
  screen: AppScreen;
  name: string;
  currentBlockIndex: number;
  currentQuestionIndexInBlock: number;
  answers: Record<number, ModelKey>;
  shuffledAnswers: Record<number, Answer[]>;
}

const STORAGE_KEY = "bastidores_progress_v1";

const INITIAL_STATE: AppState = {
  screen: "home",
  name: "",
  currentBlockIndex: 0,
  currentQuestionIndexInBlock: 0,
  answers: {},
  shuffledAnswers: {}
};

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as AppState;
    if (parsed && typeof parsed.screen === "string") return parsed;
  } catch {}
  return INITIAL_STATE;
}

function saveState(state: AppState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function clearState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
}

export function useAppState() {
  const [state, setState] = useState<AppState>(() => loadState());

  useEffect(() => {
    if (state.screen === "home") return;
    saveState(state);
  }, [state]);

  const setScreen = useCallback((screen: AppScreen) => {
    setState(s => ({ ...s, screen }));
  }, []);

  const setName = useCallback((name: string) => {
    setState(s => ({ ...s, name }));
  }, []);

  const setAnswer = useCallback((questionId: number, model: ModelKey) => {
    setState(s => ({
      ...s,
      answers: { ...s.answers, [questionId]: model }
    }));
  }, []);

  const setShuffledAnswers = useCallback((questionId: number, answers: Answer[]) => {
    setState(s => ({
      ...s,
      shuffledAnswers: { ...s.shuffledAnswers, [questionId]: answers }
    }));
  }, []);

  const nextQuestion = useCallback(() => {
    setState(s => ({ ...s, currentQuestionIndexInBlock: s.currentQuestionIndexInBlock + 1 }));
  }, []);

  const goToNextBlock = useCallback(() => {
    setState(s => ({
      ...s,
      currentBlockIndex: s.currentBlockIndex + 1,
      currentQuestionIndexInBlock: 0,
      screen: "quiz"
    }));
  }, []);

  const goToReflection = useCallback(() => {
    setState(s => ({ ...s, screen: "reflection" }));
  }, []);

  const goToResults = useCallback(() => {
    setState(s => ({ ...s, screen: "results" }));
  }, []);

  const reset = useCallback(() => {
    clearState();
    setState(INITIAL_STATE);
  }, []);

  return {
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
  };
}
