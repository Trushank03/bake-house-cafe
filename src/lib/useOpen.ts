import { useEffect, useState } from "react";

function istNow() {
  return new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
}

/** Bake House is open 8:00 AM – 1:00 AM every day (Mumbai time). */
export function useOpenStatus() {
  const [now, setNow] = useState(istNow);
  useEffect(() => {
    const t = setInterval(() => setNow(istNow()), 30000);
    return () => clearInterval(t);
  }, []);
  const mins = now.getHours() * 60 + now.getMinutes();
  const open = mins >= 8 * 60 || mins < 60;
  const label = open ? (mins < 60 ? "Open now · last orders soon, closing 1 AM" : "Open now · until 1 AM") : "Closed · opens at 8 AM";
  // JS: Sunday=0 → our table starts Monday
  let dayIdx = (now.getDay() + 6) % 7;
  if (mins < 60) dayIdx = (dayIdx + 6) % 7; // after midnight still belongs to previous service day
  return { open, label, dayIdx, now };
}
