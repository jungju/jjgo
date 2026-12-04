import type { Note } from "./notes-data";

export const counterSaveNote: Note = {
  page: "noteCounterSave",
  category: "STATE & SAVING",
  date: "2026-12-05",
  sample: false,
  relatedPages: ["noteConnectedState", "noteFormAfterError"],
  image: "/a/generated/notes/the-counter-changed-before-the-save.webp",
  imageAlt: {
    ko: "바뀐 화면 표시와 떨어진 보관 상자 사이의 실을 손으로 잇는 종이 그림",
    en: "A hand holds a thread between a changed display and a separate archive box",
  },
  ko: {
    title: "화면 숫자가 바뀌었다고, 저장도 끝났을까?",
    summary:
      "Declare의 반응형 카운터 예제에서 떠올린 가상의 저장 화면. 빠른 화면 반응과 서버 저장의 완료를 나눠 생각했다.",
    sources: [
      {
        label: "Declare · Official README: reactive counter example",
        href: "https://github.com/davidtemkin/declarelang",
      },
    ],
    sections: [
      {
        title: "누르자마자 바뀐 숫자",
        paragraphs: [
          "가상의 화면에서 버튼을 누른다. 숫자가 하나 올라간다. 손끝에 반응이 돌아왔으니 잘된 것 같다. 그런데 이 숫자를 다른 기기에서도 볼 수 있어야 한다면, 지금 무엇까지 끝난 걸까.",
          "Declare의 공식 README에는 클릭으로 상태를 바꾸면 표시 문구가 따라 바뀌는 카운터 예제가 있다. 화면의 관계를 선언하는 방식이 간결하게 드러난다. 이 예제를 읽다가 화면이 바뀐 다음의 일을 생각했다.",
          "Declare를 설치하거나 실행한 후기는 아니다. 카운터 예제 자체가 서버 저장을 약속한다는 뜻도 아니다. 여기서는 별도로 저장 요청을 보내는 가상의 앱을 놓고, 로컬 화면과 저장 결과를 나눠 본다.",
          "버튼을 누르는 즉시 숫자를 바꾸는 선택은 자연스러울 수 있다. 응답을 기다리는 동안에도 무엇을 눌렀는지 알 수 있다. 다만 숫자가 바뀌었다는 사실만으로 서버가 값을 받아 보관했다고 설명할 수는 없다.",
          "가령 숫자를 올린 뒤 보낸 요청이 실패했다고 해보자. 화면은 바뀐 숫자를 보여주고 있는데 저장은 끝나지 않았다. 이 상태에서 바로 다른 화면으로 이동한다면, 돌아왔을 때 어떤 값을 보게 될지 독자가 짐작해야 할 수도 있다.",
        ],
      },
      {
        title: "숫자 옆에 남겨둘 상태",
        paragraphs: [
          "이런 앱을 만든다면 변경된 값과 저장 상태를 함께 보고 싶다. 저장 중인지, 실패했는지, 다시 시도할 일이 남았는지. 어떤 표시와 복구 방식이 맞는지는 실제 작업의 성격에 따라 정할 일이지만, 완료하지 않은 일을 완료했다고 보이게 하고 싶지는 않다.",
          "실패했다고 항상 숫자를 즉시 되돌리는 것만이 답은 아닐 것이다. 사용자가 이미 다음 수정을 했을 수도 있다. 가상의 이 상황에서도 어느 요청에 대한 응답인지와 사용자의 현재 입력을 맞춰볼 필요가 생긴다.",
          "화면을 자동으로 갱신하는 관계를 잘 적는 일과, 요청·응답에 맞춰 저장 상태를 정하는 일은 이어져 있지만 같은 일은 아니다. 새 UI 언어를 쓴다는 이유만으로 뒤쪽의 선택까지 끝났다고 생각하지 않으려 한다.",
          "이 글에서는 실제 네트워크 실패를 재현하거나 기기 간 저장을 시험하지 않았다. 예쁜 카운터를 보고 떠올린 설계 질문이다. 실제 앱에서는 저장의 기준과 실패 후 동작을 정한 뒤 그 흐름을 확인해야겠다.",
          "처음의 버튼을 다시 누른다. 숫자가 올라간다. 이번에는 그 옆에 아직 저장 중이라는 표시도 있다. 반응이 빠르다는 것과 일이 끝났다는 것을 한 화면에서 다르게 읽을 수 있으면 좋겠다.",
        ],
      },
    ],
  },
  en: {
    title: "The counter changed. Has saving finished?",
    summary:
      "A fictional save flow prompted by Declare’s reactive counter example. A responsive display and completed server persistence are different observations.",
    sources: [
      {
        label: "Declare · Official README: reactive counter example",
        href: "https://github.com/davidtemkin/declarelang",
      },
    ],
    sections: [
      {
        title: "A number that changes immediately",
        paragraphs: [
          "Imagine pressing a button and watching a number rise. The interface responds, so the action feels successful. If the same number must be available on another device, what has actually finished?",
          "Declare’s official README includes a counter whose displayed text follows a state change on click. The example makes a reactive UI relationship concise. Reading it led me to think about what could come after that visible change.",
          "This is not a hands-on Declare review, and the counter example does not promise server persistence. I am considering a fictional app with a separate save request, distinguishing local display from the saved result.",
          "Updating the number immediately can be a reasonable choice. It acknowledges the action while a response is pending. The changed number alone would not establish that a server has accepted and stored the value.",
          "Suppose the request sent after the increment fails. The screen shows the new number, but saving has not completed. If the reader navigates away now, they may have to guess what will appear on returning.",
        ],
      },
      {
        title: "The status beside the number",
        paragraphs: [
          "If I built this app, I would want the changed value and save status visible together: pending, failed or needing another attempt. The presentation and recovery policy depend on the work, but unfinished saving should not look completed.",
          "Immediately rolling the number back would not always settle the problem either. The user may already have made another edit. Even this fictional case needs a way to relate a response to its request and the current input.",
          "Declaring a relationship that updates a view and managing save state across requests and responses are connected, but different tasks. A new UI language would not by itself settle the latter decisions.",
          "No network failure or cross-device persistence was tested here. This is a design question prompted by a counter example. An actual app would need a defined save contract and checks of its failure and recovery flow.",
          "I press the imaginary button again. The number rises, and a pending-save indicator remains beside it. I would like a responsive interface and a finished operation to be readable as different things.",
        ],
      },
    ],
  },
};
