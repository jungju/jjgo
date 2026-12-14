import type { Note } from "./notes-data";

export const liveMusicContextNote: Note = {
  page: "noteLiveMusicContext",
  category: "MUSIC & CONTEXT",
  date: "2026-12-15",
  sample: false,
  relatedPages: ["noteEternalSunshine"],
  image: "/a/generated/notes/the-opening-outside-the-live-context.webp",
  imageAlt: {
    ko: "피아노 옆의 긴 종이 띠에서 앞부분과 조명 아래 최근 구간에 파란 원들이 놓인 콜라주",
    en: "A long paper ribbon beside a piano, with blue circles at its distant opening and its lamp-lit recent section",
  },
  ko: {
    title: "반주는 이어져도, 첫 소절은 얼마나 남을까",
    summary:
      "Magenta RealTime 3 모델 카드의 과거 입력·출력 맥락 범위를 읽었다. 지금 화음에 반응하는 것과 한참 전의 선율을 다시 받아주는 기대를 구분해 생각했다.",
    sources: [
      {
        label: "Google DeepMind · Magenta RealTime 3 official model card",
        href: "https://huggingface.co/google/magenta-realtime-3",
      },
    ],
    sections: [
      {
        title: "첫 소절로 돌아갈 때",
        paragraphs: [
          "두 분쯤 연주한 뒤 첫 소절로 돌아가는 장면을 상상해본다. 방금 친 화음에 어울리는 반주와, 처음 꺼낸 선율을 다시 받아주는 반주는 같은 요구일까. 연주자에게는 한 곡이지만, 함께 듣는 시스템에 어떤 앞부분이 남아 있는지는 따로 알고 싶다.",
          "Magenta RealTime 3의 공식 모델 카드는 실시간 오디오 입력에 반응하는 반주 생성을 설명한다. 내가 멈춰 읽은 대목은 그 아래의 맥락 범위였다. 과거 입력은 최대 40초, 과거 출력은 최대 20초의 수용 범위를 적고 있다.",
          "이 숫자를 소리가 40초 늦게 나온다는 뜻으로 읽으면 안 된다. 지금 연주에 얼마나 빨리 반응하는지와, 과거의 어느 구간이 입력 맥락에 들어오는지는 다른 질문이다. 여기서는 오디오를 생성하거나 들어서 평가하지 않고 모델 카드의 설명을 읽는 데 범위를 둔다.",
          "가상의 곡에서 첫 부분에 짧은 선율을 두고 한참 뒤에 돌아온다고 해보자. 현재 화음에 자연스럽게 이어지는지를 듣는 것만으로, 그 반주가 처음의 선율을 참조했는지까지 알기는 어렵겠다. 비슷한 소리가 나더라도 무엇을 근거로 나온 것인지는 다른 확인이다.",
          "그렇다고 맥락 범위 밖의 선율은 절대로 다시 나오지 않는다고 단정할 수도 없다. 일반적인 음악 패턴이나 다른 조건이 비슷한 결과를 만들 수 있다. 문서의 범위를 읽고 싶은 이유는 그런 가능성을 지우기 위해서가 아니라, 곡 전체를 기억한다는 약속을 덧붙이지 않기 위해서다.",
        ],
      },
      {
        title: "듣고 확인할 자리를 먼저 고른다",
        paragraphs: [
          "내가 이 반주를 확인한다면 짧은 즉흥 연주와 앞 주제로 돌아오는 연주를 구분해 들어보고 싶다. 후자에서는 어느 부분을 다시 받아주길 원했는지 악보나 메모에 먼저 표시하겠다. 지금 글은 그 청취 실험을 마쳤다는 보고가 아니라, 확인할 장면을 고르는 과정이다.",
          "필요한 앞부분을 다시 들려주거나 별도의 악보 정보를 남기는 설계도 생각해볼 수 있다. 다만 그것이 이 모델에서 실제로 어떻게 전달되고 해석되는지는 여기서 확인하지 않았다. 단순히 정보를 하나 더 붙였다는 이유로 연주 의도까지 전해졌다고 쓰고 싶지는 않다.",
          "반주가 계속 이어지는 것만으로도 합주의 느낌은 생길 수 있다. 거기에 처음의 이야기를 다시 받아주는 역할까지 기대한다면, 기대한 부분과 듣고 확인한 부분을 나란히 남겨두는 편이 좋겠다. 어느 쪽도 실시간이라는 단어 하나로 대신하기는 어렵다.",
          "다시 첫 소절이 적힌 자리를 펼친다. 지금 흐르는 반주 옆에, 한참 전에 꺼냈던 선율이 있다. 이번에는 소리를 더 채우기 전에 이 부분을 다시 들려줄지부터 생각한다.",
        ],
      },
    ],
  },
  en: {
    title: "The accompaniment continues. How much of the opening remains?",
    summary:
      "Reading the past-input and past-output context bounds in Magenta RealTime 3’s model card, and separating immediate response from the expectation of revisiting an earlier theme.",
    sources: [
      {
        label: "Google DeepMind · Magenta RealTime 3 official model card",
        href: "https://huggingface.co/google/magenta-realtime-3",
      },
    ],
    sections: [
      {
        title: "Returning to the opening",
        paragraphs: [
          "Imagine returning to an opening phrase after about two minutes of playing. Accompaniment that fits the chord just played and accompaniment that picks up the earlier melody are different requests. To the performer it is one piece. I would still want to know which earlier material remains available to the system.",
          "Magenta RealTime 3’s official model card describes responsive accompaniment driven by live audio. I paused at its context description: a maximum receptive field of 40 seconds of past inputs and 20 seconds of past outputs.",
          "Those numbers do not mean that sound arrives 40 seconds late. Responsiveness to the present and the span of past material in context are separate questions. This is a reading of the model card, without generated audio or a listening evaluation.",
          "Suppose a fictional piece introduces a short motif, then returns much later. Hearing a natural continuation of the current chord would not by itself establish that the accompaniment referred to the opening. Even a similar phrase would leave a question about what produced it.",
          "I would not conclude that a melody outside the stated context could never recur. General musical patterns or other conditioning might produce something similar. The point is to avoid adding an undocumented promise that the whole composition is remembered.",
        ],
      },
      {
        title: "Choosing the moment to listen for",
        paragraphs: [
          "For a listening check, I would separate a short improvisation from a performance that revisits an earlier theme. For the latter, I would mark the expected return in a score or note first. This article chooses a situation to examine; it does not report that the listening experiment was completed.",
          "Reintroducing earlier audio or retaining a separate score might be design options. How such information would actually be supplied and interpreted by this model remains untested here. Adding information would not alone establish that a musical intention had been communicated.",
          "A continuing accompaniment can already create a sense of playing together. Expecting it also to answer the opening story would call for keeping the intended moment beside the moment actually heard. Real-time alone would not settle either judgment.",
          "I reopen the opening phrase. Beside the imagined ongoing accompaniment is a melody introduced much earlier. Before asking for more sound, I consider whether to play that part again.",
        ],
      },
    ],
  },
};
