export default function WelcomeBlock() {
  return (
    <section className="w-full bg-gray-900 text-gray-100 py-16 px-6 mb-6 md:mb-10 rounded-b-2xl shadow-lg">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
          Welcome to the Test Assignment
        </h1>

        <p className="text-lg md:text-xl text-gray-400">
          This project is built with{" "}
          <span className="font-semibold text-blue-400">Next.js</span> and{" "}
          <span className="font-semibold text-teal-400">Tailwind CSS</span>.
        </p>

        <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 space-y-4 text-left shadow-md">
          <p className="text-gray-300">
            Below you can explore two main blocks implemented in this
            assignment:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-400">
            <li>
              <span className="text-gray-100 font-medium">Random Photos</span> –
              displays images fetched via a{" "}
              <span className="bg-gray-700 px-1 rounded">GET</span> request.
            </li>
            <li>
              <span className="text-gray-100 font-medium">Have Questions?</span>{" "}
              – a contact form that sends data using a{" "}
              <span className="bg-gray-700 px-1 rounded">POST</span> request.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
