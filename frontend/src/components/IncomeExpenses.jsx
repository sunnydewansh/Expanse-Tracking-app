import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const IncomeExpenses = ({ income, expense }) => {
    return (
        <div className="inc-exp-container">
            <div className="glass card income-card">
                <div className="card-header">
                    <TrendingUp color="#22c55e" size={20} />
                    <h4>INCOME</h4>
                </div>
                <p className="money plus">+${income.toLocaleString()}</p>
            </div>
            <div className="glass card expense-card">
                <div className="card-header">
                    <TrendingDown color="#ef4444" size={20} />
                    <h4>EXPENSE</h4>
                </div>
                <p className="money minus">-${expense.toLocaleString()}</p>
            </div>
        </div>
    );
};

export default IncomeExpenses;
