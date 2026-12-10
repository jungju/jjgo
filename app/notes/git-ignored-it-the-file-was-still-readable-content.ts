import type { Note } from "./notes-data";

export const ignoredReadableNote: Note = {
  page: "noteIgnoredReadable",
  category: "FILES & PERMISSIONS",
  date: "2026-12-11",
  sample: false,
  relatedPages: ["noteCredentialScope", "noteSharedWindow"],
  image: "/a/generated/notes/git-ignored-it-the-file-was-still-readable.webp",
  imageAlt: {
    ko: "청록색 서류함 밖의 노란 폴더를 손으로 집어 드는 종이 콜라주",
    en: "A paper collage of a hand picking up a yellow folder left outside a teal filing tray",
  },
  ko: {
    title: "Git은 빼뒀지만, 파일은 읽혔다",
    summary:
      "가짜 설정 파일을 Git에서 제외한 뒤 Node로 읽어봤다. 커밋 목록에서 빠지는 것과 실행 중인 프로그램이 읽지 못하는 것은 다른 확인이었다.",
    sources: [
      {
        label:
          "Flavio Copes · Sandboxing and permission policies for AI coding agents",
        href: "https://flaviocopes.com/agent-sandboxing-permissions/",
      },
    ],
    sections: [
      {
        title: "목록에는 없었고, 폴더에는 있었다",
        paragraphs: [
          "Git은 파일을 빼줬다. 그런데 Node 스크립트는 그 파일을 읽었다. 별도로 만든 작은 저장소에서 .env.demo를 .gitignore에 적고 확인한 결과다. 파일 안에는 실제 키 대신 NOT_A_SECRET라는 가짜 값만 넣었다.",
          "먼저 git check-ignore로 제외 규칙이 적용됐는지 확인했다. git status의 새 파일 목록에서도 .env.demo는 빠졌다. 그다음 같은 폴더에서 실행한 짧은 Node 스크립트는 파일을 읽고, 예상한 가짜 값인지 검사하는 데 성공했다.",
          "Flavio Copes의 코딩 에이전트 샌드박스 글에서 작업 폴더 안의 .env를 다루는 대목을 읽다가 해본 예제다. Git이 커밋 대상에서 제외하는 일과, 실행 중인 프로세스가 파일을 읽지 못하게 하는 일은 다르다는 설명이었다.",
          "이번 예제가 확인한 범위는 작다. 새로 만든 폴더와 가짜 파일 하나, Git의 제외 확인, Node의 읽기뿐이다. 실제 프로젝트의 비밀 파일을 열거나 컨테이너·운영체제 샌드박스를 시험한 것은 아니다. 어떤 제품의 보안 결함을 발견한 것도 아니다.",
          "가령 에이전트에게 테스트 실행을 맡기는 상황을 생각해본다. 커밋될 변경 목록은 먼저 살폈고, 로컬 설정 파일은 목록에 없었다. 여기까지 확인한 사실로 테스트 프로세스에도 그 파일이 보이지 않는다고 말할 수 있을까. 작은 예제에서는 그렇지 않았다.",
        ],
      },
      {
        title: "실행 환경에 남는 질문",
        paragraphs: [
          "목록에서 빠졌다는 표시는 꽤 안심이 된다. 실수로 저장소에 올리지 않으려는 목적에는 필요한 확인이기도 하다. 다만 그 안심을 파일 접근 권한에 대한 답으로 옮기는 순간, 확인한 범위가 달라진다.",
          "원문은 에이전트가 요청할 동작을 다루는 권한 정책과, 실행된 프로세스가 닿을 수 있는 범위를 제한하는 샌드박스를 나눠 설명한다. 이 구분을 따라 읽으니, 커밋 목록을 검토하는 일 옆에 실행 환경에 대한 질문이 하나 더 놓였다.",
          "내가 이런 실행을 준비한다면 필요한 설정과 가짜 설정을 먼저 구분하고 싶다. 테스트에 진짜 값이 필요한지, 어떤 파일을 실행 환경에 넣을지 따져볼 수 있겠다. 이 글에서 그 환경을 설계하거나 안전하다고 검증한 것은 아니다.",
          "반대로 접근을 제한했다는 이유만으로 작업 내용까지 옳아지는 것도 아닐 것이다. 허용된 폴더 안에서도 잘못된 코드를 만들 수 있다. 무엇을 실행하도록 맡겼는지와, 그 실행이 무엇에 닿을 수 있는지를 각각 보고 싶은 이유다.",
          "다시 git status를 본다. 가짜 설정 파일은 여전히 목록에 없다. 그 옆에는 읽기에 성공했다는 짧은 결과가 남아 있다. 빠진 목록과 남아 있는 파일을 이번에는 같은 뜻으로 읽지 않는다.",
        ],
      },
    ],
  },
  en: {
    title: "Git ignored it. The file was still readable.",
    summary:
      "An isolated Git and Node example with a dummy configuration file. Exclusion from a commit list did not prevent a running script from reading the file.",
    sources: [
      {
        label:
          "Flavio Copes · Sandboxing and permission policies for AI coding agents",
        href: "https://flaviocopes.com/agent-sandboxing-permissions/",
      },
    ],
    sections: [
      {
        title: "Absent from the list, present in the folder",
        paragraphs: [
          "Git left the file out. A Node script still read it. In a separate, tiny repository, I added .env.demo to .gitignore and checked both outcomes. The file contained only a dummy value, NOT_A_SECRET.",
          "First, git check-ignore confirmed that the ignore rule matched. The file was absent from the new-file list in git status. Then a short Node script running in the same folder read it and successfully asserted that its contents matched the expected dummy value.",
          "The example followed a passage about workspace .env files in Flavio Copes’ article on coding-agent sandboxes. Excluding a file from commits and preventing a running process from reading it are different jobs.",
          "This was a narrow check: one new folder, one fake configuration file, Git’s ignore check and a Node read. It did not open real project secrets, test an operating-system or container sandbox, or discover a product vulnerability.",
          "Imagine asking an agent to run tests. You inspect the proposed commit, and the local configuration file is absent. Does that observation establish that the test process cannot see it? In this small example, it did not.",
        ],
      },
      {
        title: "A question about the execution environment",
        paragraphs: [
          "An omission from that list can be reassuring. It is a useful check when the goal is to avoid accidentally committing a local file. Extending that reassurance to filesystem access would answer a different question from the one inspected.",
          "The source separates the permission policy governing requested actions from the sandbox limiting the resulting process. Reading those as separate layers leaves another question beside the commit review: what can the execution environment reach?",
          "For such a run, I would first distinguish required configuration from dummy configuration. Does the test need a real value, and which files should enter its environment? This article neither implements that environment nor certifies it as secure.",
          "Restricting access would not make the work itself correct, either. A process could still produce wrong code inside an allowed folder. I would want to consider both the assigned action and the material that action can reach.",
          "Back at git status, the dummy file is still absent. Beside it is the short result confirming a successful read. This time I do not read the missing list entry and the remaining file as the same thing.",
        ],
      },
    ],
  },
};
