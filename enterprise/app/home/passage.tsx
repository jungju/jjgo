"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { ArrowDown, Pause, Play, RotateCcw } from "lucide-react";
import { sections, type SiteLocale } from "../site-spec";
import { modelWords } from "../deliverables";
import { Plate } from "../plate";
import type { AssemblyView } from "../assembly";
import type { SectionView } from "./section-view";
import { homeCopy } from "./home-data";
import { AccentText } from "../accent-text";
import { VisitLetter } from "../visit-letter";

const labels = {
  ko: {
    play: "전체 공간 재생",
    pause: "일시 정지",
    replay: "처음부터 재생",
    seek: "장면 이동",
    film: "공간 둘러보기",
    top: "맨 위로",
    description:
      "금속 아치의 단면을 지나 로비로 들어가고, 티타늄 조형물의 구조를 따라 이동하는 가상의 3D 공간.",
    steps: [
      [
        "이질감 없는 혁신",
        "새로운 도구를 배우거나 업무 방식을 바꿀 필요 없이, 지금 쓰는 시스템에 AI를 더해 업무 효율을 높입니다.",
        "혁신",
        "업무 효율",
      ],
      [
        "비즈니스의 골든타임,\n완벽한 자산 보호",
        "인터넷과 분리된 사내망에 AI를 구축하고, 정보 접근과 보안 상태를 지속적으로 모니터링합니다.",
        "완벽한 자산 보호",
        "사내망",
      ],
    ],
  },
  en: {
    play: "Play the full tour",
    pause: "Pause",
    replay: "Replay",
    seek: "Seek in the tour",
    film: "Play tour",
    top: "Back to top",
    description:
      "A virtual flight through the structure of an archway and the individual blades of a titanium sculpture.",
    steps: [
      [
        "Seamless innovation",
        "We bring AI into the systems you already use to improve efficiency, without requiring you to learn new tools or change how you work.",
        "innovation",
        "the systems you already use",
      ],
      [
        "Business-critical moments,\ncomplete asset protection",
        "We deploy AI on your internal network, isolated from the internet, and continuously monitor information access and security.",
        "complete asset protection",
        "internal network",
      ],
    ],
  },
};
const clamp = (n: number) => Math.max(0, Math.min(1, n));
function smooth(start: number, end: number, value: number) {
  const t = clamp((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}
const last = 159;
const seconds = last / 24;
const small = "(max-width: 720px) and (orientation: portrait)";

export function Passage({
  locale,
  children,
  intro,
}: {
  locale: SiteLocale;
  children: ReactNode;
  intro: ReactNode;
}) {
  preload("/atrium/courtyard-small.webp", {
    as: "image",
    fetchPriority: "high",
    media: small,
  });
  preload("/atrium/courtyard.webp", {
    as: "image",
    fetchPriority: "high",
    media: "not all and (max-width: 720px) and (orientation: portrait)",
  });
  const text = labels[locale];
  const container = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  useEffect(() => {
    const root = container.current!;
    const video = root.querySelector("video")!;
    const canvas = root.querySelector("canvas")!;
    const benefits = root.querySelector<HTMLElement>("#outcomes")!;
    const stage = root.querySelector<HTMLElement>(".passage-stage")!;
    const plate = root.querySelector<HTMLElement>(".plate")!;
    const entrance = root.querySelector<HTMLElement>(".passage-visual")!;
    const surface = plate.querySelector("canvas")!;
    let identified = "";
    const still = plate.querySelector("img")!;
    let objects: AssemblyView | undefined;
    let requested = false;
    let fallbackIndex = -1;
    const hero = root.querySelector<HTMLElement>(".home-hero")!;
    const reach = root.querySelector<HTMLElement>(".entry-length")!;
    const range = root.querySelector("input")!;
    const play = root.querySelector<HTMLButtonElement>(
      ".passage-transport button",
    )!;
    const chapters = Array.from(
      root.querySelectorAll<HTMLElement>(".home-section"),
    );
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(pointer:fine)");
    const portrait = matchMedia(small);
    const stacked = matchMedia("(max-aspect-ratio:11/10)");
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    const events = new AbortController();
    const options = { signal: events.signal, passive: true };
    let model: SectionView | undefined;
    let drawnFrame = -1,
      lastOrbit = -1;
    let loading = false,
      failed = false,
      auto = false,
      smallVideo = false;
    let stops: number[] = [],
      limit = 0,
      top = 0;
    let raf = 0,
      previous = 0,
      lastFrame = -1;
    // currentTime is the requested seek position. Only the presented frame
    // tells us whether the film has actually reached the interior.
    let presentedTime = 0;
    let videoCallback = 0;
    function presented(_: number, metadata: VideoFrameCallbackMetadata) {
      presentedTime = metadata.mediaTime;
      schedule();
      videoCallback = video.requestVideoFrameCallback(presented);
    }
    let atEnd = false;
    let position = 0,
      target = 0;
    let x = 0,
      y = 0,
      mx = 0,
      my = 0;

    function schedule() {
      if (!raf) raf = requestAnimationFrame(frame);
    }
    function load() {
      if (!video.hasAttribute("src")) {
        smallVideo = portrait.matches;
        video.preload = "auto";
        video.src = smallVideo
          ? "/atrium/passage-small.mp4"
          : "/atrium/passage.mp4";
        video.load();
      }
      if (!loading) {
        loading = true;
        import("./section-view")
          .then(({ createView }) => createView(canvas, events.signal))
          .then((view) => {
            if (events.signal.aborted) {
              view.dispose();
              return;
            }
            model = view;
            // A cold load may finish partway through the camera sweep.
            if (limit && position > 0)
              canvas.animate([{ opacity: 0 }, { opacity: 1 }], {
                duration: 240,
                easing: "ease-out",
              });
            root.setAttribute("data-model", "");
            schedule();
          })
          .catch(() => {
            root.setAttribute("data-fallback", "");
            schedule();
          });
      }
    }
    function pause() {
      if (!auto) return;
      auto = false;
      setPlaying(false);
      target = position;
      video.pause();
    }
    function jump(t: number) {
      window.scrollTo({ top: top + t, behavior: "instant" });
    }
    function scroll() {
      if (!limit || auto) return;
      target = clamp((window.scrollY - top) / limit) * limit;
      // Section offsets are fractional; scroll positions may round to a CSS pixel.
      if (target < 1) target = 0;
      if (limit - target < 1) target = limit;
      if (target > 0) load();
      if (Math.abs(target - position) > 0.01) schedule();
    }
    function measure() {
      drawnFrame = -1;
      const enabled =
        !failed &&
        !reduced.matches &&
        !connection?.saveData &&
        !!video.canPlayType("video/mp4");
      root.toggleAttribute("data-motion", enabled);
      top = root.getBoundingClientRect().top + window.scrollY;
      limit = enabled ? Math.max(0, root.offsetHeight - stage.offsetHeight) : 0;
      stops = [
        reach.offsetHeight - stage.offsetHeight,
        ...chapters.map(
          (chapter) =>
            chapter.getBoundingClientRect().top + window.scrollY - top,
        ),
      ];
      if (!enabled) {
        pause();
        cancelAnimationFrame(raf);
        raf = 0;
        position = target = 0;
        root.removeAttribute("data-film");
        root.removeAttribute("data-underway");
        root.removeAttribute("data-reading");
        root.removeAttribute("data-chapters");
        hero.inert = false;
        root.removeAttribute("style");
        canvas.style.display = "none";
        plate.style.display = "none";
        entrance.style.opacity = "1";
      } else {
        scroll();
        schedule();
      }
    }
    // The live camera follows the physical position of the text sections, including
    // when the user zooms the page or a translation needs more lines.
    function travel(t: number) {
      if (t <= stops[0]) return 0;
      for (let i = 1; i < stops.length; i++) {
        if (t < stops[i])
          return i - 1 + clamp((t - stops[i - 1]) / (stops[i] - stops[i - 1]));
      }
      return sections.length;
    }
    function frame(now: number) {
      raf = 0;
      if (!limit) return;
      const dt = previous ? Math.min(58, now - previous) : 16;
      previous = now;
      const blend = 1 - Math.exp(-dt / 92);
      const boundary = stops[0];
      if (auto) {
        if (position < boundary && !video.ended) {
          if (video.readyState >= 2)
            position = clamp(video.currentTime / seconds) * boundary;
        } else {
          if (!video.paused) video.pause();
          position = Math.min(
            limit,
            Math.max(position, boundary) + (dt * stage.offsetHeight) / 4200,
          );
          if (position === limit) pause();
        }
        target = position;
        jump(position);
      } else {
        position += (target - position) * blend;
        if (Math.abs(target - position) < 0.42) position = target;
      }
      mx += (x - mx) * blend;
      my += (y - my) * blend;
      const t = clamp(position / boundary);
      // The value comparison is normal document flow. Keep the first model
      // outside it until the next chapter actually enters the viewport.
      const u =
        position < stops[1]
          ? clamp(1 - (stops[1] - position) / stage.offsetHeight)
          : travel(position);
      const index = Math.round(t * last);
      // Seeking can immediately drop readyState to HAVE_METADATA. Check the
      // decoded frame first and keep it visible while the next seek completes.
      root.toggleAttribute(
        "data-film",
        index > (model ? 35 : 0) &&
          (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA ||
            root.hasAttribute("data-film")),
      );
      if (
        !auto &&
        video.readyState >= 1 &&
        !video.seeking &&
        lastFrame !== index
      ) {
        lastFrame = index;
        video.currentTime = index / 24;
      }
      // Keep the shade continuous while the two captions trade places.
      const fade = 1 - smooth(0, 0.14, t);
      root.style.setProperty(
        "--shade",
        String(smooth(0.035, 0.2, t) * (1 - smooth(0.87, 1, t))),
      );
      const lobby = smooth(0.44, 0.55, t);
      // The still is frame 108 (4.5 s). Dissolve back into the moving
      // interior only after the decoder has presented that part of the shot.
      const interiorFilm = smooth(4.5, 4.85, presentedTime);
      const film = model ? smooth(0.22, 0.36, t) : smooth(0, 0.09, t);
      root.style.setProperty("--lobby", String(lobby));
      root.style.setProperty("--film-mix", String(film * (1 - lobby * (1 - interiorFilm))));
      root.toggleAttribute("data-underway", t > 0.01 || auto);
      hero.inert = fade < 0.08;
      root.style.setProperty("--intro", String(fade));
      root.style.setProperty(
        "--search",
        String(smooth(0.115, 0.215, t) * (1 - smooth(0.435, 0.55, t))),
      );
      root.style.setProperty(
        "--answer",
        String(smooth(0.55, 0.665, t) * (1 - smooth(0.85, 0.97, t))),
      );
      root.style.setProperty("--progress", (position / limit) * 100 + "%");
      root.style.setProperty("--pan-x", -mx * 15 + "px");
      root.style.setProperty("--pan-y", -my * 10 + "px");
      range.value = String(Math.round((position / limit) * 1000));
      if (atEnd !== position >= limit - 1) {
        atEnd = position >= limit - 1;
        setEnded(atEnd);
      }
      // A moving cut exposes the measured ribs and wall panels. Use the decoded
      // film frame for registration while scrubbing in either direction.
      const cut = smooth(0.005, 0.17, t) * (1 - smooth(0.4, 0.655, t));
      const metal = smooth(0.84, 1, t);
      const amount = Math.max(cut, metal);
      if (!requested && u > 0.01) {
        requested = true;
        import("../assembly")
          .then((m) => m.assemblyView(surface, events.signal))
          .then((v) => {
            if (events.signal.aborted) {
              v.dispose();
              return;
            }
            objects = v;
            plate.setAttribute("data-live", "");
            schedule();
          })
          .catch(() => {
            plate.removeAttribute("data-live");
            schedule();
          });
      }
      root.toggleAttribute(
        "data-reading",
        target > boundary + stage.offsetHeight * 0.045 &&
          target < stops[1] - stage.offsetHeight * 0.86,
      );
      root.toggleAttribute(
        "data-chapters",
        target >= stops[1] - stage.offsetHeight * 0.9,
      );
      const landing = clamp((position - boundary) / stage.offsetHeight);
      const orbit = 0.415 * landing * (2 - landing) + u * 0.54;
      const visible = !!model && amount > 0 && u < 0.68;
      canvas.style.display = visible ? "block" : "none";
      if (visible) {
        // A wide, soft sweep prevents a bright edge between the render and CAD.
        const edge = (1 - amount) * 166 - 64;
        canvas.style.maskImage =
          amount < 1
            ? `linear-gradient(102deg, transparent ${edge}%,black ${edge + 62}%)`
            : "none";
        const sample = Math.max(
          0,
          Math.round(index - 16 * clamp((36 - index) / 20)),
        );
        // The film runs at 24 fps. Retain the last submitted projection
        // between frames while the camera and pointer are stationary.
        if (
          drawnFrame !== sample ||
          lastOrbit !== orbit ||
          Math.abs(mx - x) + Math.abs(my - y) > 0.001
        ) {
          model!.draw(sample, orbit, mx, my, stacked.matches, smallVideo);
          lastOrbit = orbit;
          drawnFrame = sample;
        }
      } else drawnFrame = -1;
      // The lobby installation recedes as the first sculpture unfolds.
      // At the midpoint between chapters, its individual parts expand into
      // a technical drawing and the next section's drawing closes in.
      entrance.style.opacity = String(1 - smooth(0.18, 0.68, u));
      plate.style.display = u > 0.285 ? "block" : "none";
      if (u > 0.285) {
        const chapter = Math.max(1, Math.min(sections.length, Math.round(u)));
        const d = u - chapter;
        const between = Math.abs(d);
        const phase = clamp((between - 0.06) / 0.35);
        const reveal = smooth(0.285, 0.64, u);
        const cad = clamp((phase - 0.08) * 1.55);
        const compact = stacked.matches;
        const from = Math.max(1, Math.floor(u));
        const to = Math.min(from + 1, sections.length);
        const sweep = smooth(0.32, 0.68, u - from);
        const axis = (index: number) => (index % 2 === 0 ? -1 : 1);
        const shift = (1 - sweep) * axis(from) + sweep * axis(to);
        const objectKey = sections[chapter - 1];
        plate.style.left = compact ? "50%" : 50 + shift * 26.45 + "%";
        plate.style.setProperty(
          "--word-offset",
          compact ? "0px" : -shift * 26.45 + "vw",
        );
        // The CAD model stays above the mobile heading. Only its lettering expands behind the copy.
        plate.style.top = compact
          ? stops[chapter] - target + stage.offsetHeight * 0.18 + "px"
          : "";
        plate.style.opacity = String(
          reveal * (compact ? 1 - smooth(0.3, 0.5, between) : 1),
        );
        const formation = clamp((0.305 - between) / 0.207);
        plate.style.setProperty("--draft", String(cad * (1 - formation)));
        plate.style.setProperty(
          "--formed",
          String(objects ? clamp((formation - 0.72) / 0.28) : 0),
        );
        if (identified !== objectKey) {
          identified = objectKey;
          plate.dataset.subject = objectKey;
          plate.dataset.word = modelWords[objectKey];
        }
        if (objects) {
          const pose = (k: number) => ({
            section: sections[k - 1],
            formation,
            word: modelWords[sections[k - 1]],
            open: Math.min(1, Math.abs(u - k) * 0.09 + phase * 0.68),
            turn: mx * 0.42 + (u - k) * 1.17,
            tilt: my * 0.24 + 0.12 * Math.sin((u - k) * 5),
            bank: (k - u) * 0.24,
            cad,
            zoom: 1 - phase * 0.146,
          });
          if (sweep < 1) objects.draw(pose(from), sweep, 1);
          if (sweep > 0) objects.draw(pose(to), 0, sweep);
        } else if (fallbackIndex !== chapter) {
          still.src = "/objects/" + objectKey + ".webp";
          fallbackIndex = chapter;
        }
      }
      if (
        auto ||
        target !== position ||
        Math.abs(mx - x) + Math.abs(my - y) > 0.002
      )
        schedule();
    }
    function togglePlayback() {
      if (auto) {
        pause();
        return;
      }
      load();
      if (position >= limit - 1) {
        video.currentTime = 0;
        position = target = 0;
        jump(0);
      }
      lastFrame = -1;
      auto = true;
      setPlaying(true);
      if (position < stops[0]) {
        video.playbackRate = 0.73;
        video.play().catch((error: DOMException) => {
          if (error.name !== "AbortError") pause();
        });
      }
      schedule();
    }
    function scrub() {
      pause();
      load();
      position = target = (Number(range.value) / 1000) * limit;
      jump(position);
      schedule();
    }
    function pointer(event: PointerEvent) {
      if (!limit || !fine.matches || event.pointerType === "touch") return;
      x = event.clientX / innerWidth - 0.5;
      y = event.clientY / innerHeight - 0.5;
      schedule();
    }
    function interrupt(event: KeyboardEvent) {
      if (
        [
          "PageUp",
          "PageDown",
          "Home",
          "End",
          "ArrowDown",
          "ArrowUp",
          "Escape",
          "Tab",
        ].includes(event.key)
      )
        pause();
    }
    window.addEventListener("scroll", scroll, options);
    window.addEventListener("wheel", pause, options);
    window.addEventListener("touchmove", pause, options);
    window.addEventListener("keydown", interrupt, options);
    window.addEventListener("resize", measure, options);
    document.addEventListener(
      "visibilitychange",
      () => {
        if (document.hidden) pause();
      },
      options,
    );
    reduced.addEventListener("change", measure, options);
    root.addEventListener(
      "click",
      (e) => {
        if ((e.target as Element).closest("a")) pause();
      },
      options,
    );
    root.addEventListener("pointermove", pointer, options);
    if ("requestVideoFrameCallback" in HTMLVideoElement.prototype) {
      videoCallback = video.requestVideoFrameCallback(presented);
    } else {
      const decoded = () => {
        if (!video.seeking && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
          presentedTime = video.currentTime;
          schedule();
        }
      };
      video.addEventListener("seeked", decoded, options);
      video.addEventListener("timeupdate", decoded, options);
    }
    for (const event of ["loadedmetadata", "loadeddata", "seeked"])
      video.addEventListener(event, schedule, options);
    video.addEventListener(
      "error",
      () => {
        failed = true;
        measure();
      },
      options,
    );
    canvas.addEventListener(
      "webglcontextlost",
      () => {
        model = undefined;
        canvas.style.display = "none";
        root.setAttribute("data-fallback", "");
      },
      options,
    );
    range.addEventListener("input", scrub, options);
    play.addEventListener("click", togglePlayback, options);
    const sizing = new ResizeObserver(measure);
    sizing.observe(root);
    sizing.observe(benefits);
    if (root.parentElement) sizing.observe(root.parentElement);
    measure();
    // A bookmarked chapter may have been positioned against the shorter
    // no-motion layout before the client measured the entrance.
    const anchor = [benefits, ...chapters].find(
      (el) => location.hash === "#" + el.id,
    );
    if (anchor && limit) {
      anchor.scrollIntoView({ behavior: "instant" });
      scroll();
      position = target;
      // Font substitution can move a restored mobile link by several pixels.
      // Only correct a small drift at the anchor, never a subsequent scroll.
      const restoreAnchor = () => {
        void document.fonts.ready.then(() => {
          requestAnimationFrame(() => {
            if (
              events.signal.aborted ||
              !limit ||
              auto ||
              location.hash !== "#" + anchor.id
            )
              return;
            const drift = Math.abs(anchor.getBoundingClientRect().top);
            if (drift > 1 && drift < 24)
              anchor.scrollIntoView({ behavior: "instant" });
          });
        });
      };
      if (document.readyState === "complete") restoreAnchor();
      else
        window.addEventListener("load", restoreAnchor, {
          ...options,
          once: true,
        });
    }
    return () => {
      if (videoCallback) video.cancelVideoFrameCallback(videoCallback);
      sizing.disconnect();
      events.abort();
      video.pause();
      model?.dispose();
      objects?.dispose();
      cancelAnimationFrame(raf);
    };
  }, []);

  const playLabel = playing ? text.pause : ended ? text.replay : text.play;
  return (
    <div ref={container} className="passage" id="tour">
      <section className="passage-stage" aria-label={text.description}>
        <div className="passage-visual">
          <picture>
            <source media={small} srcSet="/atrium/courtyard-small.webp" />
            <img
              className="courtyard-still"
              src="/atrium/courtyard.webp"
              fetchPriority="high"
              alt=""
              width="1586"
              height="992"
            />
          </picture>
          <picture>
            <source media={small} srcSet="/atrium/lobby-small.webp" />
            <img className="lobby-still" src="/atrium/lobby.webp" alt="" />
          </picture>
          <video aria-hidden="true" muted playsInline preload="none" />
          <canvas aria-hidden="true" />
        </div>
        <Plate />
        {intro}
        {text.steps.map(([title, body, titleAccent, bodyAccent]) => (
          <div key={title} className="passage-caption">
            <p className="caption-title">
              <AccentText text={title} accent={titleAccent} />
            </p>
            <p>
              <AccentText text={body} accent={bodyAccent} body />
            </p>
          </div>
        ))}
      </section>
      <div className="passage-dock" data-playing={playing || undefined}>
        <div className="passage-foot">
          <div className="passage-transport">
            <button type="button" aria-label={playLabel} title={playLabel}>
              {playing ? (
                <Pause size={16} fill="currentColor" />
              ) : ended ? (
                <RotateCcw size={18} />
              ) : (
                <Play size={15} fill="currentColor" />
              )}
              <span className="play-name">{text.film}</span>
            </button>

            <input
              type="range"
              aria-label={text.seek}
              min="0"
              max="1000"
              defaultValue="0"
            />
          </div>
          <VisitLetter locale={locale} page="home" />
          <a className="passage-scroll" href="#main-content">
            {text.top}{" "}
            <ArrowDown
              size={18}
              style={{ transform: "rotate(180deg)" }}
              aria-hidden
            />
          </a>
          <a href="#outcomes" className="home-outcomes-link">
            {homeCopy[locale].heroAction}
            <ArrowDown aria-hidden="true" size={17} />
          </a>
        </div>
      </div>
      <div className="entry-length" aria-hidden="true" />
      {children}
    </div>
  );
}
