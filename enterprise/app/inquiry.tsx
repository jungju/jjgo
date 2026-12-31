"use client";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { productIds } from "./catalog";
import type { SiteLocale } from "./site-spec";

const topicCopy = {
  ko: {
    ax: ["AX · 기업 AI 구축", "AI에게 어떤 일을 맡기고 싶으신가요?"],
    infra: ["INFRA · AI 인프라", "현재 사용 중인 장비와 고민하고 계신 환경을 알려주세요."],
    security: ["SECURITY · AI 보안", "어떤 정보를 보호하고 싶으신지 편하게 들려주세요."],
    education: ["EDUCATION · AI 실무 교육", "함께 배울 분들과 교육을 통해 기대하는 변화를 알려주세요."],
    advisory: ["ADVISORY · 기술 자문", "지금 어떤 중요한 결정을 앞두고 계신가요?"],
    other: ["기타 · 아직 정하지 못했어요", "어디서부터 시작해야 할지 모르셔도 괜찮습니다. 편하게 이야기해 주세요."],
  },
  en: {
    ax: ["AX · Enterprise AI", "What would you like AI to do for you?"],
    infra: ["INFRA · AI infrastructure", "Tell us about your current equipment and the environment you’re concerned about."],
    security: ["SECURITY · AI security", "Tell us what information you’d like to protect."],
    education: ["EDUCATION · Hands-on AI training", "Tell us who will be learning together and what you hope the training will change."],
    advisory: ["ADVISORY · Technical advisory", "What important decision are you facing right now?"],
    other: ["Other · I’m not sure yet", "It’s fine if you don’t know where to start. Feel free to share what’s on your mind."],
  },
} as const;

const validationCopy = {
  ko: {
    name: "성함을 입력해 주세요.",
    email: "이메일 주소를 다시 확인해 주세요.",
    message: "문의하실 내용을 입력해 주세요.",
    consent: "온라인 문의를 위해 개인정보 수집 및 이용에 동의해 주세요.",
  },
  en: {
    name: "Please enter your name.",
    email: "Please check your email address.",
    message: "Please enter your inquiry.",
    consent: "To submit an online inquiry, please agree to the collection and use of personal information.",
  },
} as const;
type RequiredField = keyof typeof validationCopy.ko;

