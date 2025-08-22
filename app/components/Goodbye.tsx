export default function GoodbyeBlock() {
  return (
    <footer className="w-full bg-gray-900 text-gray-200 py-12 px-6 mt-6 md:mt-10 rounded-t-2xl shadow-inner">
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <h2 className="text-2xl md:text-3xl font-bold">
          Thank you for your attention! 🙏
        </h2>
        <p className="text-gray-400">
          This test assignment was built with{" "}
          <span className="text-blue-400 font-medium">Next.js</span> and{" "}
          <span className="text-teal-400 font-medium">Tailwind CSS</span>.
        </p>
        <a
          href="https://github.com/IvanValovyi/abz-test"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
        >
          View on GitHub
        </a>
      </div>
    </footer>
  );
}
