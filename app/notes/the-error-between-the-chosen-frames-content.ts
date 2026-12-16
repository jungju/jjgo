import type { Note } from "./notes-data";

export const selectedFramesNote: Note = {
  page: "noteSelectedFrames",
  category: "VIDEO & EVIDENCE",
  date: "2026-12-17",
  sample: false,
  relatedPages: ["noteSameFrame", "noteWikiSource"],
  image: "/a/generated/notes/the-error-between-the-chosen-frames.webp",
  imageAlt: {
    ko: "필름 띠의 파란 장면들 사이 노란 삼각형을 살피려고 종이 틀을 들어 올리는 손",
    en: "A hand lifts a paper viewing mat over a filmstrip with an ochre triangle between blue frames",
  },
  ko: {
    title: "고른 장면 사이에 남은 오류",
    summary:
      "Clipy의 장면 선택 설명을 읽고, 짧은 오류 구간과 선택한 두 시점을 손으로 만든 시간표에서 비교했다. 선택된 장면에 보이지 않는다는 말의 범위를 생각했다.",
    sources: [
      {
        label:
          "Clipy · Official README: transcript, selected moments and screenshots",
        href: "https://github.com/clipy-recorder/clipy",
      },
    ],
    sections: [
      {
        title: "두 장면은 멀쩡했다",
        paragraphs: [
          "오류가 보이도록 정한 구간은 있었는데, 고른 두 장면에는 오류가 없었다. Node에서 손으로 만든 시간표의 결과다. 550밀리초부터 650밀리초 직전까지만 오류가 보인다고 두고, 0밀리초와 1,000밀리초를 골랐다. 두 지점은 그 구간 밖이었다.",
          "600밀리초를 따로 확인하니 오류가 보인다는 값이 나왔다. 실제 영상을 찍거나 프레임을 읽은 실험은 아니다. 언제 무엇이 보이는지 조건을 정한 작은 모형이다. 선택한 지점 두 개와 그 사이 구간을 구분하려고 만들었다.",
          "Clipy의 공식 README를 읽다가 이 시간표를 떠올렸다. 문서는 녹화에서 전사문과 주요 순간을 만들고, 골라낸 순간마다 스크린샷을 뽑아 시각 정보와 함께 에이전트가 읽는 자료로 묶는 흐름을 설명한다. 긴 녹화를 다시 찾을 때 이런 연결은 쓸모가 있겠다.",
          "다만 내가 임의로 고른 0과 1,000밀리초는 Clipy의 추출 간격이 아니다. 도구를 설치하거나 오류를 놓치는지 시험하지 않았다. 이 예제가 말할 수 있는 것은, 선택한 순간에 없다는 관찰과 전체 구간에 없다는 판단 사이에 확인할 자리가 남는다는 점이다.",
        ],
      },
      {
        title: "다시 열어볼 구간을 남긴다",
        paragraphs: [
          "가상의 버그 보고서에 저장 버튼을 누른 뒤 잠깐 오류가 떴다는 설명이 있다고 해보자. 첨부된 두 스크린샷은 둘 다 멀쩡하다. 여기서 설명한 사람이 틀렸다고 결론 내리기보다, 어떤 장면을 뽑았고 그 앞뒤에 무엇이 있었는지부터 보고 싶다.",
          "문제가 계속 보이는 상태라면 한 장으로도 충분한 정보를 줄 수 있다. 아주 짧게 나타났다가 사라지는 문제라면 필요한 자료가 달라질 수 있겠다. 어느 장면을 남길지의 선택은 독자가 다음에 확인할 수 있는 범위에도 영향을 준다.",
          "내가 이런 보고서를 넘긴다면 선택된 장면을 원래 구간으로 돌아갈 수 있게 묶어두고 싶다. 오류라고 설명한 시점의 앞뒤도 열어볼 수 있게 말이다. 그렇다고 장면을 더 골랐다는 이유만으로 모든 변화가 관측됐다고 쓰지는 않겠다.",
          "오류가 보이는 장면을 찾더라도 원인까지 알아낸 것은 아니다. 어떤 입력이나 상태에서 생겼는지, 다시 같은 조건으로 보이는지는 다른 확인이 필요하다. 먼저 확보하고 싶은 것은 고칠 코드에 대한 추측보다 함께 가리킬 수 있는 관찰이다.",
          "다시 두 개의 깨끗한 지점 사이를 본다. 그 가운데에는 모형에서 정한 짧은 100밀리초가 있다. 이번에는 오류가 없었다고 적는 대신, 어느 지점을 봤는지부터 남긴다.",
        ],
      },
    ],
  },
  en: {
    title: "The error between the chosen frames",
    summary:
      "A synthetic timeline prompted by Clipy’s moment-selection description. Two clean samples did not describe the brief interval between them.",
    sources: [
      {
        label:
          "Clipy · Official README: transcript, selected moments and screenshots",
        href: "https://github.com/clipy-recorder/clipy",
      },
    ],
    sections: [
      {
        title: "Both chosen moments looked normal",
        paragraphs: [
          "An error interval existed in the model, yet neither chosen moment showed it. In Node, I defined an error as visible from 550 milliseconds up to, but not including, 650. I selected zero and 1,000 milliseconds. Both were outside that interval.",
          "Checking 600 milliseconds returned true. This did not capture a video or decode frames. It was a handwritten time predicate, built to distinguish two selected points from the interval between them.",
          "Clipy’s official README prompted the example. It describes producing a transcript and key moments from a recording, extracting a screenshot for each chosen moment, then packaging those references and timestamps for an agent. Such connections could make a long recording easier to revisit.",
          "My zero and 1,000 milliseconds are not Clipy’s extraction cadence. No installation or missed-error test was performed. The example only leaves a gap to examine between an observation about chosen moments and a judgment about the whole interval.",
        ],
      },
      {
        title: "Keeping an interval to revisit",
        paragraphs: [
          "Imagine a bug report saying that a brief error appeared after Save. Both attached screenshots look normal. Before deciding the report was mistaken, I would want to know which moments were selected and what happened around them.",
          "A persistent error might be well illustrated by one screenshot. A fleeting state could require different material. Choosing what to retain also shapes what the next reader can check.",
          "For such a handoff, I would keep a route from the selected frame to its original interval, including the moments around the reported issue. Selecting more frames would still not, by itself, establish that every change had been observed.",
          "Finding an error frame would not establish its cause either. The triggering input, relevant state and repeatability would need other checks. Before guessing at code to change, I would want an observation both people could point to.",
          "I return to the interval between the two clean points. The model places a short hundred milliseconds there. Instead of writing that no error occurred, I first record which points were checked.",
        ],
      },
    ],
  },
};
