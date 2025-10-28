
import React, { useState, useRef, useEffect } from 'react';
import { 
  ReiliLogo, DashboardIcon, ChatBubbleIcon, FileIcon, BarChartIcon, GalleryIcon, WarningIcon, 
  UploadIcon, DownloadIcon, TrashIcon, ExportIcon, PdfIcon, TxtIcon, DocxIcon, XIcon, PlusIcon
} from '../components/IconComponents';

type Section = 'overview' | 'history' | 'knowledge' | 'expenses' | 'gallery';

// Reusable card component for consistent styling
const DashboardCard: React.FC<{ title: string; children: React.ReactNode; className?: string; topRightContent?: React.ReactNode }> = ({ title, children, className = '', topRightContent }) => (
  <div className={`bg-black/20 border border-white/10 rounded-xl backdrop-blur-md shadow-lg animate-fade-in-up ${className}`}>
    <div className="flex items-center justify-between p-4 sm:p-6 border-b border-white/10">
      <h2 className="text-lg sm:text-xl font-semibold text-white">{title}</h2>
      {topRightContent}
    </div>
    <div className="p-4 sm:p-6">
      {children}
    </div>
  </div>
);

// --- SECTIONS ---

const DashboardOverview: React.FC = () => (
  <div className="space-y-8">
    <DashboardCard title="Welcome Back!">
      <p className="text-gray-300">Here's a quick overview of your workspace. Select a section from the sidebar to get started.</p>
    </DashboardCard>
    <DashboardCard title="Credentials Notice">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 flex-shrink-0 bg-yellow-500/10 rounded-full flex items-center justify-center">
          <WarningIcon className="w-6 h-6 text-yellow-400" />
        </div>
        <div>
          <h3 className="font-semibold text-yellow-300">Important Security Information</h3>
          <p className="text-gray-300 mt-1">Do not use personal account credentials. Always use dedicated credentials from a non-personal account for any integrations to ensure your personal data remains secure.</p>
        </div>
      </div>
    </DashboardCard>
  </div>
);

const ChatHistory: React.FC = () => {
    const messages = [
        { sender: 'user', text: 'Can you summarize the latest trends in AI for 2024?' },
        { sender: 'bot', text: 'Certainly! In 2024, the key AI trends include the rise of multimodal models, advancements in generative video, and a strong focus on AI ethics and responsible deployment...' },
        { sender: 'user', text: 'Interesting. Create a comparison table.' },
        { sender: 'bot', text: 'Here is a comparison table outlining the key differences between these trends...' },
    ];

    return (
        <DashboardCard 
          title="Chat History"
          topRightContent={
            <div className="flex items-center gap-2">
                <button className="p-2 text-sm text-gray-300 bg-white/5 hover:bg-white/10 rounded-lg transition-colors flex items-center gap-2">
                    <ExportIcon className="w-4 h-4" />
                    <span className="hidden sm:inline">Export</span>
                </button>
                <button className="p-2 text-sm text-red-400 bg-red-500/5 hover:bg-red-500/10 rounded-lg transition-colors flex items-center gap-2">
                    <TrashIcon className="w-4 h-4" />
                    <span className="hidden sm:inline">Clear</span>
                </button>
            </div>
          }
        >
          <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2">
            {messages.map((msg, index) => (
                <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                   {msg.sender === 'bot' && <ReiliLogo className="w-7 h-7 flex-shrink-0 mt-1" />}
                   <div className={`max-w-xl p-3 rounded-xl text-sm ${msg.sender === 'user' ? 'bg-[#37373A] text-white' : 'bg-[#2A2A2C] text-gray-200'}`}>
                        <p>{msg.text}</p>
                   </div>
                </div>
            ))}
          </div>
        </DashboardCard>
    );
};

