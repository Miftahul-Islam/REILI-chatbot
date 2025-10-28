import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from './IconComponents';
import LoadingSuccessAnimation from './LoadingSuccessAnimation';

// A simple decorative node component
const DecoNode: React.FC<{ icon: React.ReactNode, name: string, value: string, className?: string }> = ({ icon, name, value, className }) => (
    <div className={`absolute ${className} hidden md:block`}>
        <div className="relative flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20">
                {icon}
            </div>
            <div>
                <p className="text-white font-semibold">{name}</p>
                <p className="text-gray-400 text-sm">{value}</p>
            </div>
        </div>
    </div>
);

const Hero: React.FC = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute top-0 left-0 w-full h-full bg-black">
                <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[150%] h-[120%] bg-gradient-to-t from-transparent via-gray-900/50 to-transparent rounded-full" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] opacity-30"></div>
            </div>
            
            {/* Animated shooting lines */}
            <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-full h-1/2 flex justify-center items-end space-x-12 opacity-50">
                <div className="w-1 h-32 bg-gradient-to-t from-white/20 to-transparent animate-pulse delay-300"></div>
                <div className="w-1 h-48 bg-gradient-to-t from-white/30 to-transparent animate-pulse"></div>
                <div className="w-1 h-40 bg-gradient-to-t from-white/20 to-transparent animate-pulse delay-500"></div>
                <div className="w-1 h-24 bg-gradient-to-t from-white/10 to-transparent animate-pulse delay-200"></div>
            </div>

            <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight animate-spotlight-reveal" style={{ animationDuration: '2.5s' }}>
                    Your AI Partner for
                    <br />
                    Smarter Business
                </h1>
                <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-400 animate-spotlight-reveal" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }}>
                    Summarize YouTube videos, visualize data, generate images, create professional PDFs, solve complex problems, and more with your personalized AI assistant.
                </p>
                <p className="mt-4 text-sm text-gray-500 animate-fade-in-up" style={{animationDelay: '1.8s'}}>REILI — Your AI Partner for Smarter Business</p>
                
                <div className="animate-fade-in-up" style={{animationDelay: '2s'}}>
                    <LoadingSuccessAnimation />
                </div>

                <div className="mt-2 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{animationDelay: '2.2s'}}>
                    <Link to="/chat" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-black font-semibold px-8 py-3 rounded-full hover:bg-gray-200 transition-transform hover:scale-105">
                        Try Agent <ArrowRight className="w-5 h-5" />
                    </Link>
                    <button className="w-full sm:w-auto bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold px-8 py-3 rounded-full hover:bg-white/20 transition-all hover:scale-105">
                        Learn More
                    </button>
                </div>
            </div>

            {/* Decorative Nodes inspired by the image */}
            <DecoNode 
                icon={<svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M12.001 2.003c-5.525 0-10.002 4.477-10.002 10s4.477 10 10.002 10 10.002-4.477 10.002-10-4.477-10-10.002-10zm0 18c-4.413 0-8.002-3.589-8.002-8s3.589-8 8.002-8 8.002 3.589 8.002 8-3.589 8-8.002 8zm-1-8.002h-3v-2h3v-3h2v3h3v2h-3v3h-2v-3z"></path></svg>} 
                name="Data Analysis" 
                value="19,346" 
                className="top-[30%] left-[10%]" 
            />
            <DecoNode 
                icon={<svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="m21.707 11.293-9-9a.999.999 0 0 0-1.414 0l-9 9A1 1 0 0 0 3 13h1v7c0 1.103.897 2 2 2h12c1.103 0 2-.897 2-2v-7h1a1 1 0 0 0 .707-1.707zM18 20H6v-6.586l6-6 6 6V20z"></path></svg>} 
                name="Report Gen" 
                value="2,945" 
                className="top-[25%] right-[12%]" 
            />
            <DecoNode 
                icon={<svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"></path></svg>} 
                name="Code Assist" 
                value="440" 
                className="bottom-[20%] right-[15%]" 
            />
        </section>
    );
};

export default Hero;