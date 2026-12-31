import type { Section, SiteLocale } from "./site-spec";
import { productIds, type Product } from "./catalog";

export type { Product };
export type ArticleSection = Exclude<Section, Product>;
export function isProduct(section: Section): section is Product {
  return productIds.some((id) => id === section);
}

type Pair = readonly [string, string];
type Scenario = { title: string; label?: string; paragraphs: readonly string[] };
type TechnicalItem = {
  label: string;
  title: string;
  paragraphs?: readonly string[];
  topics?: readonly string[];
  tags?: string;
};
type Offer = {
  title: string;
  headline: string;
  intro: string;
  introAccent: string;
  action: string;
  heroAction?: string;
  scopeAction: string;
  benefits: readonly [Pair, Pair, Pair];
  examples: {
    label: string;
    title?: string;
    items: readonly [Scenario, Scenario, Scenario];
    closing?: string;
  };
  technical: {
    title: string;
    intro: readonly string[];
    items: readonly [TechnicalItem, TechnicalItem, TechnicalItem];
  };
  verification: {
    label: string;
    title: string;
    intro: string;
    items: readonly [Pair, Pair, Pair];
    closing?: readonly string[];
  };
  closing: string;
  prompt: readonly string[];
};

export const products: Record<SiteLocale, Record<Product, Offer>> = {
  ko: {
    ax: {
      title: "기업 AI 구축",
      headline: "출근 첫날부터\n우리 회사의 역사를 아는 동료.",
      intro: "지난 프로젝트의 기록부터 오늘의 업무 지침까지, 기업이 축적해 온 지식을 바탕으로 새로운 동료가 함께 일할 준비를 합니다.",
      introAccent: "기업이 축적해 온 지식",
      action: "AI 도입 문의",
      scopeAction: "제공 범위",
      benefits: [
        ["“그 자료, 제가 찾아뒀습니다.”", "사내에 흩어져 있는 문서와 업무 기록을 찾아 필요한 내용으로 정리해 둡니다."],
        ["“여기, 그 근거가 있습니다.”", "작성한 내용과 함께 참고한 문서와 해당 구절을 보여드립니다. 근거가 부족한 부분도 솔직하게 알려드립니다."],
        ["“확인해 주시면 진행하겠습니다.”", "초안 작성과 자료 준비를 마치고, 외부 발송이나 중요한 데이터 변경은 담당자의 승인을 기다립니다."],
      ],
      examples: {
        label: "업무 적용 예시",
        items: [
          { title: "“그때는 왜 그렇게 결정했을까?”", label: "사내 지식 검색", paragraphs: [
            "몇 년 전 진행했던 프로젝트. 담당자는 바뀌었고, 수백 개의 문서만 남아 있습니다.",
            "AI가 당시의 회의록과 보고서를 찾아 어떤 고민이 있었고, 어떤 근거로 결정했는지 정리합니다.",
            "사람이 떠나도 소중한 경험은 남을 수 있도록.",
          ] },
          { title: "“이거 매번 이렇게 해야 하나?”", label: "업무 자동화", paragraphs: [
            "매주 반복되는 실적 보고서. 여러 시스템에서 자료를 내려받고, 숫자를 옮기고, 지난주와 비교합니다.",
            "AI가 필요한 자료를 모아 익숙한 양식에 초안을 작성합니다.",
            "사람에게는 더 깊이 고민하고 새로운 것을 만들어갈 시간을 돌려드립니다.",
          ] },
          { title: "“우리 서비스에서도 이런 게 가능할까?”", label: "제품에 AI 기능 추가", paragraphs: [
            "오랜 시간 고객과 함께 성장해 온 제품과 서비스.",
            "기존의 사용 경험을 유지하면서 자연스럽게 질문하고, 필요한 작업을 요청할 수 있도록 AI 기능을 더합니다.",
            "지금까지 쌓아온 가치 위에 새로운 가능성을 더합니다.",
          ] },
        ],
      },
      technical: {
        title: "자연스러운 경험 뒤에는 정교한 기술이 있습니다.",
        intro: ["짧은 질문에 믿을 수 있는 답을 건네기까지, 인프라와 데이터, 소프트웨어와 AI가 서로 맞물려 움직입니다."],
        items: [
          { label: "Data Engineering", title: "기업의 지식을 연결합니다.", paragraphs: ["다양한 형식의 문서와 데이터를 수집하고 정제합니다. 문서의 구조와 개정 이력, 접근 권한을 고려한 RAG 시스템을 구축하여 필요한 지식을 정확하게 찾아낼 수 있도록 합니다."] },
          { label: "AI Agent Engineering", title: "생각을 실행으로 옮깁니다.", paragraphs: ["LLM과 ERP, 그룹웨어, 사내 데이터베이스를 연결합니다. 업무의 순서와 예외 상황, 승인 절차까지 고려하여 AI 에이전트가 실제 업무를 수행하도록 구현합니다."] },
          { label: "AI Platform Engineering", title: "기술의 변화에 유연하게 대응합니다.", paragraphs: ["새로운 AI 모델이 등장해도 기업이 쌓아온 자산을 계속 활용할 수 있도록 모듈화된 구조를 설계합니다. 모델의 배포와 교체, 품질 평가, 장애 복구를 위한 MLOps 환경까지 구축합니다."] },
        ],
      },
      verification: {
        label: "검증과 인수인계",
        title: "기술이 온전히 기업의 것이 되는 순간까지.",
        intro: "직접 이해하고, 운영하고, 발전시킬 수 있을 때 비로소 기업의 소중한 기술 자산이 됩니다.",
        items: [
          ["실제 업무에서 가치를 확인합니다.", "AI가 아무리 빠르게 일을 처리해도 결과를 검토하고 수정하는 데 더 많은 시간이 필요하다면 의미가 없습니다. 도입 전후의 업무 시간과 정확도, 운영 비용을 비교하며 실질적인 변화가 있었는지 함께 확인합니다."],
          ["부족한 부분까지 솔직하게.", "잘못된 답변과 예상하지 못한 상황도 꼼꼼히 기록합니다. 기술적 한계와 개선이 필요한 부분, 여전히 사람의 판단이 중요한 영역까지 투명하게 공유합니다."],
          ["다음 사람을 생각합니다.", "시간이 지나 담당자가 바뀌더라도 업무가 이어질 수 있도록 설계의 배경과 기술적 의사결정까지 기록합니다. 운영과 장애 복구를 직접 경험할 수 있도록 실습과 기술 이전을 진행합니다."],
        ],
      },
      closing: "내일, AI 직원이 출근한다면 어떤 일을 가장 먼저 맡기시겠어요?",
      prompt: ["아직 구체적인 계획이 없어도 괜찮습니다. 평소 동료에게 이야기하듯 편하게 들려주세요. 어디서부터 시작하면 좋을지 함께 고민하겠습니다."],
    },
    infra: {
      title: "AI 인프라",
      headline: "아무 일도 없었던 하루.\n누군가는 그 하루를 설계합니다.",
      intro: "수많은 사람이 동시에 일하고, 방대한 데이터가 끊임없이 오가는 순간에도 기업의 일상이 이어질 수 있도록 AI 인프라를 설계합니다.",
      introAccent: "기업의 일상이 이어질 수 있도록",
      action: "인프라 상담 문의",
      scopeAction: "제공 범위",
      benefits: [
        ["이미 투자하신 것부터 살펴봅니다.", "기존 서버와 인프라의 활용 가능성을 먼저 확인합니다. “지금은 더 구매하지 않으셔도 됩니다.” 이런 결론을 드릴 수 있다면, 그것 역시 좋은 인프라 설계라고 생각합니다."],
        ["성장할 수 있는 여유를 남깁니다.", "실제 업무량과 성능을 측정하고, 사용자가 늘어나거나 새로운 AI 기술이 필요해질 때 단계적으로 확장할 수 있도록 설계합니다."],
        ["3년 뒤에는 얼마나 들까요?", "장비 구매부터 전력, 유지보수, 운영 인력과 클라우드 사용료까지. 오늘의 선택이 앞으로 어떤 비용으로 이어질지 함께 살펴봅니다."],
      ],
      examples: {
        label: "업무 적용 예시",
        title: "아무 일도 없었던 하루의 뒷이야기",
        items: [
          { title: "오전 9시, 모두가 동시에 일을 시작합니다.", paragraphs: ["메일을 확인하고, 사내 자료를 검색하고, 회의에 필요한 보고서를 준비합니다. 업무가 집중되는 시간에도 직원들의 기다림이 길어지지 않도록 동시 사용량을 측정하고 연산 자원을 배분합니다."] },
          { title: "오후 2시, 연구팀의 새로운 실험이 시작됩니다.", paragraphs: ["대규모 연산이 필요한 연구팀과 일상적인 AI 업무를 수행하는 현업 부서. 같은 GPU 인프라를 공유하면서도 서로의 업무에 미치는 영향을 최소화하도록 자원 할당과 작업 우선순위를 설계합니다."] },
          { title: "오후 10시, 내일을 준비합니다.", paragraphs: ["새로운 문서를 반영하고, 더 나은 AI 모델을 시험합니다. 변경 전후의 품질을 비교하고 문제가 발생하면 이전 상태로 돌아갈 수 있도록 준비합니다."] },
        ],
        closing: "그리고 다음 날 아침, 사람들은 평소처럼 일을 시작합니다.",
      },
      technical: {
        title: "그 하루를 지탱하는 기술.",
        intro: ["수많은 서버를 운영하며 배운 것들이 있습니다.", "성능과 비용의 균형을 찾는 일, 예상하지 못한 상황에 대비하는 일, 그리고 아직 오지 않은 미래를 준비하는 일입니다."],
        items: [
          { label: "AI Infrastructure Design", title: "“AI를 도입하려면 GPU부터 사야 하나요?”", paragraphs: ["기업마다 필요한 AI의 규모는 다릅니다. 업무에 적합한 AI 모델을 선정하고 CPU와 GPU의 연산 성능, 메모리 사용량, 응답 속도를 실제 업무 환경에서 측정합니다. 기존 장비의 활용부터 신규 서버 구축, 클라우드 임대까지 동일한 조건에서 비교하여 합리적인 구성을 제안합니다."], tags: "LLM Benchmarking · Quantization · CPU/GPU Inference · TCO Analysis" },
          { label: "GPU Infrastructure & Private Cloud", title: "“혼자 사용할 때는 이렇게 빨랐는데요.”", paragraphs: ["한 사람에게 충분했던 성능이 백 사람에게도 충분할까요? 사용자의 요청이 어느 단계에서 얼마나 기다리는지 분석합니다. 문서 검색과 모델 연산, 네트워크와 저장장치에 이르기까지 성능을 저하시키는 원인을 찾아냅니다. 대규모 사내 클라우드 운영 경험을 바탕으로 여러 부서가 GPU 자원을 효율적으로 공유하고, 중요한 업무에 필요한 자원을 우선 확보할 수 있도록 설계합니다."], tags: "Kubernetes · GPU Scheduling · Resource Sharing · Load Balancing · Observability" },
          { label: "MLOps & Model Serving", title: "“더 좋은 AI가 나오면 처음부터 다시 만들어야 하나요?”", paragraphs: ["기술은 우리가 예상하는 것보다 빠르게 발전합니다. AI 모델과 업무 시스템을 유연하게 분리하고, 데이터와 모델의 변경 이력을 관리합니다. 새로운 모델이 등장하면 기존 업무에서의 품질과 성능을 비교하고, 문제가 발생했을 때 이전 버전으로 복구할 수 있는 환경을 구축합니다.", "오늘의 투자가 내일의 제약이 되지 않도록."], tags: "Model Serving · Model Registry · CI/CD · Model Evaluation · Rollback" },
        ],
      },
      verification: {
        label: "성능 검증과 운영 인계",
        title: "좋은 투자였다는 확신을 드릴 수 있도록.",
        intro: "처음 기대했던 성능과 비용이 실제 환경에서도 만족스러운 결과로 이어지는지 확인합니다.",
        items: [
          ["숫자로 확인하는 성능", "동시 사용자 수에 따른 응답 시간과 처리량을 측정하고, 합의한 성능 기준과 비교합니다."],
          ["시간이 지날수록 명확해지는 비용", "자원 사용량과 운영 비용을 지속적으로 확인할 수 있는 환경을 마련하여 향후 투자 판단을 돕습니다."],
          ["다음 투자를 준비하는 기준", "어떤 상황에서 장비를 추가하고, 언제 구성을 변경해야 하는지 구체적인 판단 기준을 제공합니다."],
        ],
      },
      closing: "견적서에 서명하기 전에 한 번 더 이야기해 보세요.",
      prompt: ["정말 필요한 장비인지, 더 나은 방법은 없는지. 오랜 인프라 운영 경험을 바탕으로 고객의 입장에서 함께 고민하겠습니다."],
    },
    security: {
      title: "AI 보안",
      headline: "한 줄의 답변에도\n지켜야 할 약속이 있습니다.",
      intro: "누군가의 소중한 의료 기록부터 기업의 미래가 담긴 기술 문서까지. 정보의 무게를 알기에 더욱 신중하게 AI를 설계합니다.",
      introAccent: "정보의 무게를 알기에",
      heroAction: "보안 진단 문의",
      action: "보안 상담 문의",
      scopeAction: "제공 범위",
      benefits: [
        ["모든 공간에는 저마다의 경계가 있습니다.", "누구에게나 열린 로비와 허락된 사람만 들어갈 수 있는 연구실처럼, AI가 접근하는 정보에도 명확한 경계를 설계합니다."],
        ["정보가 지나가는 길을 따라갑니다.", "문서가 저장된 곳부터 AI가 답변을 만드는 순간까지, 검색 결과와 인용문, 로그에 이르기까지 정보가 이동하고 남는 과정을 살펴봅니다."],
        ["시간이 지나도 그 경계가 지켜지도록.", "조직과 업무는 끊임없이 변화합니다. 인사이동과 권한 변경, 새로운 시스템의 도입 이후에도 보안 원칙이 유지되는지 검증합니다."],
      ],
      examples: {
        label: "보안 적용 예시",
        items: [
          { title: "“제가 볼 수 없는 문서를 AI는 볼 수 있나요?”", paragraphs: ["직원별로 다른 문서 열람 권한이 AI 검색과 답변에도 동일하게 적용되는지 확인합니다. 원문과 인용문, 미리보기까지 함께 점검합니다."] },
          { title: "“회사 자료가 외부로 나가지 않게 할 수 있나요?”", paragraphs: ["인터넷 연결 없이도 사용할 수 있는 사내 AI 환경을 구축합니다. 데이터가 저장되고 처리되는 위치와 외부 연결이 필요한 기능을 명확히 구분합니다."] },
          { title: "“AI가 무엇을 했는지 나중에도 알 수 있나요?”", paragraphs: ["누가 언제 어떤 정보에 접근했는지, 어떤 문서를 근거로 답변했는지 확인할 수 있도록 기업의 보안 정책에 맞춰 기록을 관리합니다."] },
        ],
      },
      technical: {
        title: "기술이 발전할수록 더 깊이 고민해야 하는 것들.",
        intro: ["의료 AI를 개발하며 마주했던 수많은 사이버시큐리티 요구사항.", "그 하나하나에는 누군가의 소중한 정보를 지켜야 한다는 이유가 있었습니다.", "그때의 경험과 책임감을 담아 기업의 AI 보안을 설계합니다."],
        items: [
          { label: "Identity & Access Management", title: "접근할 수 있는 범위를 설계합니다.", paragraphs: ["기존 기업의 계정과 조직, 직무별 권한 체계를 AI 시스템에 연동합니다. 문서 검색부터 답변 생성까지 일관된 접근 정책을 적용합니다."] },
          { label: "Private AI & Air-Gapped Infrastructure", title: "데이터가 머무는 공간을 보호합니다.", paragraphs: ["사내망과 폐쇄망 환경에 맞춰 AI 모델과 데이터 처리 시스템을 구축합니다. 외부 의존성을 점검하고 승인된 업데이트 및 반입 절차를 설계합니다."] },
          { label: "Data Governance & Audit", title: "정보의 발자취를 기록합니다.", paragraphs: ["데이터의 수집과 변경, 접근 이력, 모델 버전과 답변의 근거를 추적할 수 있도록 구성합니다. 기록 자체에 포함될 수 있는 민감정보까지 고려합니다."] },
        ],
      },
      verification: {
        label: "보안 진단과 재검증",
        title: "안심할 수 있는 이유를 남깁니다.",
        intro: "어떤 부분을 확인했고, 무엇을 개선했으며, 그 결과가 어떻게 달라졌는지. 고객이 직접 확인할 수 있는 근거를 남깁니다.",
        items: [
          ["한눈에 보이는 정보의 흐름", "기업의 데이터가 어디에 저장되고 어떤 과정을 거쳐 활용되는지 데이터 흐름도와 접근 권한표로 정리합니다."],
          ["판단을 돕는 진단 보고서", "발견된 문제의 원인과 영향 범위, 개선 방법과 우선순위를 정리하여 기술적인 의사결정을 돕습니다."],
          ["변화가 기록된 재검증 결과", "개선 전후의 결과를 비교하고, 앞으로 지속적으로 관리해야 할 항목까지 함께 정리합니다."],
        ],
        closing: ["지켜야 할 것은 지키고, 이어져야 할 일은 이어지도록.", "보안을 강화한 이후에도 사람들이 평소처럼 일할 수 있는지까지 확인합니다."],
      },
      closing: "지키고 싶은 이야기를 들려주세요.",
      prompt: ["오랜 연구 끝에 완성한 기술도, 고객과의 약속도, 기업의 새로운 계획도. 그 가치를 지킬 수 있는 방법을 함께 찾겠습니다."],
    },
    education: {
      title: "AI 실무 교육",
      headline: "교육이 끝난 다음 날을\n생각합니다.",
      intro: "가장 좋은 교재는 당신이 해온 일입니다.\n오랜 시간 쌓아온 경험 위에 AI를 활용하는 방법을 더해, 익숙했던 업무에 새로운 가능성을 열어드립니다.",
      introAccent: "가장 좋은 교재는 당신이 해온 일입니다.",
      action: "교육 문의",
      scopeAction: "교육 과정",
      benefits: [
        ["이미 충분한 전문가입니다.", "매일 어떤 일을 하고, 무엇이 좋은 결과인지 가장 잘 아는 사람은 바로 그 일을 해온 당신입니다. AI 교육은 그 경험에서 출발합니다."],
        ["정말 일이 줄었는지 확인합니다.", "AI가 초안을 만드는 데 5분이 걸려도, 고치는 데 한 시간이 걸린다면 어떨까요? 검토와 수정까지 마친 결과를 기준으로 교육의 효과를 확인합니다."],
        ["배움이 조직 안에서 이어집니다.", "한 사람이 익힌 방법을 동료가 이해하고 재현할 수 있도록 실습 자료와 업무 절차를 남깁니다. 개인의 성장이 조직의 역량으로 이어지도록 합니다."],
      ],
      examples: {
        label: "직무별 교육 실습 예시",
        items: [
          { title: "매주 월요일이 조금 달라집니다.", paragraphs: ["지난주 실적을 취합하고 보고서를 작성하느라 분주했던 월요일 아침. AI를 활용해 자료를 정리하고 보고서 초안을 만드는 과정을 실습합니다. 절약할 수 있는 시간과 그 시간에 더 집중할 수 있는 일을 함께 찾아봅니다."] },
          { title: "새로운 아이디어를 직접 시험합니다.", paragraphs: ["“이런 프로그램이 하나 있으면 참 좋을 텐데.” 머릿속에만 있던 아이디어를 AI와 함께 구체화하고, 직접 실행할 수 있는 작은 프로그램으로 만들어 봅니다."] },
          { title: "새로운 기술이 기다려집니다.", paragraphs: ["새로운 AI가 발표됐다는 소식에 막막함을 느꼈던 사람도, 이제는 자신의 업무에 어떻게 활용할 수 있을지 직접 시험하고 비교해 봅니다."] },
        ],
      },
      technical: {
        title: "기술은 계속 바뀌어도 배움은 오래 남도록.",
        intro: ["대규모 인프라를 운영하고, 소프트웨어를 개발하고, AI 서비스를 구축하며 마주했던 고민과 시행착오를 교육 과정에 담았습니다."],
        items: [
          { label: "AI Leadership", title: "기술을 선택하는 안목", topics: ["AI 기술 동향과 산업별 활용 사례", "기업의 AX 전략과 과제 발굴", "투자 효과와 도입 비용 분석", "AI 도입에 따른 보안과 위험 관리"] },
          { label: "AI Productivity", title: "아이디어를 실현하는 방법", topics: ["생성형 AI와 프롬프트 활용", "문서 작성과 데이터 분석", "엑셀 및 반복 업무 자동화", "AI를 활용한 업무용 프로그램 제작"] },
          { label: "AI Engineering", title: "서비스를 완성하는 기술", topics: ["GPU 인프라와 로컬 LLM 구축", "RAG 및 벡터 데이터베이스", "AI 에이전트와 MCP 연동", "AI 품질 평가와 MLOps"] },
        ],
      },
      verification: {
        label: "교육 효과 검증",
        title: "어제 배운 사람이 오늘은 동료에게 가르쳐 줍니다.",
        intro: "한 사람의 배움이 동료에게 전해지고, 함께 일하는 방식이 조금씩 달라집니다. JJGO가 생각하는 교육의 가치입니다.",
        items: [
          ["달라진 시간을 확인합니다.", "같은 업무를 교육 전후로 수행하며 준비부터 검토와 수정까지 실제로 얼마나 많은 시간이 절약되었는지 확인합니다."],
          ["스스로 해결하는 힘을 확인합니다.", "처음 마주하는 과제에서도 배운 내용을 응용하고 자신만의 해결 방법을 찾아낼 수 있도록 실습합니다."],
          ["함께 사용할 수 있는 자산을 남깁니다.", "직접 만든 업무 도구와 실행 절차를 동료에게 전달합니다. 안내서만 보고도 같은 업무를 수행할 수 있는지 확인하고 부족한 부분을 함께 보완합니다."],
        ],
      },
      closing: "교육이 끝난 다음 날, 무엇이 달라졌으면 하시나요?",
      prompt: ["아직 구체적인 교육 계획이 없어도 괜찮습니다. 함께 배울 분들과 매일 마주하는 업무에 대해 들려주세요.", "여러분의 일터에서 찾은 이야기로 우리 회사만을 위한 교육 과정을 설계하겠습니다."],
    },
    advisory: {
      title: "기술 자문",
      headline: "중요한 결정을 앞두고\n누구와 상의하시나요?",
      intro: "수많은 기술과 서로 다른 제안들. 그중 하나를 선택하고 책임져야 하는 순간에 경험을 나눌 수 있는 기술 파트너가 되겠습니다.",
      introAccent: "경험을 나눌 수 있는 기술 파트너",
      action: "기술 자문 문의",
      scopeAction: "자문 범위",
      benefits: [
        ["이 비용이 적절한지.", "여러 업체의 견적을 동일한 기준에서 비교하고, 초기 구축 비용부터 장기적인 운영 비용까지 살펴봅니다."],
        ["이 기술이 정말 필요한지.", "기술의 가능성을 실제 업무에서 검증합니다. 기대하는 성과를 얻을 수 있는지, 더 단순하고 효율적인 방법은 없는지 확인합니다."],
        ["이대로 계약해도 괜찮은지.", "개발 범위와 납품 조건, 성능 검수 기준과 기술 인수인계까지 계약 전에 확인해야 할 사항을 정리합니다."],
      ],
      examples: {
        label: "자문 상황 예시",
        items: [
          { title: "“같은 요청서를 보냈는데 견적이 두 배나 차이 납니다.”", label: "제안서 및 견적 검토", paragraphs: ["한 업체는 기존 솔루션을 제안하고, 다른 업체는 자체 개발이 필요하다고 합니다. 각 제안의 기술적 차이와 포함된 개발 범위, 향후 추가 비용을 비교하여 합리적인 선택을 돕습니다."] },
          { title: "“시연할 때는 분명히 잘됐는데요.”", label: "AI 성능 평가 및 납품 검수", paragraphs: ["기대를 안고 도입한 AI 시스템. 정작 직원들이 사용하기 시작하자 잘못된 답변이 반복됩니다. 실제 업무 자료와 질문으로 검색과 답변 품질을 검증하고, 문제가 발생하는 원인과 개선 방향을 찾아드립니다."] },
          { title: "“우리 개발 조직이 잘 가고 있는 걸까요?”", label: "외부 CTO 및 기술 경영 자문", paragraphs: ["개발 일정이 반복해서 지연되거나 기술적인 문제가 좀처럼 해결되지 않을 때, 조직의 업무 방식과 시스템 구조를 함께 살펴보고 개선 방향을 제안합니다."] },
        ],
        closing: "모두가 가능하다고 이야기할 때는 놓친 것이 없는지 살피고,\n모두가 어렵다고 이야기할 때는 다른 가능성을 찾아봅니다.",
      },
      technical: {
        title: "만들어 보고, 운영해 보고, 이끌어 본 경험으로.",
        intro: ["한 번의 기술 검토부터 한 기업의 기술 전략까지. 기업의 상황과 성장 단계에 맞춰 필요한 순간에 함께합니다."],
        items: [
          { label: "Technical Advisory", title: "단기 기술 자문", topics: ["AI 및 소프트웨어 도입 타당성 검토", "외주 개발 제안서 및 견적 비교", "시스템 아키텍처와 기술 스택 검토", "인프라 구성 및 운영 비용 분석"] },
          { label: "Project Advisory", title: "프로젝트 기술 자문", topics: ["프로젝트 기획 및 기술 설계 검토", "개발 진척도와 소프트웨어 품질 점검", "AI 검색 및 답변 품질 평가", "납품 검수 및 기술 인수인계 확인"] },
          { label: "Fractional CTO", title: "정기 기술 자문 · 외부 CTO", topics: ["중장기 기술 전략과 로드맵 수립", "개발 조직 구성 및 기술 인력 채용 자문", "자체 개발과 외주 개발 전략 수립", "신규 사업 검토 및 경영진 기술 자문"] },
        ],
      },
      verification: {
        label: "자문 결과물",
        title: "다음 회의에서 자신 있게 설명할 수 있도록.",
        intro: "함께 고민했던 문제와 검토했던 가능성들, 그리고 그 선택을 권하는 이유까지. 경영진과 실무자가 함께 이해할 수 있는 자료로 남깁니다.",
        items: [
          ["제안서 및 기술 비교표", "비용과 성능, 개발 범위와 유지보수 조건을 비교하고 각 선택이 가져올 장단점과 위험 요소를 정리합니다."],
          ["기술 진단 및 평가 보고서", "실제 검증을 통해 확인한 사실과 발견된 문제, 개선 방향과 재검증 기준을 구체적으로 제시합니다."],
          ["의사결정 보고서 및 기술 로드맵", "지금 시작할 일과 조금 더 기다려도 되는 일을 구분하고, 앞으로의 기술 투자와 실행 방향을 제안합니다."],
        ],
        closing: ["그날 회의에 참석하지 못한 사람도, 훗날 이 일을 이어받을 사람도 그 결정을 이해할 수 있도록."],
      },
      closing: "한 사람의 의견이 더 필요한 순간에.",
      prompt: ["하나의 결정이 기업과 구성원들에게 얼마나 큰 영향을 미칠 수 있는지 알고 있습니다.", "신중하게 듣고, 솔직하게 말씀드리겠습니다. 오랫동안 믿고 상의할 수 있는 기술 파트너가 되겠습니다."],
    },
  },
  en: {
    ax: {
      title: "Enterprise AI",
      headline: "A teammate who knows your company’s history\nfrom day one.",
      intro: "From records of past projects to today’s operating guidelines, a new teammate arrives ready to work alongside you, drawing on the knowledge your company has built up over time.",
      introAccent: "the knowledge your company has built up",
      action: "Discuss AI adoption",
      scopeAction: "What’s included",
      benefits: [
        ["“I’ve found those materials for you.”", "Your AI teammate finds documents and work records across your company and organizes the information you need."],
        ["“Here’s the evidence behind it.”", "It shows the source documents and relevant passages alongside its work, and tells you when the evidence falls short."],
        ["“I’ll proceed once you’ve reviewed it.”", "It prepares drafts and supporting materials, then waits for approval before sending anything externally or making important data changes."],
      ],
      examples: {
        label: "Examples of applying AI at work",
        items: [
          { title: "“Why did we make that decision back then?”", label: "Internal knowledge search", paragraphs: [
            "A project from several years ago. The people responsible have changed, leaving hundreds of documents behind.",
            "AI finds the meeting minutes and reports from that time and summarizes the questions people considered and the reasoning behind their decisions.",
            "So valuable experience can remain even when people move on.",
          ] },
          { title: "“Do I really have to do this every time?”", label: "Workflow automation", paragraphs: [
            "The weekly performance report: downloading materials from several systems, transferring numbers and comparing them with last week’s.",
            "AI gathers the necessary materials and drafts the report in the format you already use.",
            "We give people back time to think more deeply and create something new.",
          ] },
          { title: "“Could our service do something like this too?”", label: "Adding AI to your product", paragraphs: [
            "Products and services that have grown alongside their customers for years.",
            "We add AI so people can ask questions naturally and request the tasks they need while keeping the user experience they know.",
            "New possibilities built upon the value you have created so far.",
          ] },
        ],
      },
      technical: {
        title: "Careful engineering makes it feel natural.",
        intro: ["Behind a trustworthy answer to a short question, infrastructure, data, software and AI work together."],
        items: [
          { label: "Data Engineering", title: "Connecting your company’s knowledge", paragraphs: ["We collect and refine documents and data in different formats, then build a RAG system that takes document structure, revision history and access permissions into account so it can retrieve relevant knowledge accurately."] },
          { label: "AI Agent Engineering", title: "Turning thinking into action", paragraphs: ["We connect LLMs with ERP systems, groupware and internal databases. We implement AI agents that carry out real work while accounting for the sequence of tasks, exceptions and approval procedures."] },
          { label: "AI Platform Engineering", title: "Adapting as technology changes", paragraphs: ["We design a modular architecture so your company can continue using the assets it has built when new AI models emerge. We also build an MLOps environment for model deployment and replacement, quality evaluation and recovery from failures."] },
        ],
      },
      verification: {
        label: "Evaluation and handover",
        title: "When your team can take it from here.",
        intro: "Technology becomes a valuable company asset when your team can understand, operate and develop it on its own.",
        items: [
          ["Verify the value in real work.", "There is little benefit in AI completing a task quickly if reviewing and correcting the result takes even longer. Together, we compare time, accuracy and operating costs before and after adoption to see whether it made a meaningful difference."],
          ["Be honest about what falls short.", "We carefully document incorrect answers and unexpected situations. We share technical limitations, areas for improvement and the work where human judgment remains important."],
          ["Think about the next person.", "We document the reasoning behind the design and technical decisions so work can continue when responsibilities change. Through hands-on practice and knowledge transfer, your team gains experience operating the system and recovering from failures."],
        ],
      },
      closing: "If an AI teammate arrived at work tomorrow, what would you ask it to do first?",
      prompt: ["It’s fine if you haven’t made a detailed plan. Tell us about it as you would a colleague. We’ll think through where to start together."],
    },
    infra: {
      title: "AI infrastructure",
      headline: "An ordinary day at work.\nBy design.",
      intro: "Engineers make that everyday experience possible. We design AI infrastructure so your business can carry on as usual even when many people are working at once and vast amounts of data are constantly moving.",
      introAccent: "your business can carry on as usual",
      action: "Discuss your infrastructure",
      scopeAction: "What’s included",
      benefits: [
        ["Start with what you’ve already invested in.", "We first assess how your existing servers and infrastructure can be used. “You don’t need to buy anything more right now.” If that is the conclusion we can offer, we believe that is good infrastructure design too."],
        ["Leave room to grow.", "We measure actual workloads and performance, then design for gradual expansion as usage grows or new AI technologies are needed."],
        ["What will it cost three years from now?", "From equipment purchases to electricity, maintenance, staffing and cloud fees, we look together at the costs today’s choice may lead to over time."],
      ],
      examples: {
        label: "Examples of applying AI infrastructure at work",
        title: "The story behind an uneventful day",
        items: [
          { title: "9 a.m. Everyone starts work at once.", paragraphs: ["People check email, search internal materials and prepare reports for meetings. We measure concurrent usage and allocate computing resources so employees do not have to wait too long during busy periods."] },
          { title: "2 p.m. The research team starts a new experiment.", paragraphs: ["A research team needs large-scale computing, while business teams use AI for routine work. We design resource allocation and job priorities so teams can share the same GPU infrastructure while minimizing the impact on each other’s work."] },
          { title: "10 p.m. Preparing for tomorrow.", paragraphs: ["New documents are incorporated and better AI models are tested. We compare quality before and after changes and prepare to return to the previous state if problems arise."] },
        ],
        closing: "The next morning, people start work as usual.",
      },
      technical: {
        title: "The technology that supports that day.",
        intro: ["Operating many servers has taught us a few things.", "How to balance performance and cost, prepare for the unexpected, and anticipate a future that hasn’t arrived yet."],
        items: [
          { label: "AI Infrastructure Design", title: "“Do we need to buy GPUs before adopting AI?”", paragraphs: ["The scale of AI each business needs is different. We select models suited to the work and measure CPU and GPU performance, memory usage and response times in the actual working environment. We compare using existing equipment, building new servers and renting cloud resources under the same conditions to propose a practical configuration."], tags: "LLM Benchmarking · Quantization · CPU/GPU Inference · TCO Analysis" },
          { label: "GPU Infrastructure & Private Cloud", title: "“It was this fast when I used it alone.”", paragraphs: ["Will performance that was sufficient for one person be enough for a hundred? We analyze how long user requests wait at each stage, identifying bottlenecks from document retrieval and model computation to networks and storage. Drawing on experience operating large-scale private clouds, we design for efficient GPU sharing across departments and priority access for important work."], tags: "Kubernetes · GPU Scheduling · Resource Sharing · Load Balancing · Observability" },
          { label: "MLOps & Model Serving", title: "“When better AI appears, do we have to start over?”", paragraphs: ["Technology advances faster than we expect. We flexibly separate AI models from business systems and manage changes to data and models. When a new model appears, we compare its quality and performance on existing tasks and build an environment where teams can roll back to the previous version if problems arise.", "So today’s investment does not become tomorrow’s limitation."], tags: "Model Serving · Model Registry · CI/CD · Model Evaluation · Rollback" },
        ],
      },
      verification: {
        label: "Performance testing and handover",
        title: "So you can be confident it was a good investment.",
        intro: "We check whether the performance and cost you originally expected translate into satisfactory results in the real environment.",
        items: [
          ["Performance you can measure", "We measure response times and throughput at different levels of concurrent usage and compare them with agreed performance criteria."],
          ["Costs that become clearer over time", "We provide a way to track resource usage and operating costs to support future investment decisions."],
          ["Criteria for the next investment", "We provide practical criteria for deciding when to add equipment and when to change the configuration."],
        ],
      },
      closing: "Before you sign off on that quote, let’s talk.",
      prompt: ["Is the equipment really necessary? Is there a better way? Drawing on years of infrastructure operations experience, we’ll consider those questions from your perspective."] ,
    },
    security: {
      title: "AI security",
      headline: "Even a one-line answer\ncarries a promise.",
      intro: "From someone’s sensitive medical records to the technical documents that hold a company’s future, we understand the weight of that information and design AI with particular care.",
      introAccent: "the weight of that information",
      heroAction: "Discuss a security assessment",
      action: "Discuss your security needs",
      scopeAction: "What’s included",
      benefits: [
        ["Every space has boundaries of its own.", "Like a lobby open to everyone and a lab accessible only to authorized people, we define clear boundaries for the information AI can access."],
        ["Follow the paths information takes.", "From where a document is stored to the moment AI produces an answer, we examine how information moves and where it remains, including search results, citations and logs."],
        ["So those boundaries hold over time.", "Organizations and work continually change. We verify whether security principles remain in place after role changes, permission changes and the introduction of new systems."],
      ],
      examples: {
        label: "Examples of applying AI security",
        items: [
          { title: "“Can AI see a document I’m not allowed to see?”", paragraphs: ["We verify whether employees’ individual document permissions apply equally to AI search and answers, checking source documents, citations and previews too."] },
          { title: "“Can we keep company information from going outside?”", paragraphs: ["We build internal AI environments that can be used without an internet connection. We clearly distinguish where data is stored and processed from functions that require external connections."] },
          { title: "“Can we find out later what the AI did?”", paragraphs: ["We manage records according to your company’s security policies so you can see who accessed information and when, and which documents were used to produce answers."] },
        ],
      },
      technical: {
        title: "Questions that deserve deeper thought as technology advances.",
        intro: ["The many cybersecurity requirements we encountered while developing medical AI.", "Each one existed for a reason: to protect someone’s sensitive information.", "We bring that experience and sense of responsibility to the way we design enterprise AI security."],
        items: [
          { label: "Identity & Access Management", title: "Designing the boundaries of access", paragraphs: ["We integrate enterprise accounts, organizational structure and role-based permissions with the AI system, applying consistent access policies from document retrieval through answer generation."] },
          { label: "Private AI & Air-Gapped Infrastructure", title: "Protecting the spaces where data resides", paragraphs: ["We build AI models and data processing systems suited to internal and isolated networks. We assess external dependencies and design approved procedures for updates and bringing materials into the environment."] },
          { label: "Data Governance & Audit", title: "Recording the trail information leaves", paragraphs: ["We make it possible to trace data collection and changes, access history, model versions and the evidence behind answers. We also consider sensitive information that may be contained in the records themselves."] },
        ],
      },
      verification: {
        label: "Security assessment and retesting",
        title: "Leave behind reasons for confidence.",
        intro: "What was checked, what was improved and how the results changed. We leave evidence your team can review for itself.",
        items: [
          ["Information flows at a glance", "We document where company data is stored and how it is used in data flow diagrams and access permission maps."],
          ["An assessment report that supports decisions", "We summarize the causes and impact of identified issues, improvements and priorities to support technical decisions."],
          ["Retest results that record what changed", "We compare results before and after improvements and document the items that will need ongoing management."],
        ],
        closing: ["So what needs protecting stays protected, and the work that needs to continue can carry on.", "We also check whether people can continue working as usual after security is strengthened."],
      },
      closing: "Tell us what you want to protect.",
      prompt: ["Whether it is technology completed after years of research, a promise to customers or a new plan for your company, we’ll work together to find ways to protect its value."],
    },
    education: {
      title: "Hands-on AI training",
      headline: "We think about the day\nafter the training ends.",
      intro: "The best teaching material is the work you’ve been doing.\nBy building AI skills on the experience you’ve accumulated over time, we open up new possibilities in familiar work.",
      introAccent: "The best teaching material is the work you’ve been doing.",
      action: "Discuss training",
      scopeAction: "Training curriculum",
      benefits: [
        ["You are already an expert.", "You know best what you do each day and what a good result looks like because you’ve been doing that work. AI training starts from that experience."],
        ["Check whether the work really takes less time.", "What if AI takes five minutes to write a draft, but it takes an hour to fix it? We measure the effectiveness of training using results that have been reviewed and corrected."],
        ["Learning continues within the organization.", "Leave practice materials and work procedures so colleagues can understand and repeat what one person has learned. Individual growth can then become organizational capability."],
      ],
      examples: {
        label: "Hands-on training examples by role",
        items: [
          { title: "Mondays become a little different.", paragraphs: ["A busy Monday morning gathering last week’s results and putting together a report. Participants practice using AI to organize materials and draft the report. Together, we explore how much time can be saved and what people could focus on more deeply with that time."] },
          { title: "Try out new ideas yourself.", paragraphs: ["“I wish there were a program that could do this.” Flesh out an idea that existed only in your head with AI, then turn it into a small program you can run yourself."] },
          { title: "New technology becomes something to look forward to.", paragraphs: ["Even people who used to feel overwhelmed by news of a new AI release can now test and compare how it might be useful in their own work."] },
        ],
      },
      technical: {
        title: "So learning lasts even as technology keeps changing.",
        intro: ["We have brought the questions, trial and error we encountered while operating large-scale infrastructure, developing software and building AI services into the curriculum."],
        items: [
          { label: "AI Leadership", title: "Judgment when choosing technology", topics: ["AI technology trends and industry applications", "Enterprise AX strategy and identifying initiatives", "Assessing return on investment and adoption costs", "Security and risk management for AI adoption"] },
          { label: "AI Productivity", title: "Methods for bringing ideas to life", topics: ["Generative AI and prompting", "Document creation and data analysis", "Excel and repetitive task automation", "Building workplace programs with AI"] },
          { label: "AI Engineering", title: "Engineering a complete service", topics: ["GPU infrastructure and local LLM deployment", "RAG and vector databases", "AI agents and MCP integration", "AI quality evaluation and MLOps"] },
        ],
      },
      verification: {
        label: "Measuring training outcomes",
        title: "Yesterday’s learner is today’s teacher.",
        intro: "One person passes their learning on to a colleague, and the way people work together gradually changes. That is the value JJGO sees in education.",
        items: [
          ["Check how the time spent has changed.", "We have participants perform the same task before and after training to see how much time is actually saved, from preparation through reviewing and correcting the result."],
          ["Check the ability to solve problems independently.", "Participants practice applying what they have learned and developing their own solutions, even when faced with a new task."],
          ["Leave assets people can use together.", "Participants pass the tools they created and the operating procedures to colleagues. We check whether colleagues can complete the same task using the guide alone, and address any gaps together."],
        ],
      },
      closing: "The day after training ends, what would you like to have changed?",
      prompt: ["It’s fine if you don’t yet have a specific training plan. Tell us about the people who will learn together and the tasks they encounter every day.", "We’ll design training tailored to your company around the stories we discover in your workplace."],
    },
    advisory: {
      title: "Technical advisory",
      headline: "Who do you turn to\nwhen the decision is yours to make?",
      intro: "You have competing proposals and a decision to stand behind. We’ll work through the trade-offs with you, drawing on years of building, running and leading engineering projects.",
      introAccent: "work through the trade-offs with you",
      action: "Talk to an advisor",
      scopeAction: "Advisory scope",
      benefits: [
        ["Is the cost reasonable?", "We compare proposals from different providers on the same basis and examine costs from the initial build through long-term operations."],
        ["Is this technology really necessary?", "We test the technology in real work to see whether it can deliver the expected result and whether there is a simpler, more efficient approach."],
        ["Is this contract ready to sign?", "We identify the things to check before signing, including development scope, delivery conditions, performance acceptance criteria and technical handover."],
      ],
      examples: {
        label: "Illustrative advisory situations",
        items: [
          { title: "“We sent the same request, but one quote is twice as high.”", label: "Proposal and quotation review", paragraphs: ["One vendor proposes an existing solution, while another says custom development is necessary. We compare the technical differences, the development work included and potential additional costs to help you make a reasonable choice."] },
          { title: "“It certainly worked during the demonstration.”", label: "AI performance evaluation and delivery acceptance", paragraphs: ["An AI system was adopted with high expectations. When employees actually start using it, incorrect answers keep appearing. We evaluate retrieval and answer quality using real work materials and questions, then identify the causes of problems and ways to improve."] },
          { title: "“Is our development organization on the right track?”", label: "External CTO and technology management advisory", paragraphs: ["When development schedules repeatedly slip or technical problems prove hard to resolve, we examine the organization’s working methods and system architecture with you and suggest ways forward."] },
        ],
        closing: "When everyone says it’s possible, we look for anything that may have been missed.\nWhen everyone says it’s difficult, we look for other possibilities.",
      },
      technical: {
        title: "Experience gained building, operating and leading.",
        intro: ["From a single technology review to a company-wide technology strategy, we work with you when you need support, in keeping with your company’s circumstances and stage of growth."],
        items: [
          { label: "Technical Advisory", title: "Short-term technical advisory", topics: ["AI and software adoption feasibility reviews", "Comparing outsourced development proposals and quotes", "System architecture and technology stack reviews", "Infrastructure configuration and operating cost analysis"] },
          { label: "Project Advisory", title: "Project technical advisory", topics: ["Project planning and technical design reviews", "Development progress and software quality assessment", "AI retrieval and answer quality evaluation", "Delivery acceptance and technical handover reviews"] },
          { label: "Fractional CTO", title: "Regular technical advisory · External CTO", topics: ["Medium- and long-term technology strategy and roadmaps", "Engineering organization design and technology hiring advisory", "In-house and outsourced development strategy", "New business review and advice for management"] },
        ],
      },
      verification: {
        label: "What you receive",
        title: "So you can explain your decision confidently at the next meeting.",
        intro: "The problems we considered together, the possibilities we reviewed and the reasons for recommending a choice. We document them in materials that management and working teams can understand together.",
        items: [
          ["Proposal and technology comparison", "We compare costs, performance, development scope and maintenance terms, documenting the advantages, disadvantages and risks associated with each choice."],
          ["Technical assessment and evaluation report", "We set out the facts confirmed through evaluation, the issues found, directions for improvement and criteria for retesting."],
          ["Decision report and technology roadmap", "We distinguish the work to start now from work that can wait a little longer, and propose a direction for future technology investment and execution."],
        ],
        closing: ["So even someone who could not attend that meeting, or someone who takes over the work much later, can understand the decision."],
      },
      closing: "When you need one more person’s perspective.",
      prompt: ["We understand how much a single decision can affect a company and its people.", "We’ll listen carefully and speak honestly. We aim to be a technical partner you can rely on and consult for years to come."],
    },
  },
};
