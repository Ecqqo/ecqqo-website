import { useState } from "react";
import { ArrowRight, Check, Clock3, Mic } from "lucide-react";
import { Mark } from "./Marks";
import { useLocale } from "../i18n/locale";
import { Ticks } from "./Icon";
import { messageTimes } from "./Contacts";

const modes = ["watch", "work"] as const;
type Selection = [(typeof modes)[number], number];
const wave = [6, 10, 16, 8, 20, 12, 18, 7, 14, 22, 10, 16, 6, 12, 18, 9, 14, 8, 11, 6, 9, 5];

function AlertsCard() {
  const {
    t: { alerts },
  } = useLocale();
  const [level, setLevel] = useState(2);
  return (
    <div className="priorities">
      <div className="sensitivity">
        <b id="sensitivity">{alerts.sensitivity}</b>
        <div className="segments" role="group" aria-labelledby="sensitivity">
          {alerts.levels.map((label, i) => (
            <button key={label} aria-pressed={level === i} onClick={() => setLevel(i)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <ul>
        {alerts.messages.map(({ name, text: [start, phrase, end] }, i) => {
          const flagged = level === alerts.levels.length - 1 || i < level;
          return (
            <li key={name} className={flagged ? "flagged" : undefined}>
              <i aria-hidden="true">
                {flagged && (
                  <svg
                    viewBox="0 0 38 40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  >
                    <path d="M11 37 10 8Q15 3 23 7T36 6L33 22Q29 25 21 21T11 22" fill="var(--stroke)" />
                    <path d="m11 37-1-29m3 1 .2 8M7 4 5 1m.5 8-4-1m4.5 6-3 2" />
                    <path d="m25 18 5-5m-2 6 3-3" strokeWidth="1.2" />
                  </svg>
                )}
              </i>
              <b>{name}</b>
              {flagged && (
                <span>
                  <Ticks />
                  {alerts.flagged}
                </span>
              )}
              <time dir="ltr">{messageTimes[i]}</time>
              <p>
                {start}
                {flagged ? <mark>{phrase}</mark> : phrase}
                {end}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Conversation({ selection: [mode, index] }: { selection: Selection }) {
  const {
    t: {
      chat,
      modes: m,
      showcase: { today },
    },
  } = useLocale();
  const item = mode === "work" ? [m.calendar, m.email, m.reminder, { ...m.voice, request: null }][index] : null;
  const briefing = mode === "watch" && index === 1;
  const email = index === 1;
  const reminder = index === 2;
  return (
    <div className="conversation">
      <div className="sample-header">
        <img src="/logos/ecqqo-mark.png" alt="" />
        <div>
          <b>{chat.name}</b>
          <small>{chat.status}</small>
        </div>
      </div>
      <div className="messages wallpaper">
        <span className="wa-day">{chat.today}</span>
        {!briefing && (
          <div className="b out">
            {!item
              ? m.day
              : (item.request ?? (
                  <details className="voice">
                    <summary className="vn">
                      <Mic />
                      <i>
                        {wave.map((height, i) => (
                          <b key={i} style={{ height }} />
                        ))}
                      </i>
                      <small dir="ltr">0:06</small>
                      <span>{chat.read}</span>
                    </summary>
                    <p>{chat.transcript}</p>
                  </details>
                ))}
            <span className="t">
              9:30 <Ticks />
            </span>
          </div>
        )}
        <div className={briefing ? "b in daily" : "b in"}>
          {item ? (
            <>
              {item.answer}
              <div className="attachment">
                {reminder ? (
                  <Clock3 />
                ) : (
                  <img alt="" src={email ? "/icons/gmail.jpg" : "/icons/google-calendar.jpg"} />
                )}
                <div>
                  <b>{item.subject}</b>
                  <small>{item.detail}</small>
                </div>
              </div>
              <span className="confirmation">
                <Check />
                {email ? m.sent : reminder ? m.scheduled : m.updated}
              </span>
            </>
          ) : briefing ? (
            <>
              {today.summary}
              <article className="report">
                <div className="report-head">
                  <img src="/logos/ecqqo-mark.png" alt="" />
                  <b>{today.briefing}</b>
                  <span>PDF</span>
                </div>
                <small>{today.date}</small>
                <dl>
                  {m.report.map(({ label, text }) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{text}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </>
          ) : (
            <ol>
              {m.list.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
          )}
          <span className="t">{briefing ? "8:00" : "9:31"}</span>
        </div>
      </div>
    </div>
  );
}

export function Features() {
  const { t } = useLocale();
  const [[mode, index], select] = useState<Selection>(["watch", 0]);
  const feature = t.modes[mode].features[index];
  return (
    <div className="feat">
      <div className="side">
        {modes.map((group) => (
          <div key={group}>
            <h3>{t.modes[group].tab}</h3>
            {t.modes[group].features.map(({ name }, i) => {
              return (
                <button
                  key={name}
                  aria-pressed={mode === group && i === index}
                  aria-controls="example"
                  onClick={() => select([group, i])}
                >
                  <Mark group={group} index={i} />
                  {name}
                  <ArrowRight />
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="pane" key={feature.name} id="example" aria-live="polite">
        <p>{feature.text}</p>
        {mode === "watch" && index === 0 ? <AlertsCard /> : <Conversation selection={[mode, index]} />}
      </div>
    </div>
  );
}
