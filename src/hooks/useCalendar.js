import { useMemo } from 'react';
import { generateCalendarDays, getMonthLabelPositions } from '../utils/dateUtils';

export const useCalendar = (month) => {
    const calendarDays = useMemo(() =>
        generateCalendarDays(month), [month]
    );

    const monthLabelPositions = useMemo(() =>
        getMonthLabelPositions(calendarDays), [calendarDays]
    );

    return {
        calendarDays,
        monthLabelPositions
    };
};