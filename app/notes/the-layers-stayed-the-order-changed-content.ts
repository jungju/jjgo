import type { Note } from "./notes-data";

export const layerOrderNote: Note = {
  page: "noteLayerOrder",
  category: "IMAGES & ORDER",
  date: "2026-12-21",
  sample: false,
  relatedPages: ["noteAssetBoundary"],
  image: "/a/generated/notes/the-layers-stayed-the-order-changed.webp",
  imageAlt: {
    ko: "빨간 원과 파란 사각형이 겹친 투명 시트의 모서리를 들어 올리는 손",
    en: "A hand lifts a transparent sheet where a red circle overlaps a blue square",
  },
  ko: {
    title: "레이어는 그대로인데, 위아래를 바꾸니 달랐다",
    summary:
      "Ming-Image의 RGBA 레이어 설명을 읽고, 두 색을 겹치는 순서만 바꿔 계산했다. 파일 목록이 같아도 다시 모을 순서는 별도로 남길 정보였다.",
    sources: [
      {
        label: "Ming-Image · Design-Layer official model card",
        href: "https://huggingface.co/inclusionAI/Ming-Image-0.2-Design-Layer",
      },
      {
        label:
          "W3C · Compositing and Blending Level 1, simple alpha compositing",
        href: "https://www.w3.org/TR/compositing-1/#simplealphacompositing",
      },
    ],
    sections: [
      {
        title: "같은 두 색으로 나온 다른 숫자",
        paragraphs: [
          "빨강과 파랑을 겹치는 순서만 바꿨는데 계산 결과가 달랐다. 두 색과 투명도는 그대로 두었다. Node에서 만든 작은 수치 예제다. 레이어 파일을 모두 받았다는 말 옆에, 어느 쪽을 위에 놓았는지도 적어야겠다는 생각이 들었다.",
          "Ming-Image의 Design-Layer 모델 카드는 한 이미지를 편집 가능한 RGBA 레이어로 나누는 기능을 설명한다. 캐릭터의 몸과 옷 같은 부분을 앞뒤 가림 순서로 나누는 설명도 있다. 조각이 생긴 뒤 다시 한 화면으로 모으는 장면이 궁금해졌다.",
          "모델을 내려받거나 그림을 분리해본 것은 아니다. 이번에는 흰 바탕 위의 겹친 한 지점만 놓고 계산했다. 빨강의 RGB는 (1, 0, 0), 파랑은 (0, 0, 1), 둘의 알파는 0.5로 정했다. RGB 값은 0에서 1 사이의 같은 좌표계에 있다고 두었다.",
          "W3C의 합성 문서가 설명하는 source-over 방식으로, 불투명한 바탕 위에 새 색을 차례로 올렸다. 이 조건에서는 새 색에 알파를 곱하고, 아래에 이미 있는 색에 나머지 비율을 곱해 더한다. 별도의 혼합 모드나 색 공간 변환은 넣지 않았다.",
          "빨강을 먼저, 파랑을 나중에 올리자 RGB는 (0.5, 0.25, 0.75)였다. 순서를 뒤집어 파랑을 먼저, 빨강을 나중에 올리니 (0.75, 0.25, 0.5)가 나왔다. 같은 두 레이어가 목록에 있어도 마지막 숫자는 달랐다.",
        ],
      },
      {
        title: "파일 목록 옆에 적을 한 줄",
        paragraphs: [
          "이 수치는 실제 PNG를 읽어 얻은 픽셀도, 편집 프로그램의 화면을 비교한 결과도 아니다. 색상 프로필, 마스크, 위치 변환 같은 조건도 다루지 않았다. 특히 이 계산으로 Ming-Image의 분리 품질이나 원래 작업 레이어의 복원 여부를 판단할 수는 없다.",
          "가상의 포스터 전달 작업이라면 파일 두 개를 열 수 있는지 확인한 뒤, 어떤 바탕 위에 어떤 순서로 모을지도 같이 보고 싶다. 내보낸 파일 이름의 정렬 순서가 의도한 앞뒤 순서와 같은지는 아직 확인할 일이다. 이것은 특정 도구가 순서를 잃는다는 지적이 아니라, 받는 쪽에서 내가 확인하고 싶은 항목이다.",
          "수정하기 전의 합성 미리보기를 함께 받는다면 비교할 자리가 생기겠다. 그 화면과 다시 모은 결과가 다르면, 우선 어느 레이어가 위에 있는지부터 보려 한다. 그 뒤에도 차이가 남으면 다른 조건을 확인해야 한다. 이번 숫자 예제는 순서 하나만 바꿨을 때의 차이까지만 보여준다.",
          "두 파일의 목록으로 돌아간다. 빨강, 파랑. 이번에는 그 옆에 파랑이 위라고 적는다. 파일 하나를 더 받은 것은 아닌데, 겹칠 자리가 정해졌다.",
        ],
      },
    ],
  },
  en: {
    title: "The layers stayed. Swapping their order changed the result.",
    summary:
      "A numerical example prompted by Ming-Image’s RGBA layer description. The same two layers produced different results when their stacking order changed.",
    sources: [
      {
        label: "Ming-Image · Design-Layer official model card",
        href: "https://huggingface.co/inclusionAI/Ming-Image-0.2-Design-Layer",
      },
      {
        label:
          "W3C · Compositing and Blending Level 1, simple alpha compositing",
        href: "https://www.w3.org/TR/compositing-1/#simplealphacompositing",
      },
    ],
    sections: [
      {
        title: "The same two colors, different numbers",
        paragraphs: [
          "Changing only the order of red and blue changed the result. Their colors and opacity stayed the same. It was a small numerical example in Node, and it left me wanting one more detail beside a list of delivered layer files: which one goes on top?",
          "Ming-Image’s Design-Layer model card describes decomposing an image into editable RGBA layers. It also discusses character parts arranged by front-to-back occlusion. I wondered about the moment those separate pieces are assembled into one view again.",
          "I did not download the model or decompose an image. Instead, I calculated one overlapping sample over white. Red had RGB (1, 0, 0), blue had (0, 0, 1), and both had alpha 0.5. All RGB values used the same assumed coordinate space from zero to one.",
          "I applied the source-over operation described in W3C’s compositing document, placing each new color over an opaque backdrop. Under these conditions, the new color is weighted by its alpha and the existing color by the remaining fraction. There was no separate blend mode or color-space conversion.",
          "Red first and blue second produced RGB (0.5, 0.25, 0.75). Reversing the order produced (0.75, 0.25, 0.5). Both lists contained the same two layers, yet the final numbers differed.",
        ],
      },
      {
        title: "One line beside the file list",
        paragraphs: [
          "These were not pixels read from PNG files or results compared in an image editor. Color profiles, masks and transforms were outside the example. The calculation cannot assess Ming-Image’s decomposition quality or establish whether original authoring layers were recovered.",
          "For a hypothetical poster handoff, I would want to check how the files are assembled after checking that both open. What is the backdrop, and what is the stacking order? Whether filename sorting matches that intended order would still need checking. This is a receiving-side question, not a finding that a particular tool loses the order.",
          "A composite preview from before the edit would give me something to compare against. If reconstruction differed, I would first check which layer sits on top. Other differences could still require other checks; this example changes only the order.",
          "I return to the list: red, blue. This time, I add that blue goes on top. There is no extra file, but the two now have a place to meet.",
        ],
      },
    ],
  },
};
