import { useState, useEffect, useCallback } from 'react';
import { PRELOADED_NOTEBOOK, PRELOADED_REFLECTIONS, PRELOADED_CUSTOM_LESSONS } from '../data/notebook';
import { THINKERS } from '../data/thinkers';
import { SCHOOLS } from '../data/schools';
import type { StorageData, SavedItem, ReflectionEntry, CustomLesson } from '../types';

const ALL_ENTRIES_COUNT = THINKERS.length + SCHOOLS.length;

const STORAGE_KEY = 'wisdom-tree-v1';

const DEFAULT_DATA: StorageData = {
  streak: 0,
  lastPracticed: null,
  savedItems: [],
  reflections: [],
  customLessons: [],
  todayCardIndex: 0,
  todayCardDate: ''
};

const SEEDED_SAVED: SavedItem[] = PRELOADED_NOTEBOOK.map(item => ({ ...item, id: `preloaded-${item.id}` }));
const SEEDED_REFLECTIONS: ReflectionEntry[] = PRELOADED_REFLECTIONS.map(item => ({ ...item, id: `preloaded-${item.id}` }));
const SEEDED_CUSTOM: CustomLesson[] = PRELOADED_CUSTOM_LESSONS.map(item => ({ ...item, id: `preloaded-${item.id}` }));

export const useLocalStorage = () => {
  const [data, setData] = useState<StorageData>(DEFAULT_DATA);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setData({
          streak: Number(parsed.streak) || 0,
          lastPracticed: parsed.lastPracticed || null,
          savedItems: Array.isArray(parsed.savedItems) ? parsed.savedItems : [],
          reflections: Array.isArray(parsed.reflections) ? parsed.reflections : [],
          customLessons: Array.isArray(parsed.customLessons) ? parsed.customLessons : [],
          todayCardIndex: Number(parsed.todayCardIndex) || 0,
          todayCardDate: parsed.todayCardDate || ''
        });
      } else {
        // First load - seed with preloaded content
        setData(prev => ({
          ...prev,
          savedItems: SEEDED_SAVED,
          reflections: SEEDED_REFLECTIONS,
          customLessons: SEEDED_CUSTOM
        }));
      }
    } catch (e) {
      console.warn('Failed to parse localStorage:', e);
    }
    setIsLoaded(true);
  }, []);

  const saveData = useCallback((newData: Partial<StorageData>) => {
    setData(prev => {
      const updated = { ...prev, ...newData };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.warn('Failed to save to localStorage:', e);
      }
      return updated;
    });
  }, []);

  const markPracticed = useCallback(() => {
    setData(prev => {
      const today = new Date().toISOString().split('T')[0];
      let newStreak = prev.streak;
      let newLastPracticed = prev.lastPracticed;

      if (prev.lastPracticed !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayKey = yesterday.toISOString().split('T')[0];

        if (prev.lastPracticed === yesterdayKey) {
          newStreak = prev.streak + 1;
        } else if (prev.lastPracticed !== today) {
          newStreak = 1;
        }
        newLastPracticed = today;
      }

      const updated = { ...prev, streak: newStreak, lastPracticed: newLastPracticed };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.warn('Failed to save streak:', e);
      }
      return updated;
    });
  }, []);

  const drawAnotherCard = useCallback(() => {
    setData(prev => {
      const randomIndex = Math.floor(Math.random() * ALL_ENTRIES_COUNT);
      const updated = { ...prev, todayCardIndex: randomIndex };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.warn('Failed to save card index:', e);
      }
      return updated;
    });
  }, []);

  const saveToNotebook = useCallback((item: StorageData['savedItems'][0]) => {
    setData(prev => {
      const exists = prev.savedItems.some(s => s.id === item.id);
      if (exists) return prev;
      const updated = { ...prev, savedItems: [item, ...prev.savedItems] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.warn('Failed to save notebook item:', e);
      }
      return updated;
    });
  }, []);

  const deleteSavedItem = useCallback((id: string) => {
    setData(prev => {
      const updated = { ...prev, savedItems: prev.savedItems.filter(s => s.id !== id) };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.warn('Failed to delete notebook item:', e);
      }
      return updated;
    });
  }, []);

  const addReflection = useCallback((text: string) => {
    setData(prev => {
      const newReflection = {
        id: `ref-${Date.now()}`,
        text,
        date: Date.now()
      };
      const updated = { ...prev, reflections: [newReflection, ...prev.reflections] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.warn('Failed to save reflection:', e);
      }
      return updated;
    });
  }, []);

  const addCustomLesson = useCallback((lesson: Omit<StorageData['customLessons'][0], 'id' | 'createdAt'>) => {
    setData(prev => {
      const newLesson = {
        ...lesson,
        id: `custom-${Date.now()}`,
        createdAt: Date.now()
      };
      const updated = { ...prev, customLessons: [newLesson, ...prev.customLessons] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.warn('Failed to save custom lesson:', e);
      }
      return updated;
    });
  }, []);

  const resetTodayCard = useCallback(() => {
    setData(prev => {
      const updated = { ...prev, todayCardIndex: Math.floor(Math.random() * ALL_ENTRIES_COUNT), todayCardDate: new Date().toISOString().split('T')[0] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.warn('Failed to reset today card:', e);
      }
      return updated;
    });
  }, []);

  const exportData = useCallback((): StorageData => {
    return data;
  }, [data]);

  const importData = useCallback((importedData: StorageData) => {
    setData(prev => {
      const merged: StorageData = {
        streak: Number(importedData.streak) || prev.streak,
        lastPracticed: importedData.lastPracticed || prev.lastPracticed,
        savedItems: Array.isArray(importedData.savedItems) ? [...prev.savedItems, ...importedData.savedItems] : prev.savedItems,
        reflections: Array.isArray(importedData.reflections) ? [...prev.reflections, ...importedData.reflections] : prev.reflections,
        customLessons: Array.isArray(importedData.customLessons) ? [...prev.customLessons, ...importedData.customLessons] : prev.customLessons,
        todayCardIndex: Number(importedData.todayCardIndex) || prev.todayCardIndex,
        todayCardDate: importedData.todayCardDate || prev.todayCardDate
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      } catch (e) {
        console.warn('Failed to import data:', e);
      }
      return merged;
    });
  }, []);

  return {
    data,
    isLoaded,
    markPracticed,
    drawAnotherCard,
    saveToNotebook,
    deleteSavedItem,
    addReflection,
    addCustomLesson,
    resetTodayCard,
    exportData,
    importData,
    saveData
  };
};