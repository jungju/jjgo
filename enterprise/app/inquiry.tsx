"use client";
import { useEffect, useState } from "react";
import { Copy, Mail } from "lucide-react";
import { productIds, productNames } from "./catalog";
import { type SiteLocale } from "./site-spec";
export function Inquiry({
  locale,
  recipient,
}: {
  locale: SiteLocale;
  recipient: string;
}) {
  const ko = locale === "ko";
  const topics = [
    ...productIds.map((id) => productNames[id]),
    ko ? "기타" : "Other",
  ];
  const [topic, setTopic] = useState<number>(productIds.length);
  const [company, setCompany] = useState("");
  const [brief, setBrief] = useState("");
  const [copied, setCopied] = useState(false);
  const [manual, setManual] = useState(false);
  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("topic");
    const index = productIds.findIndex((id) => id === initial);
    if (index >= 0) queueMicrotask(() => setTopic(index));
  }, []);
  const subject = "JJGO · " + topics[topic] + (ko ? " 문의" : " inquiry");
  const message =
    subject +
    "\n\n" +
    (ko ? "회사 또는 기관" : "Organization") +
    " · " +
    company +
    "\n\n" +
    brief;
  const uri =
    "mailto:" +
    recipient +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(message);
  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2300);
    } catch {
      setManual(true);
    }
  }
  return (
    <div className="inquiry ph-no-capture">
      <div className="business-recipient">
        <span>{ko ? "받는 곳" : "To"}</span>
        <strong>제이제이고(JJGo)</strong>
        <a className="business-mail" href={uri}>
          {recipient}
        </a>
      </div>
      <label>
        {ko ? "분야" : "Area"}
        <select
          value={topic}
          onChange={(e) => setTopic(Number(e.target.value))}
        >
          {topics.map((t, i) => (
            <option key={t} value={i}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <label>
        {ko ? "회사 또는 기관" : "Organization"}
        <input
          maxLength={75}
          autoComplete="organization"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </label>
      <label>
        {ko ? "문의 내용" : "Message"}
        <textarea
          value={brief}
          maxLength={800}
          rows={5}
          onChange={(e) => setBrief(e.target.value)}
          placeholder={
            ko
              ? "업무, 운영 환경, 희망 일정"
              : "Workflow, constraints and timing"
          }
        />
      </label>
      <div className="detail-actions">
        <a className="home-contact-link" href={uri}>
          <Mail size={17} />
          {ko ? "이메일 초안" : "Open email draft"}
        </a>
        <button
          type="button"
          className="home-outcomes-link"
          onClick={copyMessage}
        >
          <Copy size={16} />
          {copied ? (ko ? "복사됨" : "Copied") : ko ? "내용 복사" : "Copy text"}
        </button>
      </div>
      {manual && (
        <textarea
          aria-label={ko ? "복사할 내용" : "Copy this text"}
          readOnly
          value={message}
          onFocus={(e) => e.currentTarget.select()}
          rows={5}
        />
      )}
      <small role="status">
        {ko
          ? "메일 앱에서 내용을 확인한 뒤 보내세요."
          : "Review and send from your mail app."}
      </small>
    </div>
  );
}
