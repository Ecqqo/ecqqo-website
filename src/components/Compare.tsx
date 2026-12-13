import { useState, type CSSProperties } from "react";
import { MoveHorizontal } from "lucide-react";
import { useLocale } from "../i18n/locale";
import { Today } from "./Today";
import { WhatsAppChats } from "./WhatsAppChats";

export function Compare() {
  const {
    t: { showcase, brandName },
  } = useLocale();
  const [split, setSplit] = useState(41);
  const [after, setAfter] = useState(true);
  return (
    <div className="compare">
      <div className="segments" role="group" aria-label={showcase.title}>
        <button aria-pressed={!after} onClick={() => setAfter(false)}>
          {showcase.before}
        </button>
        <button aria-pressed={after} onClick={() => setAfter(true)}>
          {showcase.after}
        </button>
      </div>
      <div className={`ba ${after ? "show-after" : ""}`} style={{ "--split": split + "%" } as CSSProperties}>
        <WhatsAppChats />
        <Today />
        <span className="ba-line">
          <MoveHorizontal />
        </span>
        <input
          type="range"
          min="0"
          max="100"
          value={split}
          aria-label={showcase.compare}
          aria-valuetext={`WhatsApp ${split}%, ${brandName} ${100 - split}%`}
          onChange={(e) => setSplit(Number(e.target.value))}
        />
      </div>
    </div>
  );
}
