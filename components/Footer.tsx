
import React from 'react';
import { Link } from 'react-router-dom';

const PartnerLogo: React.FC<{ name: string }> = ({ name }) => (
    <div className="text-gray-400 text-lg font-medium grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
        {name}
    </div>
);

const Footer: React.FC = () => {
    return (
        <footer className="bg-black/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Partners Section */}
                <div className="py-12">
                    <p className="text-center text-gray-500 font-semibold mb-8">TRUSTED BY TEAMS AT</p>
                    <div className="flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-12 gap-y-4">
                        <PartnerLogo name="Vercel" />
                        <PartnerLogo name="Loom" />
                        <PartnerLogo name="Cash App" />
                        <PartnerLogo name="Loops" />
                        <PartnerLogo name="_zapier" />
                        <PartnerLogo name="ramp" />
                        <PartnerLogo name="Raycast" />
                    </div>
                </div>

                <div className="border-t border-white/10 py-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} REILI Inc. All rights reserved.</p>
                        <div className="flex space-x-6">
                            <a href="#" className="text-gray-500 hover:text-white transition-colors">Twitter</a>
                            <a href="#" className="text-gray-500 hover:text-white transition-colors">LinkedIn</a>
                            <a href="#" className="text-gray-500 hover:text-white transition-colors">GitHub</a>
                            <Link to="/admin" className="text-gray-500 hover:text-white transition-colors">Admin</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;