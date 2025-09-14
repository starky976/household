import React from 'react';
import { Box } from '@mui/material';
import Calender from '../components/layout/Calender';
import MonthlySummary from '../components/layout/MonthlySammary';
import TransactionForm from '../components/layout/TransacrionForm';
import TransactionMenu from '../components/layout/TransactionMenu';
import { Transaction } from '../types/index';

interface HomeProps {
    monthlyTransactions: Transaction[],
    setCurrentMonth: React.Dispatch<React.SetStateAction<Date>>,
}

// const Home = () => {
const Home = ({ monthlyTransactions,setCurrentMonth } : HomeProps) => {
    return (
        <Box sx={{display:'flex'}}>
            {/* 左側 */}
            <Box sx={{flexGrow:1}}>
                <MonthlySummary monthlyTransactions={monthlyTransactions} />
                <Calender monthlyTransactions={monthlyTransactions} setCurrentMonth={setCurrentMonth}/>
            </Box>
            <Box>
                <TransactionMenu/>
                {/* <TransactionForm/> */}
            </Box>
            
        </Box>
    );
};

export default Home;