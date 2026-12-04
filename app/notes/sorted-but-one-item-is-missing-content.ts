import type { Note } from "./notes-data";

export const sortMultiplicityNote: Note = {
  page: "noteSortMultiplicity",
  category: "TESTS & PROPERTIES",
  date: "2026-12-04",
  sample: false,
  relatedPages: ["noteZeroChecks", "noteJoinRevenue"],
  image: "/a/generated/notes/sorted-but-one-item-is-missing.webp",
  imageAlt: {
    ko: "같은 파란 원 둘과 주황 사각형이 든 쟁반 옆에서 빠진 파란 원을 다시 놓는 손",
    en: "A hand returns a missing blue circle beside a tray containing two blue circles and an orange square",
  },
  ko: {
    title: "정렬은 됐는데, 2 하나가 사라졌다",
    summary:
      "Ephyra의 속성 기반 테스트 설명에서 출발해 Node에서 만든 작은 예제. 오름차순 확인과 각 원소의 개수 보존은 서로 다른 검사였다.",
    sources: [
      {
        label: "Ephyra · Official README: properties and generators",
        href: "https://github.com/datadog-labs/ephyra",
      },
    ],
    sections: [
      {
        title: "순서 검사만 통과한 결과",
        paragraphs: [
          "Node에서 숫자 세 개를 놓고 작은 확인을 했다. 입력은 [2, 1, 2]다. 숫자순으로 정렬한 결과는 [1, 2, 2]였다. 여기서 중복을 일부러 없애 [1, 2]로 만들면, 여전히 작은 수부터 놓여 있다.",
          "순서만 확인하는 검사라면 두 결과를 모두 통과시킬 수 있다. 하지만 두 번째 결과에서는 2 하나가 사라졌다. 보기 좋게 정렬됐다는 확인과 입력을 빠짐없이 옮겼다는 확인은 같은 질문이 아니었다.",
          "Ephyra의 공식 README에서 속성 기반 테스트 설명을 읽다가 만든 예제다. 이 라이브러리는 주어진 속성에 대해 입력 생성기를 만들고 개선하는 방식을 설명한다. 더 다양한 입력을 찾는 일에 앞서 무엇을 지켜야 하는지 적는 부분이 궁금해졌다.",
          "Ephyra를 설치하거나 실행한 결과는 아니다. 실제 정렬 라이브러리에서 결함을 찾은 것도 아니다. 이번에는 로컬 Node에서 정상 숫자 정렬 결과와, Set으로 중복을 제거하도록 일부러 잘못 구성한 결과를 비교했다.",
          "검사도 나눴다. 앞의 값이 뒤의 값보다 크지 않은지 보는 순서 검사는 둘 다 통과했다. 각 숫자가 몇 번씩 나왔는지 비교하는 검사에서는 중복을 없앤 결과만 실패했다. 입력과 정상 결과에는 2가 두 번, 잘못 만든 결과에는 한 번 있었다.",
        ],
      },
      {
        title: "무엇을 잃으면 안 되는가",
        paragraphs: [
          "길이만 같으면 충분하다고 바꾸는 것도 조심스럽다. 가상의 다른 잘못된 구현이 원소 하나를 지우고 다른 원소를 하나 더 넣는다면 길이는 같을 수 있다. 무엇이 몇 번 남아야 하는지까지 묻는 이유다.",
          "속성을 많이 적으면 자동으로 완전한 검사가 된다는 뜻은 아니다. 어떤 입력을 만들었는지, 무엇을 비교했는지에 따라 확인한 범위가 달라진다. 이번 세 숫자 예제로 모든 정렬 구현이나 입력 종류를 검증한 것은 아니다.",
          "가상의 업무 목록을 날짜순으로 보여주는 기능에도 비슷한 질문을 가져갈 수 있겠다. 같은 날짜의 항목 둘을 중복이라고 지워도 되는지, 단지 날짜가 같을 뿐 서로 다른 작업인지. 정렬과 중복 제거를 같은 일로 묶으면 확인할 대상이 바뀐다.",
          "AI에게 테스트를 맡긴다면 ‘정렬이 잘되는지 확인해줘’ 다음에 무엇을 잃으면 안 되는지도 함께 적고 싶다. 많은 입력을 돌린 기록보다 먼저, 그 입력들에서 어떤 조건을 검사했는지 읽어보고 싶어졌다.",
          "다시 [1, 2]를 본다. 순서는 반듯하다. 그 옆에 원래 입력을 놓으니, 찾고 있던 것은 순서 밖에 있었다. 두 번째 2가 들어갈 자리다.",
        ],
      },
    ],
  },
  en: {
    title: "Sorted, but one of the twos disappeared",
    summary:
      "A small Node example prompted by Ephyra’s property-based testing description. Ascending order and preserving each value’s count were different checks.",
    sources: [
      {
        label: "Ephyra · Official README: properties and generators",
        href: "https://github.com/datadog-labs/ephyra",
      },
    ],
    sections: [
      {
        title: "Passing only the order check",
        paragraphs: [
          "I ran a small local Node check with [2, 1, 2]. Numeric sorting produced [1, 2, 2]. Deliberately removing duplicates then produced [1, 2], which was still in ascending order.",
          "An ordering check could accept both results. Yet the second had lost a 2. Confirming a tidy order and confirming that nothing was lost were different questions.",
          "Ephyra’s official README prompted the example. It describes property-based testing with generators that are created and improved for supplied properties. Before looking for more varied inputs, I wanted to examine what those inputs should preserve.",
          "This was not an Ephyra installation or run, nor a defect found in a sorting library. The local illustration compared ordinary numeric sorting with a deliberately faulty follow-up using Set to remove duplicates.",
          "The checks were separate too. Nondecreasing order passed for both outputs. Comparing how often each number appeared rejected only the deduplicated output: the input and correct result contained two occurrences of 2; the faulty result contained one.",
        ],
      },
      {
        title: "What must not disappear",
        paragraphs: [
          "Replacing that property with equal length would still leave questions. Another fictional faulty implementation could remove one value and add another, preserving the length. That is why I want to ask which values remain and how many times.",
          "More properties do not automatically make a test complete. Inputs and comparisons determine its scope. These three numbers did not validate every sorting implementation or kind of input.",
          "A fictional work list sorted by date raises a related question. Two tasks with the same date may still be different tasks. Treating sorting and deduplication as the same operation would change what the feature needs to preserve.",
          "If I asked AI to test a sort, I would specify what must not disappear as well as the desired order. Before reading how many cases ran, I would want to read which conditions were checked.",
          "Back at [1, 2], the order is neat. Beside the original input, the missing detail becomes visible: a place for the second 2.",
        ],
      },
    ],
  },
};
