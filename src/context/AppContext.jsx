import { createContext, useContext, useMemo, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [userName, setUserName] = useState('Visitante');
  const [completedLessons, setCompletedLessons] = useState([]);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAttempts, setQuizAttempts] = useState(0);
  const [completedSimulations, setCompletedSimulations] = useState([]);
  const value = useMemo(() => ({
    userName, setUserName, completedLessons,
    completeLesson: id => setCompletedLessons(current => current.includes(id) ? current : [...current, id]),
    quizScore, setQuizScore, quizAttempts, setQuizAttempts,
    completedSimulations,
    completeSimulation: id => setCompletedSimulations(current => current.includes(id) ? current : [...current, id]),
    resetProgress: () => { setCompletedLessons([]); setQuizScore(0); setQuizAttempts(0); setCompletedSimulations([]); },
  }), [userName, completedLessons, quizScore, quizAttempts, completedSimulations]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp deve ser usado dentro de AppProvider');
  return context;
}
