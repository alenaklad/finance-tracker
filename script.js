// Класс для управления данными
class FinanceTracker {
    constructor() {
        this.incomeCategories = [
            'Зарплата',
            'Фриланс',
            'Бизнес',
            'Инвестиции',
            'Подарки',
            'Продажа вещей',
            'Возврат долга',
            'Пассивный доход',
            'Стипендия',
            'Прочее'
        ];

        this.expenseCategories = [
            'Продукты',
            'Транспорт',
            'Жилье',
            'Коммунальные услуги',
            'Одежда',
            'Здоровье',
            'Образование',
            'Развлечения',
            'Рестораны и кафе',
            'Путешествия',
            'Спорт',
            'Красота',
            'Подарки',
            'Техника',
            'Связь и интернет',
            'Страхование',
            'Долги и кредиты',
            'Инвестиции',
            'Благотворительность',
            'Прочее'
        ];

        this.incomes = [];
        this.expenses = [];
        
        this.loadData();
        this.initCharts();
    }

    // Загрузка данных из памяти
    loadData() {
        const savedIncomes = JSON.parse(localStorage.getItem('incomes')) || [];
        const savedExpenses = JSON.parse(localStorage.getItem('expenses')) || [];
        const savedIncomeCategories = JSON.parse(localStorage.getItem('incomeCategories'));
        const savedExpenseCategories = JSON.parse(localStorage.getItem('expenseCategories'));

        if (savedIncomeCategories) {
            this.incomeCategories = savedIncomeCategories;
        }
        if (savedExpenseCategories) {
            this.expenseCategories = savedExpenseCategories;
        }

        this.incomes = savedIncomes;
        this.expenses = savedExpenses;
    }

    // Сохранение данных в память
    saveData() {
        localStorage.setItem('incomes', JSON.stringify(this.incomes));
        localStorage.setItem('expenses', JSON.stringify(this.expenses));
        localStorage.setItem('incomeCategories', JSON.stringify(this.incomeCategories));
        localStorage.setItem('expenseCategories', JSON.stringify(this.expenseCategories));
    }

    // Добавление дохода
    addIncome(amount, category, description, date) {
        const income = {
            id: Date.now(),
            amount: parseFloat(amount),
            category,
            description,
            date,
            timestamp: new Date().toISOString()
        };
        this.incomes.push(income);
        this.saveData();
        return income;
    }

    // Добавление расхода
    addExpense(amount, category, description, date) {
        const expense = {
            id: Date.now(),
            amount: parseFloat(amount),
            category,
            description,
            date,
            timestamp: new Date().toISOString()
        };
        this.expenses.push(expense);
        this.saveData();
        return expense;
    }

    // Удаление дохода
    deleteIncome(id) {
        this.incomes = this.incomes.filter(income => income.id !== id);
        this.saveData();
    }

    // Удаление расхода
    deleteExpense(id) {
        this.expenses = this.expenses.filter(expense => expense.id !== id);
        this.saveData();
    }

    // Добавление категории дохода
    addIncomeCategory(category) {
        if (!this.incomeCategories.includes(category)) {
            this.incomeCategories.push(category);
            this.saveData();
            return true;
        }
        return false;
    }

    // Добавление категории расхода
    addExpenseCategory(category) {
        if (!this.expenseCategories.includes(category)) {
            this.expenseCategories.push(category);
            this.saveData();
            return true;
        }
        return false;
    }

    // Удаление категории дохода
    deleteIncomeCategory(category) {
        const index = this.incomeCategories.indexOf(category);
        if (index > -1) {
            this.incomeCategories.splice(index, 1);
            this.saveData();
            return true;
        }
        return false;
    }

    // Удаление категории расхода
    deleteExpenseCategory(category) {
        const index = this.expenseCategories.indexOf(category);
        if (index > -1) {
            this.expenseCategories.splice(index, 1);
            this.saveData();
            return true;
        }
        return false;
    }

    // Получение общего дохода
    getTotalIncome() {
        return this.incomes.reduce((sum, income) => sum + income.amount, 0);
    }

