import { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import AddFoodForm from './components/AddFoodForm';
import FoodLogList from './components/FoodLogList';
import SettingsModal from './components/SettingsModal';
import MessMenuModal from './components/MessMenuModal';
import BMICalculatorModal from './components/BMICalculatorModal';
import BackgroundParticles from './components/BackgroundParticles';
import ManageCustomFoodsModal from './components/ManageCustomFoodsModal';
import { foodDatabase } from './data/foodDatabase';
import { useLocalStorage, checkAndResetDaily } from './hooks/useLocalStorage';
import './App.css';

function App() {
  const [foodEntries, setFoodEntries] = useLocalStorage('foodEntries', []);
  const [customFoods, setCustomFoods] = useLocalStorage('customFoods', []);
  const [dailyGoals, setDailyGoals] = useLocalStorage('dailyGoals', {
    calories: 2000,
    protein: 150,
    carbs: 250
  });
  const [theme, setTheme] = useLocalStorage('theme', 'dark');
  const [showSettings, setShowSettings] = useState(false);
  const [showMessMenu, setShowMessMenu] = useState(false);
  const [showManageCustomFoods, setShowManageCustomFoods] = useState(false);
  const [showBMICalculator, setShowBMICalculator] = useState(false);

  // Check and reset daily entries
  useEffect(() => {
    checkAndResetDaily(foodEntries, setFoodEntries);
  }, []);

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const allFoods = [...foodDatabase, ...customFoods].sort((a, b) => 
    a.name.localeCompare(b.name)
  );

  const handleAddFood = (entry) => {
    setFoodEntries([...foodEntries, entry]);
  };

  const handleAddCustomFood = (food) => {
    setCustomFoods([...customFoods, food]);
  };

  const handleDeleteCustomFood = (foodToDelete) => {
    setCustomFoods(customFoods.filter(food => food.name !== foodToDelete.name));
  };

  const handleDeleteEntry = (id) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      setFoodEntries(foodEntries.filter(entry => entry.id !== id));
    }
  };

  const handleClearAll = () => {
    if (foodEntries.length === 0) return;
    if (window.confirm('Are you sure you want to clear all entries for today?')) {
      setFoodEntries([]);
    }
  };

  const handleSaveGoals = (goals) => {
    setDailyGoals(goals);
  };

  return (
    <div className="app">
      <BackgroundParticles />
      <Container className="py-4">
        <Header
          theme={theme}
          toggleTheme={toggleTheme}
          onSettingsClick={() => setShowSettings(true)}
          onMessMenuClick={() => setShowMessMenu(true)}
          onBMIClick={() => setShowBMICalculator(true)}
        />
        
        <SummaryCards
          foodEntries={foodEntries}
          dailyGoals={dailyGoals}
        />
        
        <AddFoodForm
          allFoods={allFoods}
          onAddFood={handleAddFood}
          onAddCustomFood={handleAddCustomFood}
          onManageCustomFoods={() => setShowManageCustomFoods(true)}
        />
        
        <FoodLogList
          foodEntries={foodEntries}
          onDeleteEntry={handleDeleteEntry}
          onClearAll={handleClearAll}
        />
        
        <SettingsModal
          show={showSettings}
          onHide={() => setShowSettings(false)}
          dailyGoals={dailyGoals}
          onSaveGoals={handleSaveGoals}
        />
        
        <MessMenuModal
          show={showMessMenu}
          onHide={() => setShowMessMenu(false)}
        />

        <BMICalculatorModal
          show={showBMICalculator}
          onHide={() => setShowBMICalculator(false)}
        />

        <ManageCustomFoodsModal
          show={showManageCustomFoods}
          onHide={() => setShowManageCustomFoods(false)}
          customFoods={customFoods}
          onDeleteCustomFood={handleDeleteCustomFood}
        />
      </Container>
    </div>
  );
}

export default App;
