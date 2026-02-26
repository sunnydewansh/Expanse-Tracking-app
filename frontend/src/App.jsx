import { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header';
import Balance from './components/Balance';
import IncomeExpenses from './components/IncomeExpenses';
import TransactionList from './components/TransactionList';
import AddTransaction from './components/AddTransaction';
import StatsChart from './components/StatsChart';
import './App.css';

function App() {
    const [transactions, setTransactions] = useState([]);
    const [stats, setStats] = useState({ balance: 0, income: 0, expense: 0, categoryStats: {} });
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All');

    const fetchTransactions = async () => {
        try {
            const res = await axios.get('/api/transactions');
            setTransactions(res.data.data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchStats = async () => {
        try {
            const res = await axios.get('/api/transactions/stats');
            setStats(res.data.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchTransactions();
        fetchStats();
    }, []);

    const addTransaction = async (transaction) => {
        try {
            await axios.post('/api/transactions', transaction);
            fetchTransactions();
            fetchStats();
        } catch (err) {
            console.error(err);
        }
    };

    const deleteTransaction = async (id) => {
        try {
            await axios.delete(`/api/transactions/${id}`);
            fetchTransactions();
            fetchStats();
        } catch (err) {
            console.error(err);
        }
    };

    const filteredTransactions = filter === 'All'
        ? transactions
        : transactions.filter(t => t.category === filter);

    return (
        <div className="container">
            <Header />
            <div className="grid">
                <div className="main-content">
                    <Balance balance={stats.balance} />
                    <IncomeExpenses income={stats.income} expense={stats.expense} />

                    <div className="stats-section glass">
                        <h3>Spending by Category</h3>
                        <StatsChart categoryStats={stats.categoryStats} />
                    </div>

                    <AddTransaction onAdd={addTransaction} />
                </div>

                <div className="side-content">
                    <TransactionList
                        transactions={filteredTransactions}
                        onDelete={deleteTransaction}
                        filter={filter}
                        setFilter={setFilter}
                    />
                </div>
            </div>
        </div>
    );
}

export default App;
