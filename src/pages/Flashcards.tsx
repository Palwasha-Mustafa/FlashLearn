import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

type Flashcard = {
  front: string;
  back: string;
};

const flashcardsData: Record<string, Flashcard[]> = {
  Verbs: [
    { front: "Run", back: "To move quickly on foot" },
    { front: "Eat", back: "To consume food" },
    { front: "Sleep", back: "To rest with eyes closed" },
  ],
  Nouns: [
    { front: "Book", back: "A set of pages bound together" },
    { front: "Dog", back: "A domestic animal" },
    { front: "Car", back: "A vehicle for transportation" },
  ],
  Adjectives: [
    { front: "Happy", back: "Feeling pleasure or contentment" },
    { front: "Big", back: "Large in size" },
    { front: "Fast", back: "Moving quickly" },
  ],

  Pronouns: [
    { front: "He", back: "Used for a male person" },
    { front: "She", back: "Used for a female person" },
    { front: "They", back: "Used for more than one person" },
  ],

  Tenses: [
    { front: "Present Simple", back: "Used for habits or facts (e.g., I eat)" },
    { front: "Past Simple", back: "Used for completed actions (e.g., I ate)" },
    { front: "Future Simple", back: "Used for future actions (e.g., I will eat)" },
  ],

  Phrases: [
    { front: "Break a leg", back: "Good luck!" },
    { front: "Piece of cake", back: "Something very easy" },
    { front: "Hit the books", back: "To start studying" },
  ],
};

export default function Flashcards() {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const flashcards = category ? flashcardsData[category] : [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  if (!category)
    return <p className="text-center mt-10 text-red-500">Category not found</p>;

  // ✅ Check if user has access
  const hasAccess = currentUser?.purchasedCategories.includes(category);
  if (!hasAccess) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh]">
        <p className="text-red-600 text-lg font-semibold">
          ❌ You don't have access to {category} flashcards.
        </p>
        <button
          onClick={() => navigate("/categories")}
          className="mt-4 bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg"
        >
          Go Back to Categories
        </button>
      </div>
    );
  }

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % flashcards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) =>
      prev === 0 ? flashcards.length - 1 : prev - 1
    );
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6">{category} Flashcards</h1>

      {/* ✅ Flashcard with proper flip */}
      <div className="perspective w-80 h-48">
        <div
          className={`relative w-full h-full duration-500 transform-style-preserve-3d ${
            isFlipped ? "rotate-y-180" : ""
          }`}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          {/* FRONT */}
          <div className="absolute w-full h-full flex items-center justify-center bg-white shadow-xl rounded-xl backface-hidden">
            <p className="text-xl font-semibold px-4">
              {flashcards[currentIndex].front}
            </p>
          </div>

          {/* BACK */}
          <div className="absolute w-full h-full flex items-center justify-center bg-red-100 shadow-xl rounded-xl rotate-y-180 backface-hidden">
            <p className="text-lg font-medium px-4">
              {flashcards[currentIndex].back}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-4 mt-6">
        <button
          onClick={handlePrev}
          className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded-lg"
        >
          ⬅ Prev
        </button>
        <button
          onClick={handleNext}
          className="bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded-lg"
        >
          Next ➡
        </button>
      </div>

      <p className="mt-4 text-gray-500 text-sm">
        Card {currentIndex + 1} of {flashcards.length}
      </p>

      <button
        onClick={() => navigate("/categories")}
        className="mt-6 text-red-500 hover:underline"
      >
        ⬅ Back to Categories
      </button>
    </div>
  );
}
