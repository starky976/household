import { Balance, Transaction } from '../types/index';

export function financialCalculations(transactions: Transaction[]):Balance {
    return transactions.reduce((sum, transactions) => {
        if (transactions.type === 'income') {
            sum.income += transactions.amount;
        }
        if (transactions.type === 'expense') {
            sum.expense += transactions.amount;
        }
        sum.balance = sum.income - sum.expense;
        return sum;
    }, { income: 0, expense: 0, balance: 0 });
}
//日毎の収支計算
export function dailyFinancialCalculations(transactions: Transaction[]): { [key: string]: Balance } {

    // transactionsを月ごとにグループ化して収支を計算
    return transactions.reduce((acc, transaction) => {
        const day = transaction.date;
        // { "2023-01": { income: 0, expense: 0, balance: 0 } }

        if (!acc[day]) {
            acc[day] = { income: 0, expense: 0, balance: 0 };
        }
        if (transaction.type === 'income') {
            acc[day].income += transaction.amount;
        }
        if (transaction.type === 'expense') {
            acc[day].expense += transaction.amount;
        }
        acc[day].balance = acc[day].income - acc[day].expense;
        return acc;
    }, {} as { [key: string]: Balance });
}