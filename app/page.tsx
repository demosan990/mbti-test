import Link from "next/link"
import { Brain, Users, ArrowRight, Sparkles, Clock, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  // TODO: Replace with Supabase real-time count when integrated
  const participantCount = 1247

  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4">
        <div className="max-w-lg w-full space-y-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-foreground/80">새로운 MBTI 테스트가 출시되었습니다</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance text-glow">
              나의 진짜 성격을
              <br />
              <span className="text-primary">발견하세요</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl max-w-md mx-auto">
              20개의 질문으로 당신만의 MBTI 유형을 알아보세요
            </p>
          </div>

          <div className="flex justify-center py-4">
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center glow-primary">
                <Brain className="w-16 h-16 text-primary" />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-accent" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="glass rounded-2xl p-4 space-y-1">
              <Layers className="w-5 h-5 text-primary mx-auto mb-2" />
              <div className="font-bold text-2xl text-foreground">20</div>
              <div className="text-muted-foreground text-sm">문항</div>
            </div>
            <div className="glass rounded-2xl p-4 space-y-1">
              <Clock className="w-5 h-5 text-primary mx-auto mb-2" />
              <div className="font-bold text-2xl text-foreground">3분</div>
              <div className="text-muted-foreground text-sm">소요시간</div>
            </div>
            <div className="glass rounded-2xl p-4 space-y-1">
              <Brain className="w-5 h-5 text-primary mx-auto mb-2" />
              <div className="font-bold text-2xl text-foreground">16</div>
              <div className="text-muted-foreground text-sm">유형</div>
            </div>
          </div>

          <Button asChild size="lg" className="w-full text-lg h-14 gap-2 glow-primary rounded-xl">
            <Link href="/test">
              테스트 시작하기
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>

          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Users className="w-4 h-4" />
            <p>
              지금까지 <span className="font-semibold text-foreground">{participantCount.toLocaleString()}명</span>이
              참여했습니다
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
