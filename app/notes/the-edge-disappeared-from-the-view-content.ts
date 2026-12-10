import type { Note } from "./notes-data";

export const extractionScopeNote: Note = {
  page: "noteExtractionScope",
  category: "CODE & REPRESENTATION",
  date: "2026-12-10",
  sample: false,
  relatedPages: ["noteMovingChart", "noteDebuggerRun"],
  image: "/a/generated/notes/the-edge-disappeared-from-the-view.webp",
  imageAlt: {
    ko: "연결된 파란 블록 세 개 앞에서 하나를 가리는 종이 창을 손으로 옮기는 그림",
    en: "A hand moves a paper viewing frame that hides one of three connected blue blocks",
  },
  ko: {
    title: "그림에서 사라진 선, 코드에서도 사라졌을까?",
    summary:
      "Projections의 구조 설명을 읽고 같은 연결 목록에 다른 필터를 적용해 봤다. 코드의 변화와 그것을 뽑아 보여주는 규칙의 변화를 나눠 생각했다.",
    sources: [
      {
        label:
          "Projections · Official README: extractor, comparator and renderer",
        href: "https://github.com/githubnext/projections",
      },
    ],
    sections: [
      {
        title: "입력은 같은데 선이 줄었다",
        paragraphs: [
          "Node에서 작은 연결 목록을 두 방식으로 표시해 봤다. 입력은 A에서 B, B에서 C로 이어지는 두 선이다. 모든 연결을 남기면 두 선이 보이지만, 공개로 표시한 대상끼리의 연결만 남기면 B와 C 사이의 선은 빠진다. 입력은 그대로였다.",
          "Projections의 공식 README를 읽다가 만든 예제다. 이 프로젝트는 코드베이스나 변경 내용을 표현하는 프로토타입으로 소개되며, 추출기·비교기·렌더러를 나눠 설명한다. 그림에 도달하기 전에 무엇을 뽑아냈는지 생각하게 되는 구조다.",
          "Projections를 설치하거나 실제 저장소를 분석한 후기는 아니다. 손으로 만든 JSON에서 A와 B는 공개, C는 비공개라는 표시를 두고 필터만 바꿨다. 코드의 의존성을 자동 추출하거나 실제 PR의 차이를 확인한 것도 아니다.",
          "전체 규칙에서는 연결이 둘, 공개 대상끼리만 보는 규칙에서는 하나였다. B에서 C로 가는 입력을 지운 적은 없다. 이 예제에서 바뀐 것은 시스템을 나타내는 원자료가 아니라, 그중 어떤 선을 보여줄지 정한 조건이다.",
          "가상의 코드 리뷰에서 전후 그림을 받았다고 해보자. 선이 하나 줄었으니 의존성이 제거됐다고 읽고 싶다. 하지만 두 그림이 같은 추출 규칙과 범위로 만들어졌는지 모르면, 먼저 그 조건부터 맞춰볼 필요가 있겠다.",
        ],
      },
      {
        title: "비교한 것은 무엇인가",
        paragraphs: [
          "물론 실제 코드에서 관계가 사라졌을 수도 있다. 여기의 예제가 모든 그림 차이를 필터 탓으로 돌리는 근거는 아니다. 차이가 보였다는 관찰에서 코드 변경의 의미로 넘어갈 때, 원자료와 추출 결과를 함께 확인하고 싶은 것이다.",
          "공식 설명에서 비교기는 두 추출 결과의 차이를 구한다. 따라서 내가 비교 대상으로 넘긴 것이 무엇인지가 중요해 보인다. 같은 입력에서 나온 결과라도 규칙을 바꿨다면, 그것을 코드 변화와 같은 종류의 차이라고 조용히 묶고 싶지는 않다.",
          "실행 중 호출 관계를 알고 싶은 경우라면 질문이 또 달라질 수 있다. 이 글의 연결 목록은 실제 호출 기록이 아니다. 예쁜 선과 상자가 어떤 증거를 나타내는지 적어두면, 그 그림으로 답할 수 있는 질문도 분명해질 것 같다.",
          "내가 이런 리뷰 자료를 만든다면 추출한 대상과 사용한 규칙을 그림 옆에 남기겠다. 코드와 규칙이 함께 바뀐 경우에는 둘의 영향을 구분해 볼 방법도 필요하겠다. 이번 작은 예제는 그 구분을 떠올리게 했을 뿐 도구의 정확도를 검증한 것은 아니다.",
          "다시 선이 하나뿐인 결과를 본다. 깔끔해졌지만, 아직 C로 가는 길이 코드에서 없어졌다고 적지는 않는다. 이번에는 그림 옆에 공개 대상만 남겼다는 조건을 먼저 붙인다.",
        ],
      },
    ],
  },
  en: {
    title: "The edge vanished from the view. Did it vanish from the code?",
    summary:
      "A small Node filtering example prompted by Projections’ architecture. Changes to code and changes to extraction rules need separate interpretation.",
    sources: [
      {
        label:
          "Projections · Official README: extractor, comparator and renderer",
        href: "https://github.com/githubnext/projections",
      },
    ],
    sections: [
      {
        title: "The same input, fewer edges",
        paragraphs: [
          "I represented a small connection list two ways in Node. The input contained A to B and B to C. Keeping every connection left two edges; keeping only edges between publicly marked nodes removed B to C from the view. The input stayed unchanged.",
          "Projections’ official README prompted the example. It describes a prototype for representing codebases and changes, separating extractor, comparator and renderer. That structure makes me ask what was extracted before a diagram appeared.",
          "This was not an installation or repository analysis with Projections. The handwritten JSON marked A and B public and C private, then changed only a filter. No real code dependencies or pull request were parsed.",
          "The all-edges rule returned two connections; the public-endpoints-only rule returned one. The input edge from B to C was never deleted. What changed in this example was the selection condition for the representation.",
          "Imagine receiving before-and-after diagrams in a code review. One fewer edge can look like a removed dependency. Without matching extraction rules and scope, I would first want to check those conditions.",
        ],
      },
      {
        title: "What was being compared?",
        paragraphs: [
          "A real code change could of course have removed the relationship. This example does not explain every diagram difference as a filter change. I want the underlying material and extraction beside each other before moving from an observed difference to its meaning.",
          "The official description has the comparator compare two extractions. That makes the chosen inputs important. Changing an extraction rule while keeping source input fixed should not silently become the same kind of claim as a code change.",
          "A question about runtime calls would require different evidence again. The connection list here is not an execution trace. Naming what the boxes and edges represent would clarify which questions the picture can answer.",
          "For my review artifact, I would keep extraction scope and rules beside the diagram. If code and rules changed together, I would want a way to distinguish their effects. This illustration raises that question; it does not validate the tool’s accuracy.",
          "Back at the one-edge result, the view is cleaner. I still would not record that the path to C had vanished from the code. I first add its condition: only public endpoints were retained.",
        ],
      },
    ],
  },
};
