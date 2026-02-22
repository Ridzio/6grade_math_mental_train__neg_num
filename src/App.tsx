/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, AlertCircle, RefreshCcw, Trophy, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Problem {
  id: number;
  q: string;
  a: number;
  userInput: string;
  attempts: number;
  status: 'pending' | 'correct' | 'retry' | 'failed';
}

const INITIAL_PROBLEMS: Problem[] = [
  { id: 1, q: "(−44) + (−16) + (−38)", a: -98, userInput: '', attempts: 0, status: 'pending' },
  { id: 2, q: "(−35) + (+49) + (−95)", a: -81, userInput: '', attempts: 0, status: 'pending' },
  { id: 3, q: "(−65) + (+46) + (+14)", a: -5, userInput: '', attempts: 0, status: 'pending' },
  { id: 4, q: "(+83) + (−58) + (−22)", a: 3, userInput: '', attempts: 0, status: 'pending' },
  { id: 5, q: "(−74) + (+72) + (−46)", a: -48, userInput: '', attempts: 0, status: 'pending' },
  { id: 6, q: "(−27) + (−87) + (+246)", a: 132, userInput: '', attempts: 0, status: 'pending' },
  { id: 7, q: "(−89) + (+24) + (+36)", a: -29, userInput: '', attempts: 0, status: 'pending' },
];

export default function App() {
  const [problems, setProblems] = useState<Problem[]>(INITIAL_PROBLEMS);
  const [isFinished, setIsFinished] = useState(false);

  const handleInputChange = (id: number, value: string) => {
    // Allow digits and a single minus sign at the beginning
    const sanitized = value.replace(/[^-0-9]/g, '').replace(/(?!^)-/g, '');
    setProblems(prev => prev.map(p => 
      p.id === id ? { ...p, userInput: sanitized } : p
    ));
  };

  const checkAnswers = () => {
    setProblems(prev => prev.map(p => {
      if (p.status === 'correct' || p.status === 'failed') return p;
      
      const userNum = parseInt(p.userInput);
      const isCorrect = userNum === p.a;
      
      if (isCorrect) {
        return { ...p, status: 'correct', attempts: p.attempts + 1 };
      } else {
        const nextAttempts = p.attempts + 1;
        if (nextAttempts >= 2) {
          return { ...p, status: 'failed', attempts: nextAttempts };
        } else {
          return { ...p, status: 'retry', attempts: nextAttempts };
        }
      }
    }));
  };

  const resetTrainer = () => {
    setProblems(INITIAL_PROBLEMS);
    setIsFinished(false);
  };

  const allDone = problems.every(p => p.status === 'correct' || p.status === 'failed');
  const score = problems.filter(p => p.status === 'correct').length;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B] font-sans p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <header className="mb-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-2"
          >
            Математический Тренажер
          </motion.h1>
          <p className="text-[#64748B] text-lg">Устный счёт • 6 класс • Сложение чисел</p>
        </header>

        <motion.div 
          layout
          className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden"
        >
          <div className="p-6 md:p-8 space-y-4">
            {problems.map((problem, index) => (
              <motion.div 
                key={problem.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`flex items-center justify-between p-4 rounded-2xl transition-all duration-300 ${
                  problem.status === 'correct' ? 'bg-emerald-50 border-emerald-100' :
                  problem.status === 'retry' ? 'bg-amber-50 border-amber-100' :
                  problem.status === 'failed' ? 'bg-rose-50 border-rose-100' :
                  'bg-slate-50 border-slate-100'
                } border`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-xl font-mono font-semibold w-64 text-slate-700">
                    {problem.q} =
                  </span>
                  <div className="relative">
                    <input
                      type="text"
                      value={problem.userInput}
                      onChange={(e) => handleInputChange(problem.id, e.target.value)}
                      disabled={problem.status === 'correct' || problem.status === 'failed'}
                      className={`w-20 px-3 py-2 text-xl font-mono text-center rounded-xl border-2 outline-none transition-all ${
                        problem.status === 'correct' ? 'border-emerald-400 bg-white text-emerald-700' :
                        problem.status === 'retry' ? 'border-amber-400 bg-white text-amber-700 animate-pulse' :
                        problem.status === 'failed' ? 'border-rose-400 bg-white text-rose-700' :
                        'border-slate-200 focus:border-indigo-500 bg-white'
                      }`}
                      placeholder="?"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <AnimatePresence mode="wait">
                    {problem.status === 'correct' && (
                      <motion.div 
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        className="flex items-center gap-2 text-emerald-600 font-medium"
                      >
                        <CheckCircle2 className="w-6 h-6" />
                        <span className="hidden sm:inline">Верно!</span>
                      </motion.div>
                    )}
                    {problem.status === 'retry' && (
                      <motion.div 
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        className="flex items-center gap-2 text-amber-600 font-medium"
                      >
                        <AlertCircle className="w-6 h-6" />
                        <span className="hidden sm:inline">Попробуй ещё раз</span>
                      </motion.div>
                    )}
                    {problem.status === 'failed' && (
                      <motion.div 
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        className="flex flex-col items-end gap-1"
                      >
                        <div className="flex items-center gap-2 text-rose-600 font-medium">
                          <XCircle className="w-6 h-6" />
                          <span className="hidden sm:inline">Неверно</span>
                        </div>
                        <span className="text-sm font-bold text-slate-500 bg-white px-2 py-0.5 rounded-lg border border-slate-200">
                          Ответ: {problem.a}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="bg-slate-50 p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100">
            <div className="flex items-center gap-4">
              <div className="h-2 w-48 bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-indigo-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${(problems.filter(p => p.status !== 'pending').length / problems.length) * 100}%` }}
                />
              </div>
              <span className="text-sm font-medium text-slate-500">
                {problems.filter(p => p.status !== 'pending').length} / {problems.length}
              </span>
            </div>

            {!allDone ? (
              <button
                onClick={checkAnswers}
                className="w-full sm:w-auto px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 group"
              >
                Проверить
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <button
                onClick={resetTrainer}
                className="w-full sm:w-auto px-8 py-3 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-2xl shadow-lg shadow-slate-200 transition-all flex items-center justify-center gap-2"
              >
                <RefreshCcw className="w-5 h-5" />
                Начать заново
              </button>
            )}
          </div>
        </motion.div>

        <AnimatePresence>
          {allDone && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 p-8 bg-indigo-600 rounded-3xl text-white text-center shadow-2xl shadow-indigo-200"
            >
              <Trophy className="w-16 h-16 mx-auto mb-4 text-amber-300" />
              <h2 className="text-3xl font-bold mb-2">Отличная работа!</h2>
              <p className="text-indigo-100 text-lg mb-6">
                Твой результат: <span className="font-bold text-white">{score}</span> из <span className="font-bold text-white">{problems.length}</span>
              </p>
              <div className="flex justify-center gap-2">
                {[...Array(problems.length)].map((_, i) => (
                  <div 
                    key={i}
                    className={`w-3 h-3 rounded-full ${i < score ? 'bg-amber-400' : 'bg-indigo-400/50'}`}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
