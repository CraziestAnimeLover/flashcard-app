import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectFlashcardById } from '../features/flashcards/flashcardsSelectors';
import Carousel from '../components/Carousel';
import { exportFlashcardToPDF } from '../utils/pdfExport';

const FlashcardDetails = () => {
  const { id } = useParams();
  const flashcard = useSelector((state) => selectFlashcardById(state, id));

  if (!flashcard) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Flashcard not found</h1>
          <Link to="/my-flashcards" className="text-blue-500 hover:underline">
            Back to My Flashcards
          </Link>
        </div>
      </div>
    );
  }

  const handleExportPDF = () => {
    exportFlashcardToPDF(flashcard);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto">
        <div className="mb-8 flex justify-between items-center">
          <Link to="/my-flashcards" className="text-blue-500 hover:underline">
            &larr; Back to My Flashcards
          </Link>
          <button
            onClick={handleExportPDF}
            className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600"
          >
            Export to PDF
          </button>
        </div>
        <h1 className="text-3xl font-bold text-center mb-8">{flashcard.title}</h1>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <Carousel items={flashcard.terms} />
        </div>
        <div className="mt-8 text-center">
          <p className="text-gray-600">
            {flashcard.terms.length} terms • Created: {new Date(flashcard.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FlashcardDetails;
