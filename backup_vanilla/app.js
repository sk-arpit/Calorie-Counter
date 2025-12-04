// ===== Food Database =====
const foodDatabase = [
    // Proteins
    { name: 'Chicken Breast', calories: 165, protein: 31 },
    { name: 'Eggs', calories: 155, protein: 13 },
    { name: 'Tofu', calories: 76, protein: 8 },
    { name: 'Protein Powder', calories: 400, protein: 80 },
    { name: 'Lentils', calories: 116, protein: 9 },

    // Carbs
    { name: 'White Rice', calories: 130, protein: 2.7 },
    { name: 'Brown Rice', calories: 111, protein: 2.6 },
    { name: 'Pasta', calories: 131, protein: 5 },
    { name: 'Bread (Whole Wheat)', calories: 247, protein: 13 },
    { name: 'Sweet Potato', calories: 86, protein: 1.6 },
    { name: 'Potato', calories: 77, protein: 2 },

    // Vegetables
    { name: 'Broccoli', calories: 34, protein: 2.8 },
    { name: 'Spinach', calories: 23, protein: 2.9 },
    { name: 'Carrots', calories: 41, protein: 0.9 },
    { name: 'Tomato', calories: 18, protein: 0.9 },
    { name: 'Cucumber', calories: 16, protein: 0.7 },
    { name: 'Bell Pepper', calories: 31, protein: 1 },

    // Fruits
    { name: 'Banana', calories: 89, protein: 1.1 },
    { name: 'Apple', calories: 52, protein: 0.3 },
    { name: 'Orange', calories: 47, protein: 0.9 },
    { name: 'Strawberries', calories: 32, protein: 0.7 },
    { name: 'Blueberries', calories: 57, protein: 0.7 },

    // Fats & Others
    { name: 'Almonds', calories: 579, protein: 21 },
    { name: 'Peanut Butter', calories: 588, protein: 25 },
    { name: 'Avocado', calories: 160, protein: 2 },
    { name: 'Olive Oil', calories: 884, protein: 0 },
    { name: 'Cheese (Cheddar)', calories: 402, protein: 25 },
    { name: 'Milk (Whole)', calories: 61, protein: 3.2 },
];

// ===== State Management =====
let foodEntries = [];
let customFoods = [];
let dailyGoals = {
    calories: 2000,
    protein: 150
};
let currentTheme = 'dark';

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
    loadTheme();
    populateFoodSelect();
    updateUI();
    attachEventListeners();
});

// ===== Local Storage Functions =====
function loadFromLocalStorage() {
    const savedEntries = localStorage.getItem('foodEntries');
    const savedCustomFoods = localStorage.getItem('customFoods');
    const savedGoals = localStorage.getItem('dailyGoals');
    const savedDate = localStorage.getItem('lastDate');

    const today = new Date().toDateString();

    // Reset if it's a new day
    if (savedDate !== today) {
        localStorage.setItem('lastDate', today);
        foodEntries = [];
        localStorage.setItem('foodEntries', JSON.stringify(foodEntries));
    } else if (savedEntries) {
        foodEntries = JSON.parse(savedEntries);
    }

    if (savedCustomFoods) {
        customFoods = JSON.parse(savedCustomFoods);
    }

    if (savedGoals) {
        dailyGoals = JSON.parse(savedGoals);
        document.getElementById('goalCalories').textContent = dailyGoals.calories;
        document.getElementById('goalProtein').textContent = dailyGoals.protein;
        document.getElementById('calorieGoalInput').value = dailyGoals.calories;
        document.getElementById('proteinGoalInput').value = dailyGoals.protein;
    }
}

function saveToLocalStorage() {
    localStorage.setItem('foodEntries', JSON.stringify(foodEntries));
    localStorage.setItem('customFoods', JSON.stringify(customFoods));
    localStorage.setItem('dailyGoals', JSON.stringify(dailyGoals));
    localStorage.setItem('lastDate', new Date().toDateString());
}

// ===== Populate Food Select =====
function populateFoodSelect() {
    const select = document.getElementById('foodSelect');
    const allFoods = [...foodDatabase, ...customFoods].sort((a, b) => a.name.localeCompare(b.name));

    // Clear existing options except the first one
    select.innerHTML = '<option value="">Select a food...</option>';

    allFoods.forEach((food, index) => {
        const option = document.createElement('option');
        option.value = index;
        option.textContent = `${food.name} (${food.calories} kcal, ${food.protein}g protein per 100g)`;
        option.dataset.foodName = food.name;
        option.dataset.calories = food.calories;
        option.dataset.protein = food.protein;
        select.appendChild(option);
    });
}

