"use client";

import { useEffect, useState } from "react";

// End of May 28, 2027 in America/New_York (EDT, UTC-4).
const DEADLINE_MS = Date.parse("2027-05-29T03:59:59Z");

type Remaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
};

function remainingFrom(now: number): Remaining {
  const delta = Math.max(0, DEADLINE_MS - now);
  const totalSeconds = Math.floor(delta / 1000);
  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
    expired: delta === 0,
  };
}

export function Countdown() {
  const [remaining, setRemaining] = useState<Remaining | null>(null);

  useEffect(() => {
    const tick = () => setRemaining(remainingFrom(Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const days = remaining?.days ?? "—";
  const hours = remaining ? String(remaining.hours).padStart(2, "0") : "—";
  const minutes = remaining ? String(remaining.minutes).padStart(2, "0") : "—";
  const seconds = remaining ? String(remaining.seconds).padStart(2, "0") : "—";

  return (
    <div className="countdown" aria-live="polite">
      <p className="countdown-kicker">14 CFR §5.9 deadline</p>
      <p className="countdown-date">May 28, 2027</p>
      {remaining?.expired ? (
        <p className="countdown-expired">The declaration date has passed. Contact us by email for current status.</p>
      ) : (
        <div className="countdown-grid">
          <div>
            <strong>{days}</strong>
            <span>Days</span>
          </div>
          <div>
            <strong>{hours}</strong>
            <span>Hours</span>
          </div>
          <div>
            <strong>{minutes}</strong>
            <span>Min</span>
          </div>
          <div>
            <strong>{seconds}</strong>
            <span>Sec</span>
          </div>
        </div>
      )}
      <p className="countdown-note">
        Part 135 certificate holders authorized before May 28, 2024 must implement a Part 5 SMS and submit a Declaration of Compliance no later than this date.
      </p>
    </div>
  );
}
