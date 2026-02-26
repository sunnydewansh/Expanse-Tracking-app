import React from 'react';
import { Trash2 } from 'lucide-react';

const TransactionList = ({ transactions, onDelete, filter, setFilter }) => {
    const categories = ['All', 'Business', 'Entertainment', 'Food', 'Health', 'Housing', 'Investment', 'Other', 'Salary', 'Transport'];

    return (
        <div className="transaction-list-container glass">
            <div className="list-header">
                <h3>History</h3>
                <select value={filter} onChange={(e) => setFilter(e.target.value)} className="filter-select">
                    {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>

            <ul className="list">
                {transactions.length === 0 ? (
                    <p className="text-muted empty-msg">No transactions found</p>
                ) : (
                    transactions.map(transaction => (
                        <li key={transaction._id} className={transaction.type === 'expense' ? 'minus' : 'plus'}>
                            <div className="item-info">
                                <span className="item-text">{transaction.text}</span>
                                <span className="item-category">{transaction.category}</span>
                            </div>
                            <div className="item-amount">
                                <span>{transaction.type === 'expense' ? '-' : '+'}${Math.abs(transaction.amount)}</span>
                                <button onClick={() => onDelete(transaction._id)} className="delete-btn">
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </li>
                    ))
                )}
            </ul>
        </div>
    );
};

export default TransactionList;
