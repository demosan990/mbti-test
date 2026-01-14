"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { questions, calculateMBTI } from "@/lib/mbti-data"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ChevronLeft, ChevronRight, CheckCircle2, Brain } from "lucide-react"

export default function TestPage() {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})

  const question = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100
  const isLastQuestion = currentQuestion === questions.length - 1
  const allAnswered = Object.keys(answers).length === questions.length

  const handleSelect = (optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [question.id]: optionIndex,
    }))
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
    }
  }

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1)
    }
  }

  const handleSubmit = () => {
    const result = calculateMBTI(answers)
    sessionStorage.setItem("mbtiResult", JSON.stringify(result))
    router.push("/result")
  }

  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4">
        <div className="max-w-lg w-full space-y-6">
          <div className="glass rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <Brain className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">진행률</span>
              </div>
              <span className="font-medium text-foreground">
                {currentQuestion + 1} / {questions.length}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <div className="glass rounded-3xl p-6 md:p-8 space-y-6">
            <div className="space-y-2">
              <p className="text-sm text-primary font-medium">Q{question.id}</p>
              <h2 className="text-xl md:text-2xl font-semibold leading-relaxed text-foreground">{question.text}</h2>
            </div>

            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = answers[question.id] === index
                return (
                  <button
                    key={index}
                    onClick={() => handleSelect(index)}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-300 ${
                      isSelected
                        ? "border-primary bg-primary/10 glow-primary"
                        : "border-border/50 hover:border-primary/50 hover:bg-secondary/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                          isSelected ? "border-primary bg-primary" : "border-muted-foreground/30"
                        }`}
                      >
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-primary-foreground" />}
                      </div>
                      <span className={`font-medium ${isSelected ? "text-foreground" : "text-muted-foreground"}`}>
                        {option.label}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={handlePrev}
              disabled={currentQuestion === 0}
              className="flex-1 h-12 glass border-border/50 hover:bg-secondary/50 bg-transparent"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              이전
            </Button>

            {isLastQuestion ? (
              <Button onClick={handleSubmit} disabled={!allAnswered} className="flex-1 h-12 glow-primary">
                결과 보기
                <CheckCircle2 className="w-4 h-4 ml-1" />
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                disabled={answers[question.id] === undefined}
                className="flex-1 h-12 glow-primary"
              >
                다음
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            )}
          </div>

          <div className="flex justify-center gap-1.5 flex-wrap px-4">
            {questions.map((_, index) => {
              const isAnswered = answers[questions[index].id] !== undefined
              const isCurrent = index === currentQuestion
              return (
                <button
                  key={index}
                  onClick={() => setCurrentQuestion(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isCurrent
                      ? "bg-primary w-6 glow-primary"
                      : isAnswered
                        ? "bg-primary/50 w-2"
                        : "bg-muted-foreground/20 w-2"
                  }`}
                  aria-label={`질문 ${index + 1}로 이동`}
                />
              )
            })}
          </div>
        </div>
      </div>
    </main>
  )
}
