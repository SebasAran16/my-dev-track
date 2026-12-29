const MONTH_MS = 1000 * 60 * 60 * 24 * 30.44;
const YEAR_MS = 1000 * 60 * 60 * 24 * 365.25;

// Builds a "YYYY-MM-DD" day in local time. `new Date("2026-09-01")` is parsed
// as UTC and slips to the previous day for anyone west of Greenwich.
export const parseDay = (value) => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};

export const formatMonth = (day, locale) =>
  parseDay(day).toLocaleDateString(locale, {
    month: "short",
    year: "numeric",
  });

export const formatRange = (start, end, locale, t) =>
  `${formatMonth(start, locale)} — ${
    end ? formatMonth(end, locale) : t("time.present")
  }`;

export const formatDuration = (start, end, now, t) => {
  const until = end ? parseDay(end) : now;
  const totalMonths = Math.max(
    1,
    Math.round((until - parseDay(start)) / MONTH_MS),
  );
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  return [
    years > 0 && t("time.years", { count: years }),
    months > 0 && t("time.months", { count: months }),
  ]
    .filter(Boolean)
    .join(" ");
};

export const fullYearsSince = (day, now) =>
  Math.floor((now - parseDay(day)) / YEAR_MS);
