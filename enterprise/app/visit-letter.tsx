"use client";

import { ArrowRight, Info, MailOpen, X } from "lucide-react";
import type { PageName, SiteLocale } from "./site-spec";
import { useLiveLetter, useLetterOpen, type Stored } from "./live-letter";

function Seal() {
  return <svg className="jj-seal" viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <linearGradient id="wax" x2=".72" y2="1">
        <stop stopColor="#93602b"/><stop offset=".22" stopColor="#ffe5aa"/>
        <stop offset=".44" stopColor="#c59049"/><stop offset=".75" stopColor="#946431"/>
        <stop offset="1" stopColor="#f6d596"/>
      </linearGradient>
      <radialGradient id="sealFace" cx=".65" cy=".8" r=".8">
        <stop stopColor="#f2ca84"/><stop offset=".74" stopColor="#cb9853"/><stop offset="1" stopColor="#865026"/>
      </radialGradient>
      <path id="monogram" d="M58 28h9v19h-9zM31 51h9v10l3 3h12l3-3V51h9v13l-8 9H39l-8-9z"/>
    </defs>
    <path fill="url(#wax)" stroke="#864d22" d="M48 3Q64 2 72 10Q84 12 89 26C96 36 99 41 96 54Q97 67 88 76C85 88 73 89 64 94Q51 100 41 96Q26 96 17 84C8 78 2 64 4 51Q0 40 9 28Q11 16 26 11Q36 1 48 3Z"/>
    <circle cx="50" cy="50" r="40" fill="url(#sealFace)" stroke="#744220" strokeWidth="2"/>
    <circle cx="50" cy="50" r="37.5" fill="none" stroke="#ffe7af" strokeWidth="1.5"/>
    <circle cx="50" cy="50" r="32" fill="none" stroke="#69441f" strokeDasharray="1 3"/>
    <use href="#monogram" y="1.4" fill="#ffe6a8"/>
    <use href="#monogram" fill="#77451f"/>
  </svg>;
}

function Paper({locale, note}: Stored) {
  const {day} = note;
  const title = locale === "ko" ? "방문 편지" : "Visitor letter";
  return <article className="jj-paper" aria-label={title}>
    <div className="jj-post">
      <div className="jj-origin">
        <span className="jj-ink" role="img" aria-label="JJGO" />
        <time dateTime={day}>{day.replaceAll("-", ". ")}</time>
      </div>
      <div className="jj-stamp" aria-hidden="true">
        <img alt="" src="/jeju.svg" width="180" height="90"/>
        <span>JEJU ISLAND</span>
        <svg viewBox="0 0 120 64">
          <circle cx="88" cy="32" r="29"/><circle cx="88" cy="32" r="25"/>
          <path d="M1 20q11 -6 24 0t25 0l6 -2M1 28q11 -6 24 0t25 0l4 -1M1 36q11 -6 24 0t25 0l4 -1M1 44q11 -6 24 0t25 0l7 -2M64 26h48M64 38h48" />
          <text x="88" y="22">JJGO</text><text x="88" y="35">{day.slice(2).replaceAll("-",".")}</text><text x="88" y="49">JEJU</text>
        </svg>
      </div>
    </div>
    <div lang={locale} className="jj-full-text">{note.letter}</div>
  </article>;
}

export function VisitLetter({locale, page}: {locale:SiteLocale; page:PageName}) {
  const {arrival, letter, open, dismiss} = useLiveLetter(page, locale);
  const reader = useLetterOpen(letter?.openId);
  if (arrival === "off") return null;
  const ko = locale === "ko";
  const label = ko ? "JJGO에서 온 편지" : "A letter from JJGO";
  const disclosure = ko
    ? "편지를 열면 IP 주소로 공개 등록 정보를 조회해 관련 기관을 추정합니다. 소속을 확정할 수는 없습니다. 편지가 처음 화면에 표시되면 방문 요약과 편지 전문을 사이트 운영자에게 이메일로 보냅니다."
    : "Opening the letter looks up public IP records to suggest a possible organization. This cannot confirm your affiliation. When the letter first appears, the site operator receives your visit summary and the full letter by email.";
  return <aside className="jj-nudge ph-no-capture" data-quiet={arrival === "quiet"} aria-label={label}>
    <button type="button" className="jj-info" popoverTarget="jj-privacy"
      aria-label={ko ? "편지를 열기 전 정보 이용 안내" : "How your information is used when you open the letter"}>
      <Info size={16} aria-hidden="true"/>
    </button>
    <div id="jj-privacy" className="jj-privacy" popover="auto" role="note">
      {disclosure}
      <span className="jj-forecast-credit">
        {ko ? "날씨는 발신지의 시간별 예보를 요약해 참고합니다." : "We use a summary of the hourly forecast at the sender’s location."}
        {" "}<a href="https://www.met.no/en" target="_blank" rel="noopener noreferrer">MET Norway</a>
        {" · "}<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>
      </span>
    </div>
    <button type="button" className="jj-envelope" popoverTarget="jj-letter"
      aria-label={ko ? "편지 열기" : "Open letter"} title={label}
      aria-describedby="jj-privacy" onClick={() => void open()}>
      <span className="jj-fold" aria-hidden="true">
        <span className="jj-pocket" /><span className="jj-lid"/><Seal/>
      </span>
    </button>
    <button type="button" className="jj-dismiss" aria-label={ko ? "편지 알림 숨기기" : "Dismiss letter"}
      onClick={dismiss}>
      <X size={13} strokeWidth={2}/>
    </button>
    <section ref={reader} className="jj-read" id="jj-letter" popover="auto" aria-label={label}>
      {letter ? <>
        <Paper {...letter}/>
        <div role="note" className="jj-letter-note" lang={letter.locale}>
          <Info size={15} aria-hidden="true"/>
          {letter.locale === "ko" ? "방문 기록과 공개된 IP 등록 정보를 참고했어요." : "Based on your visit and public IP records."}
        </div>
      </> : <div className="jj-writing" role="status">
        <MailOpen size={20} aria-hidden/>{ko ? "편지를 여는 중이에요…" : "Opening your letter…"}
      </div>}
      <div className="jj-actions">
        <button type="button" className="jj-close" popoverTarget="jj-letter" popoverTargetAction="hide">
          <X size={16}/>{ko ? "닫기" : "Close"}
        </button>
        {letter && <a href={(ko ? "/contact/" : "/en/contact/") + (letter.topic ? "?topic=" + letter.topic : "") + "#inquiry"}>
          {ko ? "답장 쓰기" : "Reply"} <ArrowRight size={16}/>
        </a>}
      </div>
    </section>
  </aside>;
}
