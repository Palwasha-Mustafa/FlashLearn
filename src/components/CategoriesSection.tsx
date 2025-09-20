const categories = [
  { name: "Verbs", img: "/images/verbs.jpg" },
  { name: "Nouns", img: "/images/nouns.jpg" },
  { name: "Adjectives", img: "/images/adjectives.jfif" },
  { name: "Pronouns", img: "/images/pronouns.jpg" },   // ✅ NEW
  { name: "Tenses", img: "/images/tenses.jfif" },       // ✅ NEW
  { name: "Phrases", img: "/images/phrases.jfif" },     // ✅ NEW
];

export default function CategoriesSection() {
  return (
    <section className="px-8 py-12">
      <h2 className="text-2xl font-bold text-center mb-8">
        Popular Categories
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="shadow-md rounded-lg overflow-hidden hover:shadow-xl transition"
          >
            <img
              src={cat.img}
              alt={cat.name}
              className="h-40 w-full object-cover"
            />
            <div className="p-4 text-center font-semibold">{cat.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
