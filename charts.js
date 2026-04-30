export function createCategoryChart(ctx, data) {
  return new Chart(ctx, {
    type: 'pie',
    data: {
      labels: data.pie.labels,
      datasets: [{ data: data.pie.data, backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'] }]
    },
    options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
  });
}

export function createMonthlyChart(ctx, data) {
  return new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.bar.labels,
      datasets: [{ label: 'Amount', data: data.bar.data, backgroundColor: '#36A2EB' }]
    },
    options: { responsive: true, scales: { y: { beginAtZero: true } } }
  });
}

