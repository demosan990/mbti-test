"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { mbtiDescriptions, type MBTIScores } from "@/lib/mbti-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { BarChart3, Home, RotateCcw, Share2, Check, Sparkles, Trophy } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface MBTIResult {
  type: string
  scores: MBTIScores
}

export default function ResultPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [result, setResult] = useState<MBTIResult | null>(null)
  const [nickname, setNickname] = useState("")
  const [isSaved, setIsSaved] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const stored = sessionStorage.getItem("mbtiResult")
    if (stored) {
      setResult(JSON.parse(stored))
    } else {
      router.push("/")
    }
    setIsLoading(false)
  }, [router])

  if (isLoading || !result) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">결과를 불러오는 중...</p>
        </div>
      </main>
    )
  }

  const typeInfo = mbtiDescriptions[result.type]

  const handleSave = async () => {
    if (!nickname.trim()) {
      toast({
        title: "닉네임을 입력해주세요",
        variant: "destructive",
      })
      return
    }
    setIsSaved(true)
    toast({
      title: "결과가 저장되었습니다!",
      description: `${nickname}님의 MBTI 결과: ${result.type}`,
    })
  }

  const handleShare = async () => {
    const shareText = `나의 MBTI 유형은 ${result.type} (${typeInfo.title})입니다! 당신의 MBTI도 알아보세요.`

    if (navigator.share) {
      try {
        await navigator.share({
          title: "나의 MBTI 결과",
          text: shareText,
          url: window.location.origin,
        })
      } catch {
        copyToClipboard(shareText)
      }
    } else {
      copyToClipboard(shareText)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "클립보드에 복사되었습니다",
      description: "친구들에게 공유해보세요!",
    })
  }

  const getScorePercentage = (a: number, b: number) => {
    const total = a + b
    return total > 0 ? Math.round((a / total) * 100) : 50
  }

  const axes = [
    {
      left: "E",
      right: "I",
      leftLabel: "외향",
      rightLabel: "내향",
      leftScore: result.scores.E,
      rightScore: result.scores.I,
    },
    {
      left: "S",
      right: "N",
      leftLabel: "감각",
      rightLabel: "직관",
      leftScore: result.scores.S,
      rightScore: result.scores.N,
    },
    {
      left: "T",
      right: "F",
      leftLabel: "사고",
      rightLabel: "감정",
      leftScore: result.scores.T,
      rightScore: result.scores.F,
    },
    {
      left: "J",
      right: "P",
      leftLabel: "판단",
      rightLabel: "인식",
      leftScore: result.scores.J,
      rightScore: result.scores.P,
    },
  ]

  return (
    <main className="min-h-screen bg-background relative overflow-hidden py-8 px-4">
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-40 right-1/4 w-[300px] h-[300px] bg-accent/15 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-lg mx-auto space-y-6">
        <div className="text-center space-y-6 py-4">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 text-5xl glow-primary">
            {typeInfo.emoji}
          </div>
          <div>
            <p className="text-muted-foreground mb-2">당신의 MBTI 유형은</p>
            <h1 className="text-6xl md:text-7xl font-bold text-primary tracking-wider text-glow">{result.type}</h1>
            <p className="text-xl md:text-2xl font-medium mt-3 text-foreground">{typeInfo.title}</p>
          </div>
        </div>

        <div className="glass rounded-3xl p-6">
          <p className="text-muted-foreground leading-relaxed text-lg">{typeInfo.description}</p>
        </div>

        <div className="glass rounded-3xl p-6 space-y-4">
          <h3 className="font-semibold flex items-center gap-2 text-foreground">
            <Trophy className="w-5 h-5 text-primary" />
            나의 강점
          </h3>
          <div className="flex flex-wrap gap-2">
            {typeInfo.strengths.map((strength, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20"
              >
                {strength}
              </span>
            ))}
          </div>
        </div>

        <div className="glass rounded-3xl p-6 space-y-5">
          <h3 className="font-semibold text-foreground">성향 분석</h3>
          {axes.map((axis) => {
            const leftPercent = getScorePercentage(axis.leftScore, axis.rightScore)
            const isLeftDominant = leftPercent >= 50
            return (
              <div key={axis.left} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className={isLeftDominant ? "font-semibold text-primary" : "text-muted-foreground"}>
                    {axis.left} ({axis.leftLabel})
                  </span>
                  <span className={!isLeftDominant ? "font-semibold text-primary" : "text-muted-foreground"}>
                    {axis.right} ({axis.rightLabel})
                  </span>
                </div>
                <div className="h-3 bg-secondary rounded-full overflow-hidden flex">
                  <div
                    className="bg-gradient-to-r from-primary to-accent transition-all duration-500 rounded-l-full"
                    style={{ width: `${leftPercent}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{leftPercent}%</span>
                  <span>{100 - leftPercent}%</span>
                </div>
              </div>
            )
          })}
        </div>

        {!isSaved ? (
          <div className="glass rounded-3xl p-6 space-y-4">
            <h3 className="font-semibold flex items-center gap-2 text-foreground">
              <Sparkles className="w-5 h-5 text-primary" />
              결과 저장하기
            </h3>
            <div className="space-y-2">
              <Label htmlFor="nickname" className="text-muted-foreground">
                닉네임
              </Label>
              <Input
                id="nickname"
                placeholder="닉네임을 입력하세요"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                maxLength={20}
                className="bg-secondary/50 border-border/50"
              />
            </div>
            <Button onClick={handleSave} className="w-full glow-primary">
              <Check className="w-4 h-4 mr-2" />
              저장하기
            </Button>
          </div>
        ) : (
          <div className="glass rounded-3xl p-6 text-center border-primary/30">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3 glow-primary">
              <Check className="w-6 h-6 text-primary" />
            </div>
            <p className="font-medium text-foreground">저장 완료!</p>
            <p className="text-sm text-muted-foreground">{nickname}님의 결과가 저장되었습니다</p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            onClick={handleShare}
            className="h-12 glass border-border/50 hover:bg-secondary/50 bg-transparent"
          >
            <Share2 className="w-4 h-4 mr-2" />
            공유하기
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-12 glass border-border/50 hover:bg-secondary/50 bg-transparent"
          >
            <Link href="/stats">
              <BarChart3 className="w-4 h-4 mr-2" />
              통계 보기
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button asChild variant="ghost" className="h-12 hover:bg-secondary/50">
            <Link href="/">
              <Home className="w-4 h-4 mr-2" />
              홈으로
            </Link>
          </Button>
          <Button asChild variant="ghost" className="h-12 hover:bg-secondary/50">
            <Link href="/test">
              <RotateCcw className="w-4 h-4 mr-2" />
              다시 테스트
            </Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
