export type TransactionType = 'income' | 'expense';
export type incomeCategory = '給料' | '副業' | 'その他';
export type expenseCategory = '食費' | '住居費' | '光熱費' | '通信費' | '交通費' | '趣味・娯楽' | '美容・衣服' | '医療・保険' | '教育・教養' | '交際費' | 'その他';

export interface Transaction {
    id: string;
    amount: number;
    category: incomeCategory | expenseCategory;
    date: string;
    type: TransactionType;
}
export interface Balance {
    income: number;
    expense: number;
    balance: number;
}
export interface CalenderContent {
    start: string;
    income: string;
    expense: string;
    balance: string;
}
