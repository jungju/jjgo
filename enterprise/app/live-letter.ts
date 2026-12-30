"use client";

import { useEffect, useRef, useState } from "react";
import type { SiteLocale } from "./site-spec";
import { productIds } from "./catalog";

const api = "https://letter.jjgo.io/api/letter";
const pages: readonly string[] = [...productIds,"home","about","method"];
const prefix = "jjgo.visit.";
const cacheId = "letter";
export type Stored = {
  note: {day:string; letter:string};
  locale:SiteLocale;
  openId:string;
  topic?:string;
};

function read(id:string) {
  try { return sessionStorage.getItem(prefix + id); } catch { return null; }
}
function write(id:string, value:string) {
  try { sessionStorage.setItem(prefix + id, value); return true; } catch { return false; }
}
function post(path:string, body:object) {
  return fetch(api + path, {
    method:"POST", mode:"cors", credentials:"omit", redirect:"error",
    cache:"no-store", referrerPolicy:"no-referrer", keepalive:path === "/open",
    headers:{"Content-Type":"application/json"}, body:JSON.stringify(body),
    signal:AbortSignal.timeout(31000),
  });
}

function visitFacts(locale:SiteLocale,opened:Date) {
  const ua = navigator.userAgent;
  const hints = (navigator as Navigator & {
    userAgentData?: {brands?: {brand:string}[]; platform?:string}
  }).userAgentData;
  const pick = (rules:[RegExp,string][]) => rules.find(([rule])=>rule.test(ua))?.[1] || "other";
  const browser = pick([
    [/Edg(?:e|A|iOS)?\//,"edge"],[/Whale\//,"whale"],[/SamsungBrowser\//,"samsung"],
    [/OPR\//,"opera"],[/Firefox\/|FxiOS\//,"firefox"],[/CriOS\//,"chrome"],
    [/Chrom(?:e|ium)\//, hints?.brands?.some(b=>b.brand === "Google Chrome") ? "chrome" : "chromium"],
    [/Safari\//,"safari"]
  ]);
  const platforms = new Map([["Windows","windows"],["Android","android"],["iOS","ios"],
    ["Chrome OS","chromeos"],["macOS","macos"],["Linux","linux"]]);
  const os = platforms.get(hints?.platform || "") || pick([
    [/Android/,"android"],[/iPad|iPhone|iPod/,"ios"],[/Windows/,"windows"],
    [/CrOS/,"chromeos"],[/Macintosh/,"macos"],[/Linux/,"linux"]
  ]);
  const visits = pages.map(page=>({
    page, seconds:Math.min(86400, Math.floor(Number(read("ms."+page))/1000))
  })).filter(row=>row.seconds>0).sort((a,b)=>b.seconds-a.seconds);
  const hour = opened.getHours();
  const time = hour<5 || hour>=22 ? "night" : hour<11 ? "morning" : hour<18 ? "day" : "evening";
  return {locale, visits, time, offsetMinutes:-opened.getTimezoneOffset(),
    compact:matchMedia("(max-width: 600px)").matches, os, browser};
}

function cached():Stored|undefined {
  try {
    const data = JSON.parse(read(cacheId) || "null");
    if (["ko","en"].includes(data?.locale) && typeof data.note?.letter==="string" && data.note.letter.trim() && typeof data.openId==="string" && data.openId) return data;
  } catch { /* ignore incomplete cache */ }
}


function activeTopic(page:string) {
  if (page !== "home" && pages.includes(page)) return page;
  if (page !== "home") return "";
  const center = innerHeight / 2;
  for (const el of document.querySelectorAll<HTMLElement>(".home-section[data-section]")) {
    const topic=el.dataset.section || "";
    if (!pages.includes(topic)) continue;
    const bounds=el.getBoundingClientRect();
    if (bounds.top <= center && bounds.bottom >= center) return topic;
  }
  return "home";
}

export function useLiveLetter(page:string,locale:SiteLocale) {
  const [arrival,setArrival] = useState<"off"|"new"|"quiet">("off");
  const [letter,setLetter] = useState<Stored>();
  const started=useRef(false);
  const flush=useRef(()=>{});
  useEffect(() => {
    if (window.top !== window || !("showPopover" in HTMLElement.prototype)) return;
    let last=0, active=false;
    let elapsed=0;
    let topic=activeTopic(page);
    let ticks:ReturnType<typeof setInterval> | undefined;
    let checked=false, disposed=false;
    function showEnvelope() {
      if (disposed || document.hidden || read("dismissed")) return;
      if (read("arrived")) setArrival("quiet");
      else if (write("arrived","1")) setArrival("new");
    }
    async function checkReady() {
      if (document.hidden || disposed) return;
      if (read("ready")==="1") { showEnvelope(); return; }
      if (checked) return;
      checked=true;
      try {
        const response=await fetch("https://letter.jjgo.io/api/ready", {
          method:"GET", mode:"cors", credentials:"omit", redirect:"error",
          referrerPolicy:"no-referrer", cache:"no-store", signal:AbortSignal.timeout(3000),
        });
        if (response.status===204 && write("ready","1")) showEnvelope();
      } catch { /* A fresh page may retry. Never show a disconnected envelope. */ }
    }
    function update() {
      if (!active) return;
      if (read("attempted") || read("dismissed")) {
        active=false;
        clearInterval(ticks);
        return;
      }
      const now=performance.now();
      const dt=Math.max(0,now-last);
      last=now;
      elapsed+=dt;
      if (topic) {
        const key="ms."+topic;
        write(key,String((Number(read(key))||0)+dt));
      }
      topic=activeTopic(page);
      if (elapsed>=30000 && !checked && !read("arrived")) void checkReady();
    }
    flush.current=update;
    function pause() {
      update();
      if (active) write("elapsed",String(elapsed));
      active=false;
      clearInterval(ticks);
    }
    function resume() {
      if (active || document.hidden) return;
      if (read("dismissed") || (read("attempted") && !cached() && !started.current)) {
        setArrival("off");
        return;
      }
      elapsed=Number(read("elapsed"))||0;
      if (cached()) { setArrival("quiet"); return; }
      if (read("arrived") || elapsed>=30000) void checkReady();
      if (read("attempted")) return;
      last=performance.now(); active=true;
      topic=activeTopic(page);
      ticks=setInterval(update,250);
    }
    function sync(){if(document.hidden)pause();else resume();}
    const initial=setTimeout(resume,0);
    document.addEventListener("visibilitychange",sync);
    window.addEventListener("pagehide",pause);
    window.addEventListener("pageshow",resume);
    return () => {
      disposed=true;
      clearTimeout(initial); pause();
      document.removeEventListener("visibilitychange",sync);
      window.removeEventListener("pagehide",pause);
      window.removeEventListener("pageshow",resume);
    };
  }, [page]);

  function dismiss() {
    write("dismissed","1");
    setArrival("off");
  }

  async function open() {
    if (started.current || letter) return;
    setArrival("quiet");
    const existing=cached();
    if (existing) { setLetter(existing); return; }
    flush.current();
    if (read("attempted") || !write("attempted","1")) { dismiss(); return; }
    started.current=true;
    try {
      const opened = new Date();
      const facts=visitFacts(locale,opened);
      const res=await post("",facts);
      if (!res.ok) { dismiss(); return; }
      const data=await res.json();
      if (data.source!=="openai" || typeof data.letter!=="string" || !data.letter.trim() ||
          typeof data.openId!=="string" || !data.openId) { dismiss(); return; }
      const day=typeof data.day==="string" && /^\d{4}-\d{2}-\d{2}$/.test(data.day)
        ? data.day : new Intl.DateTimeFormat("sv-SE").format(opened);
      const value:Stored={
        note:{letter:data.letter,day}, openId:data.openId, locale,
        topic:facts.visits.find(row=>productIds.some(id=>id===row.page))?.page
      };
      if (!read("dismissed") && write(cacheId,JSON.stringify(value))) setLetter(value);
      else dismiss();
    } catch { dismiss(); }
    finally { started.current=false; }
  }
  return {arrival,letter,open,dismiss};
}

// Wait for visible text, including when the user closes the popover before generation ends.
export function useLetterOpen(openId:string|undefined) {
  const reader=useRef<HTMLElement>(null);
  useEffect(()=>{
    const box=reader.current;
    if(!openId || !box || read("opened")) return;
    const content=box.querySelector(".jj-full-text");
    if(!content)return;
    let frame=0;
    function visible() {
      if (!box || !content || read("opened") || document.hidden || !box.matches(":popover-open") ||
          !content.getClientRects().length || !content.textContent?.trim()) return;
      const rect=content.getBoundingClientRect();
      const bounds=box.getBoundingClientRect();
      if (rect.top>=Math.min(innerHeight,bounds.bottom-44) || rect.bottom<=Math.max(0,bounds.top) ||
          rect.right<=0 || rect.left>=innerWidth) return;
      if(Number(getComputedStyle(box).opacity)<0.1) {frame=requestAnimationFrame(visible);return;}
      if (write("opened","1")) {
        void post("/open",{openId}).catch(()=>{/* Never retry an uncertain delivery. */});
      }
    }
    function schedule(){
      cancelAnimationFrame(frame);
      frame=requestAnimationFrame(()=>{frame=requestAnimationFrame(visible);});
    }
    const observer=new IntersectionObserver(schedule);
    observer.observe(content);
    schedule();
    box.addEventListener("toggle",schedule);
    box.addEventListener("scroll",schedule);
    document.addEventListener("visibilitychange",schedule);
    return ()=>{
      observer.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange",schedule);
      box.removeEventListener("toggle",schedule);
      box.removeEventListener("scroll",schedule);
    };
  },[openId]);
  return reader;
}
