import type { Note } from "./notes-data";

export const pidLifetimeNote: Note = {
  page: "notePidLifetime",
  date: "2026-12-27",
  category: "SYSTEMS & TIME",
  sample: false,
  relatedPages: ["noteQueryMembership"],
  image: "/a/generated/notes/the-same-pid-a-different-run.webp",
  imageAlt: {
    ko: "연필과 소포 카드가 든 두 나무 서랍에 서로 다른 실을 연결하는 손",
    en: "A hand connects separate threads to wooden drawers holding pencil and parcel cards",
  },
  ko: {
    title: "같은 PID였지만, 시작은 두 번이었다",
    summary:
      "Argus의 기록 기능을 읽고 가상의 프로세스 두 기록을 묶어봤다. 번호만 같다는 사실로 과거와 지금을 한 실행으로 이을 수는 없었다.",
    sources: [
      {
        href: "https://github.com/Ray-lea/Argus/blob/main/readme/README.ko.md",
        label: "Argus · official README, history features",
      },
      {
        href: "https://learn.microsoft.com/en-us/windows/win32/procthread/process-handles-and-identifiers",
        label: "Microsoft · Process handles and identifiers",
      },
    ],
    sections: [
      {
        title: "번호 옆의 시작 시각",
        paragraphs: [
          "번호는 42로 같았는데 시작 시각은 달랐다. 직접 만든 두 기록을 PID만으로 묶으면 한 묶음, 시작 시각까지 넣으면 두 묶음이 됐다. 같은 번호를 같은 실행으로 읽어도 될지 확인해본 작은 예제다.",
          "가상의 첫 기록은 9시에 시작한 편집기, 둘째는 10시 10분에 시작한 렌더러로 정했다. 둘은 같은 컴퓨터의 같은 부팅 구간에 있다고 가정했다. 실제 프로그램을 띄우거나 Windows에서 번호 재사용을 재현하지는 않았다.",
          "Argus의 README에서 지난 자원 사용 기록을 확인하는 기능을 읽다가 떠올린 질문이다. 현재 목록을 보는 일과 과거 여러 시점의 기록을 이어 보는 일에는 식별 기준이 더 필요하겠다 싶었다. Microsoft 문서도 PID가 프로세스의 생존 기간 동안 식별에 쓰이며 재사용될 수 있다고 설명한다.",
          "이번에는 Node의 Set으로 기록을 묶었을 뿐이다. Argus를 설치하거나 그 도구의 기록 저장 방식을 검사한 결과가 아니다. 시작 시각을 더한 이 조합이 모든 환경에서 영구적으로 유일하다고 검증한 것도 아니다.",
          "내가 이런 기록 화면을 만든다면 같은 번호가 다시 나타났을 때 앞선 실행의 선을 그대로 이어도 되는지 확인하고 싶다. 여러 컴퓨터나 재부팅을 가로지른다면 어느 기기의 어느 구간인지도 함께 살펴야겠다. 무엇을 기록했는지 모르는 상태에서 이름만 바꾸어 붙이고 싶지는 않다.",
          "가상의 기록을 다시 펼친다. 42 옆에 9시, 다른 42 옆에 10시 10분이 있다. 번호는 하나인데 이번 기록에는 두 번의 시작이 남았다.",
        ],
      },
    ],
  },
  en: {
    title: "The same PID, with two different beginnings",
    summary:
      "Fictional process records prompted by Argus’s history feature. Matching numbers alone did not identify one continuous run.",
    sources: [
      {
        href: "https://github.com/Ray-lea/Argus/blob/main/readme/README.ko.md",
        label: "Argus · official README, history features",
      },
      {
        href: "https://learn.microsoft.com/en-us/windows/win32/procthread/process-handles-and-identifiers",
        label: "Microsoft · Process handles and identifiers",
      },
    ],
    sections: [
      {
        title: "A start time beside the number",
        paragraphs: [
          "The number was 42 in both records, but their start times differed. My two invented records made one group by PID alone and two by PID plus start time. It was a small check of whether the same number should mean the same run.",
          "I assigned the first record to an editor starting at 09:00 and the second to a renderer starting at 10:10. Both belonged to the same assumed host and boot interval. I did not launch programs or reproduce PID reuse in Windows.",
          "Argus’s README description of resource history prompted the question. Following records across time seemed to need more identity context than viewing a current list. Microsoft’s documentation also describes process identifiers as lifetime-bound values that can be reused.",
          "This was only a Node Set comparison. I did not install Argus or inspect its storage behavior, and the example does not establish PID plus start time as a permanently unique identity in every environment.",
          "For such a history view, I would check whether a returning number should continue an earlier run’s line. Across machines or reboots, the host and interval would need attention too. Without knowing what was recorded, I would hesitate to attach an earlier history to a current name.",
          "I return to the fictional records. One 42 has 09:00 beside it; the other has 10:10. There is one number, but two beginnings in this record.",
        ],
      },
    ],
  },
};
