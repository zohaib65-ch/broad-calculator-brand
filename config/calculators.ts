export type CalculatorCategory = "pizza-food" | "countdown" | "time-conversion" | "date-time";

export const calculatorCategories: readonly { id: CalculatorCategory; title: string }[] = [
  { id: "pizza-food", title: "Pizza & Food" },
  { id: "countdown", title: "Countdown" },
  { id: "time-conversion", title: "Time Conversion" },
  { id: "date-time", title: "Date & Time" },
];

export interface CalculatorEntry {
  slug: string;
  title: string;
  description: string;
  href: string;
  category: CalculatorCategory;
}

function entry(slug: string, category: CalculatorCategory, title: string, description: string): CalculatorEntry {
  return { slug, title, description, href: `/${slug}`, category };
}

/**
 * Registry of live calculators. Add an entry here (plus logic in `lib/` and a
 * route in `app/`) to publish a new calculator. The /tools page, sitemap,
 * footer and related-tool links are generated from this list.
 */
export const calculators: readonly CalculatorEntry[] = [
  entry("pizza-calculator", "pizza-food", "Pizza Calculator", "Work out how many pizzas to order for any group, based on adults, children, appetite and pizza size."),

  entry("birthday-countdown", "countdown", "Birthday Countdown", "See exactly how long until your next birthday and the age you will turn."),
  entry("countdown-timer", "countdown", "Countdown Timer", "Set hours, minutes and seconds and count down to zero, with pause, resume and an optional sound."),
  entry("days-until", "countdown", "Days Until", "Count the days, hours, minutes and seconds until any date."),
  entry("end-of-school-countdown", "countdown", "End of School Countdown", "Count down to the last day of school, live to the second."),
  entry("start-of-school-countdown", "countdown", "Start of School Countdown", "Count down to the first day of the new school year."),
  entry("stopwatch", "countdown", "Stopwatch", "An online stopwatch with laps, accurate to a hundredth of a second."),
  entry("time-until", "countdown", "Time Until", "Find the time left until a specific date and time, updating every second."),
  entry("timer", "countdown", "Timer", "A simple online timer for cooking, workouts and breaks, with an optional alert sound."),
  entry("wedding-countdown", "countdown", "Wedding Countdown", "Count down the days, hours and minutes to your wedding day."),

  entry("24-hour-to-12-hour", "time-conversion", "24-Hour to 12-Hour Converter", "Convert 24-hour clock times to 12-hour AM/PM times instantly."),
  entry("decimal-hours-to-hhmmss", "time-conversion", "Decimal Hours to HH:MM:SS", "Convert decimal hours such as 7.75 into hours, minutes and seconds."),
  entry("military-time", "time-conversion", "Military Time Converter", "Convert between military time and standard 12-hour time in both directions."),
  entry("minutes-to-hhmmss", "time-conversion", "Minutes to HH:MM:SS", "Convert a number of minutes into hours, minutes and seconds."),
  entry("seconds-to-hhmmss", "time-conversion", "Seconds to HH:MM:SS", "Convert a number of seconds into hours, minutes and seconds."),
  entry("time-to-decimal", "time-conversion", "Time to Decimal Converter", "Convert hours, minutes and seconds to decimal hours, minutes and days."),
  entry("time-to-hours", "time-conversion", "Time to Hours", "Convert hours, minutes and seconds into a total number of hours."),
  entry("time-to-minutes", "time-conversion", "Time to Minutes", "Convert hours, minutes and seconds into a total number of minutes."),
  entry("time-to-seconds", "time-conversion", "Time to Seconds", "Convert hours, minutes and seconds into a total number of seconds."),

  entry("add-days", "date-time", "Add Days to a Date", "Add or subtract days from a date and see the resulting date and weekday."),
  entry("add-hours", "date-time", "Add Hours to a Time", "Add or subtract hours from a date and time."),
  entry("add-minutes", "date-time", "Add Minutes to a Time", "Add or subtract minutes from a date and time."),
  entry("add-time", "date-time", "Add Time Calculator", "Add or subtract days, hours, minutes and seconds from a date and time."),
  entry("age-calculator", "date-time", "Age Calculator", "Calculate an exact age in years, months and days, plus total months, weeks and days."),
  entry("age-difference", "date-time", "Age Difference Calculator", "Find the age gap between two people in years, months and days."),
  entry("average-time", "date-time", "Average Time Calculator", "Find the average of several times, such as lap or race times."),
  entry("business-day-calculator", "date-time", "Business Day Calculator", "Count working days between two dates or add business days to a date."),
  entry("date-calculator", "date-time", "Date Calculator", "Add or subtract years, months, weeks and days from a date."),
  entry("day-counter", "date-time", "Day Counter", "Count the number of days between two dates, with the option to include the end date."),
  entry("day-of-the-week", "date-time", "Day of the Week Calculator", "Find which day of the week any date falls on."),
  entry("days-between-dates", "date-time", "Days Between Dates", "Calculate the number of days, and weeks and days, between two dates."),
  entry("days-from-today", "date-time", "Days From Today", "Find the date a number of days from today, forwards or backwards."),
  entry("days-since-date", "date-time", "Days Since Date", "Count how many days have passed since a date, or how many remain until it."),
  entry("download-time-calculator", "date-time", "Download Time Calculator", "Estimate how long a file takes to download at a given internet speed."),
  entry("hours-and-minutes", "date-time", "Hours and Minutes Calculator", "Add or subtract several hours-and-minutes entries to get a total."),
];

export function getCalculator(slug: string): CalculatorEntry {
  const calculator = calculators.find((item) => item.slug === slug);
  if (!calculator) throw new Error(`Unknown calculator: ${slug}`);
  return calculator;
}

/** Other tools from the same category, for "Related tools" links. */
export function getRelatedCalculators(slug: string, count = 4): CalculatorEntry[] {
  const current = getCalculator(slug);
  const siblings = calculators.filter((item) => item.category === current.category);
  const index = siblings.findIndex((item) => item.slug === slug);
  // The tools that follow this one (wrapping around), so each page links to a different set.
  return Array.from({ length: Math.min(count, siblings.length - 1) }, (_, offset) => {
    return siblings[(index + offset + 1) % siblings.length];
  });
}
