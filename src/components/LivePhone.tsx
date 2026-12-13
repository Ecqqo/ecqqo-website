import { useEffect, useRef, useState } from "react";
import { ChevronLeft, Pause, Play, RotateCcw, Mic } from "lucide-react";
import { useLocale } from "../i18n/locale";
import type { HeroMessage } from "../i18n/translations";
import { Ticks } from "./Icon";
import "./phone.css";

const frames = [
  { count: 1, delay: 1500 },
  { count: 2, delay: 1800 },
  { count: 2, delay: 1050, typing: true },
  { count: 3, delay: 4400 },
  { count: 4, delay: 1800 },
  { count: 4, delay: 950, typing: true },
  { count: 5, delay: 0 },
];

export function LivePhone() {
  const {
    t: { chat },
  } = useLocale();
  const screen = useRef<HTMLDivElement>(null);
  const thread = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [index, setIndex] = useState(paused ? 3 : 0);
  const [visible, setVisible] = useState(false);
  const frame = frames[index];
  const ended = index === frames.length - 1;
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.42 });
    observer.observe(screen.current!);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!visible || paused || ended) return;
    const timer = setTimeout(() => setIndex(index + 1), frame.delay);
    return () => clearTimeout(timer);
  }, [visible, paused, ended, index, frame]);
  useEffect(() => {
    const box = thread.current!;
    box.scrollTo({
      top: box.scrollHeight,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }, [index, chat]);
  const Control = ended ? RotateCcw : paused ? Play : Pause;
  const label = ended ? chat.replay : paused ? chat.play : chat.pause;
  return (
    <div className="device">
      <img src="/illustrations/phone.webp" width={1254} height={1254} fetchPriority="high" alt="" />
      <div className="screen" ref={screen} role="group" aria-label={chat.preview}>
        <StatusBar />
        <div className="chat-title">
          <ChevronLeft />
          <img src="/logos/ecqqo-mark.png" alt="" />
          <div>
            <strong>{chat.name}</strong>
            <span>{frame.typing ? chat.typing : chat.status}</span>
          </div>
          <button
            className="playback"
            aria-label={label}
            title={label}
            onClick={() => {
              if (ended) {
                setIndex(0);
                setPaused(false);
              } else setPaused(!paused);
            }}
          >
            <Control />
          </button>
        </div>
        <div className="thread" ref={thread}>
          {chat.messages.slice(0, frame.count).map((message, i) => (
            <Message key={i} message={message} />
          ))}
          {frame.typing && (
            <div className="b in dots" aria-hidden>
              <i />
              <i />
              <i />
            </div>
          )}
        </div>
        <div className="reply" aria-hidden="true">
          <span />
          <Mic />
        </div>
      </div>
    </div>
  );
}

function Message({ message }: { message: HeroMessage }) {
  const { lines, quote, from, time, footer } = message;
  return (
    <div className={from === "me" ? "b out" : "b in"}>
      {lines.join("\n")}
      {quote && (
        <blockquote>
          <b>{quote.name}</b>
          {quote.text}
        </blockquote>
      )}
      <span className="t">
        {time}
        {from === "me" && <Ticks />}
      </span>
      {footer && <b className="foot">{footer}</b>}
    </div>
  );
}

function StatusBar() {
  return (
    <div className="wa-status" dir="ltr">
      <span>9:41</span>
      <span className="wa-signal">
        <svg width="18" height="11" viewBox="0 0 18 11" fill="currentColor">
          <rect x="0" y="7" width="3" height="4" rx="1" />
          <rect x="5" y="5" width="3" height="6" rx="1" />
          <rect x="10" y="2.5" width="3" height="8.5" rx="1" />
          <rect x="15" y="0" width="3" height="11" rx="1" />
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12">
          <rect x=".5" y=".5" width="21" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".4" />
          <rect x="2" y="2" width="15" height="8" rx="2" fill="currentColor" />
          <path d="M23 4v4c.8-.3 1.3-1 1.3-2s-.5-1.7-1.3-2Z" fill="currentColor" opacity=".4" />
        </svg>
      </span>
    </div>
  );
}
