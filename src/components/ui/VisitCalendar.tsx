"use client";

import { useMemo, useState } from "react";

interface VisitCalendarProps {
  selected?: Date;
  onSelect: (date: Date) => void;
  minDate: Date;
}

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function VisitCalendar({ selected, onSelect, minDate }: VisitCalendarProps) {
  const earliest = startOfDay(minDate);
  const [cursor, setCursor] = useState(() => startOfMonth(earliest));

  const days = useMemo(() => {
    const first = startOfMonth(cursor);
    const offset = (first.getDay() + 6) % 7;
    const gridStart = new Date(first);
    gridStart.setDate(first.getDate() - offset);
    return Array.from({ length: 42 }, (_, index) => {
      const day = new Date(gridStart);
      day.setDate(gridStart.getDate() + index);
      return day;
    });
  }, [cursor]);

  const label = cursor.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  const canGoBack = startOfMonth(cursor) > startOfMonth(earliest);

  return (
    <div className="w-[280px] text-stone">
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          disabled={!canGoBack}
          onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}
          className="px-2 text-stone/70 disabled:opacity-30"
        >
          ←
        </button>
        <div className="font-serif text-sm">{label}</div>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}
          className="px-2 text-stone/70"
        >
          →
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-[10px] tracking-luxury text-stone/45 uppercase">
        {WEEKDAYS.map((day) => (
          <div key={day} className="py-1">
            {day}
          </div>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1">
        {days.map((day) => {
          const inMonth = day.getMonth() === cursor.getMonth();
          const disabled = startOfDay(day) < earliest;
          const isSelected = selected ? sameDay(day, selected) : false;
          return (
            <button
              key={day.toISOString()}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(day)}
              className={`h-8 text-xs transition-colors ${
                isSelected
                  ? "bg-bronze text-warm-light"
                  : inMonth
                    ? "text-stone hover:bg-bronze/10"
                    : "text-stone/30"
              } disabled:cursor-not-allowed disabled:opacity-30`}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
