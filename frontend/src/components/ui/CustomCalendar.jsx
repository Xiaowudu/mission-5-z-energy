import { useState } from "react";

export default function CustomCalendar({ selectedDate, onDateChange }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const dayNames = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];

  // Get days in month
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay(); // 0 = Sunday

    return { daysInMonth, startingDayOfWeek };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);

  // Adjust so Monday is first (0 = Monday)
  const adjustedStart = startingDayOfWeek === 0 ? 6 : startingDayOfWeek - 1;

  // Build calendar grid
  const calendarDays = [];

  // Empty cells before month starts
  for (let i = 0; i < adjustedStart; i++) {
    calendarDays.push(null);
  }

  // Days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  const handleDateClick = (day) => {
    if (!day) return;
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const selected = new Date(year, month, day);
    const formatted = selected.toISOString().split("T")[0]; // YYYY-MM-DD
    onDateChange(formatted);
  };

  const previousMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1),
    );
  };

  const nextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1),
    );
  };

  const isSelectedDate = (day) => {
    if (!day || !selectedDate) return false;
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const dateStr = new Date(year, month, day).toISOString().split("T")[0];
    return dateStr === selectedDate;
  };

  return (
    <div
      style={{
        border: "3px solid #FF6600",
        borderRadius: 12,
        padding: 20,
        background: "white",
        maxWidth: 400,
        margin: "0 auto",
      }}
    >
      {/* Month Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <button
          onClick={previousMonth}
          style={{
            background: "none",
            border: "none",
            fontSize: 18,
            cursor: "pointer",
            padding: "5px 10px",
          }}
        >
          &#8249;
        </button>

        <div style={{ fontWeight: "bold", fontSize: 16 }}>
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </div>

        <button
          onClick={nextMonth}
          style={{
            background: "none",
            border: "none",
            fontSize: 18,
            cursor: "pointer",
            padding: "5px 10px",
          }}
        >
          &#8250;
        </button>
      </div>

      {/* Day Labels */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: 8,
          marginBottom: 10,
        }}
      >
        {dayNames.map((day) => (
          <div
            key={day}
            style={{
              textAlign: "center",
              fontSize: 12,
              color: "#999",
              fontWeight: "bold",
            }}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: 8,
        }}
      >
        {calendarDays.map((day, index) => (
          <div
            key={index}
            onClick={() => handleDateClick(day)}
            style={{
              aspectRatio: "1",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: day ? "pointer" : "default",
              borderRadius: 8,
              background: isSelectedDate(day) ? "#4B0082" : "transparent",
              color: isSelectedDate(day) ? "white" : "#333",
              fontWeight: isSelectedDate(day) ? "bold" : "normal",
              fontSize: 14,
              transition: "all 0.2s",
              ":hover": {
                background: day && !isSelectedDate(day) ? "#f5f5f5" : undefined,
              },
            }}
            onMouseEnter={(e) => {
              if (day && !isSelectedDate(day)) {
                e.currentTarget.style.background = "#f5f5f5";
              }
            }}
            onMouseLeave={(e) => {
              if (day && !isSelectedDate(day)) {
                e.currentTarget.style.background = "transparent";
              }
            }}
          >
            {day || ""}
          </div>
        ))}
      </div>
    </div>
  );
}
