import React from 'react';
import { Wallet } from 'lucide-react';

const Header = () => {
    return (
        <header className="header glass">
            <div className="logo">
                <Wallet size={32} color="#6366f1" />
                <h2>Expense Tracker</h2>
            </div>
            <p className="text-muted">Master your finances with ease</p>
        </header>
    );
};

export default Header;
