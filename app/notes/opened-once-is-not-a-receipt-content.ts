import type { Note } from "./notes-data";

export const oneTimeReceiptNote: Note = {
  page: "noteOneTimeReceipt",
  category: "LINKS & DELIVERY",
  date: "2026-12-06",
  sample: false,
  relatedPages: ["noteLastPage", "notePrivateMemory"],
  image: "/a/generated/notes/opened-once-is-not-a-receipt.webp",
  imageAlt: {
    ko: "열린 봉투에서 두 인물로 갈라지는 실 옆에 빈 수신 카드를 든 손",
    en: "A hand holds a blank receipt card beside an opened envelope and a thread branching toward two figures",
  },
  ko: {
    title: "한 번 열린 링크, 누구에게 전달된 걸까?",
    summary:
      "1time.io의 일회용 공유 설명에서 떠올린 가상의 전달 절차. 열람 횟수와 의도한 수신자 확인, 받은 뒤의 사본을 나눠 생각했다.",
    sources: [
      {
        label: "1time.io · Official README: one-time links, views and expiry",
        href: "https://github.com/shingrus/1time.io",
      },
    ],
    sections: [
      {
        title: "한 번이라는 숫자가 알려주는 것",
        paragraphs: [
          "일회용 링크를 보냈다고 가정해보자. 가상의 전달 화면은 링크가 한 번 사용됐다고 알려준다. 이제 전달 완료라고 적어도 될까. 나는 먼저 그 한 번이 무엇을 뜻하는지 묻게 된다.",
          "1time.io의 공식 README는 비밀번호나 파일을 링크로 공유하고, 기본적으로 한 번 열면 삭제되는 방식을 설명한다. 허용 열람 횟수와 만료 시간도 설정할 수 있다고 한다. 모든 설정에서 무조건 한 번이라는 뜻은 아니다.",
          "서비스를 사용하거나 실제 비밀을 보낸 후기는 아니다. 암호화 구현을 감사한 것도 아니다. 여기에서는 열람 기회를 제한하는 방식과, 내가 의도한 전달이 끝났는지를 나눠 생각한다.",
          "가상의 팀에서 민수에게 보낼 링크를 다른 대화방에 붙였다고 해보자. 링크가 사용됐다는 정보만 있고 그 사용자의 신원을 확인한 근거가 없다면, 민수가 읽었다고 바로 적기는 어렵다. 열림의 횟수와 받는 사람의 확인은 다른 질문이다.",
          "이런 상황이 특정 제품에서 발생했다는 보고는 아니다. 사용 횟수가 어떤 사람의 이름으로 바뀌는 순간에, 그 사이의 근거가 무엇인지 확인하고 싶은 가정이다. 가입이 없는 전달 흐름에서는 특히 어떤 방식으로 상대를 확인할지 별도로 생각하게 된다.",
        ],
      },
      {
        title: "전달 완료라고 적기 전에",
        paragraphs: [
          "또 한 번 읽힌 뒤 서버의 공유 자료가 삭제된다는 설명만으로, 받은 사람이 복사한 내용까지 사라진다고 말할 수는 없다. 수신자가 내용을 따로 남기는 가상 상황은 열람 횟수와 다른 범위에 있다. 이 글에서 실제 복사 방지 기능을 시험한 것은 아니다.",
          "그래도 열람 기회를 줄이는 목적은 남는다. 오래 살아 있는 공유 경로를 줄이려는 선택은 유용할 수 있다. 다만 그 선택 하나에 수신자 확인이나 내용 이해까지 모두 맡기지는 않으려 한다.",
          "가상의 전달 절차를 만든다면 무엇을 완료로 부를지 먼저 적고 싶다. 링크를 보낸 것인지, 접근이 이루어진 것인지, 의도한 상대가 수신했다고 확인한 것인지. 서로 다른 상태를 같은 완료 표시로 묶으면 다음 행동이 흐려질 수 있다.",
          "열지 못했다는 답을 받았을 때도 링크를 계속 새로 만드는 일부터 시작하고 싶지는 않다. 만료나 허용 횟수의 문제인지, 전달 경로를 다시 확인할 일인지 알아야겠다. 필요한 확인은 실제 운영 방식과 설정을 놓고 정할 것이다.",
          "처음의 한 번 사용됐다는 표시로 돌아간다. 그 숫자는 그대로다. 이번에는 그 옆에 전달 완료라고 쓰기 전에, 의도한 상대에게 받았는지 물을 자리를 남긴다.",
        ],
      },
    ],
  },
  en: {
    title: "Opened once—but delivered to whom?",
    summary:
      "A fictional handoff prompted by 1time.io’s sharing description. Access counts, intended-recipient confirmation and retained copies are different questions.",
    sources: [
      {
        label: "1time.io · Official README: one-time links, views and expiry",
        href: "https://github.com/shingrus/1time.io",
      },
    ],
    sections: [
      {
        title: "What one use establishes",
        paragraphs: [
          "Suppose a one-time link has been sent. A fictional delivery screen says it was used once. Is delivery complete? I first want to know what that one use establishes.",
          "1time.io’s official README describes sharing secrets or files through links that, by default, are deleted after being opened once. It also describes configurable view counts and expiry. Not every configuration necessarily means exactly one opening.",
          "This is not a service trial or a report of sending real secrets. The encryption implementation was not audited. I am separating a limited access opportunity from completion of the intended handoff.",
          "Imagine pasting a link meant for Minsu into a different team conversation. If the available information says only that the link was used, without evidence establishing the user’s identity, I would not immediately record that Minsu read it. Access count and recipient confirmation ask different questions.",
          "This is not a report of that incident in the product. It is a hypothetical question about the evidence needed to turn a use count into someone’s name. An account-free flow especially prompts me to consider how the recipient is confirmed separately.",
        ],
      },
      {
        title: "Before marking it delivered",
        paragraphs: [
          "Likewise, deleting shared material from a server after access would not by itself establish that a recipient’s separate copy vanished. Retaining content is a different boundary from limiting openings. No copy-prevention feature was tested here.",
          "Limiting the opportunity to access still has a purpose. Reducing a long-lived sharing route can be useful. I would not make that choice carry recipient identification and understanding as well.",
          "For a fictional delivery procedure, I would define completion first: a link sent, an access made, or the intended person confirming receipt. Combining them in a single completed indicator can obscure what needs to happen next.",
          "If the recipient says it could not be opened, I would not begin by generating more links. I would want to distinguish expiry or view limits from a delivery-path question, using the actual workflow and settings.",
          "Back at the one-use indicator, the number is unchanged. Before writing “delivered” beside it, I leave room to ask the intended recipient whether it arrived.",
        ],
      },
    ],
  },
};
