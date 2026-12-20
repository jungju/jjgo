import type { Note } from "./notes-data";

export const assetBoundaryNote: Note = {
  page: "noteAssetBoundary",
  category: "FILES & NOTES",
  date: "2026-12-20",
  sample: false,
  relatedPages: ["noteFileFingerprint"],
  image: "/a/generated/notes/the-note-moved-where-is-the-picture.webp",
  imageAlt: {
    ko: "빈 그림 칸이 있는 두 폴더 사이에서 실로 연결된 그림 카드를 옮기는 손",
    en: "A hand moves a threaded picture card between two folders with empty picture windows",
  },
  ko: {
    title: "노트는 옮겼는데, 그림은 어디로 갔을까",
    summary:
      "직접 만든 Markdown 파일만 복사하니 본문 바이트는 같고 상대 경로의 그림은 없었다. Quiet의 로컬 파일 설명에서 떠올린, 노트와 함께 가져갈 파일에 관한 질문.",
    sources: [
      {
        label: "Quiet · official README: local files and folders",
        href: "https://github.com/s1dashu/quiet-md",
      },
    ],
    sections: [
      {
        title: "같은 파일이 가리키는 다른 자리",
        paragraphs: [
          "memo.md는 그대로였다. 원본과 복사본의 바이트를 비교해도 같았다. 그런데 본문이 가리키는 그림 파일을 복사한 쪽에서 찾으니 없었다. 노트 하나를 옮긴다는 말을 어디까지로 잡을지, 작은 예제로 확인해봤다.",
          "직접 만든 Markdown에는 이미지 참조 한 줄을 넣었다. ![Diagram](assets/diagram.svg). 원래 폴더에는 memo.md 옆에 assets 폴더가 있고 그 안에 작은 SVG가 있다. 새 폴더로는 처음에 memo.md만 복사했다.",
          "Quiet의 README를 읽다가 떠올린 질문이다. 문서는 노트를 실제 파일과 폴더로 보관한다고 설명하고, Markdown 파일과 별도의 리치 문서 형식을 구분한다. 파일을 직접 가져갈 수 있다는 말이 반가우면서도, 내가 가져갈 파일 목록에는 무엇이 들어가야 할지 남는다.",
          "이번 확인은 Quiet를 설치해서 옮기거나 내보낸 실험이 아니다. 직접 만든 파일을 Node로 복사하고 경로를 찾았을 뿐이다. 이 결과로 Quiet가 그림을 빠뜨린다거나 링크를 잘못 고친다고 말할 수는 없다.",
        ],
      },
      {
        title: "목록에 그림 한 줄을 더한다",
        paragraphs: [
          "예제에서는 상대 경로를 Markdown 파일이 있는 폴더를 기준으로 풀었다. 원본 쪽에서는 assets/diagram.svg가 있었고, 노트만 복사한 쪽에는 없었다. 참조 문자열도 본문도 바뀌지 않았지만, 같은 문자열이 찾으러 가는 자리가 달라졌다.",
          "그다음에는 새 폴더에도 assets 폴더를 만들고 그림을 같은 위치로 복사했다. 이제 그 경로에 파일이 있었고 그림 파일의 바이트도 원본과 같았다. 여기서 확인한 것은 파일의 존재와 일치다. Markdown 화면에 그림이 실제로 표시되는지까지 시험하지는 않았다.",
          "다른 형식이라면 그림을 문서 안에 넣을 수도 있고, 링크가 웹 주소일 수도 있다. 모든 노트가 이 예제처럼 움직인다고 넓힐 이유는 없다. 다만 이번처럼 바깥 파일을 상대 경로로 가리키는 노트는 본문 한 장만 같다고 전달 준비가 끝나지는 않았다.",
          "내가 이런 폴더를 건넨다면 원본 폴더에 기대지 않는 복사본에서 열어보고 싶다. 받는 쪽에서 쓸 프로그램도 따로 확인해야겠다. 경로를 찾는 검사와 실제로 읽는 검사는 아직 한 번 더 떨어져 있다.",
          "복사할 목록을 다시 적는다. memo.md 아래에 assets/diagram.svg 한 줄을 더 넣는다. 노트 파일은 처음부터 같았는데, 가져갈 짐이 하나 늘었다.",
        ],
      },
    ],
  },
  en: {
    title: "The note moved. Where did the picture go?",
    summary:
      "Copying a homemade Markdown file preserved its bytes but left its relative image asset behind. Quiet’s local-file premise prompted a question about what travels with a note.",
    sources: [
      {
        label: "Quiet · official README: local files and folders",
        href: "https://github.com/s1dashu/quiet-md",
      },
    ],
    sections: [
      {
        title: "The same file points somewhere else",
        paragraphs: [
          "memo.md had not changed. The source and copied bytes matched. But the picture referenced inside it was missing at the copied location. I made a small example to see what should count as moving one note.",
          "The Markdown file contained one image reference: ![Diagram](assets/diagram.svg). In the source folder, an assets directory beside memo.md held a small SVG. At first, I copied only memo.md to a new folder.",
          "Quiet’s README prompted the question. It describes notes stored as actual files and folders, distinguishing Markdown files from a separate rich-document format. Being able to take the files raises another question: which files belong on the packing list?",
          "This was not a Quiet installation, move or export test. I copied my own files with Node and resolved paths. The example cannot establish that Quiet drops pictures or rewrites links incorrectly.",
        ],
      },
      {
        title: "One more line on the packing list",
        paragraphs: [
          "For this example, I resolved the relative reference from the folder containing the Markdown file. assets/diagram.svg existed in the source folder and was absent in the copied folder. The text of the reference stayed the same, but the location it pointed toward changed.",
          "I then created the assets folder in the copy and placed the picture at the same relative path. The file was now present, and its bytes matched the source asset. That checked existence and equality; I did not test whether a Markdown renderer displayed the picture.",
          "Other formats may embed pictures, and other references may be web addresses. There is no reason to extend this result to every kind of note. In this case, though, matching the document bytes did not bring along the separate file it referenced.",
          "For a handoff like this, I would want to open the copied folder without relying on the source folder. The receiving program would need checking too. Finding a file at a path and actually reading the note remain separate checks.",
          "I return to the packing list. Under memo.md, I add assets/diagram.svg. The note itself matched from the start. There is just one more thing to carry.",
        ],
      },
    ],
  },
};
