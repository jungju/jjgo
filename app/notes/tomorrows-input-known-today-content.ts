import type { Note } from "./notes-data";

export const forecastAvailabilityNote: Note = {
  page: "noteForecastAvailability",
  category: "DATA & FORECASTS",
  date: "2026-12-19",
  sample: false,
  relatedPages: ["noteMixedSnapshot", "noteOctoberDate"],
  image: "/a/generated/notes/tomorrows-input-known-today.webp",
  imageAlt: {
    ko: "펼친 초대 카드가 달력의 뒤쪽 칸과 실로 연결되고 다른 봉투가 옆에 놓인 종이 콜라주",
    en: "An open invitation connected by a thread to a later calendar box, with another envelope alongside",
  },
  ko: {
    title: "내일의 정보라도, 오늘 알고 있었는가",
    summary:
      "Chronos-3의 미래 입력 설명을 읽고, 같은 대상 날짜를 가진 두 기록을 비교했다. 대상 시점이 미래라는 사실과 예측 당시 알 수 있었다는 확인은 달랐다.",
    sources: [
      {
        label:
          "Amazon · Chronos-3 official model card: covariates and text steering",
        href: "https://huggingface.co/amazon/chronos-3-base",
      },
    ],
    sections: [
      {
        title: "날짜가 같은 두 기록",
        paragraphs: [
          "두 기록의 대상 날짜는 모두 6월 2일이었다. 그런데 6월 1일에 예측한다고 정하고 자료를 골라보니 하나만 남았다. Node에서 손으로 만든 기록에 대상 날짜와 알 수 있었던 날짜를 각각 붙여본 결과다.",
          "하나는 5월 28일에 공지된 6월 2일 행사 일정이다. 다른 하나는 6월 2일의 실제 방문 수이고, 6월 3일에야 집계됐다고 두었다. 기준을 6월 1일로 놓으면 행사 예정은 알 수 있지만, 나중에 집계한 실제 방문 수는 아직 알 수 없다. 예제의 날짜는 모두 UTC로 맞췄다.",
          "Chronos-3의 공식 모델 카드를 읽다가 만든 작은 예제다. 문서는 미래 보조변수를 쓰는 예측과 예정된 사건을 자연어 설명으로 전달하는 방식을 다룬다. 설명문을 모델이 읽을 형태로 옮긴 뒤 예측하는 단계도 보인다. 무엇을 입력에 넣을 수 있는지 생각할 때 날짜 하나로는 부족하겠다 싶었다.",
          "여기서는 Chronos를 실행하거나 실제 매출·방문 수를 예측하지 않았다. 자료에 알 수 있었던 날짜를 손으로 정하고 그 기준으로 골랐을 뿐이다. 그 날짜가 실제로 맞는지 검증한 것도 아니며, 모델의 예측 성능이나 데이터 누출을 측정한 결과로 읽을 수는 없다.",
        ],
      },
      {
        title: "그날의 입력으로 돌아간다",
        paragraphs: [
          "미래를 다루는 자료를 모두 빼는 규칙이었다면 미리 공지된 행사 일정도 빠졌을 것이다. 반대로 대상 날짜만 보고 예측 기간에 맞는 자료라고 넣으면, 나중에 확정된 실제 값까지 섞일 수 있다. 이 모형에서는 언제의 일인지와 언제 알았는지를 함께 봐야 두 기록이 나뉘었다.",
          "실제 자료라면 공지문이나 보관된 사본으로 돌아가고 싶다. 행사가 나중에 연기됐다면 지금 보는 일정이 예측 당시의 일정과 다를 수도 있다. 파일에 만들어진 날짜가 있다는 사실만으로 그 안의 모든 값이 그때부터 같은 모습이었다고 확인되지는 않는다.",
          "지난 예측을 평가하는 자리에서도 이 차이가 신경 쓰인다. 나중에 모은 자료를 과거의 입력처럼 넘기면, 당시에는 몰랐던 결과를 미리 알려준 셈이 될 수 있겠다. 다만 이번 예제는 그런 입력을 가려본 것뿐, 그때 점수가 얼마나 좋아지는지 계산한 실험은 아니다.",
          "내가 이런 평가 자료를 준비한다면 예측 기준 시각 옆에 사용한 자료의 버전과 근거를 남기겠다. 미리 알려진 계획도 확정된 결과와 같은 뜻으로 적지는 않으려 한다. 정보가 있었는지와 그 계획이 실제로 이루어졌는지도 서로 다른 확인이다.",
          "다시 두 개의 6월 2일을 본다. 날짜는 같지만 옆에 붙인 알 수 있었던 시점은 다르다. 예측 값을 묻기 전에, 이번에는 이 설명을 그날에도 읽을 수 있었는지부터 확인한다.",
        ],
      },
    ],
  },
  en: {
    title: "Tomorrow’s input: was it known today?",
    summary:
      "Two fictional records prompted by Chronos-3’s future-input description. A future event date and information available at the forecasting cutoff were separate questions.",
    sources: [
      {
        label:
          "Amazon · Chronos-3 official model card: covariates and text steering",
        href: "https://huggingface.co/amazon/chronos-3-base",
      },
    ],
    sections: [
      {
        title: "Two records with the same event date",
        paragraphs: [
          "Both records described June 2. Only one remained when I set June 1 as the forecasting cutoff. In a small Node example, I gave each record an event date and a date when its information was available.",
          "One was a June 2 event announced on May 28. The other was the actual June 2 visit count, assumed to become available on June 3. As of June 1, the scheduled event was known; the later observed count was not. All example timestamps used UTC.",
          "Chronos-3’s official model card prompted the example. It covers forecasts with future covariates and natural-language descriptions of upcoming events, including a translation step before forecasting. Deciding what belongs in the input seemed to require more than one date.",
          "No Chronos model or real sales or visits forecast was run. I assigned availability dates by hand and filtered on them. That did not validate their real provenance, measure forecasting skill or test a model for leakage.",
        ],
      },
      {
        title: "Returning to the input available then",
        paragraphs: [
          "A rule excluding every future-dated record would also discard the advance event announcement. A rule using only the event date could admit an outcome learned later. In this toy case, the event date and the available-at date were both needed to distinguish the records.",
          "For real material, I would want the announcement or a retained version. A later postponement could make today’s schedule differ from the schedule available at the cutoff. A file’s creation date would not establish that every value inside it had remained unchanged since then.",
          "The distinction also matters when evaluating an earlier forecast. Material gathered later could reveal outcomes that were unknown at the time. This example only separates two inputs; it does not measure how such a mistake would change a score.",
          "For such an evaluation, I would retain the input version and its basis beside the forecasting cutoff. An advance plan would still not be the same as a realized result. Whether information existed and whether the planned event occurred would call for different checks.",
          "I return to the two June 2 dates. The event dates match; the availability annotations do not. Before asking for a prediction, I first ask whether that description could have been read on the day in question.",
        ],
      },
    ],
  },
};
