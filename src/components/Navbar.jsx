import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">
          Flashcard App
        </Link>
        <div className="space-x-4">
          <Link to="/" className="hover:underline">
            Home
          </Link>
          <Link to="/create" className="hover:underline">
            Create Flashcard
          </Link>
          <Link to="/my-flashcards" className="hover:underline">
            My Flashcards
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
