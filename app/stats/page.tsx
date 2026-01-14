"use client"

import Link from "next/link"
import { mbtiDescriptions } from "@/lib/mbti-data"
import { Button } from "@/components/ui/button"
import { Home, RotateCcw, Users, Trophy, TrendingUp, Brain } from "lucide-react"
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"

// Mock data - will be replaced with Supabase data
const mockStats = [
  { type: "INFP", count: 187, color: "#a855f7" },
  { type: "INFJ", count: 156, color: "#8b5cf6" },
  { type: "ENFP", count: 134, color: "#d946ef" },
  { type: "INTP", count: 98, color: "#6366f1" },
  { type: "INTJ", count: 89, color: "#3b82f6" },
  { type: "ENFJ", count: 78, color: "#ec4899" },
  { type: "ENTP", count: 72, color: "#f472b6" },
  { type: "ISFJ", count: 68, color: "#14b8a6" },
  { type: "ISTJ", count: 65, color: "#06b6d4" },
  { type: "ISFP", count: 58, color: "#c084fc" },
  { type: "ESFJ", count: 54, color: "#f97316" },
  { type: "ISTP", count: 48, color: "#22d3ee" },
  { type: "ESTP", count: 45, color: "#84cc16" },
  { type: "ESFP", count: 42, color: "#fb7185" },
  { type: "ESTJ", count: 38, color: "#0ea5e9" },
  { type: "ENTJ", count: 35, color: "#f43f5e" },
]

export default function StatsPage() {
  const totalParticipants = mockStats.reduce((sum, stat) => sum + stat.count, 0)
  const sortedStats = [...mockStats].sort((a, b) => b.count - a.count)
  const top3 = sortedStats.slice(0, 3)

  const pieData = sortedStats.map((stat) => ({
    name: stat.type,
    value: stat.count,
    percentage: ((stat.count / totalParticipants) * 100).toFixed(1),
    color: stat.color,
  }))

  const CustomTooltip = ({
    active,
    payload,
  }: { active?: boolean; payload?: { payload: { name: string; value: number; percentage: string } }[] }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="glass rounded-xl p-3">
          <p className="font-semibold text-foreground">{data.name}</p>
          <p className="text-sm text-muted-foreground">
            {data.value}명 ({data.percentage}%)
          </p>
        </div>
      )
    }
    return null
  }

  const medals = ["🥇", "🥈", "🥉"]

  return (
    <main className="min-h-screen bg-background relative overflow-hidden py-8 px-4">
      <div className="absolute top-40 left-1/3 w-[400px] h-[400px] bg-primary/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-[300px] h-[300px] bg-accent/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto space-y-6">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 glow-primary mb-2">
            <Brain className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-glow">MBTI 통계</h1>
          <p className="text-muted-foreground text-lg">참여자들의 MBTI 유형 분포를 확인해보세요</p>
        </div>

        <div className="glass rounded-3xl p-6 glow-primary">
          <div className="flex items-center justify-center gap-4">
            <Users className="w-10 h-10 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">전체 참여자</p>
              <p className="text-4xl font-bold text-foreground">{totalParticipants.toLocaleString()}명</p>
            </div>
          </div>
        </div>

        <div className="glass rounded-3xl p-6 space-y-4">
          <h3 className="font-semibold flex items-center gap-2 text-foreground">
            <Trophy className="w-5 h-5 text-amber-400" />
            인기 유형 TOP 3
          </h3>
          <div className="space-y-3">
            {top3.map((stat, index) => {
              const typeInfo = mbtiDescriptions[stat.type]
              const percentage = ((stat.count / totalParticipants) * 100).toFixed(1)
              return (
                <div
                  key={stat.type}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/30 border border-border/30"
                >
                  <span className="text-3xl">{medals[index]}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xl text-foreground">{stat.type}</span>
                      <span className="text-sm text-muted-foreground">{typeInfo.title}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${(stat.count / top3[0].count) * 100}%`,
                            backgroundColor: stat.color,
                          }}
                        />
                      </div>
                      <span className="text-sm font-medium text-foreground w-14 text-right">{percentage}%</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="glass rounded-3xl p-6 space-y-4">
          <h3 className="font-semibold flex items-center gap-2 text-foreground">
            <TrendingUp className="w-5 h-5 text-primary" />
            유형별 분포
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          {/* Legend */}
          <div className="grid grid-cols-4 gap-3 mt-4">
            {sortedStats.map((stat) => (
              <div key={stat.type} className="flex items-center gap-2 text-xs">
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: stat.color }} />
                <span className="truncate text-muted-foreground">{stat.type}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass rounded-3xl p-6 space-y-4">
          <h3 className="font-semibold text-foreground">전체 순위</h3>
          <div className="space-y-2">
            {sortedStats.map((stat, index) => {
              const percentage = ((stat.count / totalParticipants) * 100).toFixed(1)
              return (
                <div key={stat.type} className="flex items-center gap-3 py-3 border-b border-border/30 last:border-0">
                  <span className="text-sm text-muted-foreground w-6">{index + 1}</span>
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: stat.color }} />
                  <span className="font-medium flex-1 text-foreground">{stat.type}</span>
                  <span className="text-sm text-muted-foreground">{stat.count}명</span>
                  <span className="text-sm font-medium w-14 text-right text-foreground">{percentage}%</span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            asChild
            variant="outline"
            className="h-12 glass border-border/50 hover:bg-secondary/50 bg-transparent"
          >
            <Link href="/">
              <Home className="w-4 h-4 mr-2" />
              홈으로
            </Link>
          </Button>
          <Button asChild className="h-12 glow-primary">
            <Link href="/test">
              <RotateCcw className="w-4 h-4 mr-2" />
              테스트 하기
            </Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