    // Получение общего расхода
    getTotalExpense() {
        return this.expenses.reduce((sum, expense) => sum + expense.amount, 0);
    }

    // Получение баланса
    getBalance() {
        return this.getTotalIncome() - this.getTotalExpense();
    }

    // Получение доходов по категориям
    getIncomeByCategory() {
        const result = {};
        this.incomes.forEach(income => {
            result[income.category] = (result[income.category] || 0) + income.amount;
        });
        return result;
    }

    // Получение расходов по категориям
    getExpenseByCategory() {
        const result = {};
        this.expenses.forEach(expense => {
            result[expense.category] = (result[expense.category] || 0) + expense.amount;
        });
        return result;
    }

    // Инициализация графиков
    initCharts() {
        this.charts = {
            income: null,
            expense: null,
            history: null,
            incomeByCategory: null,
            expenseByCategory: null
        };
    }

    // Уничтожение графика
    destroyChart(chartName) {
        if (this.charts[chartName]) {
            this.charts[chartName].destroy();
            this.charts[chartName] = null;
        }
    }
}

// Создание экземпляра приложения
const tracker = new FinanceTracker();

// DOM элементы
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');

// Переключение вкладок
tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabName = button.getAttribute('data-tab');
        
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        button.classList.add('active');
        document.getElementById(tabName).classList.add('active');
        
        // Обновление при переключении вкладок
        if (tabName === 'dashboard') {
            updateDashboard();
        } else if (tabName === 'income') {
            updateIncomeTab();
        } else if (tabName === 'expense') {
            updateExpenseTab();
        } else if (tabName === 'categories') {
            updateCategoriesTab();
        }
    });
});

// Модальные окна
const incomeModal = document.getElementById('incomeModal');
const expenseModal = document.getElementById('expenseModal');
const addIncomeBtn = document.getElementById('addIncomeBtn');
const addExpenseBtn = document.getElementById('addExpenseBtn');

addIncomeBtn.addEventListener('click', () => {
    openModal('incomeModal');
    populateIncomeCategories();
    document.getElementById('incomeDate').valueAsDate = new Date();
});

addExpenseBtn.addEventListener('click', () => {
    openModal('expenseModal');
    populateExpenseCategories();
    document.getElementById('expenseDate').valueAsDate = new Date();
});

// Закрытие модальных окон
document.querySelectorAll('.close').forEach(closeBtn => {
    closeBtn.addEventListener('click', () => {
        const modalId = closeBtn.getAttribute('data-modal');
        closeModal(modalId);
    });
});

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        closeModal(e.target.id);
    }
});

function openModal(modalId) {
    document.getElementById(modalId).classList.add('show');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
}

// Формы
document.getElementById('incomeForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const amount = document.getElementById('incomeAmount').value;
    const category = document.getElementById('incomeCategory').value;
    const description = document.getElementById('incomeDescription').value;
    const date = document.getElementById('incomeDate').value;
    
    tracker.addIncome(amount, category, description, date);
    
    closeModal('incomeModal');
    e.target.reset();
    
    updateAll();
});

document.getElementById('expenseForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const amount = document.getElementById('expenseAmount').value;
    const category = document.getElementById('expenseCategory').value;
    const description = document.getElementById('expenseDescription').value;
    const date = document.getElementById('expenseDate').value;
    
    tracker.addExpense(amount, category, description, date);
    
    closeModal('expenseModal');
    e.target.reset();
    
    updateAll();
});

// Категории
document.getElementById('addIncomeCategoryBtn').addEventListener('click', () => {
    const input = document.getElementById('newIncomeCategory');
    const category = input.value.trim();
    
    if (category) {
        if (tracker.addIncomeCategory(category)) {
            input.value = '';
            updateCategoriesTab();
            alert('Категория добавлена!');
        } else {
            alert('Эта категория уже существует!');
        }
    }
});

