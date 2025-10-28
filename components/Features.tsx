
import React from 'react';
import { YoutubeIcon, ImageIcon, ChartIcon, PdfIcon, CodeIcon, BrainIcon } from './IconComponents';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className="bg-white/5 border border-white/10 rounded-xl p-6 group hover:bg-white/10 transition-all duration-300 cursor-pointer">
    <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center text-gray-300 mb-4 group-hover:bg-white group-hover:text-black transition-colors duration-300">
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
    <p className="text-gray-400 text-sm">{description}</p>
  </div>
);

const Features: React.FC = () => {
  const featuresList = [
    {
      icon: <YoutubeIcon className="w-6 h-6" />,
      title: 'YouTube Summaries',
      description: 'Get key insights from any YouTube video in seconds, even without transcripts.',
    },
    {
      icon: <ImageIcon className="w-6 h-6" />,
      title: 'Image Generation',
      description: 'Create stunning visuals and analyze images with advanced AI capabilities.',
    },
    {
      icon: <ChartIcon className="w-6 h-6" />,
      title: 'Data Visualization',
      description: 'Turn complex datasets into clear, interactive charts and graphs effortlessly.',
    },
    {
      icon: <PdfIcon className="w-6 h-6" />,
      title: 'AI PDF Creation',
      description: 'Generate professional, well-structured PDF documents from your data and prompts.',
    },
    {
      icon: <CodeIcon className="w-6 h-6" />,
      title: 'Coding Assistance',
      description: 'Solve complex coding and math problems with an AI that understands context.',
    },
    {
      icon: <BrainIcon className="w-6 h-6" />,
      title: 'Personalized AI',
      description: 'REILI learns from your interactions to provide a truly personalized experience.',
    },
  ];

  return (
    <section id="features" className="py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Powerful Features for Professionals</h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Everything you need to streamline your workflow and make smarter decisions.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresList.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
