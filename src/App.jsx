import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import Navbar from './components/Navbar';
import CreateFlashcard from './pages/CreateFlashcard';
import MyFlashcards from './pages/MyFlashcards';
import FlashcardDetails from './pages/FlashcardDetails';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="min-h-screen bg-gray-100">
          <Navbar />
          <Routes>
            <Route path="/" element={<MyFlashcards />} />
            <Route path="/create" element={<CreateFlashcard />} />
            <Route path="/my-flashcards" element={<MyFlashcards />} />
            <Route path="/flashcard/:id" element={<FlashcardDetails />} />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
