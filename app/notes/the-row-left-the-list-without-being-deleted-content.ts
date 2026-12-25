import type { Note } from "./notes-data";

export const queryMembershipNote: Note = {
  page: "noteQueryMembership",
  category: "DATA & LIVE QUERIES",
  date: "2026-12-26",
  sample: false,
  relatedPages: ["noteJoinRevenue"],
  image: "/a/generated/notes/the-row-left-the-list-without-being-deleted.webp",
  imageAlt: {
    ko: "카드 보관함과 실로 연결된 두 칸짜리 진열대에서 카드를 들어 올리는 손",
    en: "A hand lifts a card from a two-slot display connected by threads to a filing tray",
  },
  ko: {
    title: "지우지 않은 행이 목록에서 빠졌다",
    summary:
      "Kyber의 쿼리 구독 설명을 읽고 SQLite의 세 행을 조회했다. 다른 행의 점수만 바꿨는데, 그대로인 B가 상위 두 개 결과에서 빠졌다.",
    sources: [
      {
        label: "Kyber · PostgreSQL live-query subscriptions and result diffs",
        href: "https://kybersql.com/",
      },
    ],
    sections: [
      {
        title: "바뀐 것은 C의 점수",
        paragraphs: [
          "B는 여전히 8점이었다. 값을 고치지도, 행을 지우지도 않았는데 상위 두 개 목록에서는 빠졌다. SQLite에 세 행을 넣고 쿼리를 다시 실행해본 결과다. 바뀐 것은 다른 행 C의 점수였다.",
          "처음 값은 A 10점, B 8점, C 6점으로 정했다. score를 내림차순으로 정렬하고 두 행만 가져오자 A와 B가 나왔다. 같은 점수일 때도 순서를 정할 수 있도록 id를 두 번째 정렬 기준으로 넣었다.",
          "C의 점수만 9로 바꾼 뒤 같은 SELECT를 실행했다. 이번에는 A와 C였다. B를 따로 읽으면 여전히 8점이고, 테이블의 행 수도 셋 그대로였다. B의 상태가 바뀌지 않아도 이 쿼리의 결과에 속하는지는 달라졌다.",
          "PostgreSQL의 쿼리 구독 확장인 Kyber의 소개를 읽다가 만든 예제다. 원문은 SELECT 결과를 구독하고 added, changed, removed 같은 차이로 전달하는 방식을 설명한다. 바뀐 테이블 행만 보는 것과, 그 행들이 만든 조회 결과를 보는 것 사이에 차이가 있겠다 싶었다.",
          "여기서는 Kyber나 PostgreSQL을 설치하지 않았다. Node의 SQLite에서 쿼리를 전후로 다시 실행하고 결과의 id를 직접 비교했을 뿐이다. 실제 구독 이벤트의 내용이나 전달 순서, 연결이 끊겼을 때의 복구 동작을 확인한 것은 아니다.",
        ],
      },
      {
        title: "빠진 곳은 테이블이 아니라 두 칸",
        paragraphs: [
          "가상의 순위 화면이라면 B를 목록에서 빼는 처리가 필요하겠다. 그렇다고 원본 테이블에서도 B를 삭제할 이유가 생긴 것은 아니다. 이번 예제에서 빠졌다는 말은, 두 칸짜리 결과에 더는 들어오지 않는다는 뜻이다.",
          "그래서 이런 화면을 만든다면 결과에서 나간 행을 처리하는 코드 옆에 어떤 목록의 상태를 바꾸는지 적어두고 싶다. 저장된 항목 자체를 지우는 버튼과 같은 의미로 읽히지 않게 하고 싶다. 특정 라이브러리가 이 둘을 혼동한다는 지적은 아니고, 내가 받는 쪽에서 확인하고 싶은 구분이다.",
          "처음 화면에 없던 C를 함께 넣어본 이유도 여기에 있다. 보이는 두 행만 각각 수정해보는 것으로는 이번 변화를 보지 못했을 것이다. 목록 바깥의 값이 순위를 바꾸자, 손대지 않은 B도 화면에서 자리를 내줬다. 실제 서비스에서는 어떤 쿼리 조건을 쓰는지부터 다시 확인해야 한다.",
          "두 칸짜리 목록 옆에서 B를 한 번 더 조회한다. 8점이다. 화면 밖으로 나갔을 뿐, 이번 테이블에서는 아직 그 자리에 있다.",
        ],
      },
    ],
  },
  en: {
    title: "The row left the list without being deleted",
    summary:
      "A three-row SQLite example prompted by Kyber’s query subscriptions. Updating another row displaced an unchanged B from the top-two result.",
    sources: [
      {
        label: "Kyber · PostgreSQL live-query subscriptions and result diffs",
        href: "https://kybersql.com/",
      },
    ],
    sections: [
      {
        title: "C was the row that changed",
        paragraphs: [
          "B still had a score of eight. It had not been edited or deleted, yet it left the top-two list. In a small SQLite example, the row I changed was C.",
          "I assigned A a score of ten, B eight and C six. Sorting score in descending order and taking two rows returned A and B. I included id as a second ordering key to make ties deterministic.",
          "After changing only C’s score to nine, the same SELECT returned A and C. Reading B separately still returned eight, and the table still contained three rows. B had not changed, but its membership in this query’s result had.",
          "Kyber, a PostgreSQL live-query extension, prompted the example. Its introduction describes subscribing to SELECT results and receiving differences such as added, changed and removed. Watching changed source rows and watching the result those rows produce ask different questions.",
          "I did not install Kyber or PostgreSQL. I reran a query in Node’s SQLite and compared the result IDs myself. This did not test actual subscription payloads, event ordering or recovery after a dropped connection.",
        ],
      },
      {
        title: "Leaving two places, not the table",
        paragraphs: [
          "A hypothetical ranking screen would need to remove B from its visible list. That would not provide a reason to delete B from the source table. Here, leaving meant no longer belonging to a result with two available places.",
          "If I built that screen, I would want the receiving code to say which list it was updating. I would keep the operation distinct from a button that deletes the stored item itself. That is a distinction I would check, not a finding that a particular library confuses the two.",
          "Including C, initially outside the view, mattered. Editing only the two visible rows would not have exposed this particular change. A score outside the list moved into it, displacing an untouched B. A real service would still require examining its own query conditions.",
          "Beside the two-place list, I read B once more. Eight. It has left the view, but in this table it is still there.",
        ],
      },
    ],
  },
};
