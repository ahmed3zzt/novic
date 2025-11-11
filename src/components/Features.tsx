import { CheckCircleIcon, BoltIcon, CodeBracketIcon } from '@heroicons/react/24/outline';

const features = [
  {
    name: 'Modern Stack',
    description: 'Built with Next.js 14, React 18, and TypeScript for a type-safe and scalable application.',
    icon: CodeBracketIcon,
  },
  {
    name: 'Blazing Fast',
    description: 'Leverage the power of server components and static generation for optimal performance.',
    icon: BoltIcon,
  },
  {
    name: 'Developer Friendly',
    description: 'Complete with TypeScript, ESLint, and Prettier for a smooth development experience.',
    icon: CheckCircleIcon,
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Everything you need to build amazing apps
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            A modern development experience with all the tools you need to succeed.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div 
              key={feature.name}
              className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 dark:border-gray-700"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-4">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {feature.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
