import type { Note } from "./notes-data";

export const decodeWaitNote: Note = {
  page: "noteDecodeWait",
  category: "MODELS & LATENCY",
  date: "2026-12-23",
  sample: false,
  relatedPages: ["noteDomTimer"],
  image: "/a/generated/notes/faster-tokens-the-same-wait-before-them.webp",
  imageAlt: {
    ko: "봉투가 기다리는 차단기와 빠르게 움직이는 종이 카드, 빈 회중시계를 놓은 모형 승강장",
    en: "A model platform with an envelope behind a barrier, moving paper cards and a blank pocket watch",
  },
  ko: {
    title: "토큰이 빨라져도, 앞의 기다림은 남았다",
    summary:
      "LFM3 드래프터 발표를 읽고 두 구간의 시간을 더해봤다. 생성 구간만 네 배 빠르다고 가정해도, 그대로 둔 앞의 2초는 전체 응답 시간에 남았다.",
    sources: [
      {
        label:
          "LiquidAI · LFM3-DFlash2 drafter announcement and measurement conditions",
        href: "https://huggingface.co/blog/LiquidAI/lfm3-dflash2",
      },
    ],
    sections: [
      {
        title: "네 배를 적용한 구간",
        paragraphs: [
          "생성 구간을 네 배 빠르게 잡았는데 전체 시간은 네 배 줄지 않았다. Node에서 두 구간을 더해본 작은 계산이다. 생성 앞에 둔 2초는 그대로 남고, 뒤의 1초만 0.25초가 됐다. 합계는 3초에서 2.25초로 바뀌었다.",
          "LiquidAI의 LFM3-DFlash2 발표를 읽다가 해본 계산이다. 원문은 작은 드래프터가 다음 토큰 후보를 만들고 대상 모델이 확인하는 방식을 설명하며, 정해진 기기·양자화·샘플링 조건에서 디코딩 처리량을 비교한다. 빠르게 나온 토큰과 요청 전체에 걸린 시간을 같은 숫자로 읽지 않으려 했다.",
          "예제의 시간은 직접 정한 값이다. 입력 처리나 대기 같은 생성 이전 시간을 2초로 묶고, 일정한 길이의 답을 생성하는 데 1초가 걸린다고 두었다. 두 구간은 겹치지 않고 차례로 진행하며, 생성 이전 구간은 바뀌지 않는다고 가정했다.",
          "계산을 단순하게 하려고 생성 속도의 향상 배율도 4로 정했다. 1초를 4로 나누면 0.25초다. 바뀌지 않은 2초를 다시 더하면 2.25초가 된다. 원래 합계 3초와 비교한 전체 속도 배율은 약 1.33이다. 이 4배는 LFM3를 실행해 얻은 값이 아니다.",
          "모델을 내려받거나 노트북·휴대폰의 응답 시간을 재지는 않았다. 원문의 벤치마크를 재현한 것도 아니다. 드래프터 자체의 비용이나 발열, 대기열의 변동도 이 계산에는 없다. 여기서 확인한 것은 한 구간에 적용한 배율이, 그대로 둔 다른 구간까지 줄여주지는 않는다는 산술이다.",
        ],
      },
      {
        title: "앞의 2초에는 아직 이름이 없다",
        paragraphs: [
          "가상의 짧은 답변 기능을 만든다면 이 차이가 더 신경 쓰일 것 같다. 글자가 나오기 시작한 뒤에는 빨라도 그 앞에서 오래 멈춰 있다면, 사용자는 여전히 기다렸다고 말할 수 있겠다. 어느 정도로 그렇게 느끼는지는 별도로 살펴볼 일이고, 이번 숫자만으로 체감 속도를 정할 수는 없다.",
          "실제 비교에서는 요청을 보낸 때부터 끝난 때까지의 시간과, 그 안에서 디코딩을 센 구간을 함께 남기고 싶다. 같은 길이의 출력을 비교했는지, 앞의 대기가 무엇이었는지도 확인해야겠다. 그때야 빠른 구간이 전체 요청에서 얼마나 큰 몫인지 계산할 자리가 생긴다.",
          "빠른 디코딩이 필요한 상황은 여전히 있다. 다만 이번 예제에서 고칠 곳을 고르려면 2초짜리 칸의 내용부터 알아야 한다. 실제로는 로딩인지 입력 처리인지, 다른 일을 기다린 것인지 아직 측정하지 않았으므로 그중 하나를 원인으로 찍을 수 없다.",
          "계산 결과의 0.25초 옆에는 2초가 남아 있다. 다음에 시간을 잰다면 그 칸에도 이름을 붙여보고 싶다.",
        ],
      },
    ],
  },
  en: {
    title: "Faster tokens, with the earlier wait still there",
    summary:
      "An invented two-stage timing example prompted by LFM3’s drafters. Fourfold generation speed still left an unchanged earlier wait in the total request time.",
    sources: [
      {
        label:
          "LiquidAI · LFM3-DFlash2 drafter announcement and measurement conditions",
        href: "https://huggingface.co/blog/LiquidAI/lfm3-dflash2",
      },
    ],
    sections: [
      {
        title: "The stage that got the speedup",
        paragraphs: [
          "Making the generation stage four times faster did not make the whole request four times faster. In a small Node calculation, an earlier two seconds stayed unchanged while a later one second became 0.25 seconds. The total went from three seconds to 2.25.",
          "LiquidAI’s LFM3-DFlash2 announcement prompted the calculation. It describes a small drafter proposing upcoming token candidates for a target model to verify, and compares decoding throughput under specified hardware, quantization and sampling conditions. I wanted to keep token speed separate from the duration of a whole request.",
          "The timings were invented. I assigned two seconds to pre-generation work such as input processing or waiting, followed by one second to generate a fixed-length answer. The two stages ran sequentially without overlap, and the earlier stage remained unchanged.",
          "For simple arithmetic, I assigned a generation speedup of four. One second divided by four is 0.25 seconds. Adding the unchanged two seconds gives 2.25 seconds, for an overall speedup of about 1.33 over the original three. The fourfold figure was not measured by running LFM3.",
          "I did not download a model, time a laptop or phone, or reproduce the published benchmark. Drafter overhead, heat and changing queues were outside the calculation. It checked only the arithmetic of speeding up one stage while leaving another alone.",
        ],
      },
      {
        title: "The earlier two seconds still need a name",
        paragraphs: [
          "For a hypothetical short-answer feature, I would care about that distinction. Text might arrive quickly once it starts while the user has already waited a long time for it to begin. How that feels would need separate study; these numbers do not measure perceived responsiveness.",
          "In a real comparison, I would retain the request’s start-to-finish time alongside the interval counted as decoding. I would also check output length and find out what occupied the earlier wait. Then there would be a basis for asking how much of the whole request the faster stage represents.",
          "Faster decoding can still be useful. But choosing what to improve in this example would require identifying the two-second box. Nothing here measures whether a real wait came from loading, input processing or another dependency, so I cannot name one as the cause.",
          "Beside the new 0.25 seconds, two seconds remain. Next time I measure a request, I would like to give that box a name too.",
        ],
      },
    ],
  },
};