document.getElementById('addExpenseCategoryBtn').addEventListener('click', () => {
    const input = document.getElementById('newExpenseCategory');
    const category = input.value.trim();
    
    if (category) {
        if (tracker.addExpenseCategory(category)) {
            input.value = '';
            updateCategoriesTab();
            alert('Категория добавлена!');
        } else {
            alert('Эта категория уже существует!');
        }
    }
});

// Заполнение категорий в формах
function populateIncomeCategories() {
    const select = document.getElementById('incomeCategory');
    select.innerHTML = '';
    
    tracker.incomeCategories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        select.appendChild(option);
    });
}

function populateExpenseCategories() {
    const select = document.getElementById('expenseCategory');
    select.innerHTML = '';
    
    tracker.expenseCategories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        select.appendChild(option);
    });
}

// Обновление дашборда
function updateDashboard() {
    // Обновление сводных карточек
    const totalIncome = tracker.getTotalIncome();
    const totalExpense = tracker.getTotalExpense();
    const balance = tracker.getBalance();
    
    document.getElementById('totalIncome').textContent = formatCurrency(totalIncome);
    document.getElementById('totalExpense').textContent = formatCurrency(totalExpense);
    document.getElementById('balance').textContent = formatCurrency(balance);
    
    // Цвет баланса
    const balanceElement = document.getElementById('balance');
    if (balance >= 0) {
        balanceElement.style.color = 'var(--income-color)';
    } else {
        balanceElement.style.color = 'var(--expense-color)';
    }
    
    // Обновление графиков
    updateIncomeChart();
    updateExpenseChart();
    updateHistoryChart();
    
    // Последние транзакции
    updateRecentTransactions();
}

// График доходов по категориям
function updateIncomeChart() {
    const ctx = document.getElementById('incomeChart');
    const data = tracker.getIncomeByCategory();
    
    tracker.destroyChart('income');
    
    if (Object.keys(data).length === 0) {
        ctx.getContext('2d').clearRect(0, 0, ctx.width, ctx.height);
        return;
    }
    
    tracker.charts.income = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(data),
            datasets: [{
                data: Object.values(data),
                backgroundColor: generateColors(Object.keys(data).length)
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + formatCurrency(context.parsed);
                        }
                    }
                }
            }
        }
    });
}

// График расходов по категориям
function updateExpenseChart() {
    const ctx = document.getElementById('expenseChart');
    const data = tracker.getExpenseByCategory();
    
    tracker.destroyChart('expense');
    
    if (Object.keys(data).length === 0) {
        ctx.getContext('2d').clearRect(0, 0, ctx.width, ctx.height);
        return;
    }
    
    tracker.charts.expense = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(data),
            datasets: [{
                data: Object.values(data),
                backgroundColor: generateColors(Object.keys(data).length, true)
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + formatCurrency(context.parsed);
                        }
                    }
                }
            }
        }
    });
}

// График истории
function updateHistoryChart() {
    const ctx = document.getElementById('historyChart');
    
    tracker.destroyChart('history');
    
    // Группировка по месяцам
    const monthlyData = {};
    
    tracker.incomes.forEach(income => {
        const month = income.date.substring(0, 7);
        if (!monthlyData[month]) {
            monthlyData[month] = { income: 0, expense: 0 };
        }
        monthlyData[month].income += income.amount;
    });
    
    tracker.expenses.forEach(expense => {
        const month = expense.date.substring(0, 7);
        if (!monthlyData[month]) {
            monthlyData[month] = { income: 0, expense: 0 };
        }
        monthlyData[month].expense += expense.amount;
    });
    
    const sortedMonths = Object.keys(monthlyData).sort();
    const incomeData = sortedMonths.map(month => monthlyData[month].income);
    const expenseData = sortedMonths.map(month => monthlyData[month].expense);
    
    tracker.charts.history = new Chart(ctx, {
        type: 'line',
        data: {
            labels: sortedMonths.map(month => {
                const [year, monthNum] = month.split('-');
                return `${monthNum}.${year}`;
            }),
            datasets: [
                {
                    label: 'Доходы',
                    data: incomeData,
                    borderColor: 'rgb(16, 185, 129)',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Расходы',
                    data: expenseData,
                    borderColor: 'rgb(239, 68, 68)',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': ' + formatCurrency(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return formatCurrency(value);
                        }
                    }
                }
            }
        }
    });
}

