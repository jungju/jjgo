import type { Note } from "./notes-data";

export const debuggerRunNote: Note = {
  page: "noteDebuggerRun",
  category: "DEBUGGING & EVIDENCE",
  date: "2026-11-30",
  sample: false,
  relatedPages: ["notePersistentFix", "noteErrorUrl"],
  image: "/a/generated/notes/when-the-debugger-changes-the-run.webp",
  imageAlt: {
    ko: "종이 쟁반 두 개의 블록이 서로 다르게 놓여 있고, 손에 든 돋보기 아래에서는 가지런히 배열된 모습",
    en: "Blocks arranged differently in two paper trays, with a neat arrangement beneath a hand-held magnifying glass",
  },
  ko: {
    title: "GDB로 시작하면 크래시가 사라질 때",
    summary:
      "ASan 장애 기록과 GDB 공식 문서를 읽으며, 실패와 성공 옆에 실행 조건을 적는 이유를 생각했다. 디버거에서 성공한 결과가 곧 코드 수정의 증거는 아니다.",
    sources: [
      {
        label: "Stock Engineer · Author’s ASan incident report",
        href: "https://stock-engineer.com/asan-aslr-flaky-test-segfault-before-main/",
      },
      {
        label: "GDB manual · Starting programs and disable-randomization",
        href: "https://sourceware.org/gdb/current/onlinedocs/gdb.html/Starting.html",
      },
    ],
    sections: [
      {
        title: "디버거도 조건을 바꾼다",
        paragraphs: [
          "GNU/Linux의 가상 테스트를 하나 생각해보자. 같은 실행 파일이 터미널에서 시작하면 중간에 꺼지는데, GDB로 시작하면 멀쩡히 켜진다. 버그가 사람을 가리는 것 같지만, 두 번의 실행이 정말 같은 조건이었는지부터 궁금해진다.",
          "Stock Engineer의 ASan 장애 기록에서 비슷한 장면을 읽었다. 작성자는 서버가 main()에 도달하기 전에 죽고, 디버거로 실행할 때는 재현되지 않았다고 설명한다. 그 환경에서는 ASan과 주소 공간 무작위화인 ASLR의 조합을 나눠 확인한 것이 단서가 됐다.",
          "그 장애를 여기서 재현한 것은 아니다. 서버나 커널을 바꾸지도 않았다. 원저자의 기록을 읽은 뒤 GDB 공식 문서에서, 디버거로 시작하는 실행에 어떤 차이가 생길 수 있는지 확인했다.",
          "문서의 disable-randomization 옵션은 기본값이 on이다. 이 값은 GDB가 시작하는 프로그램의 주소 공간 무작위화를 끄며, GNU/Linux를 포함한 일부 대상에서 구현된다. 이미 실행 중인 프로세스에 붙는 경우까지 같은 설명으로 묶을 수는 없다. 모든 운영체제에서 같은 결과가 난다는 뜻도 아니다.",
          "이름도 한 번 더 읽게 된다. randomization을 켜는 on이 아니라, 그것을 끄는 설정을 켜는 on이다. 실제 비교라면 show disable-randomization으로 현재 값을 확인해 결과 옆에 남기고 싶다. 기본값을 문서에서 읽었다는 것과 해당 실행에서 그 값이 적용됐다는 것은 따로 확인할 일이다.",
        ],
      },
      {
        title: "성공한 줄 옆에 적을 것",
        paragraphs: [
          "처음의 가상 서버로 돌아가면, ‘터미널에서는 실패, GDB에서는 성공’이라는 두 줄만으로는 코드가 고쳐졌다고 말하기 어렵다. 관찰하려고 고른 실행 방식이 조건 하나를 바꿨을 수 있다. 그렇다고 그 차이를 발견한 순간 모든 크래시의 원인이 ASLR이라고 정해지는 것도 아니다.",
          "나에게 필요한 재현 기록이라면 성공·실패 옆에 시작 방식과 실제 설정을 함께 적겠다. 같은 바이너리인지, 어떤 입력으로 시작했는지도 맞춰 보고 싶다. 한쪽을 더 자세히 볼 수 있다는 이유만으로 비교 조건까지 같아지는 것은 아니니까.",
          "조건을 맞춰 다시 돌렸을 때 실패가 돌아온다고 가정해보자. 그 관찰은 조사할 방향을 좁혀준다. 그래도 원인을 설명하는 데 필요한 추가 확인은 남는다. 반대로 몇 번 실패하지 않았다고 해서, 원래 환경에서도 사라졌다고 바로 옮겨 적지는 않을 것이다.",
          "AI에게 장애 기록을 정리하게 하는 가상의 흐름도 생각난다. 결과 칸만 모으면 ‘다시 실행하니 성공’으로 줄이기 쉽다. 나는 원저자가 했던 일을 내 환경의 해결책으로 복사하기 전에, 어떤 조건에서 나온 결과인지가 요약에도 남아 있으면 좋겠다.",
          "화면에는 아직 두 줄이 있다. 하나는 실패, 하나는 성공이다. 이번에는 성공한 줄에 체크를 하기 전에 열을 하나 더 만든다. 어떻게 시작했는지 적을 자리다.",
        ],
      },
    ],
  },
  en: {
    title: "When the crash disappears under GDB",
    summary:
      "An ASan incident report and GDB’s manual prompt a closer look at launch conditions. Success under a debugger does not by itself demonstrate a code fix.",
    sources: [
      {
        label: "Stock Engineer · Author’s ASan incident report",
        href: "https://stock-engineer.com/asan-aslr-flaky-test-segfault-before-main/",
      },
      {
        label: "GDB manual · Starting programs and disable-randomization",
        href: "https://sourceware.org/gdb/current/onlinedocs/gdb.html/Starting.html",
      },
    ],
    sections: [
      {
        title: "The debugger changes a condition",
        paragraphs: [
          "Imagine a native GNU/Linux test. The same executable crashes when launched from a terminal but starts normally under GDB. Before treating the bug as camera-shy, I want to know whether those two runs actually shared the same conditions.",
          "A similar scene appears in Stock Engineer’s ASan incident report. The author describes a server failing before main() and not reproducing under the debugger. Comparing ASan with address-space layout randomization, or ASLR, supplied a clue in that environment.",
          "That failure was not reproduced here. No server or kernel settings were changed. After reading the author’s account, I checked GDB’s official manual for a launch condition the debugger can alter.",
          "The manual gives disable-randomization a default of on. It disables native address-space randomization for the program GDB starts, on supported targets including GNU/Linux. That description does not extend automatically to attaching to an already running process or to every operating system.",
          "The name takes a second reading: on enables the disabling of randomization. For an actual comparison, I would use show disable-randomization to record the current value beside the result. Reading a documented default and confirming what applied to a particular run are separate checks.",
        ],
      },
      {
        title: "Beside the successful row",
        paragraphs: [
          "Back at the fictional server, “terminal: failure; GDB: success” does not establish a code fix. The chosen observation setup may have changed a condition. Discovering such a difference would not establish ASLR as the cause of every crash either.",
          "For my reproduction notes, I would record launch mode and observed settings beside each outcome. I would also check the binary and input being compared. A more detailed view of one run does not by itself make it a matching experiment.",
          "Suppose matching a condition makes the failure return. That observation narrows the investigation, while further work may still be needed to explain the cause. Conversely, a few attempts without failure would not justify reporting that the problem had disappeared in the original environment.",
          "I can imagine an AI summary losing this distinction. Reading only the outcome column, it could reduce the account to “rerunning succeeded.” Before carrying the author’s remedy into a different environment, I would want the conditions that produced the result to survive the summary.",
          "Two rows remain on screen: one failure and one success. Before checking off the successful row, I add a column for how the program was started.",
        ],
      },
    ],
  },
};
