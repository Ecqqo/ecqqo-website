import {
  BellOff,
  ChartNoAxesColumn,
  CircleDashed,
  EllipsisVertical,
  FileText,
  Images,
  MessageCircle,
  MessageSquarePlus,
  Mic,
  Phone,
  PhoneMissed,
  Pin,
  Play,
  Plus,
  Search,
  Settings,
  Users,
  Video,
} from "lucide-react";
import { useLocale } from "../i18n/locale";
import { contacts, messageTimes, Photo } from "./Contacts";

export function WhatsAppChats() {
  const {
    t: {
      alerts,
      chat,
      showcase: { wa },
    },
  } = useLocale();
  const [omar, legal, sarah, karim, office] = alerts.messages.map(({ name, text }, i) => ({
    name,
    text: text.join(""),
    id: contacts[i],
    time: messageTimes[i],
  }));
  const rows = [
    { id: "family", name: wa.family, text: wa.typing, time: "9:17", count: 32, pinned: true },
    { id: "board", name: wa.launch, text: wa.preview, time: "9:16", count: 86, mention: true },
    { id: "tower", name: wa.residents, text: wa.photos, time: "9:14", count: 147, icon: Images, muted: true },
    { ...omar, count: 1 },
    {
      id: "school",
      name: wa.school,
      text: (
        <>
          {wa.voice} <Mic /> <bdi dir="ltr">1:46</bdi>
        </>
      ),
      time: "9:11",
      count: 58,
      muted: true,
    },
    { ...legal, count: 2 },
    {
      id: "football",
      name: wa.football,
      text: wa.voting,
      time: "9:09",
      count: 23,
      icon: ChartNoAxesColumn,
      mention: true,
    },
    { ...sarah, count: 4 },
    { ...karim, text: wa.missed, icon: PhoneMissed, count: 3 },
    { ...office, count: 2 },
    { id: "gym", name: wa.gym, text: wa.gymNote, time: "8:53", count: 18, muted: true },
    { id: "keys", name: wa.driver, text: wa.driverNote, time: "8:47", count: 3 },
  ];
  return (
    <div className="inbox" role="img" aria-label={wa.description}>
      <div className="rail">
        <span>
          <MessageCircle fill="currentColor" />
          <i>47</i>
        </span>
        <span>
          <Phone />
          <i>5</i>
        </span>
        <CircleDashed />
        <Users />
        <Settings />
        <Photo id="mark" />
      </div>
      <div className="chat-list">
        <div className="wa-title">
          <b dir="ltr">WhatsApp</b>
          <MessageSquarePlus />
          <EllipsisVertical />
        </div>
        <div className="search-box">
          <Search />
          {wa.search}
        </div>
        <div className="filters">
          {wa.filters.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
        <div className="chat-stream">
          {rows.map(({ id, name, time, text, count, icon: Icon, mention, pinned, muted }) => (
            <div key={id} className={id === "board" ? "chat-row current" : "chat-row"}>
              <Photo id={id} />
              <b>{name}</b>
              <time dir="ltr">{time}</time>
              <p className={id === "family" ? "typing-contact" : Icon === PhoneMissed ? "missed" : undefined}>
                {Icon && <Icon />} {text}
              </p>
              <span>
                {mention && <strong>@</strong>}
                {muted && <BellOff />}
                {pinned && <Pin fill="currentColor" />}
                <i>{count}</i>
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="open-chat wallpaper">
        <div className="contact-bar">
          <Photo id="board" />
          <div>
            <b>{wa.launch}</b>
            <small>{wa.members}</small>
          </div>
          <Video />
          <Search />
          <EllipsisVertical />
        </div>
        <span className="wa-day">{chat.today}</span>
        <span className="unread-line">{wa.unread}</span>
        <div className="b in">
          <Photo id="mum" />
          <b>{wa.maya}</b>
          <div className="attachment">
            <FileText />
            <div>
              <b>{wa.file}</b>
              <small>{wa.pages}</small>
            </div>
          </div>
          {wa.question}
          <span className="t">9:13</span>
        </div>
        <div className="b in">
          <Photo id="falcon" />
          <b>{wa.ali}</b>
          {wa.reply}
          <span className="t">9:14</span>
        </div>
        <div className="b in">
          <Photo id="school" />
          <b>{wa.nora}</b>
          <div className="recording">
            <Play fill="currentColor" />
            <svg
              viewBox="0 0 150 26"
              aria-hidden="true"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {[
                3, 7, 5, 13, 19, 11, 8, 3, 5, 7, 17, 11, 5, 4, 9, 20, 23, 17, 8, 14, 18, 6, 8, 3, 12, 17, 22, 16,
                12, 6, 5, 10, 16, 12, 7, 3, 7,
              ].map((height, i) => (
                <path key={i} d={`M${i * 4 + 2} ${13 - height / 2}v${height}`} />
              ))}
            </svg>
            <small dir="ltr">0:42</small>
          </div>
          <span className="t">9:15</span>
        </div>
        <div className="b in">
          <Photo id="mum" />
          <b>{wa.maya}</b>
          <em>{wa.mention}</em> {wa.followUp}
          <span className="t">9:16</span>
        </div>
        <div className="compose">
          <Plus />
          {wa.compose}
          <Mic />
        </div>
      </div>
    </div>
  );
}
