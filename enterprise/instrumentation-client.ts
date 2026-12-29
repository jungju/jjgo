import { productIds } from "./app/catalog";

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";

function allowed() {
  if (
    typeof window === "undefined" ||
    location.hostname !== "jjgo.io" ||
    navigator.webdriver
  )
    return false;
  try {
    return localStorage.getItem("jjgo.analytics.disabled") !== "1";
  } catch {
    return false;
  }
}

async function start(projectToken: string) {
  const { default: posthog } = await import("posthog-js");
  const page = location.pathname;
  const locale = page.startsWith("/en/") ? "en" : "ko";
  const contact = /^\/(en\/)?contact\/?$/.test(page);
  posthog.init(projectToken, {
    api_host: host,
    defaults: "2026-05-30",
    capture_pageview: true,
    capture_pageleave: true,
    // Contact links contain a locally composed mailto: draft. Never inspect them.
    autocapture: contact
      ? false
      : {
          dom_event_allowlist: ["click"],
          element_allowlist: ["a", "button"],
          css_selector_ignorelist: [".inquiry", "a[href^='mailto:']"],
        },
    mask_all_element_attributes: true,
    mask_all_text: true,
    mask_personal_data_properties: true,
    disable_capture_url_hashes: true,
    disable_session_recording: true,
    capture_heatmaps: false,
    capture_dead_clicks: false,
    capture_exceptions: false,
    capture_performance: false,
    disable_surveys: true,
    disable_external_dependency_loading: true,
    advanced_disable_flags: true,
    person_profiles: "identified_only",
    before_send(event) {
      if (!event) return null;
      event.properties.measurement_version = 2;
      event.properties.locale = locale;
      return event;
    },
  });
  if (contact) return;
  document.addEventListener("click", (event) => {
    const link =
      event.target instanceof Element ? event.target.closest("a") : null;
    if (!link || link.protocol !== "https:" || link.origin !== location.origin)
      return;
    const target = link.pathname;
    const slug = target.replace(/^\/(en\/)?/, "").replace(/\/$/, "");
    if (slug === "contact") {
      const topic = new URLSearchParams(link.search).get("topic");
      posthog.capture("consulting_cta_click", {
        page,
        target,
        service: productIds.find((id) => id === topic) ?? "general",
      });
    } else if (productIds.some((id) => id === slug)) {
      posthog.capture("service_click", { page, target, service: slug });
    }
  });
}

if (token?.startsWith("phc_") && allowed()) {
  void start(token).catch(() => {
    /* Analytics must never block the site. */
  });
}
