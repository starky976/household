import { format } from 'date-fns';
// 日付を"yyyy-MM"形式にフォーマットする関数
export function formatMonth(date: Date | string): string {
    return format(new Date(date), 'yyyy-MM');
}
// 金額を10,000のようにカンマ区切りにする関数
export function formatAmount(amount: number): string {
    return amount.toLocaleString();
}
