import { useEffect, useState } from "react";
import { getSiteContent } from "../lib/siteContent";

export default function AnnouncementBar() {
  const [text, setText] = useState(() => getSiteContent().announcement);
  useEffect(() => {
    const sync = () => setText(getSiteContent().announcement);
    window.addEventListener("site-content-change", sync);
    return () => window.removeEventListener("site-content-change", sync);
  }, []);
  if (!text) return null;
  return (
    <div className="announcement">
      <div className="announcement-inner">
        <span>{text}</span>
      </div>
    </div>
  );
}
