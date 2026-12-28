import type { Note } from "./notes-data";

export const recordingFlowNote: Note = {
  page: "noteRecordingFlow",
  date: "2026-12-29",
  category: "NOTES & DATA FLOW",
  sample: false,
  relatedPages: ["noteOnDeviceAi"],
  image: "/a/generated/notes/the-recording-here-the-summary-where.webp",
  imageAlt: {
    ko: "마이크와 펼친 노트가 든 트레이에서 바깥 나무 상자로 이어지는 실을 짚는 손",
    en: "A hand traces a thread from a tray with a microphone and notebook to a separate wooden box",
  },
  ko: {
    title: "녹음 파일은 여기에, 요약은 어디에",
    summary:
      "Anarlog의 처리 단계 설명을 읽고 가상 설정 두 개를 비교했다. 로컬에 저장된 파일만으로 전사와 요약의 처리 위치까지 확인한 것은 아니었다.",
    sources: [
      {
        label: "Anarlog · official README, what runs where and AI settings",
        href: "https://github.com/fastrepl/anarlog",
      },
    ],
    sections: [
      {
        title: "파일 경로 옆에 남길 처리 위치",
        paragraphs: [
          "녹음 파일을 내 폴더에서 찾았다고 해보자. 그 옆에 회의 요약도 저장돼 있다. 이 두 파일을 보고, 요약을 만드는 계산까지 내 컴퓨터에서 했다고 말할 수 있을까. Anarlog의 처리 단계 설명을 읽다가 그 사이가 궁금해졌다.",
          "README는 기기의 오디오 캡처와 로컬 파일·SQLite 저장을 설명하면서, 전사와 요약·채팅의 모델 선택을 별도로 다룬다. 기기 안의 모델이나 로컬 서버를 쓸 수도 있고 선택한 제공자를 쓸 수도 있다. 파일이 놓이는 곳과 처리를 맡기는 곳을 따로 읽을 필요가 있었다.",
          "가상의 설정표 두 개를 만들어봤다. 둘 다 캡처와 저장, 전사는 로컬로 적었다. 요약 칸만 하나는 로컬, 다른 하나는 외부로 정했다. Node에서 이 네 칸을 모두 확인하면 결과가 달랐지만, 캡처와 저장만 보는 것으로는 두 표를 나눌 수 없었다.",
          "이 표는 Anarlog에 넣는 실제 설정 형식이 아니다. 앱을 설치하거나 회의를 녹음하지 않았고, 외부 요청이 나가는지 관측하지도 않았다. 정해놓은 네 칸을 비교한 것뿐이므로, 첫 표의 값이 모두 로컬이라고 해서 실제 프로그램의 모든 통신이 없다고 확인된 것은 아니다.",
          "회의 노트 도구를 고르는 가상의 자리라면 요약에 어떤 입력을 보내는지, 어느 제공자가 받는지를 함께 확인하고 싶다. 전사 모델을 로컬로 골랐다는 사실만으로 그다음 요약 모델의 위치까지 정해졌다고 읽지는 않으려 한다. 동기화나 공유, 검색 같은 별도 기능도 이 네 칸 밖에 남아 있다.",
          "Anarlog 문서가 선택지를 나누어 적은 점이 도움이 됐다. 다만 문서를 읽은 일과 내가 고른 버전·설정이 그대로 동작하는지 확인하는 일은 여전히 떨어져 있다. 이번 글은 통신 검사나 보안 인증 결과가 아니라, 사용 전에 확인하고 싶은 경로에 관한 메모다.",
          "다시 로컬 폴더의 녹음과 요약 파일을 떠올린다. 파일 경로 옆에 처리 위치라는 칸을 하나 더 적는다. 같은 폴더로 돌아온 결과라도, 그 사이의 길은 따로 남기고 싶다.",
        ],
      },
    ],
  },
  en: {
    title: "The recording is here. Where is the summary made?",
    summary:
      "Two fictional processing plans prompted by Anarlog’s documentation. Local files alone did not establish where transcription and summarization happen.",
    sources: [
      {
        label: "Anarlog · official README, what runs where and AI settings",
        href: "https://github.com/fastrepl/anarlog",
      },
    ],
    sections: [
      {
        title: "Processing location beside the file path",
        paragraphs: [
          "Imagine finding a recording in a local folder, with a meeting summary beside it. Would those two files establish that the summary was computed on the same computer? Anarlog’s description of its processing stages prompted the question.",
          "The README describes device audio capture and local files and SQLite storage, while treating transcription and summary/chat model choices separately. Those stages can use on-device models, a local server or a selected provider. Storage location and processing location needed separate reading.",
          "I made two fictional plans. Both assigned capture, storage and transcription to local processing. Only the summary field differed: local in one and remote in the other. A Node check across all four fields distinguished them; capture and storage alone did not.",
          "These were not actual Anarlog configuration files. I did not install it, record a meeting or observe outbound requests. All-local values in this four-field plan therefore do not establish that a real application makes no network connections.",
          "For a hypothetical meeting-notes choice, I would want to know what input is sent for summarization and which provider receives it. Selecting local transcription would not settle the summary model’s location. Sync, sharing and search are additional flows outside these four fields.",
          "The document’s separation of the choices helped me frame those questions. Reading it still differs from checking the behavior of a particular version and configuration. This is a note about paths I would examine, not a network audit or security certification.",
          "I return to the imagined local recording and summary. Beside the file path, I add a field for processing location. Results can come back to the same folder while the path between them still needs recording.",
        ],
      },
    ],
  },
};
