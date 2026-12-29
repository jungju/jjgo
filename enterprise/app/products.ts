import type { Section, SiteLocale } from "./site-spec";

import { productIds, type Product } from "./catalog";
export type { Product };
export type ArticleSection = Exclude<Section, Product>;
export function isProduct(section: Section): section is Product {
  return productIds.some((id) => id === section);
}

type Pair = readonly [string, string];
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
};

export const products = {
  ko: {
    ax: {
      title: "기업 AI 구축",
      headline: "지금 쓰는 시스템에\nAI를 연결합니다.",
      intro:
        "자료를 찾고 옮겨 적는 시간을 줄여 드립니다. 사내 문서와 업무 시스템을 연결하고 담당자가 검토한 뒤 실행하도록 만듭니다.",
      action: "AX 도입 문의",
      benefits: [
        [
          "한 번만 입력하세요",
          "이미 등록한 정보는 업무 시스템에서 불러옵니다. 담당자는 빠진 항목과 변경된 내용만 확인합니다.",
        ],
        [
          "원문까지 바로 확인하세요",
          "AI가 작성한 내용 옆에 근거 문서와 해당 구절을 표시합니다. 출처가 없으면 확인이 필요한 항목으로 남깁니다.",
        ],
        [
          "최종 결정은 담당자가 합니다",
          "조회와 초안 작성은 에이전트가 맡고, 외부 발송과 데이터 변경에는 기존 승인 절차를 적용합니다.",
        ],
      ],
      scope: "어디까지 맡기실지 정하세요",
      proof:
        "문서 검색부터 시작하거나, 기존 제품에 AI 기능을 추가하는 개발까지 맡기실 수 있습니다. 착수 전에 연결할 시스템과 검수할 업무를 함께 정합니다.",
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
      closing: "어디에서 같은 일을 두 번 하시나요?",
      prompt: "지금 쓰는 시스템과 반복해서 처리하는 업무를 알려주세요.",
      work: {
        label: "업무에 맞춘 개발",
        title: "문서 검색부터\n결재 초안 작성까지.",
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
      headline: "GPU를 더 사면\n빨라질까요?",
      intro:
        "지금 쓰는 서버에 실제 업무가 몰리는 상황을 재현합니다. 느려지는 원인을 찾고, 장비를 그대로 쓸 때와 교체할 때의 비용을 비교해 드립니다.",
      action: "인프라 문의",
      benefits: [
        [
          "기다리는 구간을 찾습니다",
          "문서를 읽는 시간, 검색 대기 시간, 모델이 첫 답을 내는 시간을 나눠 잽니다.",
        ],
        [
          "구매 기준이 생깁니다",
          "동시 사용자 수와 허용 대기 시간을 기준으로 현재 장비가 처리할 수 있는 업무량을 확인합니다.",
        ],
        [
          "운영비까지 비교합니다",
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
      closing: "언제 가장 오래 기다리시나요?",
      prompt:
        "현재 장비와 요청이 몰리는 시간대, 그때 처리하는 일을 알려주세요.",
      work: {
        label: "인프라 설계와 구축",
        title: "보유 장비로 감당할 수 있는\n업무량을 측정합니다.",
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
      headline: "계약하기 전에,\n기술부터 검증하세요.",
      intro:
        "개발 견적과 AI 성능 주장을 검토합니다. 지금 결정할 일과 근거가 더 필요한 일을 나눠, 예산을 집행하기 전에 판단할 수 있게 돕습니다.",
      action: "기술 자문 문의",
      benefits: [
        [
          "빠진 비용이 보입니다",
          "초기 개발비에 포함된 작업과 운영을 시작한 뒤 따로 청구되는 작업을 구분합니다.",
        ],
        [
          "성능을 다시 확인합니다",
          "실제 질문으로 검색과 답변을 따로 평가합니다. 근거를 못 찾은 경우와 근거를 잘못 읽은 경우를 나눕니다.",
        ],
        [
          "인수 조건을 정합니다",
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
      closing: "지금 앞두고 있는 결정은 무엇인가요?",
      prompt:
        "업체 선정, 기존 AI 평가, 납품 검수 중 어떤 판단이 필요한지 알려주세요.",
      work: {
        label: "기술 의사결정 지원",
        title: "계약 전에도, 구축 후에도\n판단할 근거를 드립니다.",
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
      headline: "교육 다음 날에도\n스스로 할 수 있게.",
      intro:
        "매주 반복하는 업무 하나가 교재가 됩니다. 불필요한 단계를 먼저 덜어내고, AI에 맡기면 효과가 있는 일만 골라 팀에 맞는 방법을 만듭니다.",
      action: "교육 문의",
      benefits: [
        [
          "도구를 고르기 전에 일을 살핍니다",
          "어디서 자주 기다리고 무엇을 다시 입력하는지 찾습니다. 절차만 바꿔도 해결되는 일과 AI가 필요한 일을 구분합니다.",
        ],
        [
          "고치는 시간까지 잽니다",
          "같은 업무를 기존 방식과 AI로 각각 끝내 봅니다. 걸린 시간과 놓친 내용을 비교해 더 빠르고 정확한 방법을 찾습니다.",
        ],
        [
          "도구가 바뀌어도 응용합니다",
          "필요한 자료와 좋은 결과의 기준을 스스로 정합니다. 새 도구가 나와도 같은 기준으로 시험해 바꿀 가치가 있는지 판단할 수 있습니다.",
        ],
      ],
      scope: "팀이 함께 쓰는 업무 가이드",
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
      closing: "어떤 일을 더 빨리 끝내고 싶으신가요?",
      prompt:
        "참가자가 자주 하는 업무와 가장 오래 걸리는 단계를 알려주세요. 그 일에 맞춰 실습을 설계해 드립니다.",
      work: {
        label: "직무별 교육 과정",
        title: "맡은 일에 따라\n배울 내용도 달라집니다.",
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
      headline: "AI 답변 속 정보 노출,\n원인까지 짚어냅니다.",
      intro:
        "사내망과 에어갭 환경에서 문서가 이동하는 경로를 확인합니다. 계정별 검색 결과와 답변을 대조해 기밀이 노출되는 지점을 찾습니다.",
      action: "보안 진단 문의",
      benefits: [
        [
          "노출 지점을 찾습니다",
          "원문 열람부터 검색 결과, 답변과 출처 미리보기까지 같은 계정의 접근 범위를 대조합니다.",
        ],
        [
          "조치 순서를 정합니다",
          "영향을 받는 문서와 사용자 범위를 근거로 우선순위를 정해 담당 부서에 전달합니다.",
        ],
        [
          "수정 효과를 확인합니다",
          "같은 조건에서 다시 시험해 제한된 정보가 가려지고 허용된 업무는 계속되는지 확인합니다.",
        ],
      ],
      scope: "진단 결과를 조치로 연결합니다",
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
      closing: "어떤 자료의 노출이 가장 걱정되시나요?",
      prompt: "문서의 종류와 누가 어디까지 볼 수 있어야 하는지 알려주세요.",
      work: {
        label: "권한과 데이터 보호",
        title: "문서에 걸어둔 권한을\nAI 답변까지 이어갑니다.",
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
            "의료·금융·방산 조직의 내부 기준에 맞춰 어떤 자료를 누가 조회했는지, 어떤 모델과 문서 버전을 썼는지 확인할 기록을 정합니다. 로그 자체에 남는 민감정보도 검토합니다.",
          ],
        ],
      },
    },
  },
  en: {
    ax: {
      title: "Enterprise AI",
      headline: "Bring AI into the\ntools you use.",
      intro:
        "We connect company records and business applications so an agent can retrieve information and prepare work for approval in your existing tools.",
      action: "Discuss AX",
      benefits: [
        [
          "Enter information once",
          "The agent reads existing records and flags missing or changed fields for review.",
        ],
        [
          "Check the source",
          "Each draft links to the passages it uses. Claims without evidence stay open for review.",
        ],
        [
          "Keep control of decisions",
          "The agent retrieves data and prepares drafts. Sending messages and changing records still require the approvals you set.",
        ],
      ],
      scope: "Choose the work to commission",
      proof:
        "Start with document retrieval or add AI to a product you already sell. We agree on integrations and acceptance criteria before development.",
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
      closing: "Where does your team repeat work?",
      prompt:
        "Tell us which tools you use and which tasks involve entering the same information twice.",
      work: {
        label: "Custom development",
        title: "From finding a document to acting on it",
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
      headline: "Would another GPU\nspeed things up?",
      intro:
        "We replay peak demand on your servers, isolate delays and compare the cost of tuning your setup with the cost of adding hardware.",
      action: "Discuss servers",
      benefits: [
        [
          "Locate the bottleneck",
          "We time document loading, retrieval and the wait for the model’s first response separately.",
        ],
        [
          "Set a buying threshold",
          "See how much work your servers can handle within the wait time your team can accept.",
        ],
        [
          "Compare running costs",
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
      closing: "When does your team wait the longest?",
      prompt:
        "Tell us about your hardware, your busiest hours and the work that slows down.",
      work: {
        label: "Infrastructure design",
        title: "Find the capacity of the hardware you own",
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
      headline: "Check the claims\nbefore you sign.",
      intro:
        "We review software proposals and AI performance claims so you know what to approve, what to question and what evidence to request before committing funds.",
      action: "Discuss a proposal",
      benefits: [
        [
          "Spot extra costs",
          "See which work the initial fee covers and which tasks the vendor will bill for after launch.",
        ],
        [
          "Test the claims",
          "We score retrieval and answers separately to tell a missing source from a misread one.",
        ],
        [
          "Agree on acceptance",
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
      closing: "What decision are you facing?",
      prompt:
        "Tell us if you are selecting a vendor, evaluating an existing system or preparing to accept delivery.",
      work: {
        label: "Technical decision support",
        title: "Evidence before purchase and after delivery",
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
      headline: "Put AI to work the\nday after training.",
      intro:
        "Bring a task your team repeats every week. We help you cut unnecessary steps, find where AI helps and build a process your team can run on its own.",
      action: "Discuss training",
      benefits: [
        [
          "Start with the work",
          "Find delays and duplicate entry. Decide what a simpler process can fix and where an AI tool would help.",
        ],
        [
          "Count the time spent fixing errors",
          "Complete the same task with and without AI. Compare total time, missed details and corrections before choosing a method.",
        ],
        [
          "Know when to switch tools",
          "Define the inputs and what a good result looks like. Use those criteria to judge whether a new tool is worth adopting.",
        ],
      ],
      scope: "A guide your team can use together",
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
      closing: "Which task would you like to finish sooner?",
      prompt:
        "Tell us what your team does often and which step takes the longest. We’ll build the practical session around it.",
      work: {
        label: "Training by role",
        title: "Each role has a different job to master",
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
      headline: "Do access rules hold\nwhen AI answers?",
      intro:
        "We trace data through private and air-gapped networks and compare search results and answers by role to locate exposure.",
      action: "Discuss a review",
      benefits: [
        [
          "Find exposure points",
          "Compare file permissions with search results, generated answers and citation previews.",
        ],
        [
          "Prioritize fixes",
          "Use the affected records and accounts to decide where the team should start.",
        ],
        [
          "Verify remediation",
          "Repeat the checks to confirm restricted data stays private and authorized tasks still function.",
        ],
      ],
      scope: "From findings to fixes",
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
      closing: "Which documents concern you most?",
      prompt:
        "Tell us what the records contain and who should be able to see them.",
      work: {
        label: "Access and data protection",
        title: "Carry source permissions through to the answer",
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
            "We work with health, finance and defense teams to define the access, model and document history they need. We also review sensitive information retained in logs.",
          ],
        ],
      },
    },
  },
} as const satisfies Record<SiteLocale, Record<Product, Offer>>;
