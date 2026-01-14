export type MBTIAxis = "EI" | "SN" | "TF" | "JP"
export type MBTIType = string // e.g., "INFP", "ESTJ"

export interface Question {
  id: number
  text: string
  axis: MBTIAxis
  options: {
    label: string
    value: string // E, I, S, N, T, F, J, P
    weight: number // 1 or 2 for stronger indication
  }[]
}

export const questions: Question[] = [
  // E vs I (외향 / 내향) - Questions 1-5
  {
    id: 1,
    text: "새로운 사람을 만날 때 나는",
    axis: "EI",
    options: [
      { label: "금방 친해진다", value: "E", weight: 2 },
      { label: "조금 어색하지만 괜찮다", value: "E", weight: 1 },
      { label: "말하기보다 듣는 편이다", value: "I", weight: 1 },
      { label: "낯선 자리는 피한다", value: "I", weight: 2 },
    ],
  },
  {
    id: 2,
    text: "주말에는",
    axis: "EI",
    options: [
      { label: "친구들과 약속을 잡는다", value: "E", weight: 2 },
      { label: "취미 모임에 나간다", value: "E", weight: 1 },
      { label: "혼자 쉬는 걸 선호한다", value: "I", weight: 1 },
      { label: "집에서 조용히 보낸다", value: "I", weight: 2 },
    ],
  },
  {
    id: 3,
    text: "대화할 때 나는",
    axis: "EI",
    options: [
      { label: "즉흥적으로 말한다", value: "E", weight: 2 },
      { label: "생각보다 행동이 빠르다", value: "E", weight: 1 },
      { label: "말하기 전 한 번 더 생각한다", value: "I", weight: 1 },
      { label: "듣는 게 더 편하다", value: "I", weight: 2 },
    ],
  },
  {
    id: 4,
    text: "여행 스타일은",
    axis: "EI",
    options: [
      { label: "사람들과 함께 떠나는 게 즐겁다", value: "E", weight: 2 },
      { label: "새로운 친구를 사귀는 게 좋다", value: "E", weight: 1 },
      { label: "혼자만의 여유를 즐긴다", value: "I", weight: 1 },
      { label: "익숙한 사람과만 간다", value: "I", weight: 2 },
    ],
  },
  {
    id: 5,
    text: "회의나 모임에서 나는",
    axis: "EI",
    options: [
      { label: "아이디어를 바로 말한다", value: "E", weight: 2 },
      { label: "분위기를 띄운다", value: "E", weight: 1 },
      { label: "듣고 정리한 뒤 말한다", value: "I", weight: 1 },
      { label: "조용히 의견을 낸다", value: "I", weight: 2 },
    ],
  },
  // S vs N (감각 / 직관) - Questions 6-10
  {
    id: 6,
    text: "새로운 일을 배울 때",
    axis: "SN",
    options: [
      { label: "실제 사례를 보며 배우는 걸 선호", value: "S", weight: 2 },
      { label: "구체적인 설명이 필요하다", value: "S", weight: 1 },
      { label: "전체적인 개념부터 이해한다", value: "N", weight: 1 },
      { label: "상상을 통해 아이디어를 떠올린다", value: "N", weight: 2 },
    ],
  },
  {
    id: 7,
    text: "대화를 할 때 나는",
    axis: "SN",
    options: [
      { label: "현실적인 주제를 좋아한다", value: "S", weight: 2 },
      { label: "실용적인 얘기를 선호한다", value: "S", weight: 1 },
      { label: "미래 가능성 이야기를 좋아한다", value: "N", weight: 1 },
      { label: "새로운 발상에 흥미를 느낀다", value: "N", weight: 2 },
    ],
  },
  {
    id: 8,
    text: "계획을 세울 때",
    axis: "SN",
    options: [
      { label: "세부 단계부터 정한다", value: "S", weight: 2 },
      { label: "구체적인 일정표가 필요하다", value: "S", weight: 1 },
      { label: "큰 그림을 먼저 잡는다", value: "N", weight: 1 },
      { label: "흐름에 따라 조정한다", value: "N", weight: 2 },
    ],
  },
  {
    id: 9,
    text: "내가 선호하는 것은",
    axis: "SN",
    options: [
      { label: "눈에 보이는 결과", value: "S", weight: 2 },
      { label: "검증된 방법", value: "S", weight: 1 },
      { label: "새로운 시도", value: "N", weight: 1 },
      { label: "창의적인 해결책", value: "N", weight: 2 },
    ],
  },
  {
    id: 10,
    text: "나는",
    axis: "SN",
    options: [
      { label: "경험에서 배우는 편이다", value: "S", weight: 2 },
      { label: "확실한 데이터가 중요하다", value: "S", weight: 1 },
      { label: "직관적으로 감을 잡는다", value: "N", weight: 1 },
      { label: "상상력으로 접근한다", value: "N", weight: 2 },
    ],
  },
  // T vs F (사고 / 감정) - Questions 11-15
  {
    id: 11,
    text: "의사결정을 할 때",
    axis: "TF",
    options: [
      { label: "논리적으로 판단한다", value: "T", weight: 2 },
      { label: "사실을 기준으로 본다", value: "T", weight: 1 },
      { label: "상대의 기분을 고려한다", value: "F", weight: 1 },
      { label: "분위기를 해치지 않으려 한다", value: "F", weight: 2 },
    ],
  },
  {
    id: 12,
    text: "누군가 실수했을 때",
    axis: "TF",
    options: [
      { label: "원인을 분석한다", value: "T", weight: 2 },
      { label: "개선책을 제시한다", value: "T", weight: 1 },
      { label: "위로의 말을 건넨다", value: "F", weight: 1 },
      { label: "감정적으로 공감한다", value: "F", weight: 2 },
    ],
  },
  {
    id: 13,
    text: "나는",
    axis: "TF",
    options: [
      { label: "솔직하게 말하는 편이다", value: "T", weight: 2 },
      { label: "객관적인 평가를 한다", value: "T", weight: 1 },
      { label: "상대가 상처받지 않게 말한다", value: "F", weight: 1 },
      { label: "공감으로 대화한다", value: "F", weight: 2 },
    ],
  },
  {
    id: 14,
    text: "문제 상황에서",
    axis: "TF",
    options: [
      { label: "해결책을 먼저 찾는다", value: "T", weight: 2 },
      { label: "냉정하게 판단한다", value: "T", weight: 1 },
      { label: "모두의 감정을 고려한다", value: "F", weight: 1 },
      { label: "분위기를 완화시킨다", value: "F", weight: 2 },
    ],
  },
  {
    id: 15,
    text: "나의 강점은",
    axis: "TF",
    options: [
      { label: "분석력", value: "T", weight: 2 },
      { label: "판단력", value: "T", weight: 1 },
      { label: "배려심", value: "F", weight: 1 },
      { label: "공감력", value: "F", weight: 2 },
    ],
  },
  // J vs P (판단 / 인식) - Questions 16-20
  {
    id: 16,
    text: "하루 일과를",
    axis: "JP",
    options: [
      { label: "미리 계획해둔다", value: "J", weight: 2 },
      { label: "일정표에 맞춰 움직인다", value: "J", weight: 1 },
      { label: "그날의 기분에 따라 결정한다", value: "P", weight: 1 },
      { label: "즉흥적인 편이다", value: "P", weight: 2 },
    ],
  },
  {
    id: 17,
    text: "마감일이 다가오면",
    axis: "JP",
    options: [
      { label: "미리 준비해둔다", value: "J", weight: 2 },
      { label: "여유 있게 끝낸다", value: "J", weight: 1 },
      { label: "막판에 몰아서 한다", value: "P", weight: 1 },
      { label: "압박 속에서 효율이 오른다", value: "P", weight: 2 },
    ],
  },
  {
    id: 18,
    text: "나는",
    axis: "JP",
    options: [
      { label: "규칙적인 생활을 선호한다", value: "J", weight: 2 },
      { label: "정리정돈을 잘 한다", value: "J", weight: 1 },
      { label: "자유로운 일정이 좋다", value: "P", weight: 1 },
      { label: "즉흥적인 선택을 즐긴다", value: "P", weight: 2 },
    ],
  },
  {
    id: 19,
    text: "약속을 잡을 때",
    axis: "JP",
    options: [
      { label: "미리 조율하고 잡는다", value: "J", weight: 2 },
      { label: "일정이 확정되어야 마음이 편하다", value: "J", weight: 1 },
      { label: "당일 즉흥적으로 가능하다", value: "P", weight: 1 },
      { label: "상황에 따라 바꾼다", value: "P", weight: 2 },
    ],
  },
  {
    id: 20,
    text: "프로젝트를 진행할 때",
    axis: "JP",
    options: [
      { label: "계획대로 진행", value: "J", weight: 2 },
      { label: "일정표에 맞춤", value: "J", weight: 1 },
      { label: "유연하게 대처", value: "P", weight: 1 },
      { label: "흐름에 따라 결정", value: "P", weight: 2 },
    ],
  },
]

export interface MBTIScores {
  E: number
  I: number
  S: number
  N: number
  T: number
  F: number
  J: number
  P: number
}

export function calculateMBTI(answers: Record<number, number>): {
  type: MBTIType
  scores: MBTIScores
} {
  const scores: MBTIScores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 }

  questions.forEach((question) => {
    const selectedOptionIndex = answers[question.id]
    if (selectedOptionIndex !== undefined) {
      const option = question.options[selectedOptionIndex]
      scores[option.value as keyof MBTIScores] += option.weight
    }
  })

  const type =
    (scores.E >= scores.I ? "E" : "I") +
    (scores.S >= scores.N ? "S" : "N") +
    (scores.T >= scores.F ? "T" : "F") +
    (scores.J >= scores.P ? "J" : "P")

  return { type, scores }
}

export const mbtiDescriptions: Record<
  string,
  { title: string; description: string; strengths: string[]; emoji: string }
> = {
  INTJ: {
    title: "전략가",
    description:
      "상상력이 풍부하고 전략적인 사고를 하는 유형입니다. 모든 것에 대한 계획을 가지고 있으며, 독립적이고 결단력 있게 행동합니다.",
    strengths: ["전략적 사고", "독립성", "결단력", "지적 호기심"],
    emoji: "🏛️",
  },
  INTP: {
    title: "논리술사",
    description:
      "지식에 대한 끝없는 갈증을 가진 혁신적인 발명가입니다. 논리적 분석을 좋아하며 복잡한 문제를 해결하는 것을 즐깁니다.",
    strengths: ["분석력", "창의성", "객관성", "독창성"],
    emoji: "🔬",
  },
  ENTJ: {
    title: "통솔자",
    description: "대담하고 상상력이 풍부하며 강한 의지를 가진 지도자입니다. 항상 방법을 찾거나 만들어 냅니다.",
    strengths: ["리더십", "효율성", "자신감", "전략적 사고"],
    emoji: "👔",
  },
  ENTP: {
    title: "변론가",
    description: "지적인 도전을 즐기는 영리하고 호기심 많은 사색가입니다. 새로운 아이디어를 탐구하는 것을 좋아합니다.",
    strengths: ["창의적 사고", "지적 유연성", "카리스마", "에너지"],
    emoji: "💡",
  },
  INFJ: {
    title: "옹호자",
    description: "조용하고 신비로우며 영감을 주는 이상주의자입니다. 깊은 통찰력과 강한 직관을 가지고 있습니다.",
    strengths: ["통찰력", "창의성", "결단력", "열정"],
    emoji: "🌟",
  },
  INFP: {
    title: "중재자",
    description:
      "시적이고 친절하며 이타적인 성격으로, 항상 선한 일을 돕고자 합니다. 풍부한 상상력과 깊은 감성을 가지고 있습니다.",
    strengths: ["이상주의", "공감력", "창의성", "열린 마음"],
    emoji: "🦋",
  },
  ENFJ: {
    title: "선도자",
    description:
      "카리스마 있고 영감을 주는 지도자로, 듣는 사람들을 매료시킵니다. 다른 사람들의 성장을 돕는 것을 좋아합니다.",
    strengths: ["리더십", "공감력", "신뢰성", "카리스마"],
    emoji: "🌈",
  },
  ENFP: {
    title: "활동가",
    description:
      "열정적이고 창의적이며 사교적인 자유로운 영혼입니다. 항상 웃을 이유를 찾으며, 삶의 가능성을 탐구합니다.",
    strengths: ["열정", "창의성", "사교성", "낙관주의"],
    emoji: "🎭",
  },
  ISTJ: {
    title: "현실주의자",
    description: "사실에 기반한 실용적이고 신뢰할 수 있는 유형입니다. 책임감이 강하고 체계적으로 일을 처리합니다.",
    strengths: ["정직함", "책임감", "침착함", "실용성"],
    emoji: "📋",
  },
  ISFJ: {
    title: "수호자",
    description: "매우 헌신적이고 따뜻하며 보호 본능이 강한 수호자입니다. 다른 사람들을 돌보는 것을 좋아합니다.",
    strengths: ["지지력", "신뢰성", "인내심", "관찰력"],
    emoji: "🛡️",
  },
  ESTJ: {
    title: "경영자",
    description: "뛰어난 관리자로서 사람들과 일을 관리하는 데 탁월합니다. 질서와 규칙을 중요시합니다.",
    strengths: ["조직력", "헌신", "정직함", "인내심"],
    emoji: "📊",
  },
  ESFJ: {
    title: "집정관",
    description: "매우 배려심 깊고 사교적이며 인기 있는 유형입니다. 항상 다른 사람들을 돕고자 합니다.",
    strengths: ["배려심", "충성심", "사교성", "실용성"],
    emoji: "🤝",
  },
  ISTP: {
    title: "장인",
    description: "대담하고 실용적인 실험가로, 모든 종류의 도구를 다루는 데 능숙합니다. 문제 해결을 즐깁니다.",
    strengths: ["낙관주의", "창의성", "실용성", "합리성"],
    emoji: "🔧",
  },
  ISFP: {
    title: "모험가",
    description: "유연하고 매력적인 예술가로, 항상 새로운 것을 탐험하고 경험할 준비가 되어 있습니다.",
    strengths: ["매력", "상상력", "열정", "호기심"],
    emoji: "🎨",
  },
  ESTP: {
    title: "사업가",
    description: "영리하고 에너지 넘치며 매우 통찰력 있는 유형입니다. 위험을 감수하며 즉각적인 결과를 추구합니다.",
    strengths: ["에너지", "합리성", "통찰력", "사교성"],
    emoji: "🎯",
  },
  ESFP: {
    title: "연예인",
    description: "자발적이고 에너지 넘치며 열정적인 연예인입니다. 주변 사람들에게 즐거움을 선사합니다.",
    strengths: ["대담함", "독창성", "미적 감각", "실용성"],
    emoji: "🎉",
  },
}
