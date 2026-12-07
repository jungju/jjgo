import type { Note } from "./notes-data";

export const credentialScopeNote: Note = {
  page: "noteCredentialScope",
  category: "CREDENTIALS & SCOPE",
  date: "2026-12-08",
  sample: false,
  relatedPages: ["notePrivateMemory", "noteOneTimeReceipt"],
  image: "/a/generated/notes/short-lived-is-not-narrowly-scoped.webp",
  imageAlt: {
    ko: "모래시계와 열쇠 두 개가 좁은 문 하나와 여러 문 앞에 놓이고 손이 빈 권한 카드를 든 그림",
    en: "Two keys and hourglasses face one narrow doorway and several doors as a hand holds a blank permission card",
  },
  ko: {
    title: "짧게 사는 자격 증명, 좁은 권한일까?",
    summary:
      "AWS Credential Daemon의 미리보기 설명에서 떠올린 가상 보고서 작업. 자격 증명의 수명과 허용된 자원·동작을 나눠 생각했다.",
    sources: [
      {
        label: "AWS Credential Daemon · Official preview README",
        href: "https://github.com/aws/credential-daemon",
      },
    ],
    sections: [
      {
        title: "만료되기 전에는 무엇을 할 수 있나",
        paragraphs: [
          "가상의 에이전트에게 보고서에 필요한 자료를 읽어달라고 맡겼다. 자격 증명은 곧 만료된다고 한다. 그 설명을 듣고 나면 안심하기 쉽다. 그런데 만료되기 전에는 어느 자료에 어떤 일을 할 수 있을까.",
          "AWS Credential Daemon의 공식 README는 로컬 데몬이 단기 자격 증명을 제공하는 방식을 설명한다. 같은 문서에는 에이전트의 활동을 구분하고 최소 권한을 적용하려면 전용 자격 증명과 IAM 역할을 마련하라는 안내도 있다. 수명과 권한이 따로 놓인 부분이 눈에 남았다.",
          "설치하거나 AWS 계정에 연결해 본 후기는 아니다. 실제 키를 읽거나 권한 설정을 바꾸지도 않았다. 여기서는 필요한 자료를 조회하는 가상의 보고서 작업에서, 무엇을 따로 확인하고 싶은지 생각한다.",
          "그 작업에 필요한 것은 정해진 자료를 읽는 일이라고 해보자. 자격 증명이 짧게 유지된다는 설명만으로, 그 시간 안에 허용된 작업이 조회뿐이라고 알 수는 없다. 어느 자원과 동작을 허용하는지에 대한 답은 별도로 필요하다.",
          "반대로 허용 작업을 좁혔다고 해서 만료 시점이 중요하지 않게 되는 것도 아니다. 두 조건 중 하나를 다른 하나의 대신으로 읽지 않으려 한다. 언제까지 쓸 수 있는지와 무엇에 쓸 수 있는지는 나란히 볼 질문이다.",
        ],
      },
      {
        title: "수명 옆에 적을 작업 범위",
        paragraphs: [
          "가상의 작업 지시에도 그 구분을 남기고 싶다. 보고서에 필요한 자료의 범위를 적고, 읽기 외의 변경이 필요한 상황이 생기면 다시 확인할 자리를 두는 식이다. 이것은 특정 IAM 정책의 완성된 설정 예제가 아니라 작업 범위를 설명하는 가정이다.",
          "로컬에서 어느 프로세스가 요청했는지 남기는 기록과, 클라우드에서 어떤 주체의 활동으로 보이는지도 함께 생각하게 된다. 기록이 있다는 말만으로 원하는 권한 경계가 모두 적용됐다고 판단하고 싶지는 않다. 실제 구성에서 확인할 일은 남는다.",
          "공식 문서는 현재 도구를 사전 공개 미리보기로 표시하며 형식과 설정이 바뀔 수 있다고 안내한다. Windows에서는 serve가 아직 동작하지 않는다는 제한도 적혀 있다. 따라서 소개를 읽은 것만으로 내 환경에 바로 적용했다고 말할 수는 없다.",
          "짧은 자격 증명을 편하게 받는 방식은 관심이 간다. 다만 편리함을 확인하는 화면 옆에서, 실제로 허용한 작업과 필요한 작업이 맞는지도 보고 싶다. 이 글에서는 그 보안성이나 실행 동작을 검증하지 않았다.",
          "처음의 보고서 요청으로 돌아온다. 자격 증명의 만료 시각을 적은 칸 옆에 칸을 하나 더 만든다. 그때까지 무엇을 할 수 있는지 적을 자리다.",
        ],
      },
    ],
  },
  en: {
    title: "Short-lived credentials, but narrowly scoped?",
    summary:
      "A fictional report task prompted by AWS Credential Daemon’s preview documentation. Credential lifetime and allowed resources and operations are separate questions.",
    sources: [
      {
        label: "AWS Credential Daemon · Official preview README",
        href: "https://github.com/aws/credential-daemon",
      },
    ],
    sections: [
      {
        title: "What is allowed before expiry?",
        paragraphs: [
          "Imagine asking an agent to read material for a report. Its credentials will expire soon. That sounds reassuring, but what resources and operations are available before expiry?",
          "AWS Credential Daemon’s official README describes a local daemon serving short-lived credentials. It also advises a dedicated credential and IAM role for distinguishing agent activity and enforcing least privilege. Lifetime and permissions are addressed separately.",
          "This is not an installation or AWS account trial. No real keys were read and no permissions changed. I am considering a fictional reporting task and the questions I would keep separate.",
          "Suppose the task only needs to read specified material. A short credential lifetime would not by itself establish that reading is the only permitted operation. Allowed resources and actions still need their own answer.",
          "Conversely, restricting operations would not make expiry irrelevant. I would not treat either condition as a substitute for the other. How long credentials work and what they permit belong beside each other.",
        ],
      },
      {
        title: "The scope beside the lifetime",
        paragraphs: [
          "I would preserve that distinction in a fictional task description: name the required material and leave a point for renewed confirmation if a change becomes necessary. This is a scope illustration, not a complete IAM policy configuration.",
          "I would also consider the record of a requesting local process separately from the identity visible for activity in the cloud. The existence of a log alone would not establish that every intended permission boundary was enforced. An actual configuration would still need checking.",
          "The official documentation labels the tool a pre-release preview with changeable configuration and formats. It also says serve does not run on Windows yet. Reading the introduction would not amount to deploying it successfully in my environment.",
          "Convenient access to short-lived credentials is interesting. Alongside that convenience, I would compare permitted work with required work. The tool’s security and runtime behavior were not validated for this article.",
          "Back at the reporting request, I add a field beside credential expiry: what can be done until then?",
        ],
      },
    ],
  },
};
