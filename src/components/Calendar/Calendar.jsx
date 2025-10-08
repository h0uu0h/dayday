/* eslint-disable react/prop-types */
import DayCell from "../DayCell";
import { useCalendar } from "../../hooks/useCalendar";
import { MONTH_NAMES, WEEK_DAYS } from "../../utils/dateUtils";
import "./Calendar.css";

const Calendar = ({ month, getRecordForDate, onMonthChange }) => {
    const { calendarDays, monthLabelPositions } = useCalendar(month);

    const goToPreviousMonth = () => {
        onMonthChange(new Date(month.getFullYear(), month.getMonth() - 1, 1));
    };

    const goToNextMonth = () => {
        onMonthChange(new Date(month.getFullYear(), month.getMonth() + 1, 1));
    };

    return (
        <div className="calendar">
            <div className="calendar-header">
                <button className="nav-button" onClick={goToPreviousMonth}>
                    ‹
                </button>
                <h2>
                    {MONTH_NAMES[month.getMonth()]} {month.getFullYear()}
                </h2>
                <button className="nav-button" onClick={goToNextMonth}>
                    ›
                </button>
            </div>

            <div className="calendar-grid">
                <div className="weekdays-header">
                    {WEEK_DAYS.map((day) => (
                        <div key={day} className="weekday">
                            {day}
                        </div>
                    ))}
                </div>

                <div className="days-grid">
                    {calendarDays.map((day, index) => {
                        const record = getRecordForDate(day.dateString);
                        const isFirstDayOfMonth =
                            day.isCurrentMonth && day.date.getDate() === 1;
                        const weekIndex = Math.floor(index / 7);
                        const showMonthLabel =
                            isFirstDayOfMonth &&
                            monthLabelPositions.includes(weekIndex);

                        return (
                            <DayCell
                                key={day.dateString}
                                day={day}
                                record={record}
                                showMonthLabel={showMonthLabel}
                            />
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Calendar;
