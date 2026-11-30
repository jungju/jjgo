import type { Note } from "./notes-data";

export const plainEmailLinkNote: Note = {
  page: "notePlainEmailLink",
  category: "EMAIL & CONTENT",
  date: "2026-12-01",
  sample: false,
  relatedPages: ["noteSoftWrapCopy", "noteReplyAccount"],
  image: "/a/generated/notes/the-button-in-the-plain-text-email.webp",
  imageAlt: {
    ko: "파란 봉투 앞의 종이 두 장에서 버튼 모양과 사라진 버튼 자리를 각각 실로 작은 문에 연결한 그림",
    en: "Two sheets beside a blue envelope preserve a thread to a small doorway, with and without a button shape",
  },
  ko: {
    title: "이메일을 텍스트로 읽으면 버튼은 어디로 갈까?",
    summary:
      "Hyper Elements의 HTML·텍스트 출력 설명을 읽고 작은 HTML에서 글자를 추출해 봤다. 버튼 이름과 목적지 주소가 각각 어디에 남는지 확인한 기록.",
    sources: [
      {
        label: "Hyper Elements · Official README: email HTML and text outputs",
        href: "https://github.com/hyper-elements/hyper-elements",
      },
      {
        label: "MDN · HTMLElement.innerText",
        href: "https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/innerText",
      },
    ],
    sections: [
      {
        title: "버튼 이름만 남았을 때",
        paragraphs: [
          "작은 HTML을 직접 만들었다. ‘영수증이 준비됐습니다’라는 제목 아래 파란 ‘영수증 보기’ 링크를 버튼처럼 놓았다. 브라우저에서는 어디를 눌러야 할지 바로 보였다. 그런데 그 화면의 글자만 꺼내면 어디로 가야 하는지도 남을까.",
          "Hyper Elements의 공식 README를 읽다가 해본 확인이다. 이 라이브러리는 같은 콘텐츠를 여러 형식에 재사용하는 방식을 소개하고, 이메일 렌더링 예제에서는 HTML과 일반 텍스트를 함께 돌려준다. 두 출력을 나란히 둔 부분이 눈에 남았다.",
          "라이브러리를 설치해 시험한 것은 아니다. 직접 만든 HTML을 로컬 Chromium에서 열고 main 요소의 innerText를 읽었다. 결과에는 제목과 ‘영수증 보기’가 있었지만, 링크의 목적지 주소는 없었다.",
          "HTML의 href 속성을 따로 읽으면 주소는 그대로 있었다. 이번 예제의 주소는 https://example.com/receipts/demo-42 라는 가짜 영수증 경로다. 그 주소로 이동하거나 메일을 보내지는 않았다. 보이는 글자를 추출한 결과와 링크의 속성이 서로 다른 정보를 담고 있음을 확인한 것이다.",
          "MDN은 innerText를 렌더링된 텍스트 내용이라고 설명한다. 이 속성만 읽은 내 작은 추출 방식에서 주소가 빠졌다고 해서, 모든 HTML 변환기나 Hyper Elements의 텍스트 출력도 그렇다고 말할 수는 없다. 실제로 확인한 범위는 이 HTML과 이 추출 방식까지다.",
        ],
      },
      {
        title: "모양 없이 이어갈 다음 행동",
        paragraphs: [
          "다음에는 추출된 문장 아래에 목적지 주소를 명시한 텍스트를 직접 구성했다. ‘영수증 보기’라는 이름과, 어느 주소를 열면 되는지가 함께 남았다. 파란 테두리는 사라졌지만 다음 행동을 찾을 재료는 돌아왔다.",
          "이것을 실제 알림 메일로 만드는 가상 상황이라면, HTML 쪽 버튼이 예쁘다는 확인과 텍스트 쪽에서 목적지를 찾을 수 있다는 확인을 따로 해보고 싶다. 주소가 적혀 있어도 실제 메일 프로그램에서 어떻게 표시되는지는 다시 볼 일이다. 이번 로컬 예제로 전달이나 호환성까지 검증한 것은 아니다.",
          "버튼을 그림으로만 생각하면 텍스트 버전에서는 빼도 될 것 같다. 그런데 이 버튼이 맡던 일은 배경색보다 링크 이름과 목적지에 가깝다. 모양을 덜어내는 동안 그 일까지 덜어내지는 않았는지 궁금해진다.",
          "공통 콘텐츠를 한곳에서 관리하는 방식은 여전히 반갑다. 바꿀 곳이 줄어드는 만큼, 각 출력에서 읽는 사람이 무엇을 할 수 있는지도 나란히 확인하고 싶다. 같은 제목과 문장이 있다는 것만으로 같은 행동을 할 수 있는 것은 아니니까.",
          "다시 ‘영수증 보기’라는 한 줄을 본다. 이번에는 그 아래 주소가 있다. 버튼의 색을 고르기 전에, 색이 없어졌을 때도 찾아갈 곳이 남는지부터 보게 됐다.",
        ],
      },
    ],
  },
  en: {
    title: "Where does the button go in a plain-text email?",
    summary:
      "A Hyper Elements documentation detail prompted a small HTML extraction check. The button’s label and destination did not live in the same place.",
    sources: [
      {
        label: "Hyper Elements · Official README: email HTML and text outputs",
        href: "https://github.com/hyper-elements/hyper-elements",
      },
      {
        label: "MDN · HTMLElement.innerText",
        href: "https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/innerText",
      },
    ],
    sections: [
      {
        title: "Only the label remained",
        paragraphs: [
          "I made a small HTML fixture: a heading saying the receipt was ready, followed by a blue link styled as a “View receipt” button. The browser made the next action obvious. Would extracting only the visible words preserve where that action led?",
          "Hyper Elements’ official README prompted the check. It presents content reused across formats, and its email rendering example returns both HTML and plain text. Seeing those two outputs side by side caught my attention.",
          "This was not a trial of the library. I opened my handwritten HTML in local Chromium and read the main element’s innerText. The result contained the heading and the Korean label “영수증 보기” (“View receipt”), but not the link’s destination.",
          "Reading the href attribute separately still returned the address. The fixture used the fictional receipt path https://example.com/receipts/demo-42. No navigation or email send occurred. The check compared information in rendered text with information in the link attribute.",
          "MDN describes innerText as rendered text content. A missing address in my deliberately simple extraction does not establish the behavior of every HTML converter or of Hyper Elements’ text output. Only this HTML and this extraction were checked.",
        ],
      },
      {
        title: "The next action without the shape",
        paragraphs: [
          "Next I manually constructed a text alternative with the destination below the extracted words. It retained both the action label and an address to open. The blue shape was gone, but the information needed to find the destination was back.",
          "For a fictional notification email, I would check an appealing HTML button separately from a usable destination in the text alternative. Even with a written URL, its display in an actual mail program would need checking. This local fixture did not test delivery or client compatibility.",
          "Thinking of a button as decoration makes it seem expendable in a text version. Yet its work here belongs more to the label and destination than to the background color. I want to know whether removing its appearance also removed that work.",
          "Keeping shared content in one place remains appealing. With fewer places to edit, I would still compare what a reader can do in each output. Matching headings and sentences alone need not preserve the same next action.",
          "Back at the line “View receipt,” there is now an address below it. Before choosing the button’s color, I find myself checking whether its destination survives without that color.",
        ],
      },
    ],
  },
};
