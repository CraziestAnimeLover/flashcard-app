import { useState } from "react";
import { useDispatch } from "react-redux";
import { addFlashcard } from "../features/flashcards/flashcardsSlice";

const FlashcardForm = () => {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [terms, setTerms] = useState([{ term: "", definition: "", image: null }]);

  // Handle main image upload
  const handleMainImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setImage(URL.createObjectURL(file));
  };

  // Handle term image upload
  const handleTermImageChange = (index, e) => {
    const file = e.target.files[0];
    if (file) {
      const newTerms = [...terms];
      newTerms[index].image = URL.createObjectURL(file);
      setTerms(newTerms);
    }
  };

  const handleAddTerm = () =>
    setTerms([...terms, { term: "", definition: "", image: null }]);

  const handleTermChange = (index, field, value) => {
    const newTerms = [...terms];
    newTerms[index][field] = value;
    setTerms(newTerms);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const flashcard = {
      id: Date.now().toString(),
      title,
      description,
      image,
      terms: terms.filter((t) => t.term && t.definition),
      createdAt: new Date().toISOString(),
    };
    dispatch(addFlashcard(flashcard));
    setTitle("");
    setDescription("");
    setImage(null);
    setTerms([{ term: "", definition: "", image: null }]);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8 text-gray-800 max-w-6xl mx-auto"
    >
      {/* Group Name + Description + Main Image */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row md:items-center md:space-x-4 mb-4">
          {/* Group Name */}
          <div className="flex-1">
            <label className="block text-gray-700 font-medium mb-1">
              Create Group<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter group name"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-red-400"
            />
          </div>

          {/* Upload Main Image */}
          <div className="flex flex-col items-center mt-3 md:mt-6">
            <input
              id="mainImage"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleMainImageChange}
            />
            <label
              htmlFor="mainImage"
              className="cursor-pointer px-4 py-2 border border-blue-400 text-blue-500 rounded-md hover:bg-blue-50 transition flex items-center justify-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 12V4m0 8l4-4m-4 4l-4-4"
                />
              </svg>
              Upload Image
            </label>
            {image && (
              <img
                src={image}
                alt="Preview"
                className="mt-2 w-20 h-20 object-cover rounded-md border"
              />
            )}
          </div>
        </div>

        {/* Description */}
        <label className="block text-gray-700 font-medium mb-1">
          Add description
        </label>
        <textarea
          rows="3"
          placeholder="Describe the roles, responsibilities, and skills required..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-red-400"
        ></textarea>
      </div>

      {/* Term + Definition + Image */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        {terms.map((term, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row md:items-center gap-4 mb-4"
          >
            <div className="flex items-center space-x-2 md:w-1/12">
              <div className="w-6 h-6 flex items-center justify-center rounded-full bg-red-100 text-red-500 font-medium text-sm">
                {index + 1}
              </div>
            </div>

            <div className="md:w-4/12">
              <label className="block text-gray-700 text-sm mb-1">
                Enter Term<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={term.term}
                onChange={(e) =>
                  handleTermChange(index, "term", e.target.value)
                }
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-blue-400 outline-none"
              />
            </div>

            <div className="md:w-4/12">
              <label className="block text-gray-700 text-sm mb-1">
                Enter Definition<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={term.definition}
                onChange={(e) =>
                  handleTermChange(index, "definition", e.target.value)
                }
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-1 focus:ring-blue-400 outline-none"
              />
            </div>

            <div className="md:w-3/12">
              <input
                id={`termImage-${index}`}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleTermImageChange(index, e)}
              />
              <label
                htmlFor={`termImage-${index}`}
                className="cursor-pointer mt-2 md:mt-6 px-4 py-2 border border-blue-400 text-blue-500 rounded-md hover:bg-blue-50 transition block text-center"
              >
                Select Image
              </label>
              {term.image && (
                <img
                  src={term.image}
                  alt="Term Preview"
                  className="mt-2 w-20 h-20 object-cover rounded-md border mx-auto"
                />
              )}
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={handleAddTerm}
          className="text-blue-500 text-sm font-medium hover:underline"
        >
          + Add more
        </button>
      </div>

      {/* Submit */}
      <div className="text-center">
        <button
          type="submit"
          className="bg-red-600 text-white px-12 py-2 rounded-md hover:bg-red-700 transition"
        >
          Create
        </button>
      </div>
    </form>
  );
};

export default FlashcardForm;
