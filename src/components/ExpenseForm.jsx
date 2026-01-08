import React, { useState } from 'react';
import { useExpense } from '../context/ExpenseContext';

const ExpenseForm = () => {
    const { addExpense } = useExpense();
    const [formData, setFormData] = useState({
        title: '',
        amount: '',
        category: 'Food',
        date: new Date().toISOString().split('T')[0]
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.title || !formData.amount) return;

        addExpense(formData);
        setFormData({ ...formData, title: '', amount: '' });
    };

    return (
        <div className="card">
            <h3>Thêm Chi Tiêu Mới</h3>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Tên chi tiêu (vd: Cà phê)"
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                />
                <input
                    type="number"
                    placeholder="Số tiền ($)"
                    value={formData.amount}
                    onChange={e => setFormData({ ...formData, amount: e.target.value })}
                />
                <select
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                >
                    <option value="Food">Ăn uống</option>
                    <option value="Transport">Di chuyển</option>
                    <option value="Entertainment">Giải trí</option>
                    <option value="Bills">Hóa đơn</option>
                    <option value="Shopping">Mua sắm</option>
                    <option value="Other">Khác</option>
                </select>
                <input
                    type="date"
                    value={formData.date}
                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                />
                <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                    Thêm Chi Tiêu
                </button>
            </form>
        </div>
    );
};

export default ExpenseForm;
