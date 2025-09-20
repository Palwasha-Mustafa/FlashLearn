export default function HeroSection() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-8 py-16 bg-gray-50">
      {/* Left Text */}
      <div className="max-w-xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Unlock Your Learning Potential
        </h1>
        <p className="text-gray-600 mb-6">
          Explore interactive flashcards and improve your skills with ease.
        </p>
        <button
      type="button"
      className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg"
    >
      Get Started
    </button>
      </div>

      {/* Right Illustration */}
      <img
        src="/images/flashcards.jfif"
        alt="Learning illustration"
        className="mt-8 md:mt-0 max-w-md"
      />
    </section>
  );
}
