import React, { createContext, useContext, useState, useEffect } from 'react';

interface AppContextType {
  progress: number;
  updateProgress: (val: number) => void;
  quizScores: number[];
  addQuizScore: (score: number) => void;
  averageScore: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState(() => {
    const saved = localStorage.getItem('enviro_progress');
    return saved ? JSON.parse(saved) : 0;
  });

  const [quizScores, setQuizScores] = useState<number[]>(() => {
    const saved = localStorage.getItem('enviro_scores');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('enviro_progress', JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem('enviro_scores', JSON.stringify(quizScores));
  }, [quizScores]);

  const updateProgress = (val: number) => {
    setProgress((prev: number) => Math.min(100, Math.max(prev, val)));
  };

  const addQuizScore = (score: number) => {
    setQuizScores(prev => [...prev, score]);
  };

  const averageScore = quizScores.length > 0 
    ? quizScores.reduce((a, b) => a + b, 0) / quizScores.length 
    : 0;

  return (
    <AppContext.Provider value={{ progress, updateProgress, quizScores, addQuizScore, averageScore }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
