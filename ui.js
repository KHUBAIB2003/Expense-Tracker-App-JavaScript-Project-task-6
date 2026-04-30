import { predefinedCategories } from './data.js';

export function populateFilters(yearFilter, monthFilter, expenses) {
  const years = [...new Set(expenses.map(e => new Date(e.date).getFullYear()))].sort((a, b) => b - a);
  const months = ['All', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  yearFilter.innerHTML = '<option value="">All Years</option>' + years.map(y => `<option value="${y}">${y}</option>`).join('');
  monthFilter.innerHTML = months.map((m, i) => `<option value="${i === 0 ? '' : i}">${m}</option>`).join('');
}

export function renderTable(tableBody, filteredExpenses, editExpense, deleteExpense) {
  tableBody.innerHTML = filteredExpenses.map(exp => `
    <tr>
      <td>${new Date(exp.date).toLocaleDateString()}</td>
      <td>${exp.desc}</td>
      <td>${exp.category}</td>
      <td>₹${exp.amount.toFixed(2)}</td>
      <td>
        <button onclick="editExpense('${exp.id}')">✏️ Edit</button>
        <button class="danger" onclick="deleteExpense('${exp.id}')">🗑️ Delete</button>
      </td>
    </tr>
  `).join('');
}

export function renderStats(statsEl, stats) {
  statsEl.innerHTML = `
    <div class="stat-card">
      <div class="stat-number">₹${stats.total.toFixed(2)}</div>
      <div>Total Spent</div>
    </div>
    ${stats.categories.slice(0, 3).map(([cat, amt]) => `
      <div class="stat-card">
        <div class="stat-number">₹${amt.toFixed(2)}</div>
        <div>${cat}</div>
      </div>
    `).join('')}
  `;
}

export function updateCharts(categoryChart, monthlyChart, chartData) {
  if (categoryChart) categoryChart.destroy();
  if (monthlyChart) monthlyChart.destroy();
}

