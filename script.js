// Database Makanan Sederhana (Simulasi API)
const foodDatabase = [
    { name: "nasi putih", calories: 129, carbs: 27.9, protein: 2.7, fat: 0.3 },
    { name: "nasi goreng", calories: 168, carbs: 32, protein: 6.3, fat: 6 },
    { name: "roti tawar", calories: 265, carbs: 49, protein: 9, fat: 3.2 },
    { name: "indomie goreng", calories: 380, carbs: 54, protein: 8, fat: 14 },
    { name: "dada ayam", calories: 165, carbs: 0, protein: 31, fat: 3.6 },
    { name: "telur rebus", calories: 155, carbs: 1.1, protein: 13, fat: 11 },
    { name: "tempe", calories: 193, carbs: 9, protein: 19, fat: 11 },
    { name: "tahu", calories: 76, carbs: 1.9, protein: 8, fat: 4.8 },
    { name: "bayam", calories: 23, carbs: 3.6, protein: 2.9, fat: 0.4 },
    { name: "wortel", calories: 41, carbs: 10, protein: 0.9, fat: 0.2 },
    { name: "brokoli", calories: 34, carbs: 6.6, protein: 2.8, fat: 0.4 },
    { name: "apel", calories: 52, carbs: 14, protein: 0.3, fat: 0.2 },
    { name: "pisang", calories: 89, carbs: 23, protein: 1.1, fat: 0.3 },
    { name: "alpukat", calories: 160, carbs: 9, protein: 2, fat: 15 },
    { name: "mangga", calories: 60, carbs: 15, protein: 0.8, fat: 0.4 },
    { name: "anggur", calories: 69, carbs: 18, protein: 0.7, fat: 0.2 },
    { name: "air putih", calories: 0, carbs: 0, protein: 0, fat: 0 }
];

// Element Selector
const searchInput = document.getElementById('searchInput');
const resultContainer = document.getElementById('resultContainer');
const errorMessage = document.getElementById('errorMessage');

// UI Elements
const uiName = document.getElementById('foodName');
const uiCalories = document.getElementById('foodCalories');
const uiCarbs = document.getElementById('foodCarbs');
const uiProtein = document.getElementById('foodProtein');
const uiFat = document.getElementById('foodFat');

// Fungsi Pencarian
function searchFood() {
    const query = searchInput.value.toLowerCase().trim();
    if (!query) return;

    const food = foodDatabase.find(item => item.name === query || item.name.includes(query));

    if (food) {
        displayFood(food);
    } else {
        showError();
    }
}

// Fungsi Menampilkan Hasil
function displayFood(food) {
    errorMessage.style.display = 'none';
    resultContainer.style.display = 'block';

    uiName.textContent = food.name;
    uiCalories.textContent = food.calories;
    uiCarbs.textContent = food.carbs + 'g';
    uiProtein.textContent = food.protein + 'g';
    uiFat.textContent = food.fat + 'g';
}

// Fungsi Menampilkan Error
function showError() {
    resultContainer.style.display = 'none';
    errorMessage.style.display = 'block';
}

// Event Listener tombol Enter
searchInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        searchFood();
    }
});

// =========================================
// LOGIKA BARU: WORD & KALKULATOR
// =========================================

// 1. Fungsi Tombol Word
function openWordDocument() {
    // PENTING: Anda harus punya file bernama 'catatan_diet.docx' 
    // di folder yang sama dengan file index.html
    const fileName = 'catatan_diet.docx'; 
    
    const link = document.createElement('a');
    link.href = fileName;
    link.download = fileName; 
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// 2. Logika Kalkulator
const calcPopup = document.getElementById('calculatorPopup');
const calcScreen = document.getElementById('calcScreen');

function toggleCalculator() {
    if (calcPopup.style.display === 'none' || calcPopup.style.display === '') {
        calcPopup.style.display = 'block';
    } else {
        calcPopup.style.display = 'none';
    }
}

function calcAppend(value) {
    if (calcScreen.value === '' && ['+','*','/'].includes(value)) return;
    calcScreen.value += value;
}

function calcClear() {
    calcScreen.value = '';
}

function calcDelete() {
    calcScreen.value = calcScreen.value.slice(0, -1);
}

function calcResult() {
    try {
        if (calcScreen.value === '') return;
        const result = new Function('return ' + calcScreen.value)();
        
        if (!Number.isInteger(result)) {
            calcScreen.value = result.toFixed(2);
        } else {
            calcScreen.value = result;
        }
    } catch (error) {
        calcScreen.value = 'Error';
        setTimeout(calcClear, 1500);
    }
}