import { animate } from "motion";
import { useEffect, useRef, useState } from "react";

export type CalendarProps = {
  cur: number;
  next: number;
};

export function Calendar({ cur, next }: CalendarProps) {
  const [cards, setCards] = useState({
    active: false,
    next,
    cur,
  });

  const rotator = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cards.cur == cur) return;
    if (!rotator.current) return;
    rotator.current.classList.add("active");
    animate(
      rotator.current,
      {
        rotateX: -180,
      },
      {
        duration: 0.9,
        ease: "easeOut",
      }
    ).then(() => {
      rotator.current?.classList.remove("active");
      animate(
        rotator.current!,
        {
          rotateX: 0,
        },
        {
          duration: 0,
        }
      ).then(() => {
        setCards({
          active: false,
          next,
          cur,
        });
      });
    });
  }, [cur, next]);

  function format(n: number) {
    return n.toString().padStart(2, "0");
  }

  return (
    <div className={`calendar ${cards.active ? "active" : ""}`}>
      <div className="calendar__top border-bottom cuts cuts--bottom corner-top">
        <div className="calendar__plate calendar__plate--shaded">
          {format(cards.next)}
        </div>
      </div>
      <div className="calendar__bottom cuts cuts--top corner-bottom">
        <div className="calendar__plate">{format(cards.cur)}</div>
      </div>
      <div ref={rotator} className="calendar__rotator corner-top">
        <div className="calendar__front border-bottom cuts cuts--bottom corner-top">
          <div className="calendar__plate calendar__plate--shaded">
            {format(cards.cur)}
          </div>
        </div>
        <div className="calendar__back cuts cuts--bottom corner-top">
          <div className="calendar__plate">{format(cards.next)}</div>
        </div>
      </div>
      <div className="calendar__line"></div>
    </div>
  );
}
