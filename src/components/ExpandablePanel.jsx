import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function ExpandablePanel({
  title,
  meta,
  children,
  defaultOpen = false,
  className = "",
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className={`expandable ${open ? "is-open" : ""} ${className}`}>
      <button className="expandable__trigger" type="button" onClick={() => setOpen((value) => !value)}>
        <span>{title}</span>
        {meta && <strong>{meta}</strong>}
        <ChevronDown size={18} />
      </button>
      <div className="expandable__body">
        <div className="expandable__inner">{children}</div>
      </div>
    </section>
  );
}
