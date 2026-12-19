import { useState, type ReactNode } from "react";
import { counterContext } from "./counter-context";

interface CounterContextProviderProps {
  children: ReactNode;
}

export default function CounterContextProvider({
  children,
}: CounterContextProviderProps) {
  const [counter, setCounter] = useState<number>(0);

  return (
    <counterContext.Provider value={{ counter, setCounter }}>
      {children}
    </counterContext.Provider>
  );
}
