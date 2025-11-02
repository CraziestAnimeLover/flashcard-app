import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { selectAllFlashcards } from "../features/flashcards/flashcardsSelectors";

const MyFlashcards = () => {
  const flashcards = useSelector(selectAllFlashcards);
    const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f7f2ed]">
      {/* Header */}
      <div className="max-w-6xl mx-auto py-10">
        <h1 className="text-2xl font-semibold mb-6">Create Flashcard</h1>

        {/* Tabs */}
        <div className="flex gap-8 border-b border-gray-300 mb-10">
             <button
            onClick={() => navigate("/create")} // ✅ Navigate on click
            className="pb-2 text-gray-600 hover:text-red-600 transition"
          >
            Create New
          </button>
          <button className="pb-2 border-b-2 border-red-600 text-red-600 font-medium">
            My Flashcard
          </button>
        </div>

        {/* Flashcard Grid */}
        {flashcards.length === 0 ? (
          <p className="text-center text-gray-600">
            No flashcards created yet. Create your first flashcard set!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 ">
            {flashcards.map((flashcard) => (
              <div
                key={flashcard.id}
                className="relative bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition text-center"
              >
                {/* Circular image (center top) */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-[#f3f8f7] shadow-sm overflow-hidden border border-gray-200 flex items-center justify-center">
                  {flashcard.image ? (
                    <img
                      src={flashcard.image}
                      alt={flashcard.title}
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    <div className="text-gray-400 text-xs">No Img</div>
                  )}
                </div>

                {/* Card content */}
                <div className="mt-10">
                  <h2 className="font-semibold text-lg mb-2 text-gray-800">
                    {flashcard.title || "Untitled Group"}
                  </h2>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                    {flashcard.description ||
                      "Take a tour of our Full Stack Data Science Course to learn about curriculum..."}
                  </p>
                  <p className="text-gray-700 text-sm font-medium mb-6">
                    {flashcard.terms?.length || 0} Cards
                  </p>

                  <button className="text-red-600 border border-red-600 px-6 py-2 rounded-md hover:bg-red-50 transition font-medium">
                    View Cards
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* See All Button */}
        {flashcards.length > 6 && (
          <div className="text-right mt-6">
            <button className="text-red-600 hover:underline font-medium">
              See all
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyFlashcards;
