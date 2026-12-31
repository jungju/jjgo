"use client";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { productIds, productNames } from "./catalog";
import type { SiteLocale } from "./site-spec";

export function Inquiry({ locale, recipient, children }: {
  locale: SiteLocale;
  recipient: string;
  children: ReactNode;
}) {
  const ko = locale === "ko";
  const topics = [
    ...productIds.map(id => ({id, label: productNames[id]})),
    {id: "other", label: ko ? "기타" : "Other"},
  ];
  const [ready, setReady] = useState(false);
  const [topic, setTopic] = useState("other");
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copy, setCopy] = useState<"idle" | "done" | "manual">("idle");
  const [status, setStatus] = useState<"idle" | "sending" | "unconfirmed" | "accepted">("idle");
  const receipt = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const last = useRef<{payload: string; id: string} | null>(null);
  useEffect(() => {
    const initial = new URLSearchParams(location.search).get("topic");
    queueMicrotask(() => {
      setTopic(productIds.find(id => id === initial) || "other");
      setReady(true);
    });
  }, []);
  useEffect(() => {
    if (status === "accepted") receipt.current?.focus();
  }, [status]);

  const subject = "JJGO · " + topics.find(t => t.id === topic)?.label + (ko ? " 문의" : " inquiry");
  const draft = [
    subject,
    company && (ko ? "회사 또는 기관" : "Organization") + " · " + company,
    name && (ko ? "이름" : "Name") + " · " + name,
    email && (ko ? "이메일" : "Email") + " · " + email,
  ].filter(Boolean).join("\n") + "\n\n" + message;
  const uri = "mailto:" + recipient + "?" +
    new URLSearchParams({subject, body: draft}).toString().replaceAll("+", "%20");
  function changeTopic(value: string) {
    setTopic(value);
    const url = new URL(location.href);
    if (productIds.some(id => id === value)) url.searchParams.set("topic", value);
    else url.searchParams.delete("topic");
    history.replaceState(history.state, "", url);
    window.dispatchEvent(new Event("jjgo:topicchange"));
  }
  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopy("done");
    } catch {
      setCopy("manual");
    }
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || busy.current || status === "accepted") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!data.has("consent")) return;
    for (const key of ["name", "message"]) {
      const field = form.elements.namedItem(key);
      if ((field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) && !field.value.trim()) {
        field.setCustomValidity(ko ? "공백을 제외한 내용을 입력해 주세요." : "Enter more than spaces.");
        field.reportValidity();
        return;
      }
    }
    busy.current = true;
    setStatus("sending");
    try {
      const fields = {
        topic, company: company.trim(), name: name.trim(), email: email.trim(),
        message: message.trim(), consent: true, locale, website: String(data.get("website") || ""),
      };
      const payload = JSON.stringify(fields);
      if (last.current?.payload !== payload) last.current = {payload, id: crypto.randomUUID()};
      const response = await fetch("https://letter.jjgo.io/api/inquiry", {
        method: "POST", mode: "cors", credentials: "omit", referrerPolicy: "no-referrer",
        redirect: "error", cache: "no-store", signal: AbortSignal.timeout(20000),
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({id: last.current.id, ...fields}),
      });
      if (response.status !== 200 && response.status !== 201) throw new Error();
      const result = await response.json();
      if (result?.state !== "accepted" || typeof result.reference !== "string" ||
          !/^[a-z0-9]{8}$/i.test(result.reference)) throw new Error();
      last.current = null;
      setCompany("");
      setName("");
      setEmail("");
      setMessage("");
      setStatus("accepted");
    } catch {
      busy.current = false;
      setStatus("unconfirmed");
    }
  }
  if (status === "accepted") return (
    <div className="inquiry-success ph-no-capture" role="status" ref={receipt} tabIndex={-1}>
      <Check size={28} aria-hidden />
      <div>
        <h2>
          <span className="title-accent">{ko ? "문의가 접수되었습니다." : "We received your inquiry."}</span>
        </h2>
        <p>{ko ? "내용을 확인한 후 입력하신 이메일로 답변드리겠습니다." : "We’ll review your message and reply by email."}</p>
      </div>
    </div>
  );

  const sending = status === "sending";
  const form = (
    <form method="post" className="inquiry ph-no-capture" onSubmit={submit}
      aria-label={ko ? "프로젝트 문의" : "Project inquiry"}
      aria-busy={sending} onChange={() => setCopy("idle")}>
      <div className="business-recipient">
        <span>{ko ? "받는 곳" : "To"}</span>
        <strong>제이제이고(JJGo)</strong>
        <a className="business-mail" href={"mailto:" + recipient}>{recipient}</a>
      </div>
      <noscript>{ko ? "온라인 접수에는 자바스크립트가 필요합니다. 위 주소로 이메일을 보내셔도 됩니다."
        : "Online submission requires JavaScript. You can email the address above instead."}</noscript>
      <fieldset disabled={!ready || sending}>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" hidden />
        <div className="inquiry-row">
          <label>{ko ? "분야" : "Area"}
            <select name="topic" required value={topic} onChange={e => changeTopic(e.target.value)}>
              {topics.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
            </select>
          </label>
          <label>{ko ? "회사 또는 기관 (선택)" : "Organization (optional)"}
            <input name="company" maxLength={75} autoComplete="organization"
              value={company} onChange={e => setCompany(e.target.value)} />
          </label>
        </div>
        <div className="inquiry-row">
          <label>{ko ? "이름" : "Name"}
            <input name="name" maxLength={70} required autoComplete="name"
              value={name} onChange={e => {e.target.setCustomValidity(""); setName(e.target.value);}} />
          </label>
          <label>{ko ? "이메일" : "Email"}
            <input type="email" name="email" maxLength={254} required autoComplete="email"
              value={email} onChange={e => setEmail(e.target.value)} />
          </label>
        </div>
        <label>
          <span className="inquiry-caption">{ko ? "문의 내용" : "Message"}
            <small>{message.length} / 800</small>
          </span>
          <textarea name="message" required value={message} maxLength={800} rows={5}
            onChange={e => {e.target.setCustomValidity(""); setMessage(e.target.value);}}
            placeholder={ko ? "필요한 업무와 희망 일정을 알려주세요." : "Describe your project and preferred timing."} />
        </label>
        <div className="inquiry-privacy">
          <label>
            <input name="consent" type="checkbox" required aria-describedby="inquiry-terms" />
            {ko ? "개인정보 수집 및 이용에 동의합니다 (필수)" : "I agree to the collection and use of my personal information (required)"}
          </label>
          <small id="inquiry-terms">{ko
            ? "문의에 답변하기 위해 분야, 회사 또는 기관(선택), 이름, 이메일, 문의 내용을 사용합니다. 서버의 접수 기록은 접수일로부터 90일간 보관합니다. 동의를 거부하면 온라인 접수는 제한되며, 위 주소로 이메일을 보내실 수 있습니다."
            : "We use the area, organization (optional), name, email and message to respond to your inquiry. We keep the submission record on our server for 90 days from receipt. You can decline consent. Online submission requires consent, but you can still email us at the address above."}</small>
        </div>
        {status === "unconfirmed" && (
          <div role="alert">{ko
            ? "접수 여부를 확인하지 못했습니다. 입력한 내용은 그대로 두었습니다. 다시 시도하거나 이메일로 보내주세요."
            : "We couldn’t confirm receipt. Your entries are still here. Try again or send your inquiry by email."}</div>
        )}
        <div className="detail-actions">
          <button type="submit" className="home-contact-link">
            <span className="contact-title">{sending ? (ko ? "보내는 중…" : "Sending…") : (ko ? "문의 보내기" : "Send inquiry")}</span>
            <span className="contact-arrow" aria-hidden="true"><ArrowUpRight size={24} strokeWidth={1.55}/></span>
          </button>
          {!sending && <a className="home-outcomes-link" href={uri}>
            <Mail size={17} aria-hidden />{ko ? "이메일 초안" : "Open email draft"}
          </a>}
          <button type="button" className="home-outcomes-link" onClick={copyMessage}>
            <Copy size={16} aria-hidden />
            <span aria-live="polite">{copy === "done" ? (ko ? "복사됨" : "Copied") : (ko ? "내용 복사" : "Copy text")}</span>
          </button>
        </div>
        {copy === "manual" && (
          <label>{ko ? "아래 내용을 선택해 복사하세요." : "Select and copy the text below."}
            <textarea readOnly value={draft} onFocus={e => e.currentTarget.select()} rows={5}/>
          </label>
        )}
      </fieldset>
    </form>
  );
  return <>{children}{form}</>;
}
