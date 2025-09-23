import React from 'react';
import { Box } from '@mui/material';
import Calender from '../components/layout/Calender';
import MonthlySummary from '../components/layout/MonthlySammary';
import TransactionForm from '../components/layout/TransacrionForm';
import TransactionMenu from '../components/layout/TransactionMenu';
import { Transaction } from '../types/index';
import { format } from 'date-fns';
import { cu } from '@fullcalendar/core/internal-common';

interface HomeProps {
    monthlyTransactions: Transaction[],
    setCurrentMonth: React.Dispatch<React.SetStateAction<Date>>,
}

// const Home = () => {
const Home = ({ monthlyTransactions,setCurrentMonth } : HomeProps) => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const [cureentDay, setCurrentDay] = React.useState<string>(today);

    // 月のデータから日ごとのデータを抽出し、日ごとの収支を計算する
    const dailyTransactions = monthlyTransactions.filter((transaction) => {
        return transaction.date === cureentDay;
    });

    
    return (
        <Box sx={{display:'flex'}}>
            {/* 左側 */}
            <Box sx={{flexGrow:1}}>
                <MonthlySummary monthlyTransactions={monthlyTransactions} />
                <Calender 
                monthlyTransactions={monthlyTransactions} 
                setCurrentMonth={setCurrentMonth}
                setCurrentDay={setCurrentDay}
                />
            </Box>
            <Box>
                <TransactionMenu
                 dailyTransactions={dailyTransactions}
                 cureentDay={cureentDay}
                 />
                {/* <TransactionForm/> */}
            </Box>
            
        </Box>
    );
};

export default Home;