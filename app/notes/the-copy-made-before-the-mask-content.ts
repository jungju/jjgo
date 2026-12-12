import type { Note } from "./notes-data";

export const copyBeforeMaskNote: Note = {
  page: "noteCopyBeforeMask",
  category: "DATA & COPIES",
  date: "2026-12-13",
  sample: false,
  relatedPages: ["noteIgnoredReadable", "noteCredentialScope"],
  image: "/a/generated/notes/the-copy-made-before-the-mask.webp",
  imageAlt: {
    ko: "같은 도형이 있는 종이 두 장 중 왼쪽의 가운데 도형만 덮는 손",
    en: "A hand covers the middle shape on the left of two separate cards with matching shapes",
  },
  ko: {
    title: "나중에 가린 키, 먼저 남은 사본",
    summary:
      "PostHog의 사고 공지를 읽고 가짜 표식으로 사본 생성과 마스킹 순서를 비교했다. 뒤의 문장을 고쳐도 먼저 만든 사본까지 바뀌지는 않았다.",
    sources: [
      {
        label: "PostHog Security Team · December 2026 incident report",
        href: "https://posthog.com/blog/posthog-attack-dec-2026",
      },
    ],
    sections: [
      {
        title: "두 문장에 남은 차이",
        paragraphs: [
          "Node에서 가짜 표식이 들어 있는 문장을 하나 만들었다. 먼저 JSON 사본을 남기고, 그다음 새 버전에서 표식을 가렸다. 가린 버전에는 표식이 없었다. 먼저 남긴 사본에는 그대로 있었다.",
          "표식은 실제 키가 아닌 DEMO_MARKER_42다. 손으로 만든 데이터에 사본 생성과 문자열 치환을 차례로 적용했을 뿐, 어떤 서비스에 보내거나 실제 비밀을 읽지는 않았다. 결과 두 개를 나란히 보니 가렸다는 말을 어느 버전에 붙이는지부터 정해야 했다.",
          "이 예제를 떠올린 계기는 PostHog 보안팀의 12월 11일 사고 공지다. 회사는 평문으로 전달된 AI 제공자 키가 흔적 데이터 등에 들어 있었고, 내부 AI 기능이 그 데이터를 처리하며 사본에도 키가 남을 수 있었다고 설명했다. 여기서는 회사가 공개한 설명을 읽는 것이지 사고를 독립적으로 조사한 것은 아니다.",
          "작은 예제에서 나중 버전을 고치는 일은 성공했다. 그런데 그것이 앞서 만들어 둔 다른 객체까지 바꾸지는 않았다. 복사해 둔 문장과 가린 문장은 별개였다. 원본 한 곳의 화면을 확인하고 모든 곳에서 사라졌다고 말하기에는 확인한 대상이 하나뿐이다.",
        ],
      },
      {
        title: "가리는 시점을 적어두기",
        paragraphs: [
          "가상의 처리 흐름을 종이에 그려본다. 입력을 받고, 작업 기록을 만들고, 그 기록으로 요약을 만든다. 마지막 요약 화면에서만 값을 가리면 앞선 기록에는 무엇이 남을까. 실제 PostHog 구조를 재현한 그림이 아니라, 가리는 시점을 생각하기 위한 가정이다.",
          "그림에 복사 지점을 먼저 표시하고 싶다. 어느 단계의 입력이 가려진 것인지, 이미 만들어 둔 기록이 있는지에 따라 살펴볼 대상이 달라진다. 이후 입력을 바꾸는 일과 과거 기록을 다루는 일도 같은 작업이라고 묶기 어렵겠다.",
          "물론 이번 치환 하나는 비밀 탐지기나 완성된 보호 장치가 아니다. 정해 둔 표식 한 개가 정해 둔 문장에서 바뀌는지만 확인했다. 다른 표기나 저장 위치를 빠짐없이 찾는지, 보관된 자료를 지웠는지, 계정의 실제 영향이 무엇인지는 시험하지 않았다.",
          "키를 보이지 않게 만드는 것과 그 키가 더 이상 쓰이지 못하게 만드는 일도 다르다. 화면에 칠한 색만으로 자격 증명의 효력이 달라지지는 않는다. 이번에는 그런 효력 확인이나 실제 키 교체를 수행한 이야기를 보태지 않으려 한다.",
          "다시 두 결과를 펼친다. 나중 문장에는 가려졌다는 표시가 있고, 먼저 만든 사본에는 가짜 표식이 남아 있다. 이번 작업 기록에는 가렸다는 한 단어 대신, 어느 문장을 언제 바꿨는지 적는다.",
        ],
      },
    ],
  },
  en: {
    title: "The key was masked later. The earlier copy remained.",
    summary:
      "A fake-marker snapshot and masking example prompted by PostHog’s incident report. Changing the later sentence did not rewrite the separate earlier copy.",
    sources: [
      {
        label: "PostHog Security Team · December 2026 incident report",
        href: "https://posthog.com/blog/posthog-attack-dec-2026",
      },
    ],
    sections: [
      {
        title: "Two sentences, different outcomes",
        paragraphs: [
          "I made a sentence containing a fake marker in Node. First I kept a JSON snapshot; then I masked the marker in a new version. The masked version no longer contained it. The earlier copy still did.",
          "The marker was DEMO_MARKER_42, not a real credential. This was handwritten data, a snapshot and a string replacement, with no service request or actual secret read. With both results side by side, even the word masked needed a version attached.",
          "PostHog’s December 11 incident report prompted the example. Its security team described provider keys arriving in plaintext trace data and copies retaining keys when internal AI features processed that material. I am reading the company’s account, not independently investigating the incident.",
          "The later transformation succeeded in this example. It did not rewrite the separate object created earlier. Checking one revised view would establish something about that view, not every copy that preceded it.",
        ],
      },
      {
        title: "Recording when the mask happened",
        paragraphs: [
          "On paper, imagine a pipeline that accepts input, makes a work record and summarizes that record. If masking happens only in the final summary view, what remains upstream? This is a fictional diagram for thinking about timing, not a reconstruction of PostHog’s architecture.",
          "I would mark the copy points before assessing the result. Which stage received masked input, and which records already existed? Changing future input and dealing with historical material would call for different checks.",
          "One replacement is neither a secret detector nor a complete protection mechanism. It checked one known marker in one known sentence. It did not establish coverage of other formats or stores, deletion of retained data, or the impact on any account.",
          "Making a key invisible is also different from making it unusable. A visual mask alone does not change a credential’s authority. I would not add a claim that this exercise checked or replaced a real key.",
          "I open the two results again. The later sentence has a mask; the earlier snapshot keeps its dummy marker. In the work record, I replace the single word masked with which sentence changed, and when.",
        ],
      },
    ],
  },
};
