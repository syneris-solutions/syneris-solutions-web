"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import Icon from "./ui-icon";

type InquiryKind = "contact" | "booking";
type CalendarMonth = { year: number; month: number };

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const timeSlots = Array.from({ length: 15 }, (_, index) => {
  const totalMinutes = 9 * 60 + index * 30;
  const hour = Math.floor(totalMinutes / 60);
  const minute = totalMinutes % 60;

  return {
    value: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
    label: `${hour % 12 || 12}.${String(minute).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`,
  };
});

function dateKeyFromDate(date: Date): string {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
}

function getTomorrowInSriLanka(): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Colombo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  const tomorrow = new Date(Date.UTC(Number(values.year), Number(values.month) - 1, Number(values.day) + 1));

  return dateKeyFromDate(tomorrow);
}

function subscribeToSriLankaDate(onChange: () => void) {
  const interval = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(interval);
}

function getServerDateSnapshot(): string {
  return "";
}

function getCalendarDays({ year, month }: CalendarMonth) {
  const firstWeekday = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const offset = (firstWeekday + 6) % 7;
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const cellCount = Math.ceil((offset + daysInMonth) / 7) * 7;

  return Array.from({ length: cellCount }, (_, index) => {
    const date = new Date(Date.UTC(year, month, index - offset + 1));

    return {
      dateKey: dateKeyFromDate(date),
      dayNumber: date.getUTCDate(),
      isCurrentMonth: date.getUTCMonth() === month,
    };
  });
}

function formatDate(dateKey: string, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" }).format(
    new Date(`${dateKey}T12:00:00.000Z`),
  );
}

