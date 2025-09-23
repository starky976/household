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
import interactionPlugin, { DateClickArg } from '@fullcalendar/interaction';

interface CalenderProps {
    monthlyTransactions: Transaction[],
    setCurrentMonth: React.Dispatch<React.SetStateAction<Date>>,
    setCurrentDay: React.Dispatch<React.SetStateAction<string>>,
}

const Calender: React.FC<CalenderProps> = ({ monthlyTransactions,setCurrentMonth,setCurrentDay }) => {
    const dailyBalance = dailyFinancialCalculations(monthlyTransactions);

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
    // 日付がクリックされたときに呼ばれる関数
    const handleDateClick = (dateInfo:DateClickArg) => {
        setCurrentDay(dateInfo.dateStr);
    };
    return (
        <FullCalendar
            locale={jaLocale}
            plugins={[dayGridPlugin, interactionPlugin]}
            initialView="dayGridMonth"
            height="auto"
            events={calendarEvents}
            eventContent={renderEventContent}
            datesSet={handleDateSet}
            dateClick={handleDateClick}
        />
    );
};

export default Calender;