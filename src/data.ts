// 모든 회사·기사·수치는 데모를 위해 지어낸 것이다. 실제 뉴스나 지표가 아니다.
export type Category = "속보" | "분석" | "리포트";
export type News = { id: string; category: Category; title: string; tags: string[]; minutesAgo: number; pick?: boolean };
export type CalendarItem = { id: string; time: string; title: string; stars: 1 | 2 | 3; previous?: string; forecast?: string };

export const CATEGORIES: Category[] = ["속보", "분석", "리포트"];

export const NEWS: News[] = [
  { id: "n1", category: "속보", title: "가상전자, 차세대 메모리 공장 착공 일정 앞당겨", tags: ["가상전자"], minutesAgo: 42, pick: true },
  { id: "n2", category: "속보", title: "샘플에너지, 해상풍력 장기 공급 계약 체결", tags: ["샘플에너지"], minutesAgo: 65, pick: true },
  { id: "n3", category: "분석", title: "금리 발표를 앞둔 기술주, 거래량이 먼저 줄었다", tags: ["기술주"], minutesAgo: 6 },
  { id: "n4", category: "속보", title: "데모모터스, 신형 전기차 사전 예약 시작", tags: ["데모모터스"], minutesAgo: 11 },
  { id: "n5", category: "리포트", title: "예시증권 “반도체 재고 조정, 다음 분기에 마무리”", tags: ["반도체"], minutesAgo: 18 },
  { id: "n6", category: "분석", title: "달러가 쉬어 간 하루, 원자재는 어디로 움직였나", tags: ["환율", "원자재"], minutesAgo: 27 },
  { id: "n7", category: "속보", title: "목업항공, 겨울 성수기 노선 증편 발표", tags: ["목업항공"], minutesAgo: 34 },
  { id: "n8", category: "리포트", title: "예시리서치, 클라우드 업종 투자 의견 유지", tags: ["클라우드"], minutesAgo: 51 },
];

/** 방송 중에 하나씩 도착하는 속보. */
export const INCOMING: Omit<News, "minutesAgo">[] = [
  { id: "i1", category: "속보", title: "가상전자, 장 시작 직후 거래량 급증", tags: ["가상전자"] },
  { id: "i2", category: "속보", title: "샘플에너지 “공급 계약 규모 추후 공시”", tags: ["샘플에너지"] },
  { id: "i3", category: "속보", title: "데모모터스, 사전 예약 첫날 목표 달성", tags: ["데모모터스"] },
  { id: "i4", category: "속보", title: "소비자 심리 지표, 시장 예상 웃돌아", tags: ["경제지표"] },
  { id: "i5", category: "속보", title: "목업항공, 유류비 부담 완화 전망", tags: ["목업항공"] },
];
export const INCOMING_INTERVAL_MS = 9000;

/** 오늘을 0으로 본 날짜별 일정. */
export const CALENDAR: Record<number, CalendarItem[]> = {
  [-1]: [
    { id: "c1", time: "22:30", title: "내구재 주문", stars: 2, previous: "0.4%", forecast: "0.6%" },
    { id: "c2", time: "00:00", title: "신규 주택 판매", stars: 2, previous: "68만", forecast: "70만" },
  ],
  0: [
    { id: "c3", time: "22:30", title: "신규 실업수당 청구", stars: 3, previous: "22.1만", forecast: "22.4만" },
    { id: "c4", time: "23:30", title: "라이브 방송", stars: 1 },
    { id: "c5", time: "00:00", title: "소비자 심리 지표", stars: 2, previous: "71.2", forecast: "71.8" },
    { id: "c6", time: "03:00", title: "국채 7년물 입찰", stars: 1 },
  ],
  1: [
    { id: "c7", time: "22:30", title: "소비자물가지수", stars: 3, previous: "2.6%", forecast: "2.5%" },
    { id: "c8", time: "06:00", title: "가상전자 실적 발표", stars: 3 },
  ],
};
