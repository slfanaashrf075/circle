import { createContext, type Dispatch, type SetStateAction } from "react";

export interface CounterContextType {
  counter: number;
  setCounter: Dispatch<SetStateAction<number>>;
}

export const counterContext = createContext<CounterContextType>({
  counter: 0,
  setCounter: () => {},
});
