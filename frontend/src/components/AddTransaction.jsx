import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';

const AddTransaction = ({ onAdd }) => {
    const [text, setText] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('Food');
    const [type, setType] = useState('expense');

    const onSubmit = e => {
        e.preventDefault();

        const newTransaction = {
            text,
            amount: type === 'expense' ? -Math.abs(parseFloat(amount)) : Math.abs(parseFloat(amount)),
            category,
            type
        };

        onAdd(newTransaction);
        setText('');
        setAmount('');
    };

    return (
        <div className="add-transaction-container glass">
            <h3>Add New Transaction</h3>
            <form onSubmit={onSubmit}>
                <div className="form-control">
                    <label htmlFor="text">Text</label>
                    <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter text..." required />
                </div>

                <div className="form-row">
                    <div className="form-control">
                        <label htmlFor="amount">Amount</label>
                        <input type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" required />
                    </div>

                    <div className="form-control">
                        <label htmlFor="type">Type</label>
                        <select value={type} onChange={(e) => setType(e.target.value)}>
                            <option value="expense">Expense</option>
                            <option value="income">Income</option>
                        </select>
                    </div>
                </div>

                <div className="form-control">
                    <label htmlFor="category">Category</label>
                    <select value={category} onChange={(e) => setCategory(e.target.value)}>
                        <option value="Business">Business</option>
                        <option value="Entertainment">Entertainment</option>
                        <option value="Food">Food</option>
                        <option value="Health">Health</option>
                        <option value="Housing">Housing</option>
                        <option value="Investment">Investment</option>
                        <option value="Other">Other</option>
                        <option value="Salary">Salary</option>
                        <option value="Transport">Transport</option>
                    </select>
                </div>

                <button className="btn">
                    <PlusCircle size={20} />
                    <span>Add Transaction</span>
                </button>
            </form>
        </div>
    );
};

export default AddTransaction;
