import type { Note } from "./notes-data";

export const speakerAttributionNote: Note = {
  page: "noteSpeakerAttribution",
  category: "SPEECH & ATTRIBUTION",
  date: "2026-12-03",
  sample: false,
  relatedPages: ["noteApprovalVersion", "noteWikiSource"],
  image: "/a/generated/notes/the-right-words-the-wrong-speaker.webp",
  imageAlt: {
    ko: "회의 중인 두 종이 인물과 말풍선을 잇는 실이 교차하고 손이 실을 따라가는 그림",
    en: "Crossing threads connect blank speech cards to two paper meeting figures as a hand follows one thread",
  },
  ko: {
    title: "문장은 맞는데, 말한 사람이 바뀐 회의록",
    summary:
      "Voxtral의 화자 분리 설명에서 떠올린 가상의 회의록. 단어의 정확도, 화자 묶음과 실제 이름, 약속의 해석을 나눠 생각했다.",
    sources: [
      {
        label:
          "Mistral · Voxtral Transcribe 3: diarization output and evaluation",
        href: "https://mistral.ai/news/voxtral-transcribe-3-tech-deep-dive/",
      },
    ],
    sections: [
      {
        title: "문장 옆에 붙은 이름",
        paragraphs: [
          "가상의 회의록에 ‘제가 금요일까지 보내겠습니다’라는 문장이 있다. 말은 정확히 받아 적혔다. 그런데 옆에 적힌 사람이 다르다면, 문장이 맞았다는 것만으로 이 기록을 넘겨도 될까.",
          "Mistral의 Voxtral Transcribe 3 기술 설명에서 화자 분리 부분을 읽었다. 화자 ID와 시작·끝 시각, 전사된 문장이 함께 나온다고 설명한다. 무엇을 말했는지와 누가 말했는지를 함께 다루는 출력이다.",
          "이 모델을 실행하거나 회의를 녹음해 시험한 후기는 아니다. 여기의 문장과 사람은 가상이다. 발표에 실린 성능 수치를 검증하거나, 특정 제품에서 오귀속이 발생했다고 보고하는 글도 아니다.",
          "먼저 화자 번호와 사람 이름은 나눠야겠다. 화자 1이라는 표시는 그 사람의 실명을 자동으로 증명하지 않는다. 어느 목소리를 같은 화자로 묶었는지와, 그 목소리가 참석자 중 누구인지는 서로 다른 확인이다.",
          "번호가 달라졌다고 반드시 오류인 것도 아니다. 같은 사람이 한 말을 일관되게 다른 번호로 표시한 것과, 그중 한 문장을 다른 사람의 말에 섞어 넣은 것은 다르다. 처음부터 번호 이름만 비교하면 이 차이를 놓치기 쉽다.",
        ],
      },
      {
        title: "누구에게 다시 물을 것인가",
        paragraphs: [
          "가상의 회의에서 민수가 자료를 보내겠다고 하고 지연은 확인하겠다고 했다고 해보자. 보내겠다는 말이 지연에게 붙으면, 문장을 다 읽어도 다음에 누구에게 물어볼지가 달라질 수 있다. 단어만 고치는 화면으로는 해결하기 어려운 종류의 수정이다.",
          "이런 기록을 검토한다면 문장 옆에서 원래 발화 구간으로 돌아갈 수 있으면 좋겠다. 실제 이름을 붙일 근거가 부족하면 확정된 이름처럼 보이지 않게 남기고 싶다. 이 사례에서 실제 음성을 듣고 신원을 확인한 것은 아니다.",
          "공식 설명은 화자 분리 평가에서도 시간 구간을 중심으로 보는 방식과 전사된 말의 귀속을 보는 방식을 나눠 다룬다. 어떤 점수 하나가 좋아졌다는 말보다, 내가 쓰려는 회의록에서 무엇을 확인하는 점수인지 먼저 알고 싶어졌다.",
          "그렇다고 화자만 맞추면 회의록이 끝나는 것은 아니다. 약속을 했는지, 제안을 했는지, 확인을 요청했는지도 문맥에서 읽어야 한다. 말한 사람이 맞다는 확인과 그 말을 업무 결정으로 해석하는 일도 한 칸씩 떨어져 있다.",
          "처음의 문장을 다시 본다. ‘제가 금요일까지 보내겠습니다’는 그대로다. 이번에는 고칠 단어를 찾기 전에 그 옆에 적힌 이름을 한 번 더 본다.",
        ],
      },
    ],
  },
  en: {
    title: "The right words beside the wrong speaker",
    summary:
      "A fictional meeting record prompted by Voxtral’s diarization description. Correct words, speaker grouping, real names and interpreted commitments are separate checks.",
    sources: [
      {
        label:
          "Mistral · Voxtral Transcribe 3: diarization output and evaluation",
        href: "https://mistral.ai/news/voxtral-transcribe-3-tech-deep-dive/",
      },
    ],
    sections: [
      {
        title: "The name beside the sentence",
        paragraphs: [
          "A fictional meeting transcript says, “I will send it by Friday.” The words are correct. If the person beside them is wrong, is an accurate sentence enough to hand over the record?",
          "Mistral’s Voxtral Transcribe 3 technical description discusses diarization output with speaker IDs, start/end times and transcribed text together. The output concerns both what was said and who said it.",
          "This is not a model trial or a recorded-meeting test. The sentence and people here are fictional. The article neither validates published performance figures nor reports a misattribution observed in the product.",
          "First I would separate a speaker number from a person’s name. Speaker 1 does not automatically establish a real identity. Grouping a voice and identifying the attendee behind it are different checks.",
          "Different numbers need not indicate an error either. Consistently renaming the same speaker differs from mixing one of that speaker’s sentences into someone else’s speech. Comparing the label names alone can miss the distinction.",
        ],
      },
      {
        title: "Whom to ask next",
        paragraphs: [
          "Suppose Minsu promises to send the material while Jiyeon offers to review it. Assigning the sending promise to Jiyeon could change whom someone follows up with, even if every word survives. A word-correction interface alone may not address that repair.",
          "When reviewing such a record, I would want a route from the sentence to the original speech interval. Without enough evidence for a person’s name, I would leave that uncertainty visible. No actual voice or identity was checked in this example.",
          "The official description also distinguishes evaluation based on time intervals from evaluation associated with the transcribed words. Before accepting an improved score, I would want to know what it checks in the meeting record I intend to use.",
          "Correct attribution would not finish the record by itself. Whether a statement is a promise, a suggestion or a request for confirmation still depends on context. Identifying the speaker and interpreting a work decision remain separate steps.",
          "I return to “I will send it by Friday.” The sentence is unchanged. Before looking for a word to correct, I read the name beside it again.",
        ],
      },
    ],
  },
};
