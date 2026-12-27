import type { Note } from "./notes-data";

export const screenPointNote: Note = {
  page: "noteScreenPoint",
  date: "2026-12-28",
  category: "IMAGES & COORDINATES",
  sample: false,
  relatedPages: ["noteSharedWindow"],
  image: "/a/generated/notes/the-point-on-the-smaller-screen.webp",
  imageAlt: {
    ko: "같은 위치에 붉은 점이 있는 크고 작은 종이 지도를 실로 연결하고 디바이더를 든 손",
    en: "Large and small paper maps with coral dots, connected by threads beside a hand-held divider",
  },
  ko: {
    title: "작아진 화면의 점은 어디를 가리킬까",
    summary:
      "NOCA의 화면 작업 설명을 읽고 가상의 사각형을 절반으로 줄여봤다. 점을 원래 화면으로 옮기려면 좌표 옆에 그림의 크기도 필요했다.",
    sources: [
      {
        label: "NVIDIA · NOCA official README",
        href: "https://github.com/NVIDIA/NOCA",
      },
    ],
    sections: [
      {
        title: "점 옆에 그림의 크기를 적는다",
        paragraphs: [
          "점은 오른쪽 아래에 그대로 있는 것처럼 보이는데 좌표는 달라졌다. 가로와 세로를 절반으로 줄인 가상의 사각형에서 계산해본 결과다. 원래 (1440, 810)이던 점은 작은 쪽에서는 (720, 405)가 됐다.",
          "원본 크기는 1920×1080, 축소본은 960×540으로 정했다. 왼쪽 위를 원점으로 두고, 잘라내거나 여백을 더하지 않은 채 같은 비율로 줄인다고 가정했다. 두 좌표에 각각 0.5를 곱했고, 다시 두 배 했을 때 원래 숫자로 돌아오는지도 Node에서 확인했다.",
          "NOCA의 README는 AI가 대상 컴퓨터의 데스크톱·브라우저·터미널을 넘나드는 실험 흐름을 설명한다. 그 설명을 읽다가, 에이전트가 보고 있는 그림과 행동을 보낼 화면의 크기를 함께 확인하고 싶어졌다. 어느 컴퓨터인지를 정한 뒤에도 어느 좌표계인지가 남는다.",
          "이번에는 실제 화면을 캡처하거나 클릭하지 않았다. NOCA를 설치하거나 특정 모델의 좌표 출력을 시험한 것도 아니다. 정해놓은 두 사각형의 숫자만 변환했으므로, 제품의 클릭 정확도나 오류를 판단할 수는 없다.",
          "가상의 축소 화면에서 점을 찾았다면, 원래 화면에 행동을 보내기 전에 그 점이 어떤 크기의 그림에서 나온 것인지 남기고 싶다. 이 예제처럼 단순히 반으로 줄인 경우에는 역변환할 수 있었다. 하지만 잘라낸 화면이나 여백이 붙은 그림이라면 이번 곱셈만으로는 충분하지 않겠다.",
          "실제 환경에서는 화면 배율이나 브라우저 확대도 따로 확인해야 한다. 여기서는 그 동작을 재현하지 않았으니, 보이는 점이 어긋났다는 이유만으로 모델이 대상을 잘못 찾았다고 결론 내릴 수는 없다. 어떤 변환을 거쳤는지 먼저 알아야 한다.",
          "점 옆에 (720, 405)만 적혀 있던 기록에 960×540을 덧붙인다. 이번 계산에서는 그 두 숫자까지 있어야 원래 화면으로 돌아갈 자리가 생겼다.",
        ],
      },
    ],
  },
  en: {
    title: "Where does the point on the smaller screen lead?",
    summary:
      "A rectangle-scaling example prompted by NOCA’s screen workflows. Returning a point to its original frame required the image dimensions beside the coordinates.",
    sources: [
      {
        label: "NVIDIA · NOCA official README",
        href: "https://github.com/NVIDIA/NOCA",
      },
    ],
    sections: [
      {
        title: "Dimensions beside a point",
        paragraphs: [
          "The point seemed to remain near the lower-right corner, but its coordinates changed. In an assigned rectangle scaled to half its width and height, (1440, 810) became (720, 405).",
          "I set the original size to 1920 by 1080 and the smaller one to 960 by 540. Both used a top-left origin, with no cropping or padding and the same aspect ratio. In Node, I multiplied both coordinates by 0.5 and checked that doubling them recovered the original pair.",
          "NOCA’s README describes experiments in which an agent works across a target computer’s desktop, browser and terminal. It prompted me to ask about the dimensions of the picture an agent sees and the screen receiving an action. Choosing the target computer still leaves a coordinate frame to identify.",
          "I did not capture a screen or perform a click, install NOCA or test any model’s coordinate output. The calculation transformed numbers for two assigned rectangles. It cannot establish a product’s pointing accuracy or diagnose a defect.",
          "For a point found in a hypothetical reduced image, I would retain the image dimensions before sending an action to the original screen. This simple half-scale example was reversible. A crop or padded image would require more than this multiplication.",
          "Display scaling and browser zoom would need separate checks in a real environment. They were not reproduced here, so a misplaced visible point would not by itself establish that a model had identified the wrong target. I would first want to know which transformations occurred.",
          "Beside the recorded point (720, 405), I add 960 by 540. In this calculation, those dimensions give the point somewhere to return to.",
        ],
      },
    ],
  },
};