export default function InquiryForm({
  kind,
  compact = false,
}: {
  kind: InquiryKind;
  compact?: boolean;
}) {
  const isBooking = kind === "booking";
  const [isSending, setIsSending] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const minimumDate = useSyncExternalStore(
    subscribeToSriLankaDate,
    getTomorrowInSriLanka,
    getServerDateSnapshot,
  );
  const [displayMonth, setDisplayMonth] = useState<CalendarMonth | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [focusedDate, setFocusedDate] = useState<string | null>(null);
  const [selectionError, setSelectionError] = useState("");
  const calendarRef = useRef<HTMLDivElement>(null);
  const timeSlotsRef = useRef<HTMLDivElement>(null);
  const calendarButtonsRef = useRef(new Map<string, HTMLButtonElement>());

  const minimumMonthKey = minimumDate.slice(0, 7);
  const [minimumYear, minimumMonth] = minimumMonthKey.split("-").map(Number);
  const earliestMonth = minimumDate ? { year: minimumYear, month: minimumMonth - 1 } : null;
  const visibleMonth =
    displayMonth &&
    `${displayMonth.year}-${String(displayMonth.month + 1).padStart(2, "0")}` >= minimumMonthKey
      ? displayMonth
      : earliestMonth;

  useEffect(() => {
    if (focusedDate) calendarButtonsRef.current.get(focusedDate)?.focus();
  }, [displayMonth, focusedDate]);

  const calendarDays = visibleMonth ? getCalendarDays(visibleMonth) : [];
  const firstSelectableDate = calendarDays.find(
    (day) => day.isCurrentMonth && day.dateKey >= minimumDate,
  )?.dateKey;
  const focusableDate = calendarDays.some(
    (day) => day.dateKey === focusedDate && day.isCurrentMonth && day.dateKey >= minimumDate,
  )
    ? focusedDate
    : selectedDate && calendarDays.some(
          (day) => day.dateKey === selectedDate && day.isCurrentMonth && day.dateKey >= minimumDate,
        )
      ? selectedDate
      : firstSelectableDate;

  function changeMonth(offset: number) {
    if (!visibleMonth) return;

    const date = new Date(Date.UTC(visibleMonth.year, visibleMonth.month + offset, 1));
    const nextMonth = { year: date.getUTCFullYear(), month: date.getUTCMonth() };
    const nextMonthKey = `${nextMonth.year}-${String(nextMonth.month + 1).padStart(2, "0")}`;

    if (nextMonthKey < minimumMonthKey) return;

    const firstDate = getCalendarDays(nextMonth).find(
      (day) => day.isCurrentMonth && day.dateKey >= minimumDate,
    )?.dateKey;
    const selectedDateInMonth =
      selectedDate.startsWith(nextMonthKey) && selectedDate >= minimumDate ? selectedDate : null;

    setDisplayMonth(nextMonth);
    setFocusedDate(selectedDateInMonth ?? firstDate ?? null);
  }

  function handleCalendarKeyDown(event: KeyboardEvent<HTMLButtonElement>, dateKey: string) {
    const date = new Date(`${dateKey}T00:00:00.000Z`);
    const weekday = (date.getUTCDay() + 6) % 7;
    let dayOffset: number;

    switch (event.key) {
      case "ArrowLeft":
        dayOffset = -1;
        break;
      case "ArrowRight":
        dayOffset = 1;
        break;
      case "ArrowUp":
        dayOffset = -7;
        break;
      case "ArrowDown":
        dayOffset = 7;
        break;
      case "Home":
        dayOffset = -weekday;
        break;
      case "End":
        dayOffset = 6 - weekday;
        break;
      default:
        return;
    }

    event.preventDefault();
    date.setUTCDate(date.getUTCDate() + dayOffset);
    const nextDate = dateKeyFromDate(date);
    if (nextDate < minimumDate) return;

    setDisplayMonth({ year: date.getUTCFullYear(), month: date.getUTCMonth() });
    setFocusedDate(nextDate);
  }

  function selectDate(dateKey: string) {
    if (dateKey !== selectedDate) {
      setSelectedDate(dateKey);
      setSelectedTime("");
    }
    setFocusedDate(dateKey);
    setSelectionError("");
  }

  async function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    if (isBooking && (!selectedDate || !selectedTime)) {
      setSelectionError(
        selectedDate ? "Choose a preferred time slot." : "Choose a preferred date from the calendar.",
      );
      if (!selectedDate) {
        calendarRef.current?.querySelector<HTMLButtonElement>(".booking-calendar-day:not(:disabled)")?.focus();
      } else {
        timeSlotsRef.current?.querySelector<HTMLButtonElement>(".booking-time-slot:not(:disabled)")?.focus();
      }
      return;
    }

    setIsSending(true);
    setMessage("");
    setSuccess(false);
    const data = new FormData(form);
    const payload = {
      kind,
      name: data.get("name"),
      email: data.get("email"),
      company: data.get("company"),
      phone: data.get("phone"),
      service: data.get("service"),
      date: data.get("date"),
      time: data.get("time"),
      message: data.get("message"),
      website: data.get("website"),
    };

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result: { message?: string } = await response.json();

      if (!response.ok) {
        setMessage(result.message ?? "We couldn’t send your request. Please try again.");
        return;
      }

      setSuccess(true);
      setMessage(
        isBooking
          ? "Your consultation request has been sent. We’ll confirm your appointment by email."
          : "Thank you for reaching out. Our team will be in touch soon.",
      );
      form.reset();
      if (isBooking) {
        setSelectedDate("");
        setSelectedTime("");
        setFocusedDate(null);
        setSelectionError("");
      }
    } catch {
      setMessage("We couldn’t connect to our email service. Please try again shortly.");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form className={`inquiry-form${compact ? " inquiry-form-compact" : ""}`} onSubmit={submitInquiry}>
      <div className="form-trap" aria-hidden="true">
        <label htmlFor={`${kind}-website`}>Leave this field empty</label>
        <input id={`${kind}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-grid">
        <label className="form-field">
          <span>Full name <b>*</b></span>
          <input name="name" autoComplete="name" placeholder="Your name" minLength={2} maxLength={100} required />
        </label>
        <label className="form-field">
          <span>Work email <b>*</b></span>
          <input name="email" type="email" autoComplete="email" placeholder="you@company.com" maxLength={254} required />
        </label>
        <label className="form-field">
          <span>Company</span>
          <input name="company" autoComplete="organization" placeholder="Company name" maxLength={120} />
        </label>
        <label className="form-field">
          <span>Phone number</span>
          <input name="phone" type="tel" autoComplete="tel" placeholder="+94 77 123 4567" maxLength={32} />
        </label>

        {isBooking && (
          <>
            <input type="hidden" name="date" value={selectedDate} />
            <input type="hidden" name="time" value={selectedTime} />
            <div className="form-field-full booking-schedule-grid">
              <div className="form-field booking-selection-field">
                <span id="booking-date-label">Preferred date <b>*</b></span>
                <div
                  ref={calendarRef}
                  className="booking-calendar"
                  role="group"
                  aria-labelledby="booking-date-label"
                >
                  <div className="booking-calendar-header">
                    <button
                      type="button"
                      className="booking-calendar-nav"
                      aria-label="Previous month"
                      disabled={!visibleMonth || `${visibleMonth.year}-${String(visibleMonth.month + 1).padStart(2, "0")}` <= minimumMonthKey}
                      onClick={() => changeMonth(-1)}
                    >
                      <Icon name="chevron-left" size={16} />
                    </button>
                    <h3 aria-live="polite">
                      {visibleMonth
                        ? formatDate(
                            `${visibleMonth.year}-${String(visibleMonth.month + 1).padStart(2, "0")}-01`,
                            { month: "long", year: "numeric" },
                          )
                        : "Loading calendar…"}
                    </h3>
                    <button
                      type="button"
                      className="booking-calendar-nav"
                      aria-label="Next month"
                      disabled={!visibleMonth}
                      onClick={() => changeMonth(1)}
                    >
                      <Icon name="chevron-right" size={16} />
                    </button>
                  </div>
                  <div className="booking-calendar-weekdays" aria-hidden="true">
                    {weekDays.map((day) => <span key={day}>{day}</span>)}
                  </div>
                  <div className="booking-calendar-grid">
                    {calendarDays.map(({ dateKey, dayNumber, isCurrentMonth }) => {
                      const isDisabled = !isCurrentMonth || dateKey < minimumDate;
                      const isSelected = dateKey === selectedDate;
                      const dateLabel = formatDate(dateKey, {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      });

                      return (
                        <button
                          key={dateKey}
                          ref={(element) => {
                            if (element) calendarButtonsRef.current.set(dateKey, element);
                            else calendarButtonsRef.current.delete(dateKey);
                          }}
                          type="button"
                          className={`booking-calendar-day${isSelected ? " is-selected" : ""}${!isCurrentMonth ? " is-outside-month" : ""}`}
                          aria-label={dateLabel}
                          aria-pressed={isSelected}
                          data-calendar-date
                          disabled={isDisabled}
                          tabIndex={dateKey === focusableDate ? 0 : -1}
                          onClick={() => selectDate(dateKey)}
                          onKeyDown={(event) => handleCalendarKeyDown(event, dateKey)}
                        >
                          {dayNumber}
                        </button>
                      );
                    })}
                  </div>
                </div>
                {selectedDate && (
                  <p className="booking-date-summary" aria-live="polite">
                    Selected:{" "}
                    {formatDate(selectedDate, {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                )}
              </div>
              <div className="form-field booking-selection-field">
                <span id="booking-time-label">Select a time <b>*</b></span>
                <div
                  ref={timeSlotsRef}
                  className="booking-time-slots"
                  role="group"
                  aria-labelledby="booking-time-label"
                >
                  {timeSlots.map(({ value, label }) => (
                    <button
                      key={value}
                      type="button"
                      className={`booking-time-slot${selectedTime === value ? " is-selected" : ""}`}
                      aria-pressed={selectedTime === value}
                      disabled={!selectedDate}
                      onClick={() => {
                        setSelectedTime(value);
                        setSelectionError("");
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                {selectionError && <p className="booking-selection-error" role="alert">{selectionError}</p>}
              </div>
            </div>
          </>
        )}

        {!isBooking && (
          <label className="form-field form-field-full">
            <span>How can we help?</span>
            <select name="service" defaultValue="">
              <option value="">Choose a service (optional)</option>
              <option value="SAP Business One">SAP Business One</option>
              <option value="SAP S/4HANA">SAP S/4HANA</option>
              <option value="IT consulting and strategy">IT consulting and strategy</option>
              <option value="Software and integrations">Software and integrations</option>
              <option value="Other">Other</option>
            </select>
          </label>
        )}

        <label className="form-field form-field-full">
          <span>{isBooking ? "What would you like to discuss?" : "Message"} <b>*</b></span>
          <textarea
            name="message"
            rows={compact || isBooking ? 3 : 4}
            placeholder={isBooking ? "Tell us a little about your goals or challenges..." : "Tell us about your project or question..."}
            minLength={10}
            maxLength={3000}
            required
          />
        </label>
      </div>

      {isBooking && (
        <p className="form-note">
          <Icon name="clock" size={16} />
          Times are shown in Sri Lanka Standard Time (UTC+05:30). Your slot is a request until confirmed by our team.
        </p>
      )}

      {message && (
        <p className={`form-message${success ? " form-message-success" : " form-message-error"}`} role={success ? "status" : "alert"}>
          {message}
        </p>
      )}

      <button className="button button-primary form-submit" type="submit" disabled={isSending}>
        {isSending ? "Sending request…" : isBooking ? "Request consultation" : "Send message"}
        {!isSending && <Icon name="arrow" size={17} />}
      </button>
      <p className="privacy-note">Your details are only used to respond to your enquiry.</p>
    </form>
  );
}
