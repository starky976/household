import React, { useState } from 'react';

type TransactionFormProps = {
    onSubmit: (data: { description: string; amount: number }) => void;
};

const TransactionForm: React.FC<TransactionFormProps> = ({ onSubmit }) => {
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState<number | ''>('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (description && amount !== '') {
            onSubmit({ description, amount: Number(amount) });
            setDescription('');
            setAmount('');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>
                    Description:
                    <input
                        type="text"
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        required
                    />
                </label>
            </div>
            <div>
                <label>
                    Amount:
                    <input
                        type="number"
                        value={amount}
                        onChange={e => setAmount(e.target.value === '' ? '' : Number(e.target.value))}
                        required
                    />
                </label>
            </div>
            <button type="submit">Add Transaction</button>
        </form>
    );
};

export default TransactionForm;