export function Inquiry({ locale, recipient, children }: {
  locale: SiteLocale;
  recipient: string;
  children: ReactNode;
}) {
  const ko = locale === "ko";
  const topics = [
    ...productIds.map(id => ({id, label: topicCopy[locale][id][0], hint: topicCopy[locale][id][1]})),
    {id: "other", label: topicCopy[locale].other[0], hint: topicCopy[locale].other[1]},
  ];
  const [ready, setReady] = useState(false);
  const [topic, setTopic] = useState("other");
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copy, setCopy] = useState<"idle" | "done" | "manual">("idle");
  const [validation, setValidation] = useState<Partial<Record<RequiredField, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "unconfirmed" | "accepted">("idle");
  const receipt = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const validationScroll = useRef(false);
  const last = useRef<{payload: string; id: string} | null>(null);
  useEffect(() => {
    const initial = new URLSearchParams(location.search).get("topic");
    queueMicrotask(() => {
      setTopic(productIds.find(id => id === initial) || "other");
      setReady(true);
    });
  }, []);
  useEffect(() => {
    if (status !== "accepted" || !receipt.current) return;
    const heading = receipt.current.querySelector("h2");
    receipt.current.focus({ preventScroll: true });
    if (!heading) return;
    const header = document.querySelector(".topbar");
    const topOffset = (header?.getBoundingClientRect().bottom ?? 0) + 16;
    window.scrollTo({
      top: Math.max(0, window.scrollY + heading.getBoundingClientRect().top - topOffset),
      behavior: "instant",
    });
  }, [status]);

  const currentTopic = topics.find(t => t.id === topic) || topics[topics.length - 1];
  const subject = "JJGO · " + currentTopic.label + (ko ? " 문의" : " inquiry");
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
  function showValidation(event: FormEvent<HTMLFormElement>) {
    const field = event.target;
    if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)) return;
    const messages = validationCopy[locale];
    if (field.name in messages) {
      const name = field.name as RequiredField;
      field.setCustomValidity(messages[name]);
      setValidation((previous) => ({...previous, [name]: messages[name]}));
      // Native validation fires once for each invalid control. Keep the first
      // field and its label visible beneath the sticky navigation on a phone.
      if (!validationScroll.current) {
        validationScroll.current = true;
        requestAnimationFrame(() => {
          validationScroll.current = false;
          field.closest("label")?.scrollIntoView({ block: "center", behavior: "instant" });
        });
      }
    }
  }
  function clearValidation(event: FormEvent<HTMLFormElement>) {
    const field = event.target;
    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
      field.setCustomValidity("");
      const name = field.name as RequiredField;
      setValidation((previous) => previous[name] ? {...previous, [name]: undefined} : previous);
    }
    setCopy("idle");
  }
  const fieldError = (name: RequiredField) => validation[name] && (
    <small id={name + "-error"} className="inquiry-field-error" role="alert">{validation[name]}</small>
  );
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || busy.current || status === "accepted") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!data.has("consent")) return;
    for (const key of ["name", "message"]) {
      const field = form.elements.namedItem(key);
      if ((field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) && !field.value.trim()) {
        field.setCustomValidity(validationCopy[locale][key as "name" | "message"]);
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
          <span className="title-accent">{ko ? "좋은 인연은 작은 대화에서 시작됩니다." : "Good relationships begin with a small conversation."}</span>
        </h2>
        <p>{ko ? "소중한 시간을 내어 이야기를 들려주셔서 감사합니다." : "Thank you for taking the time to share your story with us."}</p>
        <p>{ko ? "문의가 정상적으로 접수되었습니다. 보내주신 내용을 충분히 살펴본 후 남겨주신 이메일로 답변드리겠습니다." : "We’ve received your inquiry. We’ll review what you’ve shared carefully and reply to the email address you provided."}</p>
        <p>{ko ? "JJGO 드림" : "Warm regards, JJGO"}</p>
        <a className="home-outcomes-link" href={ko ? "/" : "/en/"}>{ko ? "처음으로 돌아가기" : "Return to home"}</a>
      </div>
    </div>
  );

  const sending = status === "sending";
  const form = (
    <form method="post" className="inquiry ph-no-capture" onSubmit={submit}
      aria-label={ko ? "프로젝트 문의" : "Project inquiry"}
      aria-busy={sending} onChange={clearValidation} onInvalid={showValidation}>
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
          <label><span id="inquiry-topic-label">{ko ? "문의 분야" : "Inquiry area"}</span>
            <small id="inquiry-topic-prompt">{ko ? "어떤 도움이 필요하신가요?" : "How can we help?"}</small>
            <select name="topic" required aria-labelledby="inquiry-topic-label" aria-describedby="inquiry-topic-prompt" value={topic} onChange={e => changeTopic(e.target.value)}>
              {topics.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
            </select>
          </label>
          <label><span id="inquiry-company-label">{ko ? "회사 또는 기관명 (선택)" : "Company or organization (optional)"}</span>
            <small id="inquiry-company-prompt">{ko ? "회사 또는 기관명을 입력해 주세요." : "Enter your company or organization."}</small>
            <input name="company" maxLength={75} autoComplete="organization"
              aria-labelledby="inquiry-company-label" aria-describedby="inquiry-company-prompt"
              value={company} onChange={e => setCompany(e.target.value)} />
          </label>
        </div>
        <div className="inquiry-row">
          <label><span id="inquiry-name-label">{ko ? "이름" : "Name"}</span>
            <small id="inquiry-name-prompt">{ko ? "성함을 알려주세요." : "Tell us your name."}</small>
            <input name="name" maxLength={70} required autoComplete="name"
              aria-labelledby="inquiry-name-label" aria-invalid={Boolean(validation.name)} aria-describedby={"inquiry-name-prompt" + (validation.name ? " name-error" : "")}
              value={name} onChange={e => {e.target.setCustomValidity(""); setName(e.target.value);}} />
            {fieldError("name")}
          </label>
          <label><span id="inquiry-email-label">{ko ? "이메일" : "Email"}</span>
            <small id="inquiry-email-prompt">{ko ? "답변을 받으실 이메일 주소를 입력해 주세요." : "Enter the email address for our reply."}</small>
            <input type="email" name="email" maxLength={254} required autoComplete="email"
              aria-labelledby="inquiry-email-label" aria-invalid={Boolean(validation.email)} aria-describedby={"inquiry-email-prompt" + (validation.email ? " email-error" : "")}
              value={email} onChange={e => setEmail(e.target.value)} />
            {fieldError("email")}
          </label>
        </div>
        <label>
          <span className="inquiry-caption"><span id="inquiry-message-label">{ko ? "문의 내용" : "Message"}</span>
            <small id="inquiry-message-count">{message.length} / 800</small>
          </span>
          <small id="inquiry-topic-hint" aria-live="polite">{currentTopic.hint}</small>
          <textarea name="message" required value={message} maxLength={800} rows={5}
            aria-invalid={Boolean(validation.message)} aria-labelledby="inquiry-message-label" aria-describedby={"inquiry-message-count inquiry-topic-hint inquiry-data-note" + (validation.message ? " message-error" : "")}
            onChange={e => {e.target.setCustomValidity(""); setMessage(e.target.value);}}
            placeholder={ko ? "지금 고민하고 계신 이야기를 들려주세요." : "Tell us what’s on your mind."} />
          {fieldError("message")}
          <small id="inquiry-data-note">{ko ? "첫 문의에는 회사의 기밀이나 민감한 개인정보를 적지 말아주세요. 필요한 자료는 상담 과정에서 안전한 공유 방법을 함께 정하겠습니다." : "Please leave out confidential company information and sensitive personal information in your first inquiry. We’ll agree on a secure way to share any materials we need during our consultation."}</small>
        </label>
        <div className="inquiry-privacy">
          <label>
            <input name="consent" type="checkbox" required aria-invalid={Boolean(validation.consent)} aria-describedby={"inquiry-terms" + (validation.consent ? " consent-error" : "")} />
            {ko ? "개인정보 수집 및 이용에 동의합니다 (필수)" : "I agree to the collection and use of my personal information (required)"}
          </label>
          {fieldError("consent")}
          <small id="inquiry-terms">{ko
            ? "문의에 답변하기 위해 분야, 회사 또는 기관(선택), 이름, 이메일, 문의 내용을 사용합니다. 서버의 접수 기록은 접수일로부터 90일간 보관합니다. 동의를 거부하면 온라인 접수는 제한되며, 위 주소로 이메일을 보내실 수 있습니다."
            : "We use the area, organization (optional), name, email and message to respond to your inquiry. We keep the submission record on our server for 90 days from receipt. You can decline consent. Online submission requires consent, but you can still email us at the address above."}</small>
        </div>
        {status === "unconfirmed" && (
          <div role="alert" className="inquiry-error">
            <h3>{ko ? "문의 접수를 확인하지 못했습니다." : "We couldn’t confirm receipt of your inquiry."}</h3>
            <p>{ko ? "작성하신 내용은 그대로 남아 있습니다. 잠시 후 다시 시도하시거나 이메일로 보내주세요." : "Your message is still here. Please try again shortly or send it by email."}</p>
            <a className="business-mail" href={"mailto:" + recipient}>{recipient}</a>
          </div>
        )}
        <div className="detail-actions">
          <button type="submit" className="home-contact-link">
            <span className="contact-title">{sending ? (ko ? "문의를 보내고 있습니다." : "Sending your inquiry…") : (ko ? "문의 보내기" : "Send inquiry")}</span>
            <span className="contact-arrow" aria-hidden="true"><ArrowUpRight size={24} strokeWidth={1.55}/></span>
          </button>
          {!sending && <a className="home-outcomes-link" href={uri}>
            <Mail size={17} aria-hidden />{ko ? "이메일로 작성하기" : "Compose email"}
          </a>}
          <button type="button" className="home-outcomes-link" onClick={copyMessage}>
            <Copy size={16} aria-hidden />
            <span>{ko ? "내용 복사" : "Copy text"}</span>
          </button>
        </div>
        {copy === "done" && <p className="inquiry-copy-status" role="status">{ko ? "문의 내용을 복사했습니다." : "Your inquiry has been copied."}</p>}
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
