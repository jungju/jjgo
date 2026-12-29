export const acceptance = {
  ko: {
    method: [
      {
        question: "요청한 기능이 모두 반영됐나요?",
        evidence:
          "최종 과업 목록과 납품 내역을 대조하세요. 도중에 추가하거나 제외한 기능은 변경 합의 내용까지 확인하세요.",
      },
      {
        question: "검수 기준을 통과했나요?",
        evidence:
          "항목별 시험 결과를 합의한 기준과 비교하세요. 중간 검토에서 발견한 오류는 같은 조건으로 재시험했는지 살펴보세요.",
      },
      {
        question: "장애가 나면 복구할 수 있나요?",
        evidence:
          "운영 문서에서 이전 버전으로 되돌리는 순서를 찾아보세요. 복구 후 정상 작동을 판단할 기준도 확인하세요.",
      },
    ],
    about: [
      {
        question: "지금 장비로 시작할 수 있나요?",
        evidence:
          "기존 서비스가 사용하는 자원을 제외하고 남는 용량을 확인하세요. 어떤 작업량을 기준으로 증설 여부를 판단할지 정하세요.",
      },
      {
        question: "어떤 자료를 공유해야 하나요?",
        evidence:
          "문서 종류별로 열람 권한과 반출 제한을 정리하세요. 원문을 반출할 수 없다면 사내에서 확인할 범위를 합의하세요.",
      },
      {
        question: "납품 이후 지원도 포함되나요?",
        evidence:
          "계약서에서 인수인계와 별도 운영 지원의 범위를 구분하세요. 정기 점검이 필요하다면 대상과 지원 시간도 정하세요.",
      },
    ],
  },
  en: {
    method: [
      {
        question: "Did we receive everything we requested?",
        evidence:
          "Compare the delivery record with the final scope. Check agreed changes for any features added or removed during the project.",
      },
      {
        question: "Were our acceptance criteria met?",
        evidence:
          "Compare each test result with the agreed criteria. Check that issues from earlier reviews were retested under the same conditions.",
      },
      {
        question: "Can we recover from an outage?",
        evidence:
          "Find the rollback steps in the operating guide. Check how to confirm that the service is working normally after recovery.",
      },
    ],
    about: [
      {
        question: "Can we start with our current hardware?",
        evidence:
          "Check the capacity left after accounting for existing services. Agree on the workload to use when deciding whether to add hardware.",
      },
      {
        question: "What data do we need to share?",
        evidence:
          "List access and transfer restrictions by document type. Agree on what must be reviewed on site when records cannot leave your network.",
      },
      {
        question: "Is support included after delivery?",
        evidence:
          "Check where handover ends and separate support begins in the contract. For routine checks, agree on coverage and service hours.",
      },
    ],
  },
} as const;
