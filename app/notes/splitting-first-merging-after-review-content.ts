import type { Note } from "./notes-data";

export const stagedMergeNote: Note = {
  page: "noteStagedMerge",
  category: "NOTES & REVIEW",
  date: "2026-12-07",
  sample: false,
  relatedPages: ["notePersistentFix", "noteOldCommentTask"],
  image: "/a/generated/notes/splitting-first-merging-after-review.webp",
  imageAlt: {
    ko: "따로 놓인 노트 카드들이 실로 폴더에 연결되고 손이 검토 카드를 든 그림",
    en: "Separate note cards connect by threads to a folder while a hand holds a review card",
  },
  ko: {
    title: "나눠 만든 노트를 다시 합치자는 제안",
    summary:
      "노트 병합 제안을 오류로 보았던 개발 기록에서 떠올린 가상의 검토 화면. 생성·제안·실행의 역할과 판정 기준을 나눠 생각했다.",
    sources: [
      {
        label:
          "Lazy Engineer · Author’s account of note merge suggestions and design",
        href: "https://decipher99.com/en/posts/obsidian-plugin/llm-note-merge-suggestion-treated-as-bug-was-right/",
      },
    ],
    sections: [
      {
        title: "반대로 움직이는 것처럼 보일 때",
        paragraphs: [
          "가상의 노트 정리 화면을 생각해보자. 방금 두 개로 만든 노트 아래에 ‘합치기 제안’이 나타난다. 나눠 놓고 바로 합치자니, 앞 단계가 잘못된 것처럼 보인다. 그런데 그 화면이 제안까지만 맡는 자리라면 어떨까.",
          "한 Obsidian 플러그인 개발 기록에서 이런 질문을 읽었다. 원저자는 노트 생성 뒤 정리가 병합을 제안하고 사람이 확인해 실행하는 흐름을 설명한다. 자신이 오류로 여겼던 제안을 설계 기준으로 다시 보니 맞는 제안이었다고 기록했다.",
          "그 플러그인을 실행하거나 같은 실험을 반복한 후기는 아니다. 원저자의 측정 결과를 내 작업 성과로 옮기는 글도 아니다. 여기서는 제안이 나타났다는 관찰을 어느 단계에서 오류 판정으로 바꾸는지 생각해 본다.",
          "가령 한 기사에서 개념 설명 노트와 적용 예시 노트를 따로 만들었다고 해보자. 나중에 두 노트를 함께 보여주며 같은 개념으로 묶을지 묻는 흐름은 설계할 수 있다. 처음 나눈 사실만으로 다음 제안이 틀렸다고 정해지지는 않는다.",
          "그렇다고 모든 병합 제안이 맞다는 뜻도 아니다. 실제로 같은 개념인지, 다른 하위 개념인지에 대한 기준이 필요하다. 내용이 비슷해 보인다는 인상과 그 기준을 대조하는 일은 다르다.",
        ],
      },
      {
        title: "오류라고 표시하기 전에",
        paragraphs: [
          "이런 가상의 검토를 맡긴다면 제안 옆에 무엇을 근거로 같은 대상으로 보았는지 남기고 싶다. 감사하는 쪽도 단지 먼저 나눠졌다는 이유가 아니라, 정한 기준에 어느 부분이 맞거나 어긋나는지 읽어보면 좋겠다.",
          "만약 잘못된 제안이 확인됐다면 그때 수정할 부분을 좁힐 수 있겠다. 생성 기준의 문제인지, 비교 기준의 문제인지, 제안을 실행하는 방식의 문제인지. 겉으로 순서가 반대라는 이유만으로 생성 프롬프트부터 고치고 싶지는 않다.",
          "제안과 실행도 나눠 둬야겠다. 합칠지 검토하라는 카드가 떴다는 것과 실제 노트가 바뀌었다는 것은 다르다. 여기의 가상 화면에서도 사람의 확인을 기다리는 단계를 완료된 병합처럼 기록하면 이후 판단이 어긋날 수 있다.",
          "원저자의 글이 남긴 질문은 실험을 더 많이 해야 하느냐보다 앞에 있다. 이 동작이 원래 설계와 어긋나는가. 내 상황에서도 그 질문에 답하려면 실제 규칙과 제안 내용을 함께 놓고 봐야 할 것이다.",
          "처음의 카드로 돌아간다. 두 노트는 아직 따로 있고, 병합은 제안 상태다. 오류 표시를 붙이기 전에 카드 옆에 기준 문장을 하나 펴 둔다.",
        ],
      },
    ],
  },
  en: {
    title: "A merge suggestion after splitting the notes",
    summary:
      "A fictional review screen prompted by a developer’s account. Creation, suggestion and execution have different roles, and the criterion comes before the defect judgment.",
    sources: [
      {
        label:
          "Lazy Engineer · Author’s account of note merge suggestions and design",
        href: "https://decipher99.com/en/posts/obsidian-plugin/llm-note-merge-suggestion-treated-as-bug-was-right/",
      },
    ],
    sections: [
      {
        title: "When the steps seem to disagree",
        paragraphs: [
          "Imagine a note-cleanup screen. Two newly created notes are followed by a merge suggestion. Splitting and immediately proposing a merge looks like a mistake—unless this stage is meant to propose rather than decide.",
          "An Obsidian plugin development account prompted that question. The author describes creation followed by cleanup suggestions, with a person confirming execution. Rechecking the design showed that suggestions treated as errors had actually been appropriate.",
          "This is not a plugin trial or a reproduction of those experiments. The author’s measurements are not results from my own work. I am considering the point at which an observed suggestion becomes a defect judgment.",
          "Suppose one source produces a general concept note and a separate applied example. A later step could deliberately present them together and ask whether to combine them. Their having been split would not by itself establish that the suggestion is wrong.",
          "That would not make every merge suggestion correct either. A criterion is needed for distinguishing the same concept from different subtypes. Similar-looking content and a comparison against that criterion are different things.",
        ],
      },
      {
        title: "Before marking a defect",
        paragraphs: [
          "For this fictional review, I would want the reason for treating the notes as one subject beside the suggestion. The reviewer should identify where the content meets or violates the rule, rather than reject it merely because the earlier stage split it.",
          "Once an incorrect suggestion is established, the repair can be narrowed: creation criteria, comparison criteria or execution behavior. I would not start rewriting the creation prompt solely because the stages appear to move in opposite directions.",
          "Suggestion and execution need separate records too. A card asking for review differs from a changed note. Logging a pending human decision as a completed merge would distort later judgment in our fictional screen.",
          "The question I take from the author’s account comes before running more experiments: does this behavior violate the intended design? Answering it in another setting would require the actual rule beside the actual proposal.",
          "Back at the card, the notes remain separate and the merge remains a suggestion. Before marking a defect, I open the criterion beside it.",
        ],
      },
    ],
  },
};