// Последние транзакции
function updateRecentTransactions() {
    const container = document.getElementById('recentTransactionsList');
    const allTransactions = [
        ...tracker.incomes.map(i => ({ ...i, type: 'income' })),
        ...tracker.expenses.map(e => ({ ...e, type: 'expense' }))
    ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 10);
    
    if (allTransactions.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-inbox"></i><p>Транзакции отсутствуют</p></div>';
        return;
    }
    
    container.innerHTML = allTransactions.map(transaction => `
        <div class="transaction-item">
            <div class="transaction-info">
                <div class="transaction-category">${transaction.category}</div>
                <div class="transaction-description">${transaction.description}</div>
                <div class="transaction-date">${formatDate(transaction.date)}</div>
            </div>
            <div class="transaction-amount ${transaction.type}">
                ${transaction.type === 'income' ? '+' : '-'}${formatCurrency(transaction.amount)}
            </div>
        </div>
    `).join('');
}

// Обновление вкладки доходов
function updateIncomeTab() {
    document.getElementById('incomeTotal').textContent = formatCurrency(tracker.getTotalIncome());
    document.getElementById('incomeCount').textContent = tracker.incomes.length;
    
    updateIncomeByCategoryChart();
    updateIncomeList();
    populateIncomeCategoryFilter();
}

// График доходов по категориям (на вкладке доходов)
function updateIncomeByCategoryChart() {
    const ctx = document.getElementById('incomeByCategoryChart');
    const data = tracker.getIncomeByCategory();
    
    tracker.destroyChart('incomeByCategory');
    
    if (Object.keys(data).length === 0) {
        ctx.getContext('2d').clearRect(0, 0, ctx.width, ctx.height);
        return;
    }
    
    tracker.charts.incomeByCategory = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Object.keys(data),
            datasets: [{
                label: 'Сумма',
                data: Object.values(data),
                backgroundColor: 'rgba(16, 185, 129, 0.8)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return formatCurrency(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return formatCurrency(value);
                        }
                    }
                }
            }
        }
    });
}

