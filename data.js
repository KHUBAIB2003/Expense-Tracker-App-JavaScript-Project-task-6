export const predefinedCategories = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Bills', 'Other'];

// Simulate async storage with delay for demo
export async function loadExpenses() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(JSON.parse(localStorage.getItem('expenses')) || []);
    }, 100);
  });
}

export async function saveExpenses(expenses) {
  return new Promise(resolve => {
    setTimeout(() => {
      localStorage.setItem('expenses', JSON.stringify(expenses));
      resolve(true);
    }, 100);
  });
}

