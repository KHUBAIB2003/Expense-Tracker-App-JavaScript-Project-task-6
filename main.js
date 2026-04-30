import { loadExpenses, saveExpenses, predefinedCategories } from './data.js';
import { addExpense, updateExpense, deleteExpense, getFilteredExpenses, getStats, getChartData } from './expenses.js';
import { populateFilters, renderTable, renderStats } from './ui.js';
import { createCategoryChart, createMonthlyChart } from './charts.js';
import { exportPDF, exportCSV } from './export.js';

// Global state
let expenses = [];
let editingId = null;
let categoryChart, monthlyChart;

// DOM elements
const els = {};
const selectors = {
  amount: '#amount', desc: '#desc', category: '#category', customCategory: '#customCategory',
  date: '#date', addBtn: '#addBtn', clearBtn: '#clearBtn', toggleDark: '#toggleDark',
  stats: '#stats', tableBody: '#expensesTable tbody', monthFilter: '#monthFilter',
  yearFilter: '#yearFilter', exportBtn: '#exportBtn', exportCsvBtn: '#exportCsvBtn', categoryChart: '#categoryChart',
  monthlyChart: '#monthlyChart'
};

export async function init() {
  Object.entries(selectors).forEach(([key, sel]) => {
    els[key] = document.querySelector(sel);
  });
  
  els.date.valueAsDate = new Date();
  expenses = await loadExpenses();
  await renderAll();
  setupEvents();
}

async function setupEvents() {
  els.addBtn.addEventListener('click', handleAddEdit);
  els.clearBtn.addEventListener('click', clearForm);
  els.toggleDark.addEventListener('click', toggleDarkMode);
els.exportBtn.addEventListener('click', () => exportPDF(getFilteredExpenses(expenses, els.monthFilter.value, els.yearFilter.value)));
  els.exportCsvBtn.addEventListener('click', () => exportCSV(getFilteredExpenses(expenses, els.monthFilter.value, els.yearFilter.value)));
  els.monthFilter.addEventListener('change', renderAll);
  els.yearFilter.addEventListener('change', renderAll);
  els.category.addEventListener('change', () => {
    if (els.category.value === '') {
      els.customCategory.classList.remove('hidden');
      els.customCategory.focus();
    } else {
      els.customCategory.classList.add('hidden');
    }
  });
}

function getCategory() {
  return els.category.value || els.customCategory.value.trim() || 'Other';
}

async function handleAddEdit() {
  const amount = parseFloat(els.amount.value);
  if (!amount || !els.desc.value.trim() || !getCategory() || !els.date.value) {
    alert('Please fill all fields!');
    return;
  }

  const expense = { amount, desc: els.desc.value.trim(), category: getCategory(), date: els.date.value };

  if (editingId) {
    expenses = await updateExpense(expenses, editingId, expense);
    editingId = null;
    els.addBtn.textContent = '➕ Add Expense';
  } else {
    expenses = await addExpense(expenses, expense);
  }

  clearForm();
  await renderAll();
}

window.editExpense = async (id) => {
  const expense = expenses.find(e => e.id === id);
  if (expense) {
    editingId = id;
    els.amount.value = expense.amount;
    els.desc.value = expense.desc;
    els.category.value = '';
    els.customCategory.value = expense.category;
    els.date.value = expense.date;
    els.category.dispatchEvent(new Event('change'));
    els.amount.focus();
  }
};

window.deleteExpense = async (id) => {
  if (confirm('Delete this expense?')) {
    expenses = await deleteExpense(expenses, id);
    await renderAll();
  }
};

function clearForm() {
  editingId = null;
  els.addBtn.textContent = '➕ Add Expense';
  els.amount.value = els.desc.value = els.category.value = els.customCategory.value = '';
  els.customCategory.classList.add('hidden');
  els.date.valueAsDate = new Date();
  els.amount.focus();
}

async function renderAll() {
  populateFilters(els.yearFilter, els.monthFilter, expenses);
  const filtered = getFilteredExpenses(expenses, els.monthFilter.value, els.yearFilter.value);
  renderTable(els.tableBody, filtered, window.editExpense, window.deleteExpense);
  const stats = getStats(filtered);
  renderStats(els.stats, stats);
  await renderCharts(filtered);
}

async function renderCharts(filteredExpenses) {
  const ctx1 = els.categoryChart.getContext('2d');
  const ctx2 = els.monthlyChart.getContext('2d');
  const chartData = getChartData(filteredExpenses);
  
  if (categoryChart) categoryChart.destroy();
  if (monthlyChart) monthlyChart.destroy();
  
  categoryChart = createCategoryChart(ctx1, chartData);
  monthlyChart = createMonthlyChart(ctx2, chartData);
}

function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
  els.toggleDark.textContent = document.body.classList.contains('dark-mode') ? '☀️ Light Mode' : '🌙 Dark Mode';
}

// Auto-init
document.addEventListener('DOMContentLoaded', init);

