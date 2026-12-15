import type { Note } from "./notes-data";

export const incrementScheduleNote: Note = {
  page: "noteIncrementSchedule",
  category: "CODE & ORDER",
  date: "2026-12-16",
  sample: false,
  relatedPages: ["noteDebuggerRun", "noteCounterSave"],
  image: "/a/generated/notes/two-increments-two-schedules.webp",
  imageAlt: {
    ko: "파란 카드와 노란 카드 네 장을 서로 다른 순서로 놓은 두 줄과 카드를 옮기는 손",
    en: "Two rows of four blue and ochre cards in different orders, with a hand moving one card",
  },
  ko: {
    title: "같은 두 번, 다른 실행 순서",
    summary:
      "Tear의 실행 순서와 재생 설명을 읽고, 읽기·쓰기를 나눈 작은 모형을 만들었다. 두 번 더한다는 입력은 같아도 네 단계의 순서에 따라 2와 1이 나왔다.",
    sources: [
      {
        label: "Tear · Official README: action ordering, invariants and replay",
        href: "https://github.com/anomalyco/tear",
      },
    ],
    sections: [
      {
        title: "두 번 썼는데 하나가 남았다",
        paragraphs: [
          "1을 더하는 작업을 두 번 했는데 결과가 1이었다. Node에서 읽기와 쓰기를 따로 놓고 순서를 정해본 작은 모형의 결과다. 같은 두 작업을 다른 순서로 놓으면 2가 됐다.",
          "시작 값은 0이다. A가 0을 읽고 1을 쓴 다음 B가 1을 읽고 2를 쓰면 예상한 결과가 나온다. 반대로 A와 B가 둘 다 먼저 0을 읽고, 각자 읽어둔 값에 1을 더해 쓰면 마지막에도 1이 남는다. 쓰기가 두 번 있었다는 사실은 두 번의 증가가 보존됐다는 뜻이 아니었다.",
          "Tear의 공식 README에서 실행 순서를 바꾸며 상태 조건을 검사하고, 실패 경로를 줄여 재생하는 설명을 읽다가 만든 예제다. 실패했다는 결과 옆에 어떤 순서였는지가 남는다는 점에 눈이 갔다.",
          "이번에는 실제 비동기 작업이나 스레드를 동시에 실행한 것이 아니다. 손으로 정한 읽기·쓰기 단계들을 순서대로 처리한 모형이다. Tear를 설치하거나 실제 앱의 버그를 찾아낸 것도 아니다. 읽기와 쓰기를 나눠 놓았다는 가정을 포함해 봐야 하는 결과다.",
        ],
      },
      {
        title: "다시 볼 순서를 남긴다",
        paragraphs: [
          "결과가 1인 순서를 다시 넣었더니 같은 단계 기록과 같은 값이 나왔다. 이 작은 경우에는 시도 횟수를 늘리지 않아도 어떤 일이 있었는지 돌아볼 수 있었다. 먼저 읽은 0을 나중에 썼다는 두 줄이 남아 있었기 때문이다.",
          "가상의 실패 보고서에 다시 실행하면 가끔 틀린다는 문장만 있다고 해보자. 그 말도 출발점은 되지만, 어떤 동작이 어느 사이에 끼었는지 알 수 있다면 다음 확인이 달라지겠다. 이번 예제에서는 두 번 더하기라는 입력보다 네 단계의 배열이 차이를 설명했다.",
          "모형의 재생이 실제 서비스의 재현을 대신하지는 않는다. 내가 정하지 않은 외부 입력이나 저장 장치, 일정 결정이 실제 실행에 있을 수 있다. 모형에서 설명한 경로가 실제 코드에서도 가능한지는 별도로 확인해야 한다.",
          "그래서 결과를 다시 볼 수 있게 남기는 일과, 의도한 규칙을 확인하는 일도 함께 하고 싶다. 이 모형에서는 두 증가 뒤에 2가 남아야 한다고 정했다. 같은 1이 매번 나온다는 사실만으로 그 결과가 맞아지지는 않는다.",
          "다시 1 옆에 순서를 펼친다. A 읽기, B 읽기, A 쓰기, B 쓰기. 이번에는 한 번 더 실행하는 대신, 두 번째로 쓰는 순간 어떤 값을 들고 있었는지부터 본다.",
        ],
      },
    ],
  },
  en: {
    title: "Two increments, two different schedules",
    summary:
      "A small read/write model prompted by Tear’s action-ordering and replay description. Two increments left two or one depending on the four-step schedule.",
    sources: [
      {
        label: "Tear · Official README: action ordering, invariants and replay",
        href: "https://github.com/anomalyco/tear",
      },
    ],
    sections: [
      {
        title: "Two writes, one remaining increase",
        paragraphs: [
          "Two increments left a value of one. That was the result of a small Node model with separate read and write steps arranged by hand. The same two operations in another schedule left two.",
          "The initial value was zero. If A read zero and wrote one before B read one and wrote two, the result matched the expectation. If both read zero first, each later wrote its saved value plus one. Two writes occurred, but two increases were not preserved.",
          "Tear’s official README prompted the example. It describes exploring action orders, checking state invariants, shrinking failures and replaying them. What interested me was retaining the sequence beside a failed result.",
          "This did not run actual asynchronous workers or threads concurrently. A handwritten interpreter processed an explicit list of read and write steps. Neither Tear nor a real application was tested. Separating the read from the write was part of the model’s assumption.",
        ],
      },
      {
        title: "Keeping a sequence to revisit",
        paragraphs: [
          "Feeding the one-result schedule back in produced the same trace and final value. In this tiny case I could revisit what happened without increasing a retry count. Two steps showed an earlier zero being used in a later write.",
          "Imagine a report saying that rerunning occasionally gives the wrong result. That is a starting point, but knowing which action intervened would change the next investigation. Here, the four-step arrangement explained more than the input description increment twice.",
          "Replaying a model does not substitute for reproducing a real service. External inputs, storage behavior or scheduling choices may exist outside what I modeled. Whether the illustrated path can occur in actual code would require a separate check.",
          "I would keep a way to replay the result alongside the rule it is meant to satisfy. In this model, two increments should leave two. Repeatedly obtaining the same one would not make it correct.",
          "Back beside one, I unfold the sequence: A reads, B reads, A writes, B writes. Before running again, I look at the value carried into that second write.",
        ],
      },
    ],
  },
};
