export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 mt-12">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center border-t">
        {/* Left Side - Logo / Brand Name */}
        <div className="text-lg font-bold text-gray-800 mb-4 md:mb-0">
          FlashLearn
        </div>

        {/* Center Legal Links */}
        <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600 mb-4 md:mb-0">
          <a href="#" className="hover:underline">Terms of Service</a>
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Responsible Disclosure</a>
          <a href="#" className="hover:underline">Trust</a>
          <a href="#" className="hover:underline">Cookie Preferences</a>
          <a href="#" className="hover:underline">Your Privacy Choices</a>
        </div>

        {/* Right Side - Copyright */}
        <p className="text-xs text-gray-500">
          © {new Date().getFullYear()} StudySmart. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
