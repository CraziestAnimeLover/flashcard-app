import React from "react";
import FlashcardForm from "../components/FlashcardForm";

const CreateFlashcard = () => {
  return (
    <div className="min-h-screen bg-[#f7f2ed]">
      <div className="max-w-6xl mx-auto py-10">
        <h1 className="text-2xl font-semibold mb-6">Create Flashcard</h1>

        {/* Tabs */}
        <div className="flex gap-8 border-b border-gray-300 mb-10">
          <button className="pb-2 border-b-2 border-red-600 text-red-600 font-medium">
            Create New
          </button>
          <button className="pb-2 text-gray-600 hover:text-red-600 transition">
            My Flashcard
          </button>
        </div>

        {/* Form */}
        <FlashcardForm />
      </div>
    </div>
  );
};

export default CreateFlashcard;
