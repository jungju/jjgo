import type { Section, SiteLocale } from "./site-spec";

import { productIds, type Product } from "./catalog";
export type { Product };
export type ArticleSection = Exclude<Section, Product>;
export function isProduct(section: Section): section is Product {
  return productIds.some((id) => id === section);
}

type Pair = readonly [string, string];
type OfferEmphasis = Record<
  "headline" | "intro" | "work" | "scope" | "proof" | "closing" | "prompt",
  string
>;
type Offer = {
  title: string;
  headline: string;
  intro: string;
  action: string;
  benefits: readonly [Pair, Pair, Pair];
  work: { label: string; title: string; areas: readonly [Pair, Pair, Pair] };
  scope: string;
  proof: string;
  deliverables: readonly [Pair, Pair, Pair];
  closing: string;
  prompt: string;
  emphasis: OfferEmphasis;
};

export const products = {
  ko: {
    ax: {
      title: "기업 AI 구축",
      headline: "익숙한 업무에\nAI라는 동료를 더합니다.",
      intro:
        "클라우드, 플랫폼 서비스, SI 경험을 바탕으로 기존 시스템에 AI 직원을 구축합니다. 사내 지식을 찾아 판단에 필요한 정보를 정리하고, 기존 결재 절차 안에서 업무를 처리하도록 설계합니다.",
      action: "AX 도입 문의",
      emphasis: {
        headline: "AI라는 동료를 더합니다.",
        intro: "AI 직원",
        work: "실제 업무 실행까지",
        scope: "기업에 맞춘 구축",
        proof: "운영팀이 이어받을 수 있는 환경",
        closing: "첫 AI 직원",
        prompt: "원하는 결과",
      },
      benefits: [
        [
          "기존 시스템을 그대로 활용",
          "이미 등록한 정보는 업무 시스템에서 불러옵니다. 담당자는 빠진 항목과 변경된 내용만 확인합니다.",
        ],
        [
          "판단의 근거까지 제공",
          "AI가 작성한 내용 옆에 근거 문서와 해당 구절을 표시합니다. 출처가 없으면 확인이 필요한 항목으로 남깁니다.",
        ],
        [
          "기업의 승인 체계에 맞춘 실행",
          "조회와 초안 작성은 에이전트가 맡고, 외부 발송과 데이터 변경에는 기존 승인 절차를 적용합니다.",
        ],
      ],
      scope: "설계부터 운영까지, 기업에 맞춘 구축",
      proof:
        "기존 업무 시스템을 이해하는 엔지니어링 경험으로 문서 검색, 에이전트 자동화, 제품 연동 중 필요한 범위를 함께 정합니다. 착수 단계에서 연동 대상과 성과 기준을 합의하고 운영팀이 이어받을 수 있는 환경을 구축합니다.",
      deliverables: [
        [
          "업무 분석과 설계",
          "현재 작업 순서와 소요 시간을 기록하고, 자동화할 단계와 승인권자, 연결할 데이터 항목을 명시합니다.",
        ],
        [
          "에이전트 개발과 배포",
          "합의한 기능을 사내 환경에 배포합니다. 제품 연동을 맡기시면 API 명세와 오류 처리 기준도 제공합니다.",
        ],
        [
          "효과 검증과 운영 인계",
          "기존 방식과 도입 후의 처리 시간, 누락, 수정 횟수를 비교합니다. 문서 갱신과 장애 복구 절차를 운영자와 확인합니다.",
        ],
      ],
      closing: "기업의 첫 AI 직원을 함께 설계합니다",
      prompt: "지금 쓰는 시스템과 AI에 맡기고 싶은 업무, 원하는 결과를 알려주세요.",
      work: {
        label: "업무에 맞춘 개발",
        title: "사내 지식에서\n실제 업무 실행까지",
        areas: [
          [
            "사내 지식 검색",
            "문서함의 원본과 개정 이력을 연결합니다. 검색 증강 생성(RAG)으로 질문에 맞는 근거를 찾고, 시행일과 열람 권한에 맞는 자료만 답변에 씁니다.",
          ],
          [
            "업무 자동화",
            "ERP와 그룹웨어에서 필요한 값을 읽고 사내 양식에 맞춰 초안을 만듭니다. 연동이 끊기거나 입력값이 모자라면 진행을 멈추고 담당자에게 사유를 알립니다.",
          ],
          [
            "제품에 AI 기능 추가",
            "기존 서비스 화면과 계정 체계를 유지하면서 검색·작성 기능을 API로 연결합니다. 모델이 바뀌어도 기존 기능을 다시 검증할 수 있게 테스트를 남깁니다.",
          ],
        ],
      },
    },
    infra: {
      title: "AI 인프라",
      headline: "기업에 꼭 맞는\nAI 인프라를 설계합니다.",
      intro:
        "대기업 사내 클라우드와 GPU 운영 경험을 바탕으로 실제 업무량, 응답 품질, 동시 사용자를 측정합니다. 보유 서버의 활용부터 증설과 클라우드까지 성능과 운영비를 함께 고려해 구성합니다.",
      action: "인프라 문의",
      emphasis: {
        headline: "AI 인프라를 설계합니다.",
        intro: "성능과 운영비",
        work: "인프라 설계",
        scope: "사내 클라우드까지",
        proof: "데이터가 저장되는 곳부터 답변이 나오는 경로",
        closing: "필요한 인프라",
        prompt: "요청이 몰리는 시간대",
      },
      benefits: [
        [
          "실제 업무로 성능 측정",
          "문서를 읽는 시간, 검색 대기 시간, 모델이 첫 답을 내는 시간을 나눠 잽니다.",
        ],
        [
          "필요한 용량을 정확히 산정",
          "동시 사용자 수와 허용 대기 시간을 기준으로 현재 장비가 처리할 수 있는 업무량을 확인합니다.",
        ],
        [
          "총운영비 기준으로 비교",
          "장비비에 전력·유지보수·운영 인력 비용을 더합니다. 클라우드는 사용 시간과 저장·전송 요금을 같은 기간으로 환산합니다.",
        ],
      ],
      scope: "서버 한 대부터 사내 클라우드까지",
      proof:
        "대기업에서 사내 클라우드와 GPU 자원을 운영하고 사용 비용을 분석한 경험을 바탕으로, 데이터가 저장되는 곳부터 답변이 나오는 경로까지 설계합니다.",
      deliverables: [
        [
          "부하 시험 기록",
          "모델과 문서량을 고정하고 동시 요청 수에 따른 응답 시간과 메모리 사용량을 기록합니다.",
        ],
        [
          "구성안과 비용 비교표",
          "기존 장비 활용, 사내 서버 증설, 클라우드 임대를 같은 사용 조건으로 비교합니다.",
        ],
        [
          "구축 및 운영 인계",
          "합의한 범위에 따라 데이터 저장소와 연산 서버를 연결하고 자원 할당, 모니터링과 복구 절차를 인계합니다.",
        ],
      ],
      closing: "지금 환경에서 필요한 인프라를 찾습니다",
      prompt:
        "현재 장비와 요청이 몰리는 시간대, 그때 처리하는 일을 알려주세요.",
      work: {
        label: "인프라 설계와 구축",
        title: "업무량에서 출발하는\n인프라 설계",
        areas: [
          [
            "모델과 장비 선택",
            "업무에 필요한 최소 답변 품질을 정합니다. 그 기준을 충족하는 모델별로 CPU와 GPU의 메모리 사용량, 첫 응답 시간, 초당 처리량을 비교합니다.",
          ],
          [
            "사내 클라우드와 GPU 공유",
            "여러 부서가 같은 장비를 쓸 때 필요한 자원 할당량과 작업 우선순위를 정합니다. 업무가 몰리는 시간에도 기존 서비스에 미치는 영향을 확인합니다.",
          ],
          [
            "데이터와 배포 관리",
            "문서 수집부터 색인 갱신, 모델 배포까지 운영 경로를 구성합니다. 변경 이력을 남기고 문제가 생겼을 때 이전 버전으로 되돌릴 수 있는지 확인합니다.",
          ],
        ],
      },
    },
    advisory: {
      title: "기술 자문",
      headline: "비용과 성능의\n최적점을 찾습니다.",
      intro:
        "개발 조직과 시스템 구조를 이해하는 기술 자문으로 투자 판단을 돕습니다. 실제 업무를 기준으로 성능과 비용을 검증하고 기업의 목표에 맞는 개발 범위와 투자 시점을 제안합니다.",
      action: "기술 자문 문의",
      emphasis: {
        headline: "최적점을 찾습니다.",
        intro: "성능과 비용",
        work: "외부 CTO 자문까지",
        scope: "납품 검수까지",
        proof: "의사결정에 필요한 근거",
        closing: "중요한 기술 결정",
        prompt: "어떤 판단이 필요한지",
      },
      benefits: [
        [
          "투자 비용의 전체 범위 파악",
          "초기 개발비에 포함된 작업과 운영을 시작한 뒤 따로 청구되는 작업을 구분합니다.",
        ],
        [
          "실제 업무 기준의 기술 검증",
          "실제 질문으로 검색과 답변을 따로 평가합니다. 근거를 못 찾은 경우와 근거를 잘못 읽은 경우를 나눕니다.",
        ],
        [
          "명확한 납품과 인수 기준",
          "통과 기준과 재시험 방법을 미리 정해 납품 시점에 무엇을 확인할지 명확히 합니다.",
        ],
      ],
      scope: "계약 전 검토부터 납품 검수까지",
      proof:
        "개발 조직을 이끌고 AI 제품을 운영한 경험을 바탕으로 의사결정에 필요한 근거를 정리합니다. 정기적으로 기술 판단이 필요하다면 외부 CTO 자문으로 이어갈 수 있습니다.",
      deliverables: [
        [
          "제안서 비교표",
          "업체별 포함 범위와 제외 항목, 추가 비용이 발생하는 조건을 표시합니다.",
        ],
        [
          "업무별 평가 기록",
          "질문과 기대 답변, 근거 문서, 실제 결과와 수정 시간을 기록해 다시 시험할 수 있도록 합니다.",
        ],
        [
          "의사결정 메모",
          "진행할 부분과 보류할 부분, 계약 전에 공급사에 확인할 질문을 우선순위에 따라 정리합니다.",
        ],
      ],
      closing: "기업의 중요한 기술 결정을 함께 검토합니다",
      prompt:
        "업체 선정, 기존 AI 평가, 납품 검수 중 어떤 판단이 필요한지 알려주세요.",
      work: {
        label: "기술 의사결정 지원",
        title: "투자 결정부터\n외부 CTO 자문까지",
        areas: [
          [
            "제안서와 견적 검토",
            "업체별 개발 범위, 데이터 준비 책임, 사용량 과금과 유지보수 조건을 맞춰 봅니다. 견적에서 빠진 작업과 공급사를 바꿀 때 필요한 이전 비용을 짚어 드립니다.",
          ],
          [
            "AI 성능 평가와 검수",
            "현업이 정한 질문과 정답 근거로 기존 시스템을 평가합니다. 검색 성공률과 답변의 근거 일치 여부를 나눠 보고, 사람이 결과를 고치는 시간까지 측정합니다.",
          ],
          [
            "외부 CTO 자문",
            "기술 책임자가 필요한 의사결정에 정기적으로 참여합니다. 개발 조직의 역량과 일정을 검토하고 자체 개발과 외주 범위, 다음 투자 시점을 정리합니다.",
          ],
        ],
      },
    },
    education: {
      title: "AI 실무 교육",
      headline: "실제 업무가 바뀌는\n진짜 AI 교육",
      intro:
        "기업의 실제 업무를 교재로 삼습니다. 직무별로 AI를 적용하고 처리 시간과 결과의 품질을 비교해, 배운 내용을 다음 날부터 팀이 스스로 활용할 수 있도록 교육합니다.",
      action: "교육 문의",
      emphasis: {
        headline: "진짜 AI 교육",
        intro: "다음 날부터 팀이 스스로 활용",
        work: "AI 실무 역량",
        scope: "실무 자산",
        proof: "다음 담당자도 따라 할 수 있게",
        closing: "AI 교육",
        prompt: "가장 오래 걸리는 단계",
      },
      benefits: [
        [
          "기업의 실제 업무로 실습",
          "어디서 자주 기다리고 무엇을 다시 입력하는지 찾습니다. 절차만 바꿔도 해결되는 일과 AI가 필요한 일을 구분합니다.",
        ],
        [
          "교육 효과를 업무 성과로 확인",
          "같은 업무를 기존 방식과 AI로 각각 끝내 봅니다. 걸린 시간과 놓친 내용을 비교해 더 빠르고 정확한 방법을 찾습니다.",
        ],
        [
          "새로운 도구에도 응용하는 역량",
          "필요한 자료와 좋은 결과의 기준을 스스로 정합니다. 새 도구가 나와도 같은 기준으로 시험해 바꿀 가치가 있는지 판단할 수 있습니다.",
        ],
      ],
      scope: "교육 이후에도 남는 실무 자산",
      proof:
        "교육 마지막에는 동료가 안내서만 보고 같은 일을 해 봅니다. 막히는 부분은 함께 고쳐 다음 담당자도 따라 할 수 있게 정리합니다.",
      deliverables: [
        [
          "업무별 실행 절차",
          "어떤 자료를 넣고, AI에 무엇을 요청하고, 어디서 사람이 판단할지 작업 순서대로 남깁니다.",
        ],
        [
          "교육 전후 비교 기록",
          "단계별 소요 시간과 오류, 수정한 내용을 기록합니다. 계속 쓸 방법과 보완할 부분을 구분합니다.",
        ],
        [
          "직무별 실습 자료",
          "현업에는 반복해서 쓸 요청 문안과 검토 기준을, 개발·운영 과정에는 실행 코드와 환경 설정, 복구 절차를 제공합니다.",
        ],
      ],
      closing: "팀의 업무에 맞는 AI 교육을 설계합니다",
      prompt:
        "참가자가 자주 하는 업무와 가장 오래 걸리는 단계를 알려주세요. 그 일에 맞춰 실습을 설계해 드립니다.",
      work: {
        label: "직무별 교육 과정",
        title: "직무에 맞춘 AI 실무 역량",
        areas: [
          [
            "의사결정자와 현업 담당자",
            "업무를 작은 단계로 나누고 판단이 필요한 지점을 찾습니다. 자동화 후보의 기대 효과와 위험을 비교해 도입 순서를 정하고 검수 기준을 작성합니다.",
          ],
          [
            "개발자와 데이터 담당자",
            "사내 자료를 검색하는 에이전트를 만들고 도구를 연결합니다. 문서 분할과 검색 설정을 조정하며 근거를 못 찾은 오류와 잘못 해석한 오류를 나눠 봅니다.",
          ],
          [
            "운영자와 사내 교육 담당자",
            "데이터를 갱신하고 변경 전후의 품질을 비교합니다. 오류 접수부터 이전 버전 복구까지 실습하고 동료가 따라 할 수 있도록 절차를 정리합니다.",
          ],
        ],
      },
    },
    security: {
      title: "AI 보안",
      headline: "기업의 데이터와 AI를\n함께 보호합니다.",
      intro:
        "클라우드 보안과 의료 AI의 접근 권한 설계 경험을 바탕으로 사내망과 에어갭 환경에 맞는 보안 체계를 설계합니다. 원문, 검색, AI 답변, 로그까지 데이터가 이동하는 경로를 확인하고 검증합니다.",
      action: "보안 진단 문의",
      emphasis: {
        headline: "함께 보호합니다.",
        intro: "사내망과 에어갭 환경",
        work: "보안 설계",
        scope: "재검증까지 이어지는 보안",
        proof: "원문에서 답변까지",
        closing: "보안 요구",
        prompt: "누가 어디까지 볼 수 있어야 하는지",
      },
      benefits: [
        [
          "AI 전체 경로의 접근 통제",
          "원문 열람부터 검색 결과, 답변과 출처 미리보기까지 같은 계정의 접근 범위를 대조합니다.",
        ],
        [
          "영향도에 따른 보안 조치",
          "영향을 받는 문서와 사용자 범위를 근거로 우선순위를 정해 담당 부서에 전달합니다.",
        ],
        [
          "재검증으로 보안 상태 확인",
          "같은 조건에서 다시 시험해 제한된 정보가 가려지고 허용된 업무는 계속되는지 확인합니다. 운영 중에는 필요한 보안 기록과 점검 주기를 합의합니다.",
        ],
      ],
      scope: "진단부터 재검증까지 이어지는 보안",
      proof:
        "의료 AI 플랫폼에서 HIPAA 요구사항을 고려해 접근 권한을 설계한 경험을 바탕으로, 원문에서 답변까지 정보가 이동하는 경로를 점검합니다.",
      deliverables: [
        [
          "데이터 흐름도와 권한표",
          "시스템 경계, 계정별 열람 범위, 검색 색인과 로그의 저장 위치를 표시합니다.",
        ],
        [
          "근거가 담긴 진단 보고서",
          "계정별 기대 결과와 실제 동작, 영향 범위, 권고 조치를 한곳에 정리합니다.",
        ],
        [
          "수정 전후 재검증 기록",
          "수정한 항목을 다시 확인하고 해결된 문제와 추가로 점검할 사항을 구분합니다.",
        ],
      ],
      closing: "기업의 보안 요구에 맞는 AI를 설계합니다",
      prompt: "문서의 종류와 누가 어디까지 볼 수 있어야 하는지 알려주세요.",
      work: {
        label: "권한과 데이터 보호",
        title: "폐쇄망부터 답변까지\n이어지는 보안 설계",
        areas: [
          [
            "문서별 접근 통제",
            "계정과 부서별 원문 권한을 검색 색인에 반영하는 방식을 검토합니다. 인사 이동이나 권한 회수 후 검색 결과와 과거 대화에 남는 정보도 점검합니다.",
          ],
          [
            "폐쇄망과 에어갭 설계",
            "외부 연결이 필요한 기능과 내부에서 처리할 기능을 구분합니다. 모델과 업데이트 파일을 승인된 경로로 반입하고 변경을 기록하는 절차를 설계합니다.",
          ],
          [
            "산업별 기록 관리",
            "의료·금융·방산 조직의 내부 기준에 맞춰 조회 이력, 모델과 문서 버전, 접근 권한 변경을 기록하도록 설계합니다. 점검 주기와 이상 징후의 확인 방법을 정하고 로그 자체에 남는 민감정보도 검토합니다.",
          ],
        ],
      },
    },
  },
  en: {
    ax: {
      title: "Enterprise AI",
      headline: "AI teammates for\nthe way you work",
      intro:
        "Drawing on cloud, platform and systems integration experience, we build AI teammates that turn company knowledge into informed decisions and approved workflows.",
      action: "Discuss AX",
      emphasis: {
        headline: "the way you work",
        intro: "AI teammates",
        work: "everyday execution",
        scope: "from design to operations",
        proof: "handover to your operations team",
        closing: "first AI teammate",
        prompt: "what outcome you need",
      },
      benefits: [
        [
          "Keep your existing systems",
          "The agent reads existing records and flags missing or changed fields for review.",
        ],
        [
          "Evidence for informed decisions",
          "Each draft links to the passages it uses. Claims without evidence stay open for review.",
        ],
        [
          "Work within your approvals",
          "The agent retrieves data and prepares drafts. Sending messages and changing records still require the approvals you set.",
        ],
      ],
      scope: "Built around your business, from design to operations",
      proof:
        "Our enterprise engineering experience helps us scope document retrieval, agent automation and product integration. We agree on interfaces and success criteria before development and build for handover to your operations team.",
      deliverables: [
        [
          "Workflow design",
          "We document task times, automation boundaries, data fields and who approves each action.",
        ],
        [
          "Agent development and deployment",
          "We deploy the agreed features in your environment. Product integrations include API specifications and error handling rules.",
        ],
        [
          "Evaluation and handover",
          "Compare completion time, omissions and corrections before and after deployment. We walk operators through updates and recovery.",
        ],
      ],
      closing: "Let’s design your first AI teammate",
      prompt:
        "Tell us which systems you use, what you would like AI to handle and what outcome you need.",
      work: {
        label: "Custom development",
        title: "From enterprise knowledge to everyday execution",
        areas: [
          [
            "Internal search",
            "We connect repositories and revision histories. Retrieval-augmented generation (RAG) grounds answers in passages the user can read and that apply on the relevant date.",
          ],
          [
            "Workflow automation",
            "Agents pull fields from ERP and collaboration tools into your templates. When data is missing or a connection fails, the agent stops and tells the reviewer why.",
          ],
          [
            "AI for existing products",
            "We integrate search and drafting through APIs while keeping your interface and accounts. Repeatable tests help your team check behavior after model updates.",
          ],
        ],
      },
    },
    infra: {
      title: "AI infrastructure",
      headline: "AI infrastructure\nbuilt for your business",
      intro:
        "Drawing on enterprise cloud and GPU operations experience, we size infrastructure for real workloads, concurrent users, answer quality and operating cost.",
      action: "Discuss servers",
      emphasis: {
        headline: "built for your business",
        intro: "answer quality and operating cost",
        work: "your workload",
        scope: "a private cloud",
        proof: "path from stored data to a finished answer",
        closing: "infrastructure your business needs",
        prompt: "the work that slows down",
      },
      benefits: [
        [
          "Measure real workloads",
          "We time document loading, retrieval and the wait for the model’s first response separately.",
        ],
        [
          "Size capacity precisely",
          "See how much work your servers can handle within the wait time your team can accept.",
        ],
        [
          "Compare total operating costs",
          "We compare hardware, power, maintenance and staff costs with cloud compute, storage and transfer charges over the same period.",
        ],
      ],
      scope: "From a single server to a private cloud",
      proof:
        "We draw on experience running private clouds, allocating GPUs and tracking enterprise costs to design the path from stored data to a finished answer.",
      deliverables: [
        [
          "Load test results",
          "See latency and memory usage at different levels of demand with the same model and documents.",
        ],
        [
          "Design and cost comparison",
          "Compare existing servers, an on-site expansion and cloud rental under the same workload.",
        ],
        [
          "Deployment and handover",
          "Within the agreed scope, we connect storage to compute and document allocation, monitoring and recovery.",
        ],
      ],
      closing: "Find the infrastructure your business needs",
      prompt:
        "Tell us about your hardware, your busiest hours and the work that slows down.",
      work: {
        label: "Infrastructure design",
        title: "Infrastructure designed around your workload",
        areas: [
          [
            "Hardware and model selection",
            "We agree on a quality threshold, then compare memory use, time to first token and throughput across CPU and GPU configurations that meet it.",
          ],
          [
            "Private cloud and GPU sharing",
            "We define quotas and job priorities across teams and measure the effect of peak AI demand on existing services.",
          ],
          [
            "Data and deployment",
            "We set up document ingestion, index updates and model deployment. We track versions and check that operators can roll back a change.",
          ],
        ],
      },
    },
    advisory: {
      title: "Technical advisory",
      headline: "The right balance of\ncost and performance",
      intro:
        "Engineering leadership experience informs our review of real-world performance, development scope and cost, so you can decide where and when to invest.",
      action: "Discuss a proposal",
      emphasis: {
        headline: "cost and performance",
        intro: "real-world performance, development scope and cost",
        work: "fractional CTO support",
        scope: "sign-off",
        proof: "fractional CTO support",
        closing: "technical decisions",
        prompt: "evaluating an existing system",
      },
      benefits: [
        [
          "Understand the full investment",
          "See which work the initial fee covers and which tasks the vendor will bill for after launch.",
        ],
        [
          "Validate against real work",
          "We score retrieval and answers separately to tell a missing source from a misread one.",
        ],
        [
          "Set clear acceptance criteria",
          "Define what must pass at delivery and how to retest a fix before signing off.",
        ],
      ],
      scope: "From vendor selection to sign-off",
      proof:
        "Our experience leading engineering teams and operating AI products informs each review. For recurring decisions, we also provide fractional CTO support.",
      deliverables: [
        [
          "Proposal comparison",
          "See inclusions, exclusions and the conditions that trigger extra fees.",
        ],
        [
          "Repeatable tests",
          "Record questions, expected answers, sources, actual results and time spent on corrections.",
        ],
        [
          "Decision brief",
          "See what can proceed, what should wait and which questions to raise with the vendor first.",
        ],
      ],
      closing: "Make your important technical decisions with us",
      prompt:
        "Tell us if you are selecting a vendor, evaluating an existing system or preparing to accept delivery.",
      work: {
        label: "Technical decision support",
        title: "From investment decisions to fractional CTO support",
        areas: [
          [
            "Proposal review",
            "We align vendor scope, data preparation responsibilities, usage fees and support terms. We flag omitted work and the cost of switching suppliers.",
          ],
          [
            "AI evaluation and acceptance",
            "We test your existing system against questions and references agreed with staff. We assess retrieval separately from answer grounding and measure the time people spend correcting results.",
          ],
          [
            "Fractional CTO",
            "We join recurring technical decisions, review capabilities and timelines, and recommend what to build internally, where to use a supplier and when to invest.",
          ],
        ],
      },
    },
    education: {
      title: "Hands-on AI training",
      headline: "Real AI training\nthat changes work",
      intro:
        "Your team’s actual work becomes the training material. Participants apply AI, measure time and quality, and learn to run the process on their own.",
      action: "Discuss training",
      emphasis: {
        headline: "that changes work",
        intro: "measure time and quality",
        work: "Practical AI skills",
        scope: "Practical resources",
        proof: "the next person can follow the process",
        closing: "your team’s work",
        prompt: "which step takes the longest",
      },
      benefits: [
        [
          "Practise on your actual tasks",
          "Find delays and duplicate entry. Decide what a simpler process can fix and where an AI tool would help.",
        ],
        [
          "Measure training impact in real work",
          "Complete the same task with and without AI. Compare total time, missed details and corrections before choosing a method.",
        ],
        [
          "Build skills that transfer across tools",
          "Define the inputs and what a good result looks like. Use those criteria to judge whether a new tool is worth adopting.",
        ],
      ],
      scope: "Practical resources that stay with your team",
      proof:
        "At the end of the course, a colleague repeats the task using only the written instructions. We work through any gaps together so the next person can follow the process.",
      deliverables: [
        [
          "Step-by-step instructions",
          "Capture what to provide, what to ask AI to do and where a person needs to make a decision.",
        ],
        [
          "Before-and-after results",
          "Record time, errors and corrections at each step. Identify what to keep and what needs another pass.",
        ],
        [
          "Materials for each role",
          "Business teams get reusable prompts and review criteria. Technical courses include code, configuration and recovery instructions.",
        ],
      ],
      closing: "Training built around your team’s work",
      prompt:
        "Tell us what your team does often and which step takes the longest. We’ll build the practical session around it.",
      work: {
        label: "Training by role",
        title: "Practical AI skills for every role",
        areas: [
          [
            "Business teams and leaders",
            "Participants map decisions, weigh the benefit and risk of automation and write acceptance criteria for the tasks they choose.",
          ],
          [
            "Developers and data teams",
            "Participants build a document agent and connect tools. They tune retrieval and learn to distinguish a missing source from a misread passage.",
          ],
          [
            "Operators and internal trainers",
            "Teams update data, compare quality across versions and practise incident review and rollback. A colleague follows the written process to check the handover.",
          ],
        ],
      },
    },
    security: {
      title: "AI security",
      headline: "Protect enterprise data\nand AI together",
      intro:
        "Drawing on cloud security and medical AI access controls, we design safeguards for private and air-gapped networks, tracing data from source to answer and logs.",
      action: "Discuss a review",
      emphasis: {
        headline: "and AI together",
        intro: "private and air-gapped networks",
        work: "AI answers",
        scope: "assessment through retesting",
        proof: "follow information from source to answer",
        closing: "security requirements",
        prompt: "who should be able to see them",
      },
      benefits: [
        [
          "Control access throughout AI workflows",
          "Compare file permissions with search results, generated answers and citation previews.",
        ],
        [
          "Prioritize fixes by impact",
          "Use the affected records and accounts to decide where the team should start.",
        ],
        [
          "Validate security through retesting",
          "Repeat the checks to confirm restricted data stays private and authorized work still functions. Agree on the security records and review schedule needed in operations.",
        ],
      ],
      scope: "Security from assessment through retesting",
      proof:
        "We draw on experience designing medical AI access controls with HIPAA requirements in mind to follow information from source to answer.",
      deliverables: [
        [
          "Data flow and permission map",
          "Identify system boundaries, role permissions and where indexes and logs are stored.",
        ],
        [
          "Findings with evidence",
          "Compare expected and observed behavior for each role, with impact and recommended fixes.",
        ],
        [
          "Retest record",
          "Document what changed after remediation and what still needs attention.",
        ],
      ],
      closing: "Design AI around your security requirements",
      prompt:
        "Tell us what the records contain and who should be able to see them.",
      work: {
        label: "Access and data protection",
        title: "Security from isolated networks to AI answers",
        areas: [
          [
            "Document access",
            "We check how user and group permissions reach the search index and what remains visible in results and past conversations after a role changes.",
          ],
          [
            "Isolated networks",
            "We identify external dependencies and design an approved path for importing models and updates into an air-gapped environment, with records of each change.",
          ],
          [
            "Audit records",
            "We design records of access history, model and document versions, and permission changes for health, finance and defense environments. We agree on review schedules and how to investigate anomalies, including sensitive information retained in logs.",
          ],
        ],
      },
    },
  },
} as const satisfies Record<SiteLocale, Record<Product, Offer>>;
