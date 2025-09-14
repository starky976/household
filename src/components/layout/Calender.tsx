import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import React, { useState } from 'react';
import { DatesSetArg, EventContentArg } from '@fullcalendar/core';
import jaLocale from '@fullcalendar/core/locales/ja';

import "../../../src/calendar.css";
import { dailyFinancialCalculations } from '../../utils/financialCalculations';
import { Balance, CalenderContent, Transaction } from '../../types';
import { formatAmount } from '../../utils/format';
import { set } from 'date-fns';

interface CalenderProps {
    monthlyTransactions: Transaction[],
    setCurrentMonth: React.Dispatch<React.SetStateAction<Date>>,
}

const Calender: React.FC<CalenderProps> = ({ monthlyTransactions,setCurrentMonth }) => {
    const events = [
        { title: 'Event 2', date: '2025-09-07', income: 5000, expense: 2000, balance: 3000 },
    ];
    const dailyBalance = dailyFinancialCalculations(monthlyTransactions);
    console.log(dailyBalance);

    // カレンダーイベントの作成
    const createCalendarEvents = (dailyBalance: Record<string, Balance>): CalenderContent[] => {
        return Object.keys(dailyBalance).map((date) => {
            const dailyData = dailyBalance[date];
            return {
                start: date,
                income: formatAmount(dailyData.income),
                expense: formatAmount(dailyData.expense),
                balance: formatAmount(dailyData.balance),
            };
        }
        );
    }
    const calendarEvents = createCalendarEvents(dailyBalance);

    // カレンダーの月が変更されたときに呼ばれる関数
    const handleDateSet = (dateInfo: DatesSetArg) => {
        setCurrentMonth(dateInfo.view.currentStart);
    }

    // イベントの内容をカスタマイズする関数
    const renderEventContent = (eventInfo: EventContentArg) => {
        return (
            <div>
                <div className='money' id='event-income'>{eventInfo.event.extendedProps.income}</div>
                <div className='money' id='event-expense'>{eventInfo.event.extendedProps.expense}</div>
                <div className='money' id='event-balance'>{eventInfo.event.extendedProps.balance}</div>
            </div>
        );
    };
    return (
        <FullCalendar
            locale={jaLocale}
            plugins={[dayGridPlugin]}
            initialView="dayGridMonth"
            height="auto"
            events={calendarEvents}
            eventContent={renderEventContent}
            datesSet={handleDateSet}
        />
    );
};

export default Calender;