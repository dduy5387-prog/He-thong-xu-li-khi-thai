import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, RefreshCcw, Trophy, ChevronRight, ChevronLeft, Info } from 'lucide-react';
import { QUIZ_DATA } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export const Quiz: React.FC = () => {
  const { addQuizScore } = useApp();
  const [currentStep, setCurrentStep] = useState<'start' | 'quiz' | 'result'>('start');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const startQuiz = () => {
    setCurrentStep('quiz');
    setCurrentIndex(0);
    setAnswers([]);
    setSelectedOption(null);
    setShowExplanation(false);
  };

  const handleAnswer = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    setShowExplanation(true);
    setAnswers([...answers, optionIdx]);
  };

  const nextQuestion = () => {
    if (currentIndex < QUIZ_DATA.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      const score = (answers.filter((ans, idx) => ans === QUIZ_DATA[idx].correctAnswer).length / QUIZ_DATA.length) * 10;
      addQuizScore(score);
      setCurrentStep('result');
    }
  };

  const correctCount = answers.filter((ans, idx) => ans === QUIZ_DATA[idx].correctAnswer).length;
  const wrongCount = answers.length - correctCount;

  const chartData = [
    { name: 'Đúng', value: correctCount, color: '#10b981' },
    { name: 'Sai', value: wrongCount, color: '#ef4444' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <AnimatePresence mode="wait">
        {currentStep === 'start' && (
          <motion.div
            key="start"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white p-12 rounded-3xl shadow-xl border border-emerald-100 text-center"
          >
            <div className="w-20 h-20 bg-emerald-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <GraduationCap className="w-10 h-10 text-emerald-600" />
            </div>
            <h1 className="text-3xl font-black text-emerald-900 mb-4">Sẵn sàng kiểm tra kiến thức?</h1>
            <p className="text-emerald-600 mb-8 max-w-md mx-auto">
              Bài trắc nghiệm gồm {QUIZ_DATA.length} câu hỏi về các hệ thống xử lý khí thải. Hãy cố gắng đạt điểm tối đa nhé!
            </p>
            <button
              onClick={startQuiz}
              className="px-10 py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
            >
              Bắt đầu ngay
            </button>
          </motion.div>
        )}

        {currentStep === 'quiz' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Progress Bar */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-emerald-900">Câu hỏi {currentIndex + 1}/{QUIZ_DATA.length}</span>
              <span className="text-sm font-bold text-emerald-500">{Math.round(((currentIndex + 1) / QUIZ_DATA.length) * 100)}%</span>
            </div>
            <div className="h-2 bg-emerald-50 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((currentIndex + 1) / QUIZ_DATA.length) * 100}%` }}
                className="h-full bg-emerald-500"
              />
            </div>

            {/* Question Card */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-emerald-100">
              <h2 className="text-xl font-bold text-emerald-900 mb-8 leading-relaxed">
                {QUIZ_DATA[currentIndex].question}
              </h2>

              <div className="grid grid-cols-1 gap-4">
                {QUIZ_DATA[currentIndex].options.map((option, idx) => {
                  let statusClass = 'border-emerald-100 hover:border-emerald-400 hover:bg-emerald-50';
                  if (selectedOption !== null) {
                    if (idx === QUIZ_DATA[currentIndex].correctAnswer) {
                      statusClass = 'bg-emerald-500 text-white border-emerald-500';
                    } else if (idx === selectedOption) {
                      statusClass = 'bg-red-500 text-white border-red-500';
                    } else {
                      statusClass = 'opacity-50 border-emerald-100';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={selectedOption !== null}
                      onClick={() => handleAnswer(idx)}
                      className={`p-4 rounded-2xl border-2 text-left font-semibold transition-all flex items-center justify-between group ${statusClass}`}
                    >
                      <span>{option}</span>
                      {selectedOption !== null && idx === QUIZ_DATA[currentIndex].correctAnswer && <CheckCircle2 className="w-5 h-5" />}
                      {selectedOption !== null && idx === selectedOption && idx !== QUIZ_DATA[currentIndex].correctAnswer && <XCircle className="w-5 h-5" />}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence>
                {showExplanation && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="mt-8 p-6 bg-blue-50 rounded-2xl border border-blue-100 overflow-hidden"
                  >
                    <div className="flex items-start gap-3">
                      <Info className="w-5 h-5 text-blue-600 mt-1 shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-blue-900 mb-1">Giải thích:</p>
                        <p className="text-sm text-blue-700 leading-relaxed">{QUIZ_DATA[currentIndex].explanation}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {selectedOption !== null && (
                <div className="mt-8 flex justify-end">
                  <button
                    onClick={nextQuestion}
                    className="flex items-center gap-2 px-8 py-3 bg-emerald-900 text-white rounded-xl font-bold hover:bg-black transition-all"
                  >
                    {currentIndex === QUIZ_DATA.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo'}
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {currentStep === 'result' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-12 rounded-3xl shadow-xl border border-emerald-100 text-center"
          >
            <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Trophy className="w-12 h-12 text-amber-600" />
            </div>
            <h1 className="text-3xl font-black text-emerald-900 mb-2">Hoàn thành bài thi!</h1>
            <p className="text-emerald-500 font-bold mb-8">Bạn đã đạt {(correctCount / QUIZ_DATA.length * 10).toFixed(1)}/10 điểm</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-10">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-4 text-left">
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center justify-between">
                  <span className="font-bold text-emerald-700">Câu trả lời đúng:</span>
                  <span className="text-xl font-black text-emerald-900">{correctCount}</span>
                </div>
                <div className="p-4 bg-red-50 rounded-2xl border border-red-100 flex items-center justify-between">
                  <span className="font-bold text-red-700">Câu trả lời sai:</span>
                  <span className="text-xl font-black text-red-900">{wrongCount}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={startQuiz}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 transition-all"
              >
                <RefreshCcw className="w-5 h-5" />
                Làm lại bài thi
              </button>
              <button
                onClick={() => window.location.href = '/'}
                className="px-8 py-4 bg-emerald-50 text-emerald-600 rounded-2xl font-bold hover:bg-emerald-100 transition-all"
              >
                Quay về Dashboard
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const GraduationCap = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);
