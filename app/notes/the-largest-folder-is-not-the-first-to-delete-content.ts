import type { Note } from "./notes-data";

export const largestFolderNote: Note = {
  page: "noteLargestFolder",
  category: "FILES & RECOVERY",
  date: "2026-11-29",
  sample: false,
  relatedPages: ["noteFirstExport", "noteFileReady"],
  image:
    "/a/generated/notes/the-largest-folder-is-not-the-first-to-delete.webp",
  imageAlt: {
    ko: "켜진 스탠드와 선으로 연결된 큰 파란 상자 위에서 손이 빈 노란 표식을 들고 멈춘 모습",
    en: "A hand pausing with a blank yellow tag over a large blue box connected to a lit desk lamp",
  },
  ko: {
    title: "가장 큰 node_modules부터 지우면 될까?",
    summary:
      "npkill의 후보 목록 설명에서 떠올린 가상의 정리 장면. 크기·수정 시각과 실제 사용 여부, 다시 준비할 일을 나눠 본다.",
    sources: [
      {
        label:
          "npkill · Official README: profiles, candidates and application dependencies",
        href: "https://github.com/voidcosmos/npkill",
      },
    ],
    sections: [
      {
        title: "용량순 맨 위에 있는 것",
        paragraphs: [
          "개발 폴더 정리 목록을 하나 상상해보자. 용량순 맨 위에는 커다란 node_modules가 있다. 그 아래에는 한참 전에 만든 작은 실험 프로젝트가 있다. 공간을 빨리 비우고 싶으면 맨 위 줄에 손이 간다.",
          "npkill의 공식 README를 읽다가 그 줄에서 잠깐 멈췄다. 이 도구는 node_modules뿐 아니라 프로필에 따른 빌드 산출물과 캐시 등의 후보를 찾아 보여준다. 크기나 경로, 나이로 정렬할 수도 있다.",
          "그런데 같은 문서에는 후보를 찾는 일과 무엇을 지워도 되는지 결정하는 일은 다르다는 설명도 있다. 시스템에 설치된 일부 앱은 node_modules가 있어야 동작하며, 지우면 앱이 깨질 수 있다고 적혀 있다.",
          "도구를 실행해 본 후기는 아니다. 이번 글을 위해 파일을 스캔하거나 지우지도 않았다. 큰 폴더부터 보이는 화면에서, 그다음에 알고 싶은 것을 생각해 본 가상의 정리 장면이다.",
          "첫 번째 프로젝트에서는 서버가 계속 요청을 받고 있다고 해보자. 코드를 고치지 않은 지 오래됐더라도, 그 폴더의 의존성을 여전히 읽으며 일할 수 있다. 수정 시각이 오래됐다는 관찰만으로 사용이 끝났다고 할 수는 없다. 여기서 ‘오래됨’은 삭제 승인이 아니라 확인할 단서다.",
        ],
      },
      {
        title: "다시 만들 수 있다는 말",
        paragraphs: [
          "두 번째 실험은 당분간 다시 열 계획이 없다고 가정하자. 그것도 이름만 보고 지우고 싶지는 않다. 실제 대상 경로가 어디인지, 남겨야 할 소스나 로컬 수정이 섞여 있지는 않은지 먼저 보고 싶다. 같은 폴더 이름이 서로 다른 프로젝트 아래에 얼마든지 있을 테니까.",
          "다시 설치할 수 있다는 말도 한 번 더 풀어보고 싶다. 어떤 의존성과 설정을 사용했는지, 필요한 패키지에 다시 접근할 수 있는지, 별도로 보관해야 할 파일은 없는지. 잠금 파일이 있다는 사실 하나로 그 질문들이 모두 해결되지는 않는다. 이 사례에서는 재설치를 시험한 것이 아니라, 복구 전에 확인할 조건을 적는 것이다.",
          "지웠다가 다시 준비하는 가상의 흐름이라면, 폴더가 돌아왔다는 데서도 끝내지 않을 것이다. 앱이 실제로 켜지는지, 필요한 첫 작업을 끝낼 수 있는지까지 보고 싶다. 공간을 되찾았다는 숫자와 작업 환경을 되찾았다는 확인은 따로 남겨야겠다.",
          "그래도 용량순 목록은 유용하다. 어느 줄부터 살펴볼지 바로 알려주기 때문이다. 다만 살펴볼 순서와 지울 순서를 같은 것으로 두지는 않으려 한다. 지금 쓰는 곳을 알아내느라 잠깐 멈추는 편이, 정리 뒤에 원래 일을 다시 준비하는 것보다 나을 수 있다.",
          "맨 위 줄로 돌아간다. 큰 숫자는 그대로 있고, 삭제할지 아직 정하지 않았다. 이제 그 옆에 한 칸 더 있으면 좋겠다. 이 폴더를 치웠을 때, 다음에 누가 무엇을 다시 해야 하는지 적을 자리.",
        ],
      },
    ],
  },
  en: {
    title: "Should the largest node_modules go first?",
    summary:
      "A fictional cleanup list prompted by npkill’s documentation. Folder size and age leave questions about current use and the work needed to recover an environment.",
    sources: [
      {
        label:
          "npkill · Official README: profiles, candidates and application dependencies",
        href: "https://github.com/voidcosmos/npkill",
      },
    ],
    sections: [
      {
        title: "The first row by size",
        paragraphs: [
          "Imagine a development-folder cleanup list. A large node_modules sits at the top when sorted by size. A small, old experiment sits below it. When the goal is to recover space quickly, the first row is tempting.",
          "That row gave me pause while reading npkill’s official README. Its profiles find candidates including node_modules, build artifacts and caches. Results can be sorted by size, path or age.",
          "The same document distinguishes finding candidates from deciding what is safe to remove. It notes that some installed applications need their node_modules directories to work and can break when those directories are deleted.",
          "This is not a hands-on review. No files were scanned or removed for the article. The cleanup list is fictional: a way to think about what I would want to know after seeing the largest folder.",
          "Suppose the first project still serves requests. Its code may not have changed for a long time while it continues to read those dependencies. An old modification time alone would not establish that use has ended. Here, age is a clue to investigate, rather than approval to delete.",
        ],
      },
      {
        title: "What “reinstall it” involves",
        paragraphs: [
          "Now suppose the smaller experiment is not needed for a while. I would still want more than its name: the actual target path and whether anything that must be retained, such as local modifications, is mixed in. The same directory name can occur beneath many different projects.",
          "“We can reinstall it” deserves unpacking too. Which dependencies and settings were used? Will the required packages remain accessible? Are there files to keep separately? A lockfile alone does not answer every question. This scenario lists recovery conditions; it does not report a tested reinstall.",
          "In a fictional remove-and-recreate workflow, I would continue after the directory returned. Does the app start, and can it complete the first required task? Space recovered and a working environment recovered deserve separate observations.",
          "A size-sorted list remains useful: it quickly tells me where to begin looking. I would separate that inspection order from deletion order. A pause to identify current use may be preferable to preparing the working environment again after cleanup.",
          "Back at the first row, the large number is unchanged and the decision is still open. I would like another column beside it: who would need to do what next if this folder disappeared?",
        ],
      },
    ],
  },
};
