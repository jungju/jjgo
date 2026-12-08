import type { Note } from "./notes-data";

export const backendSessionNote: Note = {
  page: "noteBackendSession",
  category: "DATABASES & SESSIONS",
  date: "2026-12-09",
  sample: false,
  relatedPages: ["noteWaitingRequests", "notePlanContext"],
  image: "/a/generated/notes/same-client-different-backend.webp",
  imageAlt: {
    ko: "클라이언트 카드에서 황동 전환기를 지나 두 책상으로 갈라지는 실과 첫 책상의 설정 표식",
    en: "A client card connects through a brass switch to two desks, with a setting token on the first desk",
  },
  ko: {
    title: "앱 연결은 그대로인데, DB 연결은 바뀐다면",
    summary:
      "PG Proxy의 트랜잭션 풀링 문서를 읽으며, 가상의 보고서 조회에서 설정이 어느 범위까지 이어지는지 생각했다.",
    sources: [
      {
        label: "PG Proxy · Official README: transaction pooling",
        href: "https://github.com/DataDog/pg-proxy",
      },
      {
        label: "PG Proxy · Official transaction-pooling compatibility",
        href: "https://github.com/DataDog/pg-proxy/blob/main/docs/site/src/content/docs/reference/compatibility.md",
      },
    ],
    sections: [
      {
        title: "연결 하나가 가리키는 두 자리",
        paragraphs: [
          "가상의 보고서 앱이 DB 프록시에 연결돼 있다. 한 번 설정한 조회 시간 제한을 다음 조회에서도 쓸 거라고 생각했다. 앱 쪽 연결은 계속 열려 있으니 같은 자리에서 일하는 것처럼 보인다. 그런데 그 연결 뒤의 DB 자리도 그대로일까.",
          "PG Proxy의 공식 README는 트랜잭션 동안 백엔드 연결을 빌리고 끝나면 풀에 돌려주는 방식을 설명한다. 여러 클라이언트 세션이 더 작은 연결 풀을 공유한다. 앱이 보는 연결과 실제 작업하는 연결을 나눠 읽게 되는 설명이다.",
          "호환성 문서는 클라이언트 연결을 계속 열어둬도 다음 트랜잭션이 다른 백엔드에서 실행될 수 있다고 명시한다. 세션 범위 SET의 값이 다른 트랜잭션까지 이어진다고 기대하지 말라는 안내도 있다.",
          "실제 PostgreSQL이나 프록시를 설치해 확인한 후기는 아니다. 여기의 보고서 앱은 가상이며, 특정 드라이버나 제품에서 설정 오류가 발생했다는 보고도 아니다. 공식 문서의 경계를 읽으며 애플리케이션의 가정을 살펴본다.",
          "가령 처음 연결할 때만 시간 제한을 설정하고, 나중에 다른 트랜잭션에서 보고서를 조회하는 흐름이라고 해보자. 설정문과 조회문이 같은 앱 연결을 지나갔다는 것만으로, 그 설정이 다음 작업에 적용됐다고 결론 내리기는 어렵다.",
        ],
      },
      {
        title: "이번 조회가 기대하는 설정",
        paragraphs: [
          "문서는 명시적 트랜잭션 안에서 SET LOCAL을 사용하는 안내를 제공한다. 필요한 설정과 조회를 어느 범위에 묶을지 생각하게 된다. 다만 실제로 어떤 설정이 맞는지는 앱의 트랜잭션 구조와 사용하는 드라이버·프록시 동작을 놓고 확인해야 한다.",
          "연결 하나라는 말이 서로 다른 대상을 가리키면 확인도 엇갈린다. 앱에서는 재접속하지 않았다고 말하고, DB 쪽에서는 다른 작업 연결을 배정했을 수 있다. 어느 쪽의 연결을 말하는지 적어두면 질문이 조금 분명해질 것 같다.",
          "모든 상태가 같은 방식으로 취급된다고 묶고 싶지도 않다. 공식 문서는 준비된 문장 등 다른 기능의 지원 범위도 따로 설명한다. 한 기능이 지원된다는 사실을 모든 세션 상태가 유지된다는 말로 바꾸지는 않겠다.",
          "이런 앱을 검토한다면 쿼리 결과만 볼 것이 아니라, 필요한 설정이 어느 작업에 적용돼야 하는지도 함께 적고 싶다. 이번 글에서는 그 적용 여부나 장애를 재현하지 않았다. 실제 검증은 설정과 조회를 포함한 앱의 흐름에서 할 일이다.",
          "처음의 보고서 화면으로 돌아간다. 연결됨 표시는 그대로다. 그 옆에, 이번 조회의 설정은 어느 범위에서 정해졌는지 적을 자리를 남기고 싶다.",
        ],
      },
    ],
  },
  en: {
    title: "The same client connection, a different database backend",
    summary:
      "PG Proxy’s transaction-pooling documentation prompts a fictional report query: which scope carries the setting that this query expects?",
    sources: [
      {
        label: "PG Proxy · Official README: transaction pooling",
        href: "https://github.com/DataDog/pg-proxy",
      },
      {
        label: "PG Proxy · Official transaction-pooling compatibility",
        href: "https://github.com/DataDog/pg-proxy/blob/main/docs/site/src/content/docs/reference/compatibility.md",
      },
    ],
    sections: [
      {
        title: "Two meanings of one connection",
        paragraphs: [
          "Imagine a reporting app connected to a database proxy. It expects a query timeout set earlier to apply to a later query. The client connection remains open, so it feels like the same workplace. Is the backend workplace necessarily unchanged?",
          "PG Proxy’s official README describes borrowing a backend connection for a transaction and returning it afterward. Multiple client sessions share a smaller backend pool. The explanation separates the connection an app sees from the connection doing the database work.",
          "Its compatibility documentation explicitly says a later transaction may use a different backend even while the client connection stays open. It also warns against relying on session-scoped SET values carrying across transactions.",
          "This is not a PostgreSQL or proxy installation review. The reporting app is fictional, and no driver or product defect was observed. I am examining an application assumption against the documented boundary.",
          "Suppose the app sets a timeout only at initial connection, then queries its report in a later transaction. The setting and query passing through the same client connection alone would not establish that the setting applies to the later work.",
        ],
      },
      {
        title: "The setting this query expects",
        paragraphs: [
          "The documentation advises SET LOCAL inside an explicit transaction. That prompts a question about which work should share a setting’s scope. An actual choice would still need checking against the app’s transaction structure, driver and proxy behavior.",
          "Calling both sides “one connection” can make the investigation confusing. The app may report no reconnect while the database work uses another backend. Naming which connection is meant would make the question clearer.",
          "I would not assume all state receives the same treatment either. The official docs describe support for features such as prepared statements separately. One supported feature would not imply preservation of every kind of session state.",
          "In reviewing such an app, I would record not just the query result but the scope in which its required settings should apply. No setting application or failure was reproduced here. Actual verification belongs in the app’s full setting-and-query flow.",
          "Back at the reporting screen, the connected indicator remains unchanged. I would like a place beside it to record where this query’s settings were established.",
        ],
      },
    ],
  },
};
