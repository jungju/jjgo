export const siteLocales = ["ko", "en"] as const;

export type SiteLocale = (typeof siteLocales)[number];
export type SiteNavItem = "home" | "works" | "consulting" | "notes" | "about";

type LocalizedLabel = Record<SiteLocale, string>;

type SitePageSpec = {
  path: `/${string}` | "/";
  parent: string | null;
  nav: SiteNavItem | null;
  identity: LocalizedLabel | null;
};

export const sitePages = {
  home: { path: "/", parent: null, nav: "home", identity: null },
  works: { path: "/works", parent: null, nav: "works", identity: null },
  roblox: {
    path: "/works/roblox",
    parent: "works",
    nav: "works",
    identity: { ko: "Roblox", en: "Roblox" },
  },
  aiSlop: {
    path: "/works/ai-slop",
    parent: "works",
    nav: "works",
    identity: { ko: "AI Slop", en: "AI Slop" },
  },
  consulting: {
    path: "/consulting",
    parent: null,
    nav: "consulting",
    identity: { ko: "Consulting", en: "Consulting" },
  },
  consultingAiNative: {
    path: "/consulting/ai-native",
    parent: "consulting",
    nav: "consulting",
    identity: null,
  },
  consultingAx: {
    path: "/consulting/ax",
    parent: "consulting",
    nav: "consulting",
    identity: null,
  },
  consultingPlatformEngineering: {
    path: "/consulting/platform-engineering",
    parent: "consulting",
    nav: "consulting",
    identity: null,
  },
  notes: {
    path: "/notes",
    parent: null,
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteRecordingFlow: {
    path: "/notes/the-recording-here-the-summary-where",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteScreenPoint: {
    path: "/notes/the-point-on-the-smaller-screen",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  notePidLifetime: {
    path: "/notes/the-same-pid-a-different-run",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteQueryMembership: {
    path: "/notes/the-row-left-the-list-without-being-deleted",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteDecodeWait: {
    path: "/notes/faster-tokens-the-same-wait-before-them",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteInceptionTop: {
    path: "/notes/leaving-the-top-in-inception",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteLayerOrder: {
    path: "/notes/the-layers-stayed-the-order-changed",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteAssetBoundary: {
    path: "/notes/the-note-moved-where-is-the-picture",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteForecastAvailability: {
    path: "/notes/tomorrows-input-known-today",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteTableRowAmounts: {
    path: "/notes/the-total-matched-the-rows-did-not",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteSelectedFrames: {
    path: "/notes/the-error-between-the-chosen-frames",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteIncrementSchedule: {
    path: "/notes/two-increments-two-schedules",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteLiveMusicContext: {
    path: "/notes/the-opening-outside-the-live-context",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteMixedSnapshot: {
    path: "/notes/todays-numerator-yesterdays-denominator",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteCopyBeforeMask: {
    path: "/notes/the-copy-made-before-the-mask",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteSoulAfterGig: {
    path: "/notes/the-day-after-the-gig-in-soul",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteIgnoredReadable: {
    path: "/notes/git-ignored-it-the-file-was-still-readable",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteExtractionScope: {
    path: "/notes/the-edge-disappeared-from-the-view",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteBackendSession: {
    path: "/notes/same-client-different-backend",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteCredentialScope: {
    path: "/notes/short-lived-is-not-narrowly-scoped",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteStagedMerge: {
    path: "/notes/splitting-first-merging-after-review",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteOneTimeReceipt: {
    path: "/notes/opened-once-is-not-a-receipt",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteCounterSave: {
    path: "/notes/the-counter-changed-before-the-save",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteSortMultiplicity: {
    path: "/notes/sorted-but-one-item-is-missing",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteSpeakerAttribution: {
    path: "/notes/the-right-words-the-wrong-speaker",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteLongLabel: {
    path: "/notes/the-label-longer-than-the-demo",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  notePlainEmailLink: {
    path: "/notes/the-button-in-the-plain-text-email",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteDebuggerRun: {
    path: "/notes/when-the-debugger-changes-the-run",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteLargestFolder: {
    path: "/notes/the-largest-folder-is-not-the-first-to-delete",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteEmojiLength: {
    path: "/notes/one-emoji-two-code-units",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteFirstExport: {
    path: "/notes/the-first-export-after-the-window-opens",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteReplyAccount: {
    path: "/notes/one-inbox-separate-senders",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteFileReady: {
    path: "/notes/a-file-can-exist-before-it-is-ready",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteDomTimer: {
    path: "/notes/when-the-dom-timer-stops",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteFileFingerprint: {
    path: "/notes/same-text-different-fingerprint",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteClearFocus: {
    path: "/notes/after-the-clear-button-disappears",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  notePlanContext: {
    path: "/notes/the-data-behind-a-query-plan",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteZeroChecks: {
    path: "/notes/zero-errors-zero-checks",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteWikiSource: {
    path: "/notes/the-source-beside-the-summary",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteDistinctFrames: {
    path: "/notes/sixty-fps-thirty-distinct-frames",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteAverageSpike: {
    path: "/notes/the-spike-inside-the-average",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteErrorUrl: {
    path: "/notes/the-url-that-came-with-the-error",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteParasiteRain: {
    path: "/notes/parasite-after-the-rain",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteChangingTarget: {
    path: "/notes/the-second-row-is-not-the-same-document",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteHeightOrigin: {
    path: "/notes/where-the-thirty-metres-came-from",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteQuotationRule: {
    path: "/notes/who-recalculates-the-quotation",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteOldCommentTask: {
    path: "/notes/the-task-in-the-old-comment",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteQueryCharacters: {
    path: "/notes/keeping-the-query-together",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteFormAfterError: {
    path: "/notes/the-form-after-an-error",
    parent: "notes",
    nav: "notes",
    identity: {
      ko: "Notes",
      en: "Notes",
    },
  },
  noteOctoberDate: {
    path: "/notes/which-date-counts-as-october",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteSoftWrapCopy: {
    path: "/notes/copying-a-soft-wrapped-line",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteBookMentions: {
    path: "/notes/four-mentions-one-recommendation",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteMartianHarvest: {
    path: "/notes/the-potato-for-the-next-harvest",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteTvWayBack: {
    path: "/notes/leave-a-way-back-on-the-tv",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteBackwardBookmark: {
    path: "/notes/a-bookmark-can-move-backwards",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteSmoothMotion: {
    path: "/notes/smooth-motion-a-moment-behind",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteSocialNetworkRefresh: {
    path: "/notes/the-last-refresh-in-the-social-network",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteCloneContract: {
    path: "/notes/the-copied-date-came-back-as-text",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteSharedWindow: {
    path: "/notes/whose-computer-is-that-window-on",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteHighlightCondition: {
    path: "/notes/the-condition-outside-the-highlight",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  notePhotoSelection: {
    path: "/notes/finding-a-photo-and-hanging-it",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteJoinRevenue: {
    path: "/notes/revenue-grew-after-the-join",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteCopiedRandom: {
    path: "/notes/copying-numbers-not-yet-drawn",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteMovingChart: {
    path: "/notes/the-document-stayed-the-chart-moved-on",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteSixthClick: {
    path: "/notes/the-sixth-click-in-the-diagram",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteIntermediateOverflow: {
    path: "/notes/the-answer-fits-but-the-product-overflows",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteMathSupport: {
    path: "/notes/even-a-mathematics-company-needs-support",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteMoreCompute: {
    path: "/notes/what-would-more-compute-change",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  notePersistentFix: {
    path: "/notes/before-a-fix-becomes-a-rule",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteReferenceDate: {
    path: "/notes/the-reference-image-does-not-set-the-date",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  notePlacementHallway: {
    path: "/notes/the-placement-plan-has-no-hallway",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  notePueEnergy: {
    path: "/notes/pue-and-the-energy-bill",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteUnknownName: {
    path: "/notes/searching-before-knowing-the-name",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteApprovalVersion: {
    path: "/notes/approval-needs-a-version",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteGpuFreeTest: {
    path: "/notes/gpu-free-test-what-it-proves",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteLastPage: {
    path: "/notes/last-page-is-not-agreement",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteZeroShape: {
    path: "/notes/zero-shape-same-character",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  notePrivateMemory: {
    path: "/notes/shared-server-private-memory",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteSameFrame: {
    path: "/notes/same-frame-different-moment",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteMissingField: {
    path: "/notes/missing-field-is-not-deletion",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteConnectedState: {
    path: "/notes/connected-is-not-caught-up",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteSingleFileOwnership: {
    path: "/notes/single-file-database-ownership",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteWaitingRequests: {
    path: "/notes/idle-cpu-waiting-requests",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteReviewOrder: {
    path: "/notes/review-order-is-not-exemption",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteArrival: {
    path: "/notes/arrival-one-question",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteLookalike: {
    path: "/notes/unknown-or-lookalike",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteOnDeviceAi: {
    path: "/notes/on-device-ai-targets",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteWorkflows: {
    path: "/notes/ai-native-starts-with-work",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteEternalSunshine: {
    path: "/notes/eternal-sunshine-memory",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  noteEvaluation: {
    path: "/notes/evaluate-before-you-scale",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  notePlatform: {
    path: "/notes/platform-as-a-path",
    parent: "notes",
    nav: "notes",
    identity: { ko: "Notes", en: "Notes" },
  },
  about: { path: "/about", parent: null, nav: "about", identity: null },
  method: {
    path: "/method",
    parent: null,
    nav: "consulting",
    identity: { ko: "Consulting", en: "Consulting" },
  },
} as const satisfies Record<string, SitePageSpec>;

export type SitePageId = keyof typeof sitePages;

export const primaryNavigation = [
  { id: "home", page: "home", label: { ko: "홈", en: "Home" } },
  { id: "works", page: "works", label: { ko: "작품", en: "Works" } },
  {
    id: "consulting",
    page: "consulting",
    label: { ko: "컨설팅", en: "Consulting" },
  },
  { id: "notes", page: "notes", label: { ko: "Notes", en: "Notes" } },
  { id: "about", page: "about", label: { ko: "소개", en: "About" } },
] as const satisfies readonly {
  id: SiteNavItem;
  page: SitePageId;
  label: LocalizedLabel;
}[];

export const consultingPageBySlug = {
  "ai-native": "consultingAiNative",
  ax: "consultingAx",
  "platform-engineering": "consultingPlatformEngineering",
} as const satisfies Record<string, SitePageId>;

export type ConsultingSlug = keyof typeof consultingPageBySlug;

export function pagePath(page: SitePageId) {
  return sitePages[page].path;
}

export function consultingPath(slug: ConsultingSlug) {
  return pagePath(consultingPageBySlug[slug]);
}

export function localizedSitePath(locale: SiteLocale, path: string) {
  if (locale === "ko") return path;
  return path === "/" ? "/en/" : `/en${path}`;
}

export function staticHtmlRoutes() {
  return siteLocales.flatMap((locale) =>
    (Object.keys(sitePages) as SitePageId[]).map((page) => {
      const localized = localizedSitePath(locale, pagePath(page));
      return localized === "/"
        ? "index.html"
        : `${localized.replace(/^\//, "").replace(/\/$/, "")}/index.html`;
    }),
  );
}
