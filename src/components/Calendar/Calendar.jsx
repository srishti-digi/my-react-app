import React from "react";
import styles from "./Calendar.module.css";

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function Calendar({ date }) {
  const selectedDate = new Date(date);

  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();
  const day = selectedDate.getDate();

  // First day of the month
  const firstDay = new Date(year, month, 1).getDay();

  // Total days in month
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Build calendar grid
  const calendarDays = [];
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  return (
    <div className={styles.calendar}>
      {/* Header */}
      <div className={styles.header}>
        {selectedDate.toLocaleString("default", { month: "long" })} {year}
      </div>

      {/* Days of week */}
      <div className={styles.daysRow}>
        {daysOfWeek.map((d) => (
          <div key={d} className={styles.dayName}>
            {d}
          </div>
        ))}
      </div>

      {/* Date grid */}
      <div className={styles.grid}>
        {calendarDays.map((d, i) => (
          <div
            key={i}
            className={`${styles.cell} ${
              d === day ? styles.highlight : ""
            }`}
          >
            {d ?? ""}
          </div>
        ))}
      </div>
    </div>
  );
}
