import { Calendar, type CalendarProps } from "./Calendar";

type CalendarRowProps = {
  secs: CalendarProps;
  mins: CalendarProps;
  hours: CalendarProps;
  days: CalendarProps;
} & React.HTMLAttributes<HTMLDivElement>;

export function CalendarRow({
  secs,
  mins,
  hours,
  days,
  className,
  ...props
}: CalendarRowProps) {
  return (
    <div className={`calendar-row ${className}`} {...props}>
      <div className="calendar-row__group">
        <Calendar {...days} />
        <h2 className="calendar-row__title">Days</h2>
      </div>
      <div className="calendar-row__group">
        <Calendar {...hours} />
        <h2 className="calendar-row__title">Hours</h2>
      </div>
      <div className="calendar-row__group">
        <Calendar {...mins} />
        <h2 className="calendar-row__title">Minutes</h2>
      </div>
      <div className="calendar-row__group">
        <Calendar {...secs} />
        <h2 className="calendar-row__title">Seconds</h2>
      </div>
    </div>
  );
}
