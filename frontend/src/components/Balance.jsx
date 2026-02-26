import React from 'react';

const Balance = ({ balance }) => {
    const sign = balance < 0 ? '-' : '';
    const isNegative = balance < 0;

    return (
        <div className="balance-card glass">
            <h4>YOUR BALANCE</h4>
            <h1 className={isNegative ? 'text-expense' : 'text-income'}>
                ${sign}{Math.abs(balance).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h1>
        </div>
    );
};

export default Balance;
