import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Categories = () => {
  const { currentUser, sendCategoryRequest } = useAuth();
  const navigate = useNavigate();

  // ✅ Added 3 new categories
  const categories = ["Verbs", "Nouns", "Adjectives", "Pronouns", "Tenses", "Phrases"];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">📚 Categories</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((cat) => {
          const isUnlocked = currentUser?.purchasedCategories.includes(cat);

          return (
            <div
              key={cat}
              onClick={() => isUnlocked && navigate(`/flashcards/${cat}`)}
              className={`border rounded-xl p-6 text-center shadow-md transition
              ${isUnlocked ? "bg-white hover:shadow-lg cursor-pointer" : "bg-gray-100 opacity-60"}`}
            >
              <h2 className="text-xl font-semibold">{cat}</h2>
              {isUnlocked ? (
                <p className="text-green-600 mt-2">✅ Unlocked</p>
              ) : (
                <>
                  <p className="text-red-500 mt-2">🔒 Locked</p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      sendCategoryRequest(cat);
                    }}
                    className="mt-3 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                  >
                    Send Request to Admin
                  </button>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Categories;
