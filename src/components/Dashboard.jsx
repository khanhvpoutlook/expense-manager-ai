import React from 'react';
import { useExpense } from '../context/ExpenseContext';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const Dashboard = () => {
  const { totalBalance, getExpensesByCategory, expenses } = useExpense();
  const categoryData = getExpensesByCategory();

  const chartData = {
    labels: Object.keys(categoryData),
    datasets: [
      {
        data: Object.values(categoryData),
        backgroundColor: [
          '#6366f1',
          '#a855f7',
          '#ec4899',
          '#ef4444',
          '#f59e0b',
          '#10b981',
        ],
        borderColor: '#1e293b',
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="dashboard-container">
      <div className="stats-grid">
        <div className="card total-balance">
          <h3>Tổng Số Dư</h3>
          <p className="amount">${totalBalance.toFixed(2)}</p>
          <span className="trend positive">+2.4% so với tháng trước</span>
        </div>

        <div className="card chart-card">
          <h3>Chi Tiêu Theo Danh Mục</h3>
          <div className="chart-container">
            {Object.keys(categoryData).length > 0 ? (
              <Doughnut data={chartData} options={{ maintainAspectRatio: false }} />
            ) : (
              <p style={{ color: 'var(--text-secondary)' }}>Chưa có giao dịch</p>
            )}
          </div>
        </div>
      </div>

      <div className="card recent-transactions">
        <h3>Giao Dịch Gần Đây</h3>
        <ul>
          {expenses.slice(0, 5).map(expense => (
            <li key={expense.id} className="transaction-item flex-between">
              <div>
                <strong style={{ display: 'block' }}>{expense.title}</strong>
                <small style={{ color: 'var(--text-secondary)' }}>{expense.date} • {expense.category}</small>
              </div>
              <span className="expense-amount">-${expense.amount}</span>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        .dashboard-container {
          display: grid;
          gap: 1.5rem;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
        }
        .total-balance .amount {
          font-size: 2.5rem;
          font-weight: 700;
          margin: 0.5rem 0;
          background: var(--accent-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .trend {
          font-size: 0.875rem;
          color: var(--success-color);
        }
        .chart-container {
          height: 200px;
          position: relative;
        }
        .transaction-item {
          padding: 1rem 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .transaction-item:last-child {
          border-bottom: none;
        }
        .expense-amount {
          color: var(--text-primary);
          font-weight: 600;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