// ===== Event Listeners =====
function attachEventListeners() {
    // Add food form
    document.getElementById('addFoodForm').addEventListener('submit', handleAddFood);

    // Custom food toggle
    document.getElementById('customFoodToggle').addEventListener('click', () => {
        document.getElementById('customFoodForm').classList.toggle('hidden');
    });

    // Custom food form
    document.getElementById('customFoodForm').addEventListener('submit', handleAddCustomFood);
    document.getElementById('cancelCustomFood').addEventListener('click', () => {
        document.getElementById('customFoodForm').classList.add('hidden');
        document.getElementById('customFoodForm').reset();
    });

    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // Mess menu modal
    document.getElementById('messMenuBtn').addEventListener('click', openMessMenuModal);
    document.getElementById('closeMessMenu').addEventListener('click', closeMessMenuModal);
    document.getElementById('messMenuImage').addEventListener('click', toggleImageZoom);

    // Settings modal
    document.getElementById('settingsBtn').addEventListener('click', openSettingsModal);
    document.getElementById('closeSettings').addEventListener('click', closeSettingsModal);
    document.getElementById('cancelSettings').addEventListener('click', closeSettingsModal);
    document.getElementById('saveSettings').addEventListener('click', saveSettings);

    // Clear all
    document.getElementById('clearAllBtn').addEventListener('click', clearAllEntries);

    // Close modal on outside click
    document.getElementById('settingsModal').addEventListener('click', (e) => {
        if (e.target.id === 'settingsModal') {
            closeSettingsModal();
        }
    });

    document.getElementById('messMenuModal').addEventListener('click', (e) => {
        if (e.target.id === 'messMenuModal') {
            closeMessMenuModal();
        }
    });
}

// ===== Add Food Entry =====
function handleAddFood(e) {
    e.preventDefault();

    const select = document.getElementById('foodSelect');
    const quantity = parseFloat(document.getElementById('quantityInput').value);

    if (!select.value || !quantity || quantity <= 0) {
        alert('Please select a food and enter a valid quantity');
        return;
    }

    const selectedOption = select.options[select.selectedIndex];
    const foodName = selectedOption.dataset.foodName;
    const caloriesPer100g = parseFloat(selectedOption.dataset.calories);
    const proteinPer100g = parseFloat(selectedOption.dataset.protein);

    const entry = {
        id: Date.now(),
        name: foodName,
        quantity: quantity,
        calories: Math.round((caloriesPer100g * quantity) / 100),
        protein: Math.round((proteinPer100g * quantity) / 100 * 10) / 10
    };

    foodEntries.push(entry);
    saveToLocalStorage();
    updateUI();

    // Reset form
    document.getElementById('addFoodForm').reset();
}

// ===== Add Custom Food =====
function handleAddCustomFood(e) {
    e.preventDefault();

    const name = document.getElementById('customFoodName').value.trim();
    const calories = parseFloat(document.getElementById('customCalories').value);
    const protein = parseFloat(document.getElementById('customProtein').value);

    if (!name || calories < 0 || protein < 0) {
        alert('Please fill in all fields with valid values');
        return;
    }

    const customFood = { name, calories, protein };
    customFoods.push(customFood);
    saveToLocalStorage();
    populateFoodSelect();

    // Reset and hide form
    document.getElementById('customFoodForm').reset();
    document.getElementById('customFoodForm').classList.add('hidden');

    // Show success feedback
    alert(`${name} added to your food database!`);
}

// ===== Delete Entry =====
function deleteEntry(id) {
    if (confirm('Are you sure you want to delete this entry?')) {
        foodEntries = foodEntries.filter(entry => entry.id !== id);
        saveToLocalStorage();
        updateUI();
    }
}

// ===== Clear All Entries =====
function clearAllEntries() {
    if (foodEntries.length === 0) return;

    if (confirm('Are you sure you want to clear all entries for today?')) {
        foodEntries = [];
        saveToLocalStorage();
        updateUI();
    }
}

