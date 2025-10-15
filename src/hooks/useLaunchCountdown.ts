import { useEffect, useMemo, useRef } from "react";
import { useCountdown } from "usehooks-ts";

const SEC_IN_MIN = 60;
const MIN_IN_HOUR = 60;
const HOUR_IN_DAY = 24;
const SEC_IN_HOUR = MIN_IN_HOUR * SEC_IN_MIN;
const SEC_IN_DAY = HOUR_IN_DAY * SEC_IN_HOUR;

function getNextDate(date: Date) {
  const week = Math.trunc(date.getDate() / 7);
  const day = 7 * (week + 1);

  return new Date(date.getFullYear(), date.getMonth(), day);
}

function getParts(count: number) {
  let left = count;
  const days = Math.trunc(left / SEC_IN_DAY);
  left -= days * SEC_IN_DAY;
  const hours = Math.trunc(left / SEC_IN_HOUR);
  left -= hours * SEC_IN_HOUR;
  const mins = Math.trunc(left / SEC_IN_MIN);
  left -= mins * SEC_IN_MIN;
  return {
    days,
    hours,
    mins,
    secs: left,
  };
}

export default function useLaunchCountdown() {
  const now = useRef(new Date());
  const [count, { startCountdown }] = useCountdown({
    countStart: Math.trunc(
      (getNextDate(now.current).getTime() - now.current.getTime()) / 1000
    ),
    intervalMs: 1000,
  });

  useEffect(() => {
    startCountdown();
  }, [startCountdown]);

  const data = useMemo(
    () => ({
      cur: getParts(count),
      next: getParts(count - 1),
    }),
    [count]
  );

  return {
    data,
  };
}