const KnowledgeBase: React.FC = () => {
    const [isDragging, setIsDragging] = useState(false);
    const [files, setFiles] = useState([
        { name: 'Q4_Financials.pdf', size: '2.3 MB', icon: <PdfIcon className="w-6 h-6 text-red-400"/> },
        { name: 'meeting_notes.docx', size: '150 KB', icon: <DocxIcon className="w-6 h-6 text-blue-400"/> },
        { name: 'api_keys.txt', size: '2 KB', icon: <TxtIcon className="w-6 h-6 text-gray-400"/> },
    ]);
    const [uploadProgress, setUploadProgress] = useState(0);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleDragEvents = (e: React.DragEvent, dragging: boolean) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(dragging);
    };

    const handleDrop = (e: React.DragEvent) => {
        handleDragEvents(e, false);
        // Fix: Explicitly cast `droppedFiles` to `File[]` to resolve TS inference error on file name access.
        const droppedFiles = Array.from(e.dataTransfer.files) as File[];
        // Simulate upload
        if (droppedFiles.length > 0) handleUpload(droppedFiles[0].name);
    };

    const handleUpload = (fileName: string) => {
        setUploadProgress(0);
        const interval = setInterval(() => {
            setUploadProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setFiles(f => [{name: fileName, size: 'Just now', icon: <FileIcon className="w-6 h-6 text-gray-300"/>}, ...f]);
                    return 0;
                }
                return prev + 10;
            });
        }, 100);
    };
    
    return (
        <DashboardCard title="Knowledge Base">
            <div
                onDragOver={e => handleDragEvents(e, true)}
                onDragLeave={e => handleDragEvents(e, false)}
                onDrop={handleDrop}
                onClick={() => inputRef.current?.click()}
                className={`border-2 border-dashed ${isDragging ? 'border-blue-400 bg-blue-500/10' : 'border-white/20'} rounded-xl p-8 text-center cursor-pointer transition-all mb-6`}
            >
                <UploadIcon className="w-10 h-10 mx-auto text-gray-400" />
                <p className="mt-4 text-white font-semibold">Drag & drop files here or click to select</p>
                <p className="text-sm text-gray-400 mt-1">Supported formats: PDF, TXT, DOCX</p>
                <input type="file" ref={inputRef} className="hidden" />
            </div>

            {uploadProgress > 0 && uploadProgress < 101 && (
                <div className="mb-6">
                    <p className="text-sm text-gray-300 mb-2">Uploading...</p>
                    <div className="w-full bg-white/10 rounded-full h-2.5">
                        <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: `${uploadProgress}%`, transition: 'width 0.1s' }}></div>
                    </div>
                </div>
            )}
            
            <div className="space-y-3 max-h-[40vh] overflow-y-auto">
                {files.map((file, index) => (
                    <div key={index} className="flex items-center bg-white/5 p-3 rounded-lg justify-between">
                        <div className="flex items-center gap-4">
                            {file.icon}
                            <div>
                               <p className="font-medium text-white">{file.name}</p>
                               <p className="text-xs text-gray-400">{file.size}</p>
                            </div>
                        </div>
                        <button className="p-2 text-gray-400 hover:text-red-400 hover:bg-white/10 rounded-full">
                            <TrashIcon className="w-5 h-5" />
                        </button>
                    </div>
                ))}
            </div>
        </DashboardCard>
    );
};

const ExpenseTracker: React.FC = () => {
    const expenseData = [
        { label: 'Jan', value: 2400 }, { label: 'Feb', value: 1900 }, { label: 'Mar', value: 3100 },
        { label: 'Apr', value: 2800 }, { label: 'May', value: 3500 }, { label: 'Jun', value: 4200 },
    ];
    const maxExpense = Math.max(...expenseData.map(d => d.value));

    return (
      <DashboardCard title="Expense Tracker">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white/5 p-4 rounded-lg">
                <p className="text-sm text-gray-400">Total Expenses (YTD)</p>
                <p className="text-2xl font-bold text-white mt-1">$17,900</p>
            </div>
            <div className="bg-white/5 p-4 rounded-lg">
                <p className="text-sm text-gray-400">This Month (June)</p>
                <p className="text-2xl font-bold text-green-400 mt-1">$4,200</p>
            </div>
        </div>
        <div className="w-full h-64 flex items-end justify-around gap-2" role="figure" aria-label="Monthly expense bar chart">
            {expenseData.map(data => (
                <div key={data.label} className="flex-1 flex flex-col items-center justify-end h-full group">
                    <div 
                        className="w-4/5 bg-blue-500/30 group-hover:bg-blue-500/60 rounded-t-md transition-all"
                        style={{ height: `${(data.value / maxExpense) * 90}%` }}
                        aria-label={`Expense for ${data.label}: $${data.value}`}
                    ></div>
                    <span className="text-xs text-gray-400 mt-2">{data.label}</span>
                </div>
            ))}
        </div>
      </DashboardCard>
    );
};

const ImageGallery: React.FC = () => {
    const images = [
        'https://images.unsplash.com/photo-1682687982167-d7fb3ed8541d?q=80&w=2071',
        'https://images.unsplash.com/photo-1700162534945-2381c8b322e2?q=80&w=2070',
        'https://images.unsplash.com/photo-1699846282863-958878531061?q=80&w=2070',
        'https://images.unsplash.com/photo-1695653422853-06d8db2571a8?q=80&w=2070',
        'https://images.unsplash.com/photo-1682687982046-e5e469068622?q=80&w=2071',
        'https://images.unsplash.com/photo-1682685797828-d3b2561deef4?q=80&w=2070',
    ];
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    return (
      <DashboardCard title="Generated Images">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((src, index) => (
                <div key={index} className="relative group rounded-lg overflow-hidden aspect-square cursor-pointer" onClick={() => setSelectedImage(src)}>
                    <img src={src} alt={`Generated image ${index + 1}`} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                        <button onClick={(e) => e.stopPropagation()} className="p-2 bg-black/50 rounded-full text-white hover:bg-black/80"><DownloadIcon className="w-5 h-5" /></button>
                        <button onClick={(e) => e.stopPropagation()} className="p-2 bg-black/50 rounded-full text-white hover:bg-black/80"><TrashIcon className="w-5 h-5" /></button>
                    </div>
                </div>
            ))}
        </div>
        {selectedImage && (
            <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center animate-fade-in-up" onClick={() => setSelectedImage(null)}>
                <button className="absolute top-4 right-4 p-2 text-white bg-white/10 rounded-full hover:bg-white/20 z-50"><XIcon className="w-6 h-6"/></button>
                <img src={selectedImage} alt="Selected view" className="max-w-[90vw] max-h-[85vh] object-contain" onClick={(e) => e.stopPropagation()} />
            </div>
        )}
      </DashboardCard>
    );
};


// --- MAIN DASHBOARD PAGE ---

const DashboardPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>('overview');

  const navItems: { id: Section; name: string; icon: React.ReactNode }[] = [
    { id: 'overview', name: 'Overview', icon: <DashboardIcon className="w-5 h-5" /> },
    { id: 'history', name: 'Chat History', icon: <ChatBubbleIcon className="w-5 h-5" /> },
    { id: 'knowledge', name: 'Knowledge Base', icon: <FileIcon className="w-5 h-5" /> },
    { id: 'expenses', name: 'Expense Tracker', icon: <BarChartIcon className="w-5 h-5" /> },
    { id: 'gallery', name: 'Gallery', icon: <GalleryIcon className="w-5 h-5" /> },
  ];
  
  const renderSection = () => {
    switch (activeSection) {
      case 'overview': return <DashboardOverview />;
      case 'history': return <ChatHistory />;
      case 'knowledge': return <KnowledgeBase />;
      case 'expenses': return <ExpenseTracker />;
      case 'gallery': return <ImageGallery />;
      default: return <DashboardOverview />;
    }
  };

  return (
    <div className="h-screen w-screen bg-[#050505] text-gray-200 flex font-sans overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 h-full bg-[#101012] p-4 flex-col hidden md:flex">
             <div className="flex items-center space-x-2 p-2 mb-8">
                <ReiliLogo className="h-8 w-8 text-white" />
                <span className="text-xl font-bold text-white">REILI</span>
            </div>
            <nav className="flex-grow">
                <ul>
                    {navItems.map(item => (
                        <li key={item.id}>
                            <button 
                                onClick={() => setActiveSection(item.id)}
                                className={`w-full flex items-center gap-3 p-3 rounded-lg text-sm font-medium transition-colors mb-2 ${activeSection === item.id ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/10 hover:text-white'}`}
                            >
                               {item.icon}
                               <span>{item.name}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
            <div className="p-4 sm:p-8">
               {renderSection()}
            </div>
        </main>
    </div>
  );
};

export default DashboardPage;
