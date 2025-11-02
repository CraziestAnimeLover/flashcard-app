import { createSlice } from '@reduxjs/toolkit';
import { saveFlashcardsToLocalStorage, loadFlashcardsFromLocalStorage } from '../../utils/localStorage';

const initialState = {
  flashcards: loadFlashcardsFromLocalStorage(),
};

const flashcardsSlice = createSlice({
  name: 'flashcards',
  initialState,
  reducers: {
    addFlashcard: (state, action) => {
      state.flashcards.push(action.payload);
      saveFlashcardsToLocalStorage(state.flashcards);
    },
    updateFlashcard: (state, action) => {
      const { id, ...updates } = action.payload;
      const flashcard = state.flashcards.find(f => f.id === id);
      if (flashcard) {
        Object.assign(flashcard, updates);
        saveFlashcardsToLocalStorage(state.flashcards);
      }
    },
    deleteFlashcard: (state, action) => {
      state.flashcards = state.flashcards.filter(f => f.id !== action.payload);
      saveFlashcardsToLocalStorage(state.flashcards);
    },
    setFlashcards: (state, action) => {
      state.flashcards = action.payload;
      saveFlashcardsToLocalStorage(state.flashcards);
    },
  },
});

export const { addFlashcard, updateFlashcard, deleteFlashcard, setFlashcards } = flashcardsSlice.actions;
export default flashcardsSlice.reducer;
