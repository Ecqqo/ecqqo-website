import {
  Activity,
  AlarmClock,
  Bell,
  CalendarDays,
  PanelsTopLeft,
  Check,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  Flag,
  ListChecks,
  Plus,
  Repeat2,
  Settings,
} from "lucide-react";
import { useLocale } from "../i18n/locale";
import { contacts, messageTimes, Photo } from "./Contacts";

const icons = [CalendarDays, Activity, Repeat2, Bell, AlarmClock, CircleCheck];
export function Today() {
  const {
    t: {
      brandName,
      alerts,
      showcase: { today: d },
    },
  } = useLocale();
  return (
    <div className="dashboard" role="img" aria-label={d.description}>
      <div className="workspace">
        <div className="identity">
          <PanelsTopLeft />
          {d.name}
          <ChevronDown />
        </div>
        {icons.map((Icon, i) => (
          <div key={i}>
            <Icon />
            {d.nav[i]}
            {i === 3 && <strong>{d.requests.length}</strong>}
          </div>
        ))}
        <div className="saved">
          {d.timeSaved}
          <b>{d.saved}</b>
          <div>
            {[32, 56, 45, 65, 34, 15, 27, 58, 76, 52, 82, 64, 92, 100].map((height, i) => (
              <i key={i} style={{ height: height + "%" }} />
            ))}
          </div>
          <small>{d.period}</small>
        </div>
        <div>
          <Settings />
          {d.settings}
        </div>
      </div>
      <div className="updates">
        <b>{d.latest}</b>
        <div className="briefing">
          <img src="/illustrations/briefing.webp" loading="lazy" alt="" />
          <b>{d.briefing}</b>
          <small>{d.delivered}</small>
          <p>{d.summary}</p>
          <strong>
            {d.allRoutines}
            <ChevronRight />
          </strong>
        </div>
        <b>{d.reminders}</b>
        {d.upcoming.map(({ text, time }) => (
          <div className="reminder" key={text}>
            {text}
            <small>{time}</small>
          </div>
        ))}
      </div>
      <div className="overview">
        <div className="app-bar">
          <img alt="" src="/logos/ecqqo-mark.png" />
          <b>{brandName}</b>
          <Bell />
          <Photo id="mark" />
        </div>
        <div className="welcome">
          <img src="/illustrations/sunrise.webp" loading="lazy" alt="" />
          <span>{d.date}</span>
          <strong>{d.greeting}</strong>
        </div>
        <div className="sheet">
          <div className="sheet-title">
            <Flag fill="currentColor" />
            {d.pinned}
            <small>{d.requests.length}</small>
          </div>
          {d.requests.map((request, i) => (
            <div className="request" key={request}>
              <Photo id={contacts[i]} />
              <div>
                <b>{alerts.messages[i].name}</b>
                <p>{request}</p>
              </div>
              <time dir="ltr">{messageTimes[i]}</time>
            </div>
          ))}
        </div>
        <div className="sheet">
          <div className="sheet-title">
            <ListChecks />
            {d.tasks}
            <small dir="ltr">1 / 3</small>
            <Plus />
          </div>
          {d.items.map((task, i) => (
            <div className="task" key={task}>
              <i>{i === 2 && <Check />}</i>
              <span>{task}</span>
              <small>{[d.you, d.assistant, d.assistant][i]}</small>
              <strong>{[d.due, d.progress, d.done][i]}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
