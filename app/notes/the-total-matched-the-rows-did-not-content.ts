import type { Note } from "./notes-data";

export const tableRowNote: Note = {
  page: "noteTableRowAmounts",
  category: "DOCUMENTS & DATA",
  date: "2026-12-18",
  sample: false,
  relatedPages: ["noteJoinRevenue", "noteChangingTarget"],
  image: "/a/generated/notes/the-total-matched-the-rows-did-not.webp",
  imageAlt: {
    ko: "두 행 표의 파란 원과 노란 원 옆에서 높이가 다른 원판 더미를 옮기는 손",
    en: "A hand moves disc stacks between two table rows marked by blue and ochre circles",
  },
  ko: {
    title: "합계는 같았는데, 항목별 금액은 바뀌었다",
    summary:
      "OCRia-nano의 표·레이아웃 설명을 읽고 가상의 두 행을 비교했다. 글자와 숫자 목록, 합계가 같아도 항목과 금액의 연결은 달라질 수 있었다.",
    sources: [
      {
        label:
          "LlamaIndex · OCRia-nano official model card: OCR, tables and layout",
        href: "https://huggingface.co/llamaindex/OCRia-nano",
      },
    ],
    sections: [
      {
        title: "300은 그대로 남았다",
        paragraphs: [
          "합계는 300으로 같았는데 A와 B의 금액은 서로 바뀌어 있었다. Node에서 손으로 만든 두 표를 비교한 결과다. 원래 표는 A에 100, B에 200을 붙였고, 다른 표에서는 A에 200, B에 100을 붙였다.",
          "글자와 숫자를 한 목록으로 꺼내 정렬하면 두 표는 같았다. 합계도 같았다. 하지만 어느 항목에 얼마가 붙는지 확인하면 다른 표였다. 목록과 합계만 검사하도록 정하면, 이 예제의 뒤바뀐 연결은 검사 밖에 남는다.",
          "OCRia-nano의 공식 모델 카드를 읽다가 만든 작은 예제다. 문서는 문자 검출·인식과 표·레이아웃·읽기 순서를 다루는 구성을 설명한다. 출력에도 텍스트와 그 위치를 함께 다루는 설명이 있다. 글자를 읽었다는 확인 옆에 구조를 어떻게 읽었는지 물을 자리가 보였다.",
          "이번 표는 실제 OCR 출력이 아니다. 이미 정해 둔 A, B, 100, 200의 연결을 일부러 바꿨을 뿐, 이미지나 PDF를 인식시키지 않았다. 같은 토큰 목록이라는 결과를 문자 인식 정확도가 완벽하다는 뜻으로 쓰는 것도 아니다. 정렬하는 순간 원래 순서는 버렸기 때문이다.",
        ],
      },
      {
        title: "항목 옆의 숫자를 확인한다",
        paragraphs: [
          "가상의 청구서 처리 흐름을 생각해본다. 문서를 표로 옮긴 뒤 합계가 맞는지만 확인하고 다음 시스템으로 넘긴다. 전체 금액을 확인하는 데에는 쓸모가 있겠지만, 항목별 금액까지 확인했다는 설명은 덧붙이기 어렵겠다.",
          "그 표에서 특정 항목의 금액을 묻는다면 합계가 아니라 연결 하나가 답을 정한다. A가 어느 행에 있었는지, 그 행의 금액은 어느 칸이었는지 돌아볼 수 있어야 내가 받은 답을 확인하기도 쉬워진다.",
          "내가 이런 전달 자료를 만든다면 항목과 금액을 묶어 검사하는 예제를 따로 남기겠다. 원문에서 돌아볼 위치도 함께 두고 싶다. 이것만으로 모든 표를 처리할 수 있다는 뜻은 아니다. 병합된 셀이나 여러 줄의 항목처럼 이번 두 행이 담지 않은 구조는 별도의 확인이 필요하다.",
          "그래서 같은 합계라는 결과를 버릴 필요도 없지만, 그 결과가 답한 질문은 좁혀 적고 싶다. 합계가 같은지 확인했다. 항목별 연결도 같은지는 아직 따로 본다. 두 확인이 같은 칸에 들어갈 이유는 없어 보인다.",
          "다시 300 옆에 A와 B를 놓는다. 더할 숫자는 그대로다. 다음 시스템에 넘기기 전에 이번에는 A 옆의 100이 어느 자리에서 왔는지부터 가리켜 본다.",
        ],
      },
    ],
  },
  en: {
    title: "The total matched. The rows did not.",
    summary:
      "A handwritten two-row comparison prompted by OCRia-nano’s table and layout description. The same token bag and total could hide different item-to-amount associations.",
    sources: [
      {
        label:
          "LlamaIndex · OCRia-nano official model card: OCR, tables and layout",
        href: "https://huggingface.co/llamaindex/OCRia-nano",
      },
    ],
    sections: [
      {
        title: "300 stayed unchanged",
        paragraphs: [
          "The total was still 300, but A and B had exchanged amounts. In two handwritten tables in Node, the original paired A with 100 and B with 200. The other paired A with 200 and B with 100.",
          "Extracting the characters and numbers into a sorted token list made the tables look equal. Their totals also matched. The item-to-amount associations did not. A check limited to the bag of tokens and the total would leave that swap outside its scope.",
          "OCRia-nano’s official model card prompted the example. It describes text detection and recognition alongside table structure, layout and reading order, including outputs that retain text positions. That leaves a structural question beside whether the words were read.",
          "These were not OCR outputs. I deliberately changed the associations among A, B, 100 and 200 without recognizing an image or PDF. Equal sorted token bags would not establish perfect text-recognition accuracy either: sorting discarded the original order.",
        ],
      },
      {
        title: "Checking the amount beside the item",
        paragraphs: [
          "Imagine a fictional invoice workflow that converts a document into a table, checks the total and forwards it. That may help verify the overall amount. It would not also establish that each item received the right amount.",
          "A question about one item would depend on one association rather than the total. Being able to return to the item’s row and its amount cell would make the supplied answer easier to check.",
          "For such a handoff, I would retain separate examples that verify item-and-amount pairs, together with a route to their positions in the original. Two rows would not cover every table structure. Merged cells and multi-line items would need further checks.",
          "I would keep the matching-total result while naming the narrow question it answered. The total matched. Whether each association matched was still a separate check. There would be little reason to collapse them into one box.",
          "Back beside 300, I place A and B. The numbers to add remain unchanged. Before forwarding the table, I point back to where the 100 beside A came from.",
        ],
      },
    ],
  },
};
