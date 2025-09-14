import React from 'react';

type TransactionMenuProps = {
    onAdd?: () => void;
    onEdit?: () => void;
    onDelete?: () => void;
};

const TransactionMenu: React.FC<TransactionMenuProps> = ({
    onAdd,
    onEdit,
    onDelete,
}) => {
    return (
        <div className="transaction-menu">
            <button onClick={onAdd}>Add Transaction</button>
            <button onClick={onEdit}>Edit Transaction</button>
            <button onClick={onDelete}>Delete Transaction</button>
        </div>
    );
};

export default TransactionMenu;