// Список доходов
function updateIncomeList() {
    const container = document.getElementById('incomeList');
    const searchTerm = document.getElementById('incomeSearchFilter').value.toLowerCase();
    const categoryFilter = document.getElementById('incomeCategoryFilter').value;
    const startDate = document.getElementById('incomeStartDate').value;
    const endDate = document.getElementById('incomeEndDate').value;
    
    let filteredIncomes = tracker.incomes.filter(income => {
        const matchesSearch = income.description.toLowerCase().includes(searchTerm) || 
                            income.category.toLowerCase().includes(searchTerm);
        const matchesCategory = !categoryFilter || income.category === categoryFilter;
        const matchesStartDate = !startDate || income.date >= startDate;
        const matchesEndDate = !endDate || income.date <= endDate;
        
        return matchesSearch && matchesCategory && matchesStartDate && matchesEndDate;
    });
    
    filteredIncomes.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    if (filteredIncomes.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-inbox"></i><p>Доходы отсутствуют</p></div>';
        return;
    }
    
    container.innerHTML = filteredIncomes.map(income => `
        <div class="transaction-item">
            <div class="transaction-info">
                <div class="transaction-category">${income.category}</div>
                <div class="transaction-description">${income.description}</div>
                <div class="transaction-date">${formatDate(income.date)}</div>
            </div>
            <div class="transaction-amount income">
                +${formatCurrency(income.amount)}
            </div>
            <div class="transaction-actions">
                <button class="btn btn-danger btn-small" onclick="deleteIncome(${income.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Заполнение фильтра категорий доходов
function populateIncomeCategoryFilter() {
    const select = document.getElementById('incomeCategoryFilter');
    select.innerHTML = '<option value="">Все категории</option>';
    
    tracker.incomeCategories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        select.appendChild(option);
    });
}

// Обновление вкладки расходов
function updateExpenseTab() {
    document.getElementById('expenseTotal').textContent = formatCurrency(tracker.getTotalExpense());
    document.getElementById('expenseCount').textContent = tracker.expenses.length;
    
    updateExpenseByCategoryChart();
    updateExpenseList();
    populateExpenseCategoryFilter();
}

// График расходов по категориям (на вкладке расходов)
function updateExpenseByCategoryChart() {
    const ctx = document.getElementById('expenseByCategoryChart');
    const data = tracker.getExpenseByCategory();
    
    tracker.destroyChart('expenseByCategory');
    
    if (Object.keys(data).length === 0) {
        ctx.getContext('2d').clearRect(0, 0, ctx.width, ctx.height);
        return;
    }
    
    tracker.charts.expenseByCategory = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Object.keys(data),
            datasets: [{
                label: 'Сумма',
                data: Object.values(data),
                backgroundColor: 'rgba(239, 68, 68, 0.8)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return formatCurrency(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return formatCurrency(value);
                        }
                    }
                }
            }
        }
    });
}

// Список расходов
function updateExpenseList() {
    const container = document.getElementById('expenseList');
    const searchTerm = document.getElementById('expenseSearchFilter').value.toLowerCase();
    const categoryFilter = document.getElementById('expenseCategoryFilter').value;
    const startDate = document.getElementById('expenseStartDate').value;
    const endDate = document.getElementById('expenseEndDate').value;
    
    let filteredExpenses = tracker.expenses.filter(expense => {
        const matchesSearch = expense.description.toLowerCase().includes(searchTerm) || 
                            expense.category.toLowerCase().includes(searchTerm);
        const matchesCategory = !categoryFilter || expense.category === categoryFilter;
        const matchesStartDate = !startDate || expense.date >= startDate;
        const matchesEndDate = !endDate || expense.date <= endDate;
        
        return matchesSearch && matchesCategory && matchesStartDate && matchesEndDate;
    });
    
    filteredExpenses.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    if (filteredExpenses.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="fas fa-inbox"></i><p>Расходы отсутствуют</p></div>';
        return;
    }
    
    container.innerHTML = filteredExpenses.map(expense => `
        <div class="transaction-item">
            <div class="transaction-info">
                <div class="transaction-category">${expense.category}</div>
                <div class="transaction-description">${expense.description}</div>
                <div class="transaction-date">${formatDate(expense.date)}</div>
            </div>
            <div class="transaction-amount expense">
                -${formatCurrency(expense.amount)}
            </div>
            <div class="transaction-actions">
                <button class="btn btn-danger btn-small" onclick="deleteExpense(${expense.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Заполнение фильтра категорий расходов
function populateExpenseCategoryFilter() {
    const select = document.getElementById('expenseCategoryFilter');
    select.innerHTML = '<option value="">Все категории</option>';
    
    tracker.expenseCategories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        select.appendChild(option);
    });
}

// Обновление вкладки категорий
function updateCategoriesTab() {
    const incomeCategoriesList = document.getElementById('incomeCategoriesList');
    const expenseCategoriesList = document.getElementById('expenseCategoriesList');
    
    const defaultIncomeCategories = [
        'Зарплата', 'Фриланс', 'Бизнес', 'Инвестиции', 'Подарки',
        'Продажа вещей', 'Возврат долга', 'Пассивный доход', 'Стипендия', 'Прочее'
    ];
    
    const defaultExpenseCategories = [
        'Продукты', 'Транспорт', 'Жилье', 'Коммунальные услуги', 'Одежда',
        'Здоровье', 'Образование', 'Развлечения', 'Рестораны и кафе', 'Путешествия',
        'Спорт', 'Красота', 'Подарки', 'Техника', 'Связь и интернет',
        'Страхование', 'Долги и кредиты', 'Инвестиции', 'Благотворительность', 'Прочее'
    ];
    
    incomeCategoriesList.innerHTML = tracker.incomeCategories.map(category => {
        const isDefault = defaultIncomeCategories.includes(category);
        return `
            <div class="category-item">
                <div>
                    <span class="category-name">${category}</span>
                    ${isDefault ? '<span class="category-default">По умолчанию</span>' : ''}
                </div>
                ${!isDefault ? `
                    <button class="btn btn-danger btn-small" onclick="deleteIncomeCategory('${category}')">
                        <i class="fas fa-trash"></i>
                    </button>
                ` : ''}
            </div>
        `;
    }).join('');
    
    expenseCategoriesList.innerHTML = tracker.expenseCategories.map(category => {
        const isDefault = defaultExpenseCategories.includes(category);
        return `
            <div class="category-item">
                <div>
                    <span class="category-name">${category}</span>
                    ${isDefault ? '<span class="category-default">По умолчанию</span>' : ''}
                </div>
                ${!isDefault ? `
                    <button class="btn btn-danger btn-small" onclick="deleteExpenseCategory('${category}')">
                        <i class="fas fa-trash"></i>
                    </button>
                ` : ''}
            </div>
        `;
    }).join('');
}

