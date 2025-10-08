export const MONTH_NAMES = ["一月", "二月", "三月", "四月", "五月", "六月",
    "七月", "八月", "九月", "十月", "十一月", "十二月"];

export const WEEK_DAYS = ["一", "二", "三", "四", "五", "六", "日"];

export const generateCalendarDays = (month) => {
    const year = month.getFullYear();
    const monthIndex = month.getMonth();

    const firstDay = new Date(year, monthIndex, 1);
    const lastDay = new Date(year, monthIndex + 1, 0);
    const firstDayOfWeek = firstDay.getDay();
    const adjustedFirstDayOfWeek = firstDayOfWeek === 0 ? 7 : firstDayOfWeek;

    const daysFromPrevMonth = adjustedFirstDayOfWeek - 1;
    const totalCells = 42;
    const daysFromNextMonth = totalCells - (lastDay.getDate() + daysFromPrevMonth);

    const days = [];

    // 添加上个月的天数
    const prevMonthLastDay = new Date(year, monthIndex, 0).getDate();
    for (let i = daysFromPrevMonth; i > 0; i--) {
        const date = new Date(year, monthIndex - 1, prevMonthLastDay - i + 1);
        days.push({
            date,
            isCurrentMonth: false,
            dateString: date.toISOString().split('T')[0]
        });
    }

    // 添加当月的天数
    for (let i = 1; i <= lastDay.getDate(); i++) {
        const date = new Date(year, monthIndex, i);
        days.push({
            date,
            isCurrentMonth: true,
            dateString: date.toISOString().split('T')[0]
        });
    }

    // 添加下个月的天数
    for (let i = 1; i <= daysFromNextMonth; i++) {
        const date = new Date(year, monthIndex + 1, i);
        days.push({
            date,
            isCurrentMonth: false,
            dateString: date.toISOString().split('T')[0]
        });
    }

    return days;
};

export const getMonthLabelPositions = (calendarDays) => {
    const weeks = [];
    for (let i = 0; i < 6; i++) {
        weeks.push(calendarDays.slice(i * 7, (i + 1) * 7));
    }

    const monthPositions = [];
    let currentMonth = null;

    weeks.forEach((week, weekIndex) => {
        const firstDayOfWeek = week[0];
        if (firstDayOfWeek.isCurrentMonth && firstDayOfWeek.date.getDate() <= 7) {
            if (firstDayOfWeek.date.getMonth() !== currentMonth) {
                monthPositions.push(weekIndex);
                currentMonth = firstDayOfWeek.date.getMonth();
            }
        }
    });

    return monthPositions;
};