import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, Trophy, RotateCcw, ArrowRight } from 'lucide-react'
import { quizzes } from '../data'
import toast from 'react-hot-toast'

export default function QuizPage() {
  const [selectedQuiz, setSelectedQuiz] = useState<string | null>(null)
  const [currentQ, setCurrentQ] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answers, setAnswers] = useState<(number | null)[]>([])
  const [showResult, setShowResult] = useState(false)
  const [showExplanation, setShowExplanation] = useState(false)

  const quiz = quizzes.find(q => q.id === selectedQuiz)

  const reset = () => {
    setCurrentQ(0); setSelected(null); setAnswers([]); setShowResult(false); setShowExplanation(false)
  }

  const handleAnswer = (idx: number) => {
    if (selected !== null) return
    setSelected(idx)
    setShowExplanation(true)
  }

  const handleNext = () => {
    const newAnswers = [...answers, selected]
    setAnswers(newAnswers)
    if (quiz && currentQ + 1 >= quiz.questions.length) {
      setShowResult(true)
      const score = newAnswers.filter((a, i) => a === quiz.questions[i].correct).length
      const pct = Math.round((score / quiz.questions.length) * 100)
      if (pct >= 80) toast.success(`🏆 Excellent! You scored ${pct}%`)
      else toast(`You scored ${pct}%. Keep practicing!`, { icon: '📚' })
    } else {
      setCurrentQ(q => q + 1); setSelected(null); setShowExplanation(false)
    }
  }

  if (!selectedQuiz) return (
    <div className="min-h-screen pt-20 pb-16 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-12">
          <h1 className="text-4xl font-display font-bold mb-4">
            Interactive <span className="gradient-text">Quizzes</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mb-8">Test your knowledge and earn certificates! Instant feedback on every question.</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((q, i) => (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="card hover:shadow-xl transition-all duration-300 cursor-pointer"
              onClick={() => { setSelectedQuiz(q.id); reset() }}
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${q.color} flex items-center justify-center text-3xl mb-4`}>{q.icon}</div>
              <span className="badge bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-400 mb-2">{q.topic}</span>
              <h3 className="text-lg font-display font-semibold mb-2">{q.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{q.description}</p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>📝 {q.questions.length} questions</span>
                <span className="text-primary-600 dark:text-primary-400 font-medium">Start →</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )

  if (!quiz) return null

  if (showResult) {
    const score = answers.filter((a, i) => a === quiz.questions[i].correct).length
    const pct = Math.round((score / quiz.questions.length) * 100)
    return (
      <div className="min-h-screen pt-20 pb-16 flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="card max-w-md w-full mx-4 text-center">
          <div className="text-6xl mb-4">{pct >= 80 ? '🏆' : pct >= 60 ? '📚' : '💪'}</div>
          <h2 className="text-3xl font-display font-bold mb-2">{pct >= 80 ? 'Excellent!' : pct >= 60 ? 'Good Job!' : 'Keep Practicing!'}</h2>
          <div className="text-5xl font-bold gradient-text my-4">{pct}%</div>
          <p className="text-gray-600 dark:text-gray-400 mb-2">You got <strong>{score}</strong> out of <strong>{quiz.questions.length}</strong> questions correct.</p>
          {pct >= 80 && <p className="text-green-600 dark:text-green-400 font-medium mb-6">🎉 Certificate Unlocked!</p>}
          <div className="space-y-3 mb-6">
            {quiz.questions.map((q, i) => (
              <div key={i} className={`flex items-start gap-3 p-3 rounded-xl text-left ${answers[i] === q.correct ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'}`}>
                {answers[i] === q.correct ? <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" /> : <XCircle size={16} className="text-red-500 mt-0.5 flex-shrink-0" />}
                <span className="text-sm">{q.question.substring(0, 60)}...</span>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <button onClick={() => { reset(); setSelectedQuiz(null) }} className="btn-secondary flex-1 flex items-center justify-center gap-2 text-sm">
              <RotateCcw size={16} /> All Quizzes
            </button>
            <button onClick={reset} className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm">
              <RotateCcw size={16} /> Retry
            </button>
          </div>
        </motion.div>
      </div>
    )
  }

  const q = quiz.questions[currentQ]
  return (
    <div className="min-h-screen pt-20 pb-16 flex items-center justify-center bg-gray-50 dark:bg-gray-950">
      <div className="max-w-2xl w-full mx-4">
        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
            <span>{quiz.title}</span>
            <span>Question {currentQ + 1} / {quiz.questions.length}</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${((currentQ + 1) / quiz.questions.length) * 100}%` }} />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={currentQ} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} className="card">
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${quiz.color} flex items-center justify-center text-xl`}>{quiz.icon}</div>
              <span className="badge bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-400">{quiz.topic}</span>
            </div>
            <h2 className="text-xl font-semibold mb-6 leading-relaxed">{q.question}</h2>
            <div className="space-y-3 mb-6">
              {q.options.map((opt, i) => {
                let cls = 'border-2 border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:border-primary-400'
                if (selected !== null) {
                  if (i === q.correct) cls = 'border-2 border-green-500 bg-green-50 dark:bg-green-900/30'
                  else if (i === selected && i !== q.correct) cls = 'border-2 border-red-500 bg-red-50 dark:bg-red-900/30'
                  else cls = 'border-2 border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 opacity-50'
                }
                return (
                  <button key={i} onClick={() => handleAnswer(i)} className={`w-full text-left p-4 rounded-xl transition-all flex items-center gap-3 ${cls}`}>
                    <span className="w-7 h-7 rounded-full border-2 border-current flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="text-sm">{opt}</span>
                    {selected !== null && i === q.correct && <CheckCircle size={18} className="text-green-500 ml-auto flex-shrink-0" />}
                    {selected !== null && i === selected && i !== q.correct && <XCircle size={18} className="text-red-500 ml-auto flex-shrink-0" />}
                  </button>
                )
              })}
            </div>

            {showExplanation && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-xl mb-4 text-sm ${selected === q.correct ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300 border border-green-200 dark:border-green-800' : 'bg-orange-50 dark:bg-orange-900/20 text-orange-800 dark:text-orange-300 border border-orange-200 dark:border-orange-800'}`}
              >
                <strong>{selected === q.correct ? '✅ Correct!' : '❌ Not quite.'}</strong> {q.explanation}
              </motion.div>
            )}

            {selected !== null && (
              <button onClick={handleNext} className="btn-primary w-full flex items-center justify-center gap-2">
                {currentQ + 1 >= quiz.questions.length ? <><Trophy size={18}/> See Results</> : <>Next Question <ArrowRight size={18}/></>}
              </button>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
