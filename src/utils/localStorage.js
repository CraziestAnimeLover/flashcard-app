const FLASHCARDS_KEY = 'flashcards';

export const saveFlashcardsToLocalStorage = (flashcards) => {
  try {
    localStorage.setItem(FLASHCARDS_KEY, JSON.stringify(flashcards));
  } catch (error) {
    console.error('Error saving flashcards to localStorage:', error);
  }
};

export const loadFlashcardsFromLocalStorage = () => {
  try {
    const flashcards = localStorage.getItem(FLASHCARDS_KEY);
    return flashcards ? JSON.parse(flashcards) : [];
  } catch (error) {
    console.error('Error loading flashcards from localStorage:', error);
    return [];
  }
};
