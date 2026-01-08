import React, { createContext, useState, useEffect, useContext } from 'react';
import { db } from '../firebase';
import { collection, addDoc, deleteDoc, doc, onSnapshot, query, where } from 'firebase/firestore';
import { useAuth } from './AuthContext';

const ExpenseContext = createContext();

export const useExpense = () => useContext(ExpenseContext);

export const ExpenseProvider = ({ children }) => {
    const [expenses, setExpenses] = useState([]);
    const { currentUser } = useAuth();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!currentUser) {
            setExpenses([]);
            setLoading(false);
            return;
        }

        const q = query(collection(db, 'expenses'), where('uid', '==', currentUser.uid));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const expensesData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setExpenses(expensesData);
            setLoading(false);
        });

        return unsubscribe;
    }, [currentUser]);

    const addExpense = async (expense) => {
        if (!currentUser) return;
        try {
            await addDoc(collection(db, 'expenses'), {
                ...expense,
                amount: parseFloat(expense.amount),
                uid: currentUser.uid,
                createdAt: new Date()
            });
        } catch (error) {
            console.error("Error adding expense: ", error);
        }
    };

    const deleteExpense = async (id) => {
        try {
            await deleteDoc(doc(db, 'expenses', id));
        } catch (error) {
            console.error("Error deleting expense: ", error);
        }
    };

    const totalBalance = expenses.reduce((acc, curr) => acc + curr.amount, 0);

    const getExpensesByCategory = () => {
        return expenses.reduce((acc, curr) => {
            acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
            return acc;
        }, {});
    };

    return (
        <ExpenseContext.Provider value={{ expenses, addExpense, deleteExpense, totalBalance, getExpensesByCategory, loading }}>
            {children}
        </ExpenseContext.Provider>
    );
};
