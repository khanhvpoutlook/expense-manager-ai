import React, { createContext, useState, useEffect, useContext } from 'react';

const ExpenseContext = createContext();

export const useExpense = () => useContext(ExpenseContext);

const INITIAL_EXPENSES = [
    { id: 1, title: 'Đi siêu thị', amount: 120, category: 'Food', date: '2024-03-10' },
    { id: 2, title: 'Đăng ký Netflix', amount: 15, category: 'Entertainment', date: '2024-03-12' },
    { id: 3, title: 'Đổ xăng', amount: 50, category: 'Transport', date: '2024-03-14' },
];

export const ExpenseProvider = ({ children }) => {
    const [expenses, setExpenses] = useState(() => {
        const saved = localStorage.getItem('expenses');
        return saved ? JSON.parse(saved) : INITIAL_EXPENSES;
    });

    useEffect(() => {
        localStorage.setItem('expenses', JSON.stringify(expenses));
    }, [expenses]);

    const addExpense = (expense) => {
        const newExpense = { ...expense, id: Date.now(), amount: parseFloat(expense.amount) };
        setExpenses([newExpense, ...expenses]);
    };

    const deleteExpense = (id) => {
        setExpenses(expenses.filter(e => e.id !== id));
    };

    const totalBalance = expenses.reduce((acc, curr) => acc + curr.amount, 0);

    const getExpensesByCategory = () => {
        return expenses.reduce((acc, curr) => {
            acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
            return acc;
        }, {});
    };

    return (
        <ExpenseContext.Provider value={{ expenses, addExpense, deleteExpense, totalBalance, getExpensesByCategory }}>
            {children}
        </ExpenseContext.Provider>
    );
};
