import { useState } from "react";
import Calendar from "./components/Calendar";
import RecordForm from "./components/RecordForm";
import { useLocalStorage } from "./hooks/useLocalStorage";
import "./App.css";

const INITIAL_DATA = [
    { date: "2025-10-06", poopCount: 2, shower: true },
    { date: "2025-10-07", poopCount: 1, shower: true },
    { date: "2025-10-08", poopCount: 0, shower: false },
];

function App() {
    const [records, setRecords] = useLocalStorage(
        "behaviorRecords",
        INITIAL_DATA
    );
    const [currentMonth, setCurrentMonth] = useState(new Date());

    const handleAddRecord = (newRecord) => {
        const existingRecordIndex = records.findIndex(
            (record) => record.date === newRecord.date
        );

        if (existingRecordIndex >= 0) {
            const updatedRecords = [...records];
            updatedRecords[existingRecordIndex] = newRecord;
            setRecords(updatedRecords);
        } else {
            setRecords([...records, newRecord]);
        }
    };

    const getRecordForDate = (dateString) => {
        return records.find((record) => record.date === dateString);
    };

    return (
        <div className="app">
            <div className="calendar-container">
                <Calendar
                    month={currentMonth}
                    records={records}
                    getRecordForDate={getRecordForDate}
                    onMonthChange={setCurrentMonth}
                />
            </div>

            <div className="form-container">
                <RecordForm onAddRecord={handleAddRecord} />
            </div>
        </div>
    );
}

export default App;
