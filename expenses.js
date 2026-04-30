import { saveExpenses } from './data.js';

// CRUD operations using Array methods
export async function addExpense(expenses, expense) {
  const newExpenses = [...expenses, { ...expense, id: Date.now().toString() }];
  await saveExpenses(newExpenses);
  return newExpenses;
}

export async function updateExpense(expenses, id, updated) {
  const index = expenses.findIndex(e => e.id === id);
  if (index === -1) return expenses;
  const newExpenses = [...expenses.slice(0, index), { ...updated, id }, ...expenses.slice(index + 1)];
  await saveExpenses(newExpenses);
  return newExpenses;
}

export async function deleteExpense(expenses, id) {
  const newExpenses = expenses.filter(e => e.id !== id);
  await saveExpenses(newExpenses);
  return newExpenses;
}

export function getFilteredExpenses(expenses, month, year) {
  return expenses
    .filter(e => !month || new Date(e.date).getMonth() == month)
    .filter(e => !year || new Date(e.date).getFullYear() == year);
}

export function getStats(expenses) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const categories = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});
  return { total, categories: Object.entries(categories) };
}

export function getChartData(expenses) {
  // Category pie data
  const catData = Object.entries(expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {})).map(([label, data]) => ({ label, data }));

  // Monthly bar data
  const monthlyData = {};
  expenses.forEach(e => {
    const date = new Date(e.date);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    monthlyData[key] = (monthlyData[key] || 0) + e.amount;
  });
  const sortedMonths = Object.entries(monthlyData).sort(([a], [b]) => a.localeCompare(b));

  return {
    pie: {
      labels: catData.map(d => d.label),
      data: catData.map(d => d.data)
    },
    bar: {
      labels: sortedMonths.map(([k]) => new Date(k + '-01').toLocaleDateString('en-US', { month: 'short', year: 'numeric' })),
      data: sortedMonths.map(([, v]) => v)
    }
  };
}

