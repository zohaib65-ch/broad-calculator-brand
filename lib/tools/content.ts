import type { FaqItem } from "@/types";

export interface ToolContent {
  /** H1 (defaults to the registry title). */
  heading?: string;
  intro: string;
  /** "How it works" steps or formula lines. */
  how: readonly string[];
  examples: readonly { title: string; text: string }[];
  faqs: readonly FaqItem[];
}

const localTime =
  "It uses the time and time zone set on your device. Nothing is sent to a server, and nothing is stored.";

/** Page copy for every time & date tool, keyed by registry slug. */
export const toolContent: Record<string, ToolContent> = {
  /* ------------------------------- Countdown ------------------------------ */
  "birthday-countdown": {
    heading: "Birthday Countdown: How Long Until My Birthday?",
    intro: "Enter your date of birth to see the days, hours, minutes and seconds until your next birthday, and the age you will turn.",
    how: [
      "The tool finds your birthday in the current year. If it has already passed, it uses next year's date.",
      "The countdown runs to midnight at the start of your birthday, in your local time, and updates every second.",
      "Your new age is the birthday's year minus your birth year.",
      "Born on February 29? In years without a leap day, the countdown uses February 28.",
    ],
    examples: [
      { title: "Summer birthday", text: "Born on July 14, 1995 and checking on December 3, 2026: the next birthday is July 14, 2027, 223 days away, when you turn 32." },
      { title: "Birthday today", text: "If today is your birthday, the countdown shows zero days and wishes you a happy birthday with the age you are turning." },
    ],
    faqs: [
      { question: "Does the countdown include today?", answer: "No. It counts the time from now until midnight at the start of your birthday, so on the day before your birthday it shows 0 days and a few hours." },
      { question: "What happens with a February 29 birthday?", answer: "In leap years the countdown uses February 29. In other years it uses February 28, which is how many people choose to celebrate." },
      { question: "Is my date of birth saved?", answer: localTime },
    ],
  },
  "countdown-timer": {
    intro: "Set hours, minutes and seconds, then start the countdown. You can pause, resume or reset it at any time, and play a short sound when it reaches zero.",
    how: [
      "When you press Start, the timer records the exact moment it should end.",
      "The time remaining is always calculated from that end moment, so the timer stays accurate even if you switch tabs or your browser slows background pages.",
      "Pausing stores the time left; resuming sets a new end moment from that remaining time.",
    ],
    examples: [
      { title: "Focused work session", text: "Set 25 minutes, press Start and work until the alert sounds. Take a 5-minute break with a second countdown." },
      { title: "Presentation practice", text: "Set 10 minutes for a talk. Pause while you take a question, then resume where you left off." },
    ],
    faqs: [
      { question: "Will the alert play if I switch tabs?", answer: "Yes, as long as the page stays open. The sound is enabled when you press Start, because browsers only allow sound after you interact with the page." },
      { question: "What is the longest countdown I can set?", answer: "Up to 99 hours, 59 minutes and 59 seconds." },
      { question: "Does closing the page stop the timer?", answer: "Yes. The timer runs in your browser, so closing or reloading the page resets it." },
    ],
  },
  "days-until": {
    heading: "Days Until: Count the Days to Any Date",
    intro: "Pick a date to see how many days, hours, minutes and seconds remain until it begins. The countdown updates every second.",
    how: [
      "The target is midnight at the start of the date you choose, in your local time zone.",
      "Time left = target moment − current moment, split into days, hours, minutes and seconds.",
      "If the date has already started, the tool tells you instead of showing a negative countdown.",
    ],
    examples: [
      { title: "Christmas", text: "On December 3, 2026, there are 22 days until December 25, 2026." },
      { title: "New Year's Day", text: "On December 3, 2026, there are 29 days until January 1, 2027." },
    ],
    faqs: [
      { question: "Does it count the target day itself?", answer: "No. It counts down to the moment the target day begins, so the day itself is not included." },
      { question: "How does it handle daylight saving time?", answer: "The countdown uses real elapsed time between now and the target moment, so a daylight saving change is reflected in the hours shown." },
      { question: "Can I count to a specific time of day?", answer: "Yes. Use the Time Until tool to count down to a date and an exact time." },
    ],
  },
  "end-of-school-countdown": {
    intro: "Enter the last day of school to see exactly how long is left until the holidays, live to the second.",
    how: [
      "Choose the last day of school. Add the time classes finish if you want to count to the final bell; otherwise the countdown runs to the start of that day.",
      "Time left = last school moment − now, shown as days, hours, minutes and seconds.",
      "Check your school's calendar for the exact date, as it differs by school and district.",
    ],
    examples: [
      { title: "Summer break", text: "If the last day is Friday, June 18, 2027, then on December 3, 2026 there are 197 days to go." },
      { title: "Counting to the final bell", text: "Add a time such as 3:15 PM to count down to the moment classes end, not just the start of the day." },
    ],
    faqs: [
      { question: "Does the countdown skip weekends?", answer: "No. It counts every calendar day. Use the Business Day Calculator if you want to count only school days (weekdays)." },
      { question: "Can I use it for the end of a term or semester?", answer: "Yes. Enter any date, such as the last day of a term or of exams." },
      { question: "What if I enter a date in the past?", answer: "The tool tells you the date has already passed, so you can pick the next one." },
    ],
  },
  "start-of-school-countdown": {
    intro: "Count down to the first day of the new school year. Enter the date (and the start time, if you like) to see the time left update every second.",
    how: [
      "Choose the first day of school. Optionally add the time classes start.",
      "Time left = first school moment − now, split into days, hours, minutes and seconds.",
      "All times use your local time zone.",
    ],
    examples: [
      { title: "End of summer", text: "On July 1, 2027, there are 61 days until a school year starting on Tuesday, August 31, 2027." },
      { title: "First bell", text: "Add 8:30 AM to see the exact hours and minutes until the first lesson." },
    ],
    faqs: [
      { question: "Can I count school days instead of calendar days?", answer: "This countdown uses calendar days. The Business Day Calculator counts weekdays only." },
      { question: "Does it work for university or college start dates?", answer: "Yes. Enter any start date." },
      { question: "Is anything saved?", answer: localTime },
    ],
  },
  stopwatch: {
    heading: "Online Stopwatch with Laps",
    intro: "Start, pause and resume the stopwatch, and record laps while it runs. Times are shown to a hundredth of a second.",
    how: [
      "Elapsed time is measured from timestamps (the moment you press Start), not by counting screen updates, so it stays accurate.",
      "Pausing stores the elapsed time; resuming continues from there.",
      "Each lap records the total time at that moment. The lap time is the difference from the previous lap.",
    ],
    examples: [
      { title: "Running laps", text: "Press Lap each time you pass the start line. If your totals are 1:42.10 and 3:21.55, your second lap took 1:39.45." },
      { title: "Timing a task", text: "Start the stopwatch, pause it during interruptions and resume when you continue, to see the time actually spent." },
    ],
    faqs: [
      { question: "How accurate is the stopwatch?", answer: "It reads the device clock, so it is accurate to well under a hundredth of a second. The display refreshes many times per second." },
      { question: "Does it keep running in a background tab?", answer: "Yes. Because it measures from timestamps, the correct time is shown when you return to the tab." },
      { question: "Are my laps saved?", answer: "No. Laps are kept only while the page is open. Reset clears them." },
    ],
  },
  "time-until": {
    intro: "Choose a date and time to see how long remains until that exact moment, in days, hours, minutes and seconds.",
    how: [
      "The target moment is the date and time you enter, in your local time zone.",
      "Time left = target moment − now, updated every second.",
      "If the moment has passed, the tool tells you instead of counting backwards.",
    ],
    examples: [
      { title: "End of the work day", text: "At 9:00 AM, the time until 5:30 PM the same day is 8 hours and 30 minutes." },
      { title: "Flight departure", text: "Enter the departure date and time to see the countdown to take-off." },
    ],
    faqs: [
      { question: "Which time zone does it use?", answer: "Your device's time zone. If the event is in another time zone, convert its time to yours first." },
      { question: "What is the difference from Days Until?", answer: "Days Until counts to the start of a date. Time Until counts to an exact time on that date." },
      { question: "Does it handle daylight saving changes?", answer: "Yes. It counts real elapsed time, so a clock change between now and the target is included." },
    ],
  },
  timer: {
    heading: "Online Timer",
    intro: "A simple timer for cooking, workouts and breaks. Set the time, press Start, and hear an optional alert when it's done.",
    how: [
      "Enter hours, minutes and seconds and press Start.",
      "The timer works from its end time, so switching tabs does not slow it down.",
      "Use Pause and Resume as often as you need. Reset returns to the time you set.",
    ],
    examples: [
      { title: "Cooking pasta", text: "Set 9 minutes when the pasta goes into the water. The alert tells you when to drain it." },
      { title: "Interval workout", text: "Set 45 seconds for each exercise and reset between rounds." },
    ],
    faqs: [
      { question: "Why do I need to press Start for the sound to work?", answer: "Browsers only allow pages to play sound after you interact with them, so the alert is enabled when you press Start." },
      { question: "Can I change the time while it runs?", answer: "Changes to the inputs apply the next time you start the timer." },
      { question: "Does the timer work offline?", answer: "Once the page has loaded, the timer runs in your browser without needing a connection." },
    ],
  },
  "wedding-countdown": {
    intro: "Count down to your wedding day. Enter the date, and the ceremony time if you know it, to see the days, hours, minutes and seconds left.",
    how: [
      "Choose the wedding date and, optionally, the ceremony time.",
      "Without a time, the countdown runs to the start of the wedding day.",
      "Time left = wedding moment − now, updated every second in your local time.",
    ],
    examples: [
      { title: "A June wedding", text: "On December 3, 2026, a wedding on Saturday, June 12, 2027 is 191 days away." },
      { title: "To the ceremony", text: "Add the ceremony time, such as 2:00 PM, to count down to the exact moment." },
    ],
    faqs: [
      { question: "Can I count down to the ceremony time?", answer: "Yes. Add the time and the countdown runs to that exact moment." },
      { question: "How do I plan tasks backwards from the date?", answer: "Use the Days From Today or Date Calculator tools to find dates a set number of days or months before the wedding." },
      { question: "Is my wedding date saved?", answer: localTime },
    ],
  },

  /* ---------------------------- Time conversion --------------------------- */
  "24-hour-to-12-hour": {
    heading: "24-Hour to 12-Hour Time Converter",
    intro: "Type a time in 24-hour format, such as 18:45, to get the 12-hour AM/PM time instantly.",
    how: [
      "00:00–00:59 becomes 12:00–12:59 AM (the midnight hour).",
      "01:00–11:59 keeps the same hour, with AM.",
      "12:00–12:59 stays 12, with PM (the noon hour).",
      "13:00–23:59: subtract 12 from the hour and add PM.",
    ],
    examples: [
      { title: "Evening", text: "18:45 → 6:45 PM (18 − 12 = 6)." },
      { title: "Just after midnight", text: "00:15 → 12:15 AM." },
    ],
    faqs: [
      { question: "Is 12:00 AM midnight or noon?", answer: "12:00 AM is midnight (00:00 in 24-hour time). 12:00 PM is noon." },
      { question: "Can I convert times with seconds?", answer: "Yes. Enter HH:MM:SS, for example 18:45:30 becomes 6:45:30 PM." },
      { question: "Is 24:00 a valid time?", answer: "Some schedules use 24:00 for the end of a day, but this converter accepts 00:00–23:59. Use 00:00 for midnight." },
    ],
  },
  "decimal-hours-to-hhmmss": {
    intro: "Convert decimal hours, such as 7.75 from a timesheet, into hours, minutes and seconds.",
    how: [
      "Hours = the whole number part.",
      "Minutes = the decimal part × 60 (whole number part).",
      "Seconds = the remaining decimal × 60, rounded to the nearest second.",
    ],
    examples: [
      { title: "Timesheet hours", text: "7.75 hours = 7 hours + 0.75 × 60 minutes = 07:45:00." },
      { title: "Precise value", text: "1.2345 hours = 1 hour, 14.07 minutes = 01:14:04 (rounded)." },
    ],
    faqs: [
      { question: "Why isn't 7.5 hours 7 hours 50 minutes?", answer: "The decimal part is a fraction of an hour, not minutes. 0.5 hours is half of 60 minutes, which is 30 minutes." },
      { question: "Can I enter more than 24 hours?", answer: "Yes. The result shows the total hours, for example 30.5 becomes 30:30:00." },
      { question: "How do I convert the other way?", answer: "Use the Time to Decimal converter to turn hours, minutes and seconds into decimal hours." },
    ],
  },
  "military-time": {
    heading: "Military Time Converter",
    intro: "Convert military time (such as 1430) to standard 12-hour time, or standard time (such as 2:30 PM) to military time.",
    how: [
      "Military time uses four digits with no colon: the first two are hours (00–23), the last two are minutes.",
      "0000–0059 is 12:00–12:59 AM, and 1200–1259 is 12:00–12:59 PM.",
      "From 1300 to 2359, subtract 1200 to get the PM time.",
      "To go the other way, add 12 to PM hours (except 12 PM) and write the time as four digits.",
    ],
    examples: [
      { title: "Afternoon", text: "1430 → 2:30 PM, said as “fourteen thirty hours”." },
      { title: "Night", text: "9:45 PM → 2145, and 12:07 AM → 0007." },
    ],
    faqs: [
      { question: "How do you say military time?", answer: "Read the digits as two pairs followed by “hours”: 0700 is “zero seven hundred hours” and 1430 is “fourteen thirty hours”." },
      { question: "Is midnight 0000 or 2400?", answer: "Midnight at the start of a day is 0000. Some services write 2400 for the end of a day, but this converter uses 0000." },
      { question: "Does military time use AM and PM?", answer: "No. The 24-hour clock makes AM and PM unnecessary." },
    ],
  },
  "minutes-to-hhmmss": {
    intro: "Convert a number of minutes into hours, minutes and seconds (HH:MM:SS). Decimals are allowed.",
    how: [
      "Hours = minutes ÷ 60 (whole number part).",
      "Minutes = the remainder after removing whole hours.",
      "Seconds = any decimal part of the minutes × 60.",
    ],
    examples: [
      { title: "Movie length", text: "135 minutes = 2 hours 15 minutes = 02:15:00." },
      { title: "Large value", text: "1,000 minutes = 16 hours 40 minutes = 16:40:00." },
    ],
    faqs: [
      { question: "Can I enter decimal minutes?", answer: "Yes. 90.5 minutes becomes 01:30:30." },
      { question: "What if the result is more than 24 hours?", answer: "The hours keep counting, for example 1,500 minutes is 25:00:00." },
      { question: "How do I convert seconds instead?", answer: "Use the Seconds to HH:MM:SS converter." },
    ],
  },
  "seconds-to-hhmmss": {
    intro: "Convert a number of seconds into hours, minutes and seconds (HH:MM:SS).",
    how: [
      "Hours = seconds ÷ 3,600 (whole number part).",
      "Minutes = the remainder ÷ 60 (whole number part).",
      "Seconds = what is left after removing hours and minutes.",
    ],
    examples: [
      { title: "Video length", text: "4,000 seconds = 1 hour, 6 minutes, 40 seconds = 01:06:40." },
      { title: "One day", text: "86,400 seconds = 24:00:00." },
    ],
    faqs: [
      { question: "How many seconds are in an hour?", answer: "3,600 (60 minutes × 60 seconds)." },
      { question: "Are decimal seconds supported?", answer: "Yes. The result is rounded to the nearest whole second." },
      { question: "How do I convert back to seconds?", answer: "Use the Time to Seconds converter." },
    ],
  },
  "time-to-decimal": {
    heading: "Time to Decimal Converter",
    intro: "Convert hours, minutes and seconds to decimal hours, which is useful for timesheets and payroll. Decimal minutes and days are shown too.",
    how: [
      "Decimal hours = hours + minutes ÷ 60 + seconds ÷ 3,600.",
      "Decimal minutes = hours × 60 + minutes + seconds ÷ 60.",
      "Decimal days = total seconds ÷ 86,400.",
    ],
    examples: [
      { title: "Timesheet", text: "2 hours 30 minutes 45 seconds = 2 + 30/60 + 45/3,600 = 2.5125 hours." },
      { title: "Short shift", text: "45 minutes = 0.75 hours." },
    ],
    faqs: [
      { question: "Why do timesheets use decimal hours?", answer: "Decimal hours can be multiplied directly by an hourly rate. For example, 7.5 hours × $20 = $150." },
      { question: "How many decimal places are shown?", answer: "Up to six, with trailing zeros removed." },
      { question: "How do I convert decimal hours back?", answer: "Use the Decimal Hours to HH:MM:SS converter." },
    ],
  },
  "time-to-hours": {
    intro: "Convert a time in hours, minutes and seconds into a total number of hours.",
    how: [
      "Total hours = hours + minutes ÷ 60 + seconds ÷ 3,600.",
      "Minutes and seconds become fractions of an hour.",
    ],
    examples: [
      { title: "Meeting length", text: "1 hour 20 minutes = 1 + 20/60 = 1.333333 hours." },
      { title: "With seconds", text: "3:15:36 = 3 + 0.25 + 0.01 = 3.26 hours." },
    ],
    faqs: [
      { question: "How many hours is 90 minutes?", answer: "1.5 hours (90 ÷ 60)." },
      { question: "Can I enter more than 59 minutes?", answer: "Minutes and seconds are limited to 0–59 so the time is unambiguous. Add whole hours to the hours field." },
      { question: "Is this the same as Time to Decimal?", answer: "The result is the same decimal hours value; the Time to Decimal tool also shows decimal days." },
    ],
  },
  "time-to-minutes": {
    intro: "Convert hours, minutes and seconds into a total number of minutes.",
    how: ["Total minutes = hours × 60 + minutes + seconds ÷ 60."],
    examples: [
      { title: "Workout", text: "1 hour 5 minutes 30 seconds = 60 + 5 + 0.5 = 65.5 minutes." },
      { title: "Long event", text: "2:30:45 = 150.75 minutes." },
    ],
    faqs: [
      { question: "How many minutes are in 2.5 hours?", answer: "150 minutes (2.5 × 60)." },
      { question: "Why do seconds give a decimal?", answer: "Seconds are fractions of a minute: 30 seconds is 0.5 minutes." },
      { question: "How do I convert minutes back to hours?", answer: "Use the Minutes to HH:MM:SS converter." },
    ],
  },
  "time-to-seconds": {
    intro: "Convert hours, minutes and seconds into a total number of seconds.",
    how: ["Total seconds = hours × 3,600 + minutes × 60 + seconds."],
    examples: [
      { title: "Video timestamp", text: "1 hour 30 minutes = 3,600 + 1,800 = 5,400 seconds." },
      { title: "Race time", text: "2:30:45 = 7,200 + 1,800 + 45 = 9,045 seconds." },
    ],
    faqs: [
      { question: "How many seconds are in a day?", answer: "86,400 (24 × 60 × 60)." },
      { question: "Can I enter large numbers of hours?", answer: "Yes, up to 100,000 hours." },
      { question: "How do I convert seconds back?", answer: "Use the Seconds to HH:MM:SS converter." },
    ],
  },

  /* ------------------------------ Date & time ----------------------------- */
  "add-days": {
    intro: "Add or subtract a number of days from a date to find the resulting date and its day of the week.",
    how: [
      "Choose a start date, Add or Subtract, and the number of days.",
      "The tool moves forward or back by calendar days, handling month lengths and leap years.",
      "The start date itself is day 0, so adding 1 day gives the next date.",
    ],
    examples: [
      { title: "90-day deadline", text: "December 3, 2026 + 90 days = Wednesday, March 3, 2027." },
      { title: "Going back", text: "March 1, 2027 − 1 day = Sunday, February 28, 2027 (2027 is not a leap year)." },
    ],
    faqs: [
      { question: "Does it count weekends?", answer: "Yes, every calendar day counts. To skip weekends, use the Business Day Calculator." },
      { question: "Is the start date included?", answer: "No. Adding 1 day to Monday gives Tuesday." },
      { question: "Can I add months instead?", answer: "Use the Date Calculator to add years, months, weeks and days." },
    ],
  },
  "add-hours": {
    intro: "Add or subtract hours from a date and time to see the resulting date, time and weekday.",
    how: [
      "Enter a start date and time, choose Add or Subtract, and enter the hours.",
      "Hours are added as elapsed time, so the result can move to another day.",
      "Across a daylight saving change, the clock time shifts by the extra or missing hour.",
    ],
    examples: [
      { title: "Overnight shift", text: "Monday 9:00 PM + 15 hours = Tuesday 12:00 PM." },
      { title: "Medication schedule", text: "8:00 AM + 8 hours = 4:00 PM, and + 8 more = 12:00 AM the next day." },
    ],
    faqs: [
      { question: "Is adding 24 hours the same as adding 1 day?", answer: "Usually, but not on a daylight saving change. Adding 24 hours adds elapsed time, while adding a day keeps the same clock time." },
      { question: "Which time zone is used?", answer: "Your device's local time zone." },
      { question: "Can I add minutes too?", answer: "Use the Add Time Calculator to add days, hours, minutes and seconds together." },
    ],
  },
  "add-minutes": {
    intro: "Add or subtract minutes from a date and time to find the resulting time.",
    how: [
      "Enter a start date and time, choose Add or Subtract, and enter the minutes.",
      "Every 60 minutes moves the hour forward; every 1,440 minutes is one full day.",
    ],
    examples: [
      { title: "Meeting end", text: "10:45 AM + 135 minutes = 1:00 PM." },
      { title: "Arrival time", text: "11:30 PM + 45 minutes = 12:15 AM the next day." },
    ],
    faqs: [
      { question: "How many minutes are in a day?", answer: "1,440 (24 × 60)." },
      { question: "Can the result be on another date?", answer: "Yes. The result shows the full date and weekday." },
      { question: "Does it handle daylight saving time?", answer: "Yes. Minutes are added as elapsed time in your local time zone." },
    ],
  },
  "add-time": {
    intro: "Add or subtract any combination of days, hours, minutes and seconds from a date and time.",
    how: [
      "Days are added as calendar days, so the clock time stays the same.",
      "Hours, minutes and seconds are then added as elapsed time.",
      "The result shows the full date, time and weekday.",
    ],
    examples: [
      { title: "Long weekend", text: "Friday 4:30 PM + 2 days, 3 hours and 45 minutes = Sunday 8:15 PM." },
      { title: "Counting back", text: "Monday 9:00 AM − 1 day and 30 minutes = Sunday 8:30 AM." },
    ],
    faqs: [
      { question: "Why are days and hours treated differently?", answer: "So that “1 day later” always means the same clock time, even when daylight saving time starts or ends." },
      { question: "Can I subtract time?", answer: "Yes. Choose Subtract as the operation." },
      { question: "What are the limits?", answer: "Up to 100,000 days and very large numbers of hours, minutes and seconds." },
    ],
  },
  "age-calculator": {
    heading: "Age Calculator",
    intro: "Enter a date of birth to get an exact age in years, months and days, plus the total months, weeks and days lived. Add an “as of” date to calculate age on a different day.",
    how: [
      "Whole months are counted from the birth date to the “as of” date; years = months ÷ 12, months = the remainder.",
      "Days = the days left after the last whole month.",
      "Totals are counted in calendar days, so leap years are included.",
      "Leap-day birthdays reach a full year on February 28 in common years.",
    ],
    examples: [
      { title: "Exact age", text: "Born May 15, 1990, as of December 3, 2026: 36 years, 6 months and 18 days (438 months, 1,907 weeks, 13,351 days)." },
      { title: "Age on a past date", text: "Set the “as of” date to find someone's age on their wedding day or first day at work." },
    ],
    faqs: [
      { question: "How is age calculated?", answer: "Age is the number of full years since the date of birth. Months and days are counted after the last birthday." },
      { question: "Is my date of birth saved?", answer: localTime },
      { question: "Can I calculate the age difference between two people?", answer: "Yes, with the Age Difference Calculator." },
    ],
  },
  "age-difference": {
    intro: "Enter two dates of birth to find the age gap in years, months and days, and who is older.",
    how: [
      "The earlier birth date belongs to the older person.",
      "The gap is calculated like an age: whole months between the two dates, split into years and months, then the remaining days.",
    ],
    examples: [
      { title: "Siblings", text: "Born March 2, 1988 and August 20, 1991: the gap is 3 years, 5 months and 18 days (1,266 days)." },
      { title: "Same birthday", text: "Two people born on the same date have an age difference of 0." },
    ],
    faqs: [
      { question: "Does the order of the dates matter?", answer: "No. The tool works out who is older automatically." },
      { question: "Does the age gap change over time?", answer: "No. The difference between two birth dates stays the same throughout life." },
      { question: "Are the dates stored?", answer: localTime },
    ],
  },
  "average-time": {
    intro: "Find the average of several times, such as lap times, race results or call durations. Add or remove as many rows as you need.",
    how: [
      "Each time is converted to seconds.",
      "Average = total seconds ÷ number of times, rounded to the nearest second.",
      "The result is shown as H:MM:SS.",
    ],
    examples: [
      { title: "Three runs", text: "42:15, 44:03 and 41:50 total 2:08:08 (7,688 seconds). 7,688 ÷ 3 ≈ 2,563 seconds = 42:43." },
      { title: "Call durations", text: "Enter each call length as H:MM:SS to find the average call time." },
    ],
    faqs: [
      { question: "What format should I use?", answer: "H:MM:SS (for example 1:05:30) or H:MM (for example 0:45). Minutes and seconds must be 0–59." },
      { question: "How many times can I add?", answer: "Up to 30 rows." },
      { question: "Can I average clock times like 9:00 AM?", answer: "This tool averages durations. Clock times that cross midnight would give misleading averages." },
    ],
  },
  "business-day-calculator": {
    intro: "Count the working days between two dates, or add and subtract business days from a date. Choose whether Saturdays and Sundays count as non-working days.",
    how: [
      "Counting: every date from the start to the end date is checked, both included, and excluded weekend days are skipped.",
      "Adding: the tool steps forward or back one day at a time, counting only working days.",
      "Public holidays are not removed, because they differ by country and employer.",
    ],
    examples: [
      { title: "Two working weeks", text: "Monday, December 7 to Friday, December 18, 2026: 10 business days." },
      { title: "Delivery estimate", text: "Friday, December 4, 2026 + 5 business days = Friday, December 11, 2026." },
    ],
    faqs: [
      { question: "Are the start and end dates included?", answer: "Yes, when counting. If either date falls on an excluded day, it is not counted." },
      { question: "Does it remove public holidays?", answer: "No. Subtract holidays yourself, as they vary by location." },
      { question: "Can I count a six-day working week?", answer: "Yes. Untick “Exclude Saturdays”." },
    ],
  },
  "date-calculator": {
    intro: "Add or subtract years, months, weeks and days from a date. Month ends and leap years are handled automatically.",
    how: [
      "Years are added first, then months, then weeks and days.",
      "If the day doesn't exist in the new month, the last day of that month is used (January 31 + 1 month = February 28 or 29).",
    ],
    examples: [
      { title: "Month end", text: "January 31, 2027 + 1 month = Sunday, February 28, 2027." },
      { title: "Mixed units", text: "March 15, 2026 − 1 year, 2 months, 1 week and 3 days = January 5, 2025." },
    ],
    faqs: [
      { question: "Why does adding a month sometimes land on an earlier day?", answer: "Months have different lengths. When the day doesn't exist, the result moves to the month's last day." },
      { question: "Is 4 weeks the same as 1 month?", answer: "No. 4 weeks is always 28 days; a month is 28–31 days." },
      { question: "Can I add only days?", answer: "Yes, or use the Add Days tool for a simpler form." },
    ],
  },
  "day-counter": {
    intro: "Count the number of days between two dates. Tick “Include the end date” to count both the first and last day.",
    how: [
      "Days = end date − start date, counted in calendar days (daylight saving changes don't affect it).",
      "Including the end date adds 1, which is how you count days in a holiday or a project that runs to the end date.",
      "The result is also shown in weeks and days.",
    ],
    examples: [
      { title: "A whole year", text: "January 1 to December 31, 2026: 364 days, or 365 when the end date is included." },
      { title: "A holiday", text: "A trip from June 1 to June 10 lasts 10 days when both days are counted." },
    ],
    faqs: [
      { question: "Should I include the end date?", answer: "Include it when both days count, such as days of a trip. Leave it out for the time between two dates, such as days until a deadline." },
      { question: "What if the end date is earlier?", answer: "The tool still shows the number of days between them and notes that the dates are reversed." },
      { question: "How do I count only weekdays?", answer: "Use the Business Day Calculator." },
    ],
  },
  "day-of-the-week": {
    intro: "Find the day of the week for any date, past or future, plus the day of the year and the ISO week number.",
    how: [
      "The date is placed on the Gregorian calendar used by most of the world today.",
      "Day of the year counts from January 1 (day 1).",
      "ISO weeks start on Monday; week 1 is the week with the year's first Thursday.",
    ],
    examples: [
      { title: "Historic date", text: "July 4, 1776 was a Thursday." },
      { title: "Millennium", text: "January 1, 2000 was a Saturday." },
    ],
    faqs: [
      { question: "Does it work for dates far in the past?", answer: "Yes, using the Gregorian calendar extended backwards. Countries switched from the Julian calendar at different times, so very old local records may differ." },
      { question: "What is an ISO week number?", answer: "A week numbering system (ISO 8601) used in business and planning, where weeks start on Monday." },
      { question: "How do I know if a year is a leap year?", answer: "The result shows it. Leap years have 366 days." },
    ],
  },
  "days-between-dates": {
    intro: "Calculate how many days are between two dates, and the same period in weeks and days.",
    how: [
      "Days = end date − start date in calendar days.",
      "Optionally include the end date to count both days.",
      "Weeks = days ÷ 7 (whole part); the remainder is the extra days.",
    ],
    examples: [
      { title: "Half a year", text: "March 1 to September 1, 2026: 184 days, or 26 weeks and 2 days." },
      { title: "Leap year", text: "February 28 to March 1 is 2 days in 2024 (a leap year) but 1 day in 2026." },
    ],
    faqs: [
      { question: "Does daylight saving time change the count?", answer: "No. The tool counts calendar dates, not 24-hour periods." },
      { question: "Does it count weekends?", answer: "Yes. For weekdays only, use the Business Day Calculator." },
      { question: "Can I count backwards?", answer: "Yes. If the end date is before the start date, the number of days between them is still shown." },
    ],
  },
  "days-from-today": {
    intro: "Find the date that is a number of days after or before today.",
    how: [
      "Today is taken from your device's date.",
      "Result = today ± the number of days, in calendar days.",
    ],
    examples: [
      { title: "100 days", text: "If today is December 3, 2026, 100 days from today is Saturday, March 13, 2027." },
      { title: "30 days ago", text: "If today is December 3, 2026, 30 days ago was November 3, 2026." },
    ],
    faqs: [
      { question: "Is today counted?", answer: "No. Today is day 0, so 1 day from today is tomorrow." },
      { question: "How far can I go?", answer: "Up to 100,000 days in either direction." },
      { question: "How do I start from a different date?", answer: "Use the Add Days tool and choose any start date." },
    ],
  },
  "days-since-date": {
    intro: "Count how many days have passed since a date. If the date is in the future, the tool shows how many days remain until it.",
    how: [
      "Days since = today − the date, in calendar days.",
      "A future date gives the days until it instead.",
      "Weeks and approximate months are shown too (one month ≈ 30.44 days).",
    ],
    examples: [
      { title: "Since the millennium", text: "From January 1, 2000 to December 3, 2026: 9,833 days." },
      { title: "A future date", text: "Enter next year's holiday to see the days until it." },
    ],
    faqs: [
      { question: "Is today counted?", answer: "No. A date that was yesterday shows 1 day since." },
      { question: "Why are months approximate?", answer: "Months have 28 to 31 days, so days are divided by the average month length of about 30.44 days." },
      { question: "Which date is “today”?", answer: "The current date on your device, in your local time zone." },
    ],
  },
  "download-time-calculator": {
    intro: "Estimate how long a file takes to download from its size and your internet speed.",
    how: [
      "File sizes are in bytes, but internet speeds are in bits: 1 byte = 8 bits.",
      "Time in seconds = file size in bytes × 8 ÷ speed in bits per second.",
      "Decimal units are used: 1 KB = 1,000 bytes and 1 Mbps = 1,000,000 bits per second.",
    ],
    examples: [
      { title: "Game update", text: "5 GB at 100 Mbps: 5 × 8,000 megabits ÷ 100 = 400 seconds, about 6 minutes 40 seconds." },
      { title: "Slow connection", text: "50 GB at 25 Mbps takes 16,000 seconds, about 4 hours 27 minutes." },
    ],
    faqs: [
      { question: "Why is my real download slower?", answer: "Networks lose some capacity to overhead, Wi-Fi interference, other devices and server limits. Expect real speeds below the advertised figure." },
      { question: "What is the difference between MB and Mb?", answer: "MB is megabytes (file size); Mb is megabits (speed). There are 8 megabits in a megabyte." },
      { question: "Does it use 1,000 or 1,024?", answer: "1,000, the decimal standard used by internet providers. Some operating systems show sizes using 1,024, which makes files look slightly smaller." },
    ],
  },
  "hours-and-minutes": {
    intro: "Add and subtract several hours-and-minutes entries to get a total, for timesheets, travel or project time.",
    how: [
      "Each entry is converted to minutes: hours × 60 + minutes.",
      "Entries are added or subtracted, then the total is split back into hours and minutes.",
      "The total is also shown in decimal hours.",
    ],
    examples: [
      { title: "Timesheet", text: "2 h 45 min + 1 h 30 min − 50 min break = 3 h 25 min (3.4167 hours)." },
      { title: "Travel", text: "Add each leg of a journey to get the total travel time." },
    ],
    faqs: [
      { question: "Can the total be negative?", answer: "Yes. If you subtract more than you add, the total is shown with a minus sign." },
      { question: "How do I convert the total to decimal hours?", answer: "It is shown under the total. Decimal hours = total minutes ÷ 60." },
      { question: "How many entries can I add?", answer: "Up to 30." },
    ],
  },
};

export function getToolContent(slug: string): ToolContent {
  const content = toolContent[slug];
  if (!content) throw new Error(`Missing content for tool: ${slug}`);
  return content;
}
