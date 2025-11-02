export const selectAllFlashcards = (state) => state.flashcards.flashcards;

export const selectFlashcardById = (state, id) =>
  state.flashcards.flashcards.find(flashcard => flashcard.id === id);

export const selectFlashcardsByGroup = (state, groupId) =>
  state.flashcards.flashcards.filter(flashcard => flashcard.groupId === groupId);