// ===== Mess Menu Modal =====
function openMessMenuModal() {
    document.getElementById('messMenuModal').classList.add('active');
}

function closeMessMenuModal() {
    document.getElementById('messMenuModal').classList.remove('active');
    // Reset zoom when closing
    const image = document.getElementById('messMenuImage');
    image.classList.remove('zoomed');
}

function toggleImageZoom() {
    const image = document.getElementById('messMenuImage');
    image.classList.toggle('zoomed');
}

// ===== Settings Modal =====
function openSettingsModal() {
    document.getElementById('settingsModal').classList.add('active');
}

function closeSettingsModal() {
    document.getElementById('settingsModal').classList.remove('active');
}

function saveSettings() {
    const calorieGoal = parseInt(document.getElementById('calorieGoalInput').value);
    const proteinGoal = parseInt(document.getElementById('proteinGoalInput').value);

    if (calorieGoal > 0 && proteinGoal > 0) {
        dailyGoals.calories = calorieGoal;
        dailyGoals.protein = proteinGoal;
        saveToLocalStorage();
        updateUI();
        closeSettingsModal();
    } else {
        alert('Please enter valid goals');
    }
}

// ===== Theme Functions =====
function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    currentTheme = savedTheme;
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon();
}

function toggleTheme() {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon();
}

function updateThemeIcon() {
    const themeIcon = document.getElementById('themeIcon');
    themeIcon.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
}

// ===== Update UI =====
function updateUI() {
    updateSummary();
    updateFoodLog();
}

function updateSummary() {
    const totalCalories = foodEntries.reduce((sum, entry) => sum + entry.calories, 0);
    const totalProtein = foodEntries.reduce((sum, entry) => sum + entry.protein, 0);

    // Update values
    document.getElementById('currentCalories').textContent = totalCalories;
    document.getElementById('currentProtein').textContent = Math.round(totalProtein * 10) / 10;
    document.getElementById('goalCalories').textContent = dailyGoals.calories;
    document.getElementById('goalProtein').textContent = dailyGoals.protein;

    // Update progress bars
    const calorieProgress = Math.min((totalCalories / dailyGoals.calories) * 100, 100);
    const proteinProgress = Math.min((totalProtein / dailyGoals.protein) * 100, 100);

    document.getElementById('caloriesProgress').style.width = `${calorieProgress}%`;
    document.getElementById('proteinProgress').style.width = `${proteinProgress}%`;

    // Update remaining text
    const caloriesRemaining = Math.max(dailyGoals.calories - totalCalories, 0);
    const proteinRemaining = Math.max(dailyGoals.protein - totalProtein, 0);

    document.getElementById('caloriesRemaining').textContent =
        totalCalories >= dailyGoals.calories
            ? `Goal reached! +${totalCalories - dailyGoals.calories} kcal over`
            : `${caloriesRemaining} kcal remaining`;

    document.getElementById('proteinRemaining').textContent =
        totalProtein >= dailyGoals.protein
            ? `Goal reached! +${Math.round((totalProtein - dailyGoals.protein) * 10) / 10}g over`
            : `${Math.round(proteinRemaining * 10) / 10}g remaining`;
}

function updateFoodLog() {
    const logList = document.getElementById('foodLogList');
    const emptyState = document.getElementById('emptyState');

    if (foodEntries.length === 0) {
        emptyState.classList.remove('hidden');
        logList.innerHTML = '';
        return;
    }

    emptyState.classList.add('hidden');

    logList.innerHTML = foodEntries.map(entry => `
        <div class="food-entry">
            <div class="food-entry-info">
                <div class="food-entry-name">${entry.name}</div>
                <div class="food-entry-details">
                    <div class="food-entry-detail">
                        <span class="detail-label">Quantity:</span>
                        <span class="detail-value">${entry.quantity}g</span>
                    </div>
                    <div class="food-entry-detail">
                        <span class="detail-label">Calories:</span>
                        <span class="detail-value">${entry.calories} kcal</span>
                    </div>
                    <div class="food-entry-detail">
                        <span class="detail-label">Protein:</span>
                        <span class="detail-value">${entry.protein}g</span>
                    </div>
                </div>
            </div>
            <div class="food-entry-actions">
                <button class="btn-icon delete" onclick="deleteEntry(${entry.id})" aria-label="Delete entry">
                    🗑️
                </button>
            </div>
        </div>
    `).join('');
}
