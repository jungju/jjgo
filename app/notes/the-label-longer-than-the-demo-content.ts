import type { Note } from "./notes-data";

export const longLabelNote: Note = {
  page: "noteLongLabel",
  category: "COMPONENTS & CONTENT",
  date: "2026-12-02",
  sample: false,
  relatedPages: ["noteFormAfterError", "noteEmojiLength"],
  image: "/a/generated/notes/the-label-longer-than-the-demo.webp",
  imageAlt: {
    ko: "작은 파란 버튼이 든 액자 옆으로 긴 노란 종이 띠를 펼치는 손",
    en: "A hand unfolding a long ochre ribbon beside a framed small blue button",
  },
  ko: {
    title: "예제의 저장 버튼보다 문구가 길어졌을 때",
    summary:
      "Astrobook의 컴포넌트 예제 설명에서 떠올린 가상의 버튼. 짧은 기본 문구와 긴 실제 문구가 같은 질문을 던지는지 생각했다.",
    sources: [
      {
        label: "Astrobook · Official README: stories and args",
        href: "https://github.com/ocavue/astrobook",
      },
    ],
    sections: [
      {
        title: "짧은 이름으로 시작한 화면",
        paragraphs: [
          "가상의 저장 버튼을 하나 놓아보자. 예제에는 ‘저장’이라고 적혀 있다. 좁은 화면에서도 여유가 있고, 옆 버튼과 나란히 놓인다. 그런데 실제로 넣을 문구가 ‘변경 내용을 저장하고 계속하기’라면 같은 장면일까.",
          "Astrobook의 공식 README에서 컴포넌트 예제를 모아 확인하는 방식을 읽었다. 이야기 파일에 args를 두어 예제를 정의할 수 있다. 짧은 버튼 이름을 바꾸는 것만으로도 다른 질문을 만들 수 있겠다는 생각이 들었다.",
          "Astrobook을 설치해 본 후기는 아니다. 여기의 버튼과 문구는 가상의 검토 사례다. 도구의 결함이나 실제 줄바꿈 결과를 보고하는 대신, 예제에 어떤 내용을 남겨둘지 생각해 본다.",
          "짧은 문구는 시작하기 편하다. 버튼의 색과 여백, 기본 모양을 보기에도 좋다. 다만 그 상태만 확인했다면 긴 문구가 들어왔을 때의 읽는 순서와 주변 요소의 자리는 아직 보지 않은 셈이다.",
          "가령 좁은 설정 창에서 취소 버튼 옆에 이 긴 저장 버튼을 놓는다고 해보자. 문구를 줄일지, 줄바꿈을 허용할지, 버튼을 다음 줄로 보낼지는 화면의 목적에 따라 달라질 수 있다. 어느 선택이 맞는지는 실제 배치에서 확인할 일이다.",
        ],
      },
      {
        title: "예제에 남겨둘 긴 문구",
        paragraphs: [
          "문구를 임의로 줄여 화면을 맞추면 원래 약속한 행동이 달라질 수도 있다. 저장만 하는지, 다음 단계로도 이동하는지 알리려고 길어진 이름이라면 특히 그렇다. 보기 좋은 폭을 얻는 동안 필요한 설명을 잃고 싶지는 않다.",
          "이런 예제를 만든다면 짧은 기본 상태 옆에 긴 문구를 쓰는 상태도 남겨두고 싶다. 다른 언어의 문구나 실제로 들어올 법한 이름을 넣는 것도 생각해 볼 수 있다. 무조건 긴 문장 하나면 모든 경우를 대표한다는 뜻은 아니다.",
          "분리된 예제를 본 뒤에는 앱 안의 자리로도 돌아가야겠다. 제목과 설명, 오류 안내가 함께 있는 화면에서 같은 버튼을 보았을 때도 다음 행동을 찾을 수 있는지. 컴포넌트만 보던 화면과 전체 흐름의 질문은 조금 다르다.",
          "공식 문서는 지원하는 이야기 형식이 Storybook 형식의 제한된 일부라고 설명한다. 따라서 기존 예제가 모두 그대로 옮겨진다고 가정하지는 않겠다. 이 글에서는 그 호환성이나 실제 렌더링을 시험하지 않았다.",
          "다시 예제의 버튼으로 돌아온다. 짧은 ‘저장’ 옆에 긴 이름을 가진 예제를 하나 더 남긴다. 다음에 누군가 여백을 고칠 때, 그 문구도 같이 보게 하고 싶다.",
        ],
      },
    ],
  },
  en: {
    title: "When the label outgrows the demo button",
    summary:
      "A fictional button prompted by Astrobook’s component examples. A short default label and longer real content can ask different design questions.",
    sources: [
      {
        label: "Astrobook · Official README: stories and args",
        href: "https://github.com/ocavue/astrobook",
      },
    ],
    sections: [
      {
        title: "Starting with a short label",
        paragraphs: [
          "Imagine a Save button in a component example. Its short label fits comfortably beside another button, even in a narrow view. Would “Save changes and continue” pose the same question?",
          "Astrobook’s official README describes collecting component examples and defining them with args in story files. Changing a short label seemed a small way to ask a different design question.",
          "This is not a hands-on Astrobook review. The button and screen are fictional. Rather than report a product defect or an observed line break, I am considering what content to keep in an example.",
          "A short label is a convenient starting point for color, spacing and basic appearance. Checking only that state would still leave the reading order and neighboring elements with longer content unexamined.",
          "Suppose the longer button sits next to Cancel in a narrow settings panel. Shortening the words, allowing wrapping or moving a button onto another row may serve different purposes. The actual layout would need checking before choosing.",
        ],
      },
      {
        title: "Keeping the longer example",
        paragraphs: [
          "Shortening text merely to fit can also change the promised action. If the extra words explain that saving moves to another step, a cleaner width could come at the cost of useful information.",
          "I would keep a longer-label example beside the default state. A translation or a plausible real name could supply another case. One arbitrarily long sentence would not stand in for every kind of content.",
          "After the isolated example, I would return to its place in the app. With a heading, explanation and error message nearby, can the reader still find the next action? The component view and the full flow ask different questions.",
          "The official documentation describes compatibility with only a limited subset of Storybook’s story format. I would not assume every existing story transfers unchanged. Compatibility and runtime rendering were not tested for this article.",
          "Back at the examples, I leave a longer label beside Save. When someone adjusts the spacing next time, I would like those words to be there too.",
        ],
      },
    ],
  },
};
