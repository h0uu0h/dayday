/* eslint-disable react/prop-types */
import { PoopIndicator, ShowerIndicator } from "../Visualization";
import { MONTH_NAMES } from "../../utils/dateUtils";
import "./DayCell.css";

const DayCell = ({ day, record, showMonthLabel }) => {
    return (
        <div
            className={`day-cell ${
                day.isCurrentMonth ? "current-month" : "other-month"
            }`}>
            {showMonthLabel && (
                <div className="month-label">
                    {MONTH_NAMES[day.date.getMonth()]}
                </div>
            )}
            <div className="date-number">{day.date.getDate()}</div>

            {record && (
                <div className="day-visualization">
                    <PoopIndicator count={record.poopCount} />
                    <ShowerIndicator hasShower={record.shower} />
                </div>
            )}
        </div>
    );
};

export default DayCell;
