import Link from 'next/link';

export default function Hero() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Welcome to Novic
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
            Build amazing web applications with Next.js, Tailwind CSS, and TypeScript.
            Fast, modern, and developer-friendly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/get-started"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-300"
            >
              Get Started
            </Link>
            <Link 
              href="/docs"
              className="px-8 py-4 bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 font-medium rounded-lg transition-colors duration-300 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-700"
            >
              Documentation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
