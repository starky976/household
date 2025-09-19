import React, { useEffect, useState } from 'react';
import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import NoMatch from './pages/NoMatch';
import Report from './pages/Report';
import Home from './pages/Home';
import AppLayout from './components/layout/AppLayout';
import theme from './theme/theme';
import { ThemeProvider } from '@emotion/react';
import { CssBaseline } from '@mui/material';
import { Transaction } from './types/index';
import { collection, getDocs } from 'firebase/firestore';
import { db } from './firebase';
import { format } from 'date-fns';
import { formatMonth } from './utils/format';

function App() {
  // Firebaseのエラー型ガード
  function isFirebaseError(error: unknown): error is { code: string; message: string } {
    return typeof error === 'object' && error !== null && 'code' in error && 'message' in error;
  }
  // 取引データの状態管理
  const [transaction, setTransaction] = useState<Transaction[]>([]);
  // 現在の月の状態管理
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // 現在の月の取引をフィルタリング
  const monthlyTransactions = transaction.filter((transaction) =>
    transaction.date.startsWith(formatMonth(currentMonth))
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Firestoreからデータを取得
        const querySnapshot = await getDocs(collection(db, "Transactions"));
        const transactionData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as Transaction[];
        setTransaction(transactionData);
        
      } catch (error) {
        // エラー処理
        if (isFirebaseError(error)) {
          // Firebaseのエラーコードに基づく処理
          console.error(`Firebase Error Code: ${error.code}, Message: ${error.message}`);
        } else {
          // その他のエラー処理
          console.error('An unexpected error occurred:', error);
        }
      }
    };
    fetchData();
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline/>
      <Router>
        <Routes>
          <Route path='/' element={<AppLayout />}>
            <Route index element={<Home monthlyTransactions={monthlyTransactions} setCurrentMonth={setCurrentMonth}/>} />
            <Route path="/report" element={<Report />} />
            <Route path="*" element={<NoMatch />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
