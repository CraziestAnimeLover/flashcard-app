import { Link } from 'react-router-dom';

const FlashcardListItem = ({ flashcard }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow">
      <h3 className="text-lg font-semibold mb-2">{flashcard.title}</h3>
      <p className="text-gray-600 mb-2">{flashcard.terms.length} terms</p>
      <p className="text-sm text-gray-500 mb-4">
        Created: {new Date(flashcard.createdAt).toLocaleDateString()}
      </p>
      <Link
        to={`/flashcard/${flashcard.id}`}
        className="inline-block px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
      >
        View Details
      </Link>
    </div>
  );
};

export default FlashcardListItem;