// Удаление дохода
function deleteIncome(id) {
    if (confirm('Вы уверены, что хотите удалить этот доход?')) {
        tracker.deleteIncome(id);
        updateAll();
    }
}

// Удаление расхода
function deleteExpense(id) {
    if (confirm('Вы уверены, что хотите удалить этот расход?')) {
        tracker.deleteExpense(id);
        updateAll();
    }
}

// Удаление категории дохода
function deleteIncomeCategory(category) {
    if (confirm(`Вы уверены, что хотите удалить категорию "${category}"?`)) {
        tracker.deleteIncomeCategory(category);
        updateCategoriesTab();
    }
}

// Удаление категории расхода
function deleteExpenseCategory(category) {
    if (confirm(`Вы уверены, что хотите удалить категорию "${category}"?`)) {
        tracker.deleteExpenseCategory(category);
        updateCategoriesTab();
    }
}

// Фильтры
document.getElementById('incomeSearchFilter').addEventListener('input', updateIncomeList);
document.getElementById('incomeCategoryFilter').addEventListener('change', updateIncomeList);
document.getElementById('incomeStartDate').addEventListener('change', updateIncomeList);
document.getElementById('incomeEndDate').addEventListener('change', updateIncomeList);

document.getElementById('clearIncomeFilters').addEventListener('click', () => {
    document.getElementById('incomeSearchFilter').value = '';
    document.getElementById('incomeCategoryFilter').value = '';
    document.getElementById('incomeStartDate').value = '';
    document.getElementById('incomeEndDate').value = '';
    updateIncomeList();
});

document.getElementById('expenseSearchFilter').addEventListener('input', updateExpenseList);
document.getElementById('expenseCategoryFilter').addEventListener('change', updateExpenseList);
document.getElementById('expenseStartDate').addEventListener('change', updateExpenseList);
document.getElementById('expenseEndDate').addEventListener('change', updateExpenseList);

document.getElementById('clearExpenseFilters').addEventListener('click', () => {
    document.getElementById('expenseSearchFilter').value = '';
    document.getElementById('expenseCategoryFilter').value = '';
    document.getElementById('expenseStartDate').value = '';
    document.getElementById('expenseEndDate').value = '';
    updateExpenseList();
});

// Утилиты
function formatCurrency(amount) {
    return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'RUB',
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    }).format(amount);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return new Intl.DateFormat('ru-RU', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(date);
}

function generateColors(count, expense = false) {
    const colors = [];
    const baseHue = expense ? 0 : 120; // Красный для расходов, зеленый для доходов
    
    for (let i = 0; i < count; i++) {
        const hue = (baseHue + (i * 360 / count)) % 360;
        const saturation = 65 + (i % 3) * 10;
        const lightness = 50 + (i % 2) * 10;
        colors.push(`hsla(${hue}, ${saturation}%, ${lightness}%, 0.8)`);
    }
    
    return colors;
}

function updateAll() {
    updateDashboard();
    updateIncomeTab();
    updateExpenseTab();
    updateCategoriesTab();
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', () => {
    updateAll();
});
