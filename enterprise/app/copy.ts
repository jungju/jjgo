export const copy = {
  ko: {
    method: {
      title: "실제 업무의 변화로 확인하는 AI",
      intro:
        "AI 도입의 효과를 실제 업무에서 확인할 수 있도록, 고객사 담당자와 완료 조건을 합의하고 같은 자료와 품질 기준으로 도입 전후를 비교합니다. 도입 비용과 운영 가능성도 함께 살핍니다.",
      steps: [
        {
          title: "개선할 업무를 고릅니다",
          body: [
            "업무가 시작되는 시점부터 담당자가 결과를 승인하는 시점까지 작업 순서를 기록합니다. 처리량과 대기 시간, 오류를 고치는 데 드는 시간을 구분해 우선순위를 정합니다.",
          ],
        },
        {
          title: "검수 기준을 합의합니다",
          body: [
            "현업 담당자가 자주 처리하는 업무와 오류의 영향이 큰 업무를 구분합니다. 가령 생산팀이 어제 어느 공정에서 가장 오래 멈췄는지 물으면, 설비별 정지 시간과 작업 일지를 함께 대조합니다. 정답의 근거, 반드시 사람이 확인할 항목, 실행을 멈춰야 하는 조건을 정하고 시험 자료와 함께 기록합니다.",
          ],
        },
        {
          title: "운영 전환을 결정합니다",
          body: [
            "처리 시간과 오류율을 비교하고, 검토와 수정에 필요한 인력과 서버 비용을 반영합니다. 합의한 기준에 못 미치는 기능은 원인을 기록하고 같은 조건에서 재시험합니다.",
            "배포 전에는 운영 담당자와 문서 갱신, 접근 권한 변경, 장애 복구 절차를 확인합니다.",
          ],
        },
      ],
      reviewTitle: "검수 때 함께 볼 항목",
      closingTitle: "한 가지 업무의 시작과 끝을 알려주세요",
      outcome: [
        "검수 기록에 시험 조건과 결과, 미해결 항목을 남깁니다. 이 기록을 기준으로 적용할 기능과 추가 개발 범위를 결정할 수 있습니다.",
      ],
    },
    about: {
      title: "기술과 함께 걸어온 20년",
      intro:
        "수많은 사람이 이용하는 서비스를 만들고, 그 서비스를 지탱하는 클라우드와 데이터센터를 설계했습니다.",
      introMore: [
        "금융과 의료 분야에서는 작은 오류 하나가 누군가에게 얼마나 큰 영향을 미칠 수 있는지, 기술이 짊어져야 할 책임의 무게를 배웠습니다.",
        "그리고 지금, 인공지능이라는 또 한 번의 커다란 변화 앞에 서 있습니다.",
      ],
      emphasis: {
        title: "20년",
        intro: "클라우드와 데이터센터",
        steps: [
          ["GPU를 쓸 수 있도록", "같은 기준으로 비교"],
          ["실험 이력을 추적", "어떤 문서의 어느 판본"],
          ["문서 20만 장 이상"],
          ["사내에서 맡으실 업무와 저희가 지원할 범위"],
        ],
        closingTitle: "오래도록 쓰이기를",
        outcome: ["첫날입니다.", "그 이후를 생각합니다.", "스스로 발전시켜 나갈 수 있을지.", "고객의 곁에 오래 남는 기술"],
      },
      steps: [
        {
          title: "대기업 사내 클라우드와 GPU Infra",
          body: [
            "대기업에서 사내 클라우드 서비스의 개발과 운영을 이끌며 개발팀이 필요한 시점에 GPU를 쓸 수 있도록 환경을 마련했습니다. 데이터센터를 이중화하고, 사내 서버와 외부 클라우드의 사용량과 비용을 한곳에서 비교하는 작업도 했습니다.",
            "이 경험을 바탕으로 AI가 쓸 수 있는 자원을 기존 서비스의 사용량과 구분해 계산합니다. 장비를 더 사거나 임대할 때 생기는 비용도 같은 기준으로 비교합니다.",
          ],
        },
        {
          title: "의료 AI에서 배운 기록의 중요성",
          body: [
            "의료 AI 플랫폼을 개발할 때는 업무망과 외부망을 분리하고, 미국 HIPAA의 의료정보 보호 요건을 고려해 데이터 접근 권한을 설계했습니다. 모델을 개별적으로 배포할 수 있게 만들고, 학습에 사용한 데이터와 실험 이력을 추적할 수 있도록 했습니다.",
            "사내 문서 검색에도 이 경험을 적용합니다. 답변이 바뀌었을 때 어떤 문서의 어느 판본을 참조했는지 확인할 수 있게 설계합니다.",
          ],
        },
        {
          title: "방산 AX와 기술 문서 관리",
          body: [
            "담당 엔지니어는 대기업과 방산 분야에서 AX 도입에 참여하고, 구매와 공장 관리 업무를 위한 AI 시범 구축을 총괄했습니다. 그동안 영수증을 비롯한 문서 20만 장 이상을 데이터로 옮겼습니다.",
            "방산 AX에서는 기술 문서의 개정 이력과 배포 승인 범위를 함께 살핍니다. 최신 판본이라도 열람 권한이 없는 문서는 검색 대상에서 제외하도록 설계합니다. 원문과 인용문에 같은 기준이 적용되는지도 확인합니다.",
          ],
        },
        {
          title: "고객이 이어서 운영할 수 있는 설계",
          body: [
            "문서가 개정되면 이전 판본을 누가 내릴지, 잘못된 답변이 접수되면 누가 원문을 확인할지 정합니다. 사내에서 맡으실 업무와 저희가 지원할 범위를 문서로 정리해 드립니다.",
          ],
        },
      ],
      reviewTitle: "함께 일하기 전에",
      closingTitle: "우리가 만든 기술이 오래도록 쓰이기를",
      outcome: [
        "시스템을 만드는 사람에게 프로젝트가 끝나는 날은, 그 시스템으로 일하는 사람에게는 첫날입니다.",
        "그래서 JJGO는 기술을 설계하는 순간부터 그 이후를 생각합니다.",
        "누가 사용하고, 어떻게 관리하며, 시간이 지나도 스스로 발전시켜 나갈 수 있을지.",
        "오랜 시간 기술을 만들고 운영해 온 경험을 담아, 고객의 곁에 오래 남는 기술을 만들고 싶습니다.",
      ],
    },
    contact: {
      title: "좋은 해결책은\n잘 듣는 것에서 시작됩니다.",
      intro:
        "어떤 기술이 필요한지 고민하기 전에 어떤 일을 하고 계신지, 무엇이 불편하신지 먼저 충분히 듣겠습니다.",
      emphasis: {
        title: "잘 듣는 것에서 시작됩니다.",
        intro: "먼저 충분히 듣겠습니다.",
        steps: [["예산과 일정이 아직 정해지지 않았어도"], ["기대하는 변화"], ["이메일로 안내해 드리겠습니다."]],
        closingTitle: "이야기를 남겨주세요.",
        outcome: ["함께 나누며 채워가겠습니다."],
      },
      steps: [
        {
          title: "잘 정리된 문서가 없어도 괜찮습니다.",
          body: [
            "평소 불편했던 일이나 실현하고 싶은 아이디어를 편하게 적어주세요. 예산과 일정이 아직 정해지지 않았어도 좋습니다.",
          ],
        },
        {
          title: "기술적인 부분은 저희가 고민하겠습니다.",
          body: [
            "어떤 기술이 필요한지 미리 알아보실 필요는 없습니다. 지금 사용하시는 환경과 기대하는 변화를 알려주세요.",
          ],
        },
        {
          title: "충분히 살펴보고 답변드리겠습니다.",
          body: [
            "보내주신 이야기를 바탕으로 가능한 방법과 앞으로의 진행 방향을 정리하여 이메일로 안내해 드리겠습니다.",
          ],
        },
      ],
      reviewTitle: null,
      closingTitle: "편하게 이야기를 남겨주세요.",
      outcome: [
        "짧은 질문도 좋습니다. 필요한 이야기는 함께 나누며 채워가겠습니다.",
      ],
    },
  },
  en: {
    method: {
      title: "Measure AI by its impact on real work",
      intro:
        "We agree with your team on what counts as complete, then compare work before and after AI using the same inputs and quality criteria. We also consider implementation costs and operational readiness.",
      steps: [
        {
          title: "Choose the work to improve",
          body: [
            "We trace each task from the initial request to final approval. We measure volume, waiting time and the effort spent on corrections before ranking priorities.",
          ],
        },
        {
          title: "Set acceptance criteria",
          body: [
            "We separate common tasks from those where mistakes are costly. If the production team asks which process was down the longest yesterday, we check the downtime for each machine against the shift log. We record reference sources, mandatory human checks and the conditions that should stop execution.",
          ],
        },
        {
          title: "Decide what to deploy",
          body: [
            "We compare completion time and errors, including review effort and compute costs. We record why a feature fell short and repeat the test under the same conditions.",
            "Before release, we check updates, permission changes and recovery procedures with operators.",
          ],
        },
      ],
      reviewTitle: "What to verify at handover",
      closingTitle: "Where does your task start and end?",
      outcome: [
        "The acceptance record covers test conditions, results and unresolved issues. Use it to decide what goes live and what needs further development.",
      ],
    },
    about: {
      title: "20 years of working with technology",
      intro:
        "We built services used by many people and designed the clouds and data centers that support them.",
      introMore: [
        "Working in finance and healthcare taught us how deeply a small error can affect someone’s life, and how much responsibility technology carries.",
        "Now we stand before another profound change: artificial intelligence.",
      ],
      emphasis: {
        title: "20 years",
        intro: "clouds and data centers",
        steps: [
          ["GPU access to development teams", "capacity available to AI"],
          ["tracking training data and experiment history", "document and revision"],
          ["at least 200,000 pages"],
          ["the internal team will handle and the support we will provide"],
        ],
        closingTitle: "built to last",
        outcome: ["the first day", "what comes next", "continue to develop it themselves", "technology that stays with our clients"],
      },
      steps: [
        {
          title: "Private clouds and GPU infrastructure",
          body: [
            "Our experience includes leading the development and operation of private cloud services at a large enterprise, providing GPU access to development teams, building redundancy across data centers and comparing in-house and public cloud costs.",
            "We measure capacity available to AI after accounting for existing services and compare the cost of buying and renting additional compute.",
          ],
        },
        {
          title: "Tracing a result in medical AI",
          body: [
            "Our work on a medical AI platform included isolating the internal network, designing access controls with HIPAA requirements in mind, deploying models independently and tracking training data and experiment history.",
            "We bring that experience to internal search. When an answer changes, staff can check the document and revision behind it.",
          ],
        },
        {
          title: "Technical documents in defense",
          body: [
            "Our lead engineer helped large enterprises and defense organizations adopt AI and led pilots for purchasing and factory operations. This work draws on experience converting at least 200,000 pages of documents, including receipts, into structured data.",
            "In defense projects, we review revision history alongside distribution approvals. We design retrieval to exclude unauthorized documents, even when they are the latest version, and check citations against the same rules.",
          ],
        },
        {
          title: "Designed for your team to operate",
          body: [
            "We agree on who retires outdated documents and who reviews reported errors. We record what the internal team will handle and the support we will provide.",
          ],
        },
      ],
      reviewTitle: "Before we work together",
      closingTitle: "Technology built to last",
      outcome: [
        "The day a project ends for the people building a system is the first day for the people who work with it.",
        "That’s why, from the moment we design technology, JJGO thinks about what comes next.",
        "Who will use it, how will they maintain it, and will they be able to continue to develop it themselves over time?",
        "Drawing on years of building and operating technology, we want to create technology that stays with our clients for a long time.",
      ],
    },
    contact: {
      title: "Good solutions\nbegin with listening.",
      intro:
        "Before we consider which technology you need, we’ll take the time to understand your work and what’s getting in your way.",
      emphasis: {
        title: "begin with listening.",
        intro: "take the time to understand your work",
        steps: [
          ["budget or timeline"],
          ["change you’re hoping for"],
          ["get back to you by email"],
        ],
        closingTitle: "Start a conversation",
        outcome: ["work through the details together"],
      },
      steps: [
        {
          title: "You don’t need a polished document.",
          body: [
            "Feel free to write about something that’s been frustrating you at work or an idea you’d like to bring to life. It’s fine if you haven’t decided on a budget or timeline yet.",
          ],
        },
        {
          title: "Leave the technical questions to us.",
          body: [
            "You don’t need to know in advance which technology you need. Tell us about your current environment and the change you’re hoping for.",
          ],
        },
        {
          title: "We’ll consider your message carefully before replying.",
          body: [
            "Based on what you share with us, we’ll outline possible approaches and next steps, then get back to you by email.",
          ],
        },
      ],
      reviewTitle: null,
      closingTitle: "Start a conversation.",
      outcome: ["A short question is welcome, too. We’ll work through the details together."],
    },
  },
} as const;
