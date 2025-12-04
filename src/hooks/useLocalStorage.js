import { useState, useEffect } from 'react';

export const useLocalStorage = (key, initialValue) => {
    const [value, setValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.error(error);
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error(error);
        }
    }, [key, value]);

    return [value, setValue];
};

export const checkAndResetDaily = (foodEntries, setFoodEntries) => {
    const today = new Date().toDateString();
    const savedDate = localStorage.getItem('lastDate');

    if (savedDate !== today) {
        localStorage.setItem('lastDate', today);
        setFoodEntries([]);
    }
};
