export function exportCSV(expenses) {
  const headers = ['Date', 'Description', 'Category', 'Amount'];
  const rows = expenses.map(e => [
    new Date(e.date).toLocaleDateString(),
    `"${e.desc.replace(/"/g, '""')}"`,
    e.category,
    e.amount.toFixed(2)
  ]);
  const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `expenses_${new Date().toISOString().slice(0,10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function exportPDF(expenses) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // Title
  doc.setFontSize(18);
  doc.text('Expense Report', 14, 22);

  // Date & Total
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const today = new Date().toLocaleDateString();
  doc.setFontSize(11);
  doc.setTextColor(100);
  doc.text(`Generated: ${today}`, 14, 30);
  doc.text(`Total: ₹${total.toFixed(2)}`, 14, 36);

  // Table
  const body = expenses.map(e => [
    new Date(e.date).toLocaleDateString(),
    e.desc,
    e.category,
    `₹${e.amount.toFixed(2)}`
  ]);

  doc.autoTable({
    startY: 42,
    head: [['Date', 'Description', 'Category', 'Amount']],
    body,
    theme: 'grid',
    headStyles: { fillColor: [79, 172, 254], textColor: 255 },
    alternateRowStyles: { fillColor: [245, 245, 245] },
    styles: { fontSize: 10, cellPadding: 3 },
    columnStyles: {
      0: { cellWidth: 30 },
      1: { cellWidth: 'auto' },
      2: { cellWidth: 35 },
      3: { cellWidth: 25, halign: 'right' }
    }
  });

  doc.save(`expenses_${new Date().toISOString().slice(0,10)}.pdf`);
}

