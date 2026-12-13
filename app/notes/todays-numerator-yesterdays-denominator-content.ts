import type { Note } from "./notes-data";

export const mixedSnapshotNote: Note = {
  page: "noteMixedSnapshot",
  category: "DATA & TIME",
  date: "2026-12-14",
  sample: false,
  relatedPages: ["noteConnectedState", "noteAverageSpike"],
  image: "/a/generated/notes/todays-numerator-yesterdays-denominator.webp",
  imageAlt: {
    ko: "하나와 두 개의 파란 원이 있는 장부 두 장 옆에 서로 다른 시각을 가리키는 시계",
    en: "Two ledgers with one and two blue circles beside clocks showing different times",
  },
  ko: {
    title: "분자는 오늘, 분모는 어제",
    summary:
      "Mason의 표별 동기화 설명을 읽고 가상의 두 주문 목록으로 비율을 계산했다. 같은 나눗셈도 어느 시점의 자료를 함께 읽는지에 따라 다른 답을 냈다.",
    sources: [
      {
        label: "Mason · Official README: tables, columns and per-table sync",
        href: "https://github.com/embeddable-hq/mason-data",
      },
    ],
    sections: [
      {
        title: "완료 비율이 200%가 됐다",
        paragraphs: [
          "완료된 주문은 두 건인데 전체 주문은 한 건으로 나왔다. Node에서 손으로 만든 두 목록을 나눠 계산했더니 완료 비율이 200%가 됐다. 분자는 나중 목록에서, 분모는 먼저 남긴 목록에서 가져온 결과다.",
          "먼저 만든 목록에는 대기 중인 주문 한 건이 있다. 나중 목록에는 주문 세 건이 있고 그중 두 건이 완료됐다. 같은 나중 목록으로 계산하면 두 건을 세 건으로 나눈 약 66.7%다. 나눗셈이 달라진 게 아니라 함께 읽은 자료가 달랐다.",
          "Mason의 공식 README를 읽다가 만든 작은 예제다. 문서는 Postgres에서 동기화할 표와 열을 고르고, 표마다 수동 갱신·주기적 조회·논리 복제 방식을 정하는 구성을 설명한다. 하나의 보고서에 들어올 자료에도 각각의 갱신 조건이 있을 수 있다는 점에 생각이 갔다.",
          "이 글의 오늘과 어제는 가상의 두 시점을 부르는 말이다. 실제 하루 동안 주문을 관측하거나 Mason·Postgres를 실행한 결과가 아니다. 이 계산으로 Mason에서 불일치가 발생했다거나, 어떤 일관성 보장을 제공하지 않는다고 판단할 수는 없다.",
        ],
      },
      {
        title: "계산하기 전에 맞출 기준",
        paragraphs: [
          "가상의 대시보드에서 같은 완료 비율을 본다고 해보자. 위쪽에 방금 갱신했다는 문구가 있고 숫자는 곧바로 나온다. 그래도 그 문구가 보고서 화면을 만든 시각인지, 분자와 분모의 자료를 각각 읽은 시각인지에 따라 내가 확인한 것이 달라질 수 있겠다.",
          "숫자 하나를 고치려고 분모만 임의로 늘리고 싶지는 않다. 먼저 어느 모집단의 완료를 세는지, 같은 시점의 전체와 비교하는지 보고 싶다. 이번 예제에서는 서로 다른 두 목록을 섞었다는 사실만으로 이상한 비율을 설명할 수 있었다.",
          "그렇다고 모든 보고서가 한순간의 자료만 써야 한다는 뜻은 아니다. 어제와 오늘을 비교하려는 표라면 시점이 다른 것이 목적이다. 다만 같은 시점의 완료율을 말하려는 자리에서 그 차이를 모르게 섞는 것은 다른 질문이겠다.",
          "내가 이런 화면을 만든다면 갱신 버튼의 시각 옆에 자료 기준을 어디까지 적을지 고민하겠다. 한 표의 조회가 끝났다는 사실로 다른 표의 기준까지 대신 설명하지 않도록 말이다. 실제 서비스에서 어떤 시점 조합을 허용할지는 그 보고서의 목적에 맞춰 검증할 일이다.",
          "다시 200%를 본다. 이번에는 숫자만 지우지 않고 두 목록의 시점 이름을 옆에 붙인다. 나눗셈은 이미 끝났다. 아직 끝내지 못한 것은 이 둘을 함께 나눠도 되는지에 대한 확인이다.",
        ],
      },
    ],
  },
  en: {
    title: "Today’s numerator, yesterday’s denominator",
    summary:
      "A fictional two-snapshot order ratio prompted by Mason’s per-table sync description. The arithmetic worked; the inputs described different times.",
    sources: [
      {
        label: "Mason · Official README: tables, columns and per-table sync",
        href: "https://github.com/embeddable-hq/mason-data",
      },
    ],
    sections: [
      {
        title: "A completion rate of 200%",
        paragraphs: [
          "There were two completed orders and one order in total. Using two handwritten lists in Node produced a completion rate of 200%. The numerator came from the later list; the denominator came from an earlier snapshot.",
          "The earlier list held one pending order. The later list held three orders, two completed. Using that later list for both inputs gave two out of three, about 66.7%. The division operation had not changed. The material supplied to it had.",
          "Mason’s official README prompted the example. It describes choosing tables and columns to sync from Postgres, with per-table manual refresh, polling or logical replication. That made me consider the separate refresh conditions of inputs to one report.",
          "Today and yesterday here are labels for fictional times. No orders were observed over a real day, and neither Mason nor Postgres was run. This calculation cannot establish a Mason defect or the absence of any consistency guarantee.",
        ],
      },
      {
        title: "Aligning the basis before dividing",
        paragraphs: [
          "Imagine seeing the same rate on a dashboard. A recently refreshed label appears above an immediate result. Does that label describe when the report rendered, or when each input dataset was read? Those would establish different things.",
          "I would not increase the denominator arbitrarily to make the number look plausible. First I would ask which population the completed orders belong to, and whether the total describes that population at the intended time. Mixing the two known lists explained the odd rate in this example.",
          "That does not mean every report must describe one instant. A comparison between yesterday and today deliberately uses different times. Quietly mixing them inside a rate intended to describe one moment would be a different question.",
          "For such a screen, I would consider how much data context belongs beside the refresh time. Finishing one table’s read should not silently stand in for the other table’s basis. The acceptable combination would need validation against the actual report’s purpose.",
          "Back at 200%, I keep the number and put both snapshot labels beside it. The division has finished. Checking whether these were the two inputs to divide has not.",
        ],
      },
    ],
  },
};
