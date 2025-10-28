import React, { useState, useRef, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { ReiliLogo, PlusIcon, HomeIcon, ExploreIcon, LibraryIcon, HistoryIcon, SearchIcon, ChevronDownIcon, SparkleIcon, PaperclipIcon, SendIcon, MenuIcon, XIcon, ImageIcon } from '../components/IconComponents';

type Message = {
  id: number;
  text: string;
  sender: 'user' | 'bot';
};

// --- SUPABASE SETUP ---
const supabaseUrl = 'https://yjtpljkbrsvwjzahfsgj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlqdHBsamticnN2d2p6YWhmc2dqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE2MzM5OTAsImV4cCI6MjA3NzIwOTk5MH0.YOvpxcLOZBsUDSic66Bo-0rjmhqDt9G_py-EC9aeeHY';
const supabase = createClient(supabaseUrl, supabaseKey);

const navItems = [
  { icon: <HomeIcon className="w-5 h-5" />, name: 'Home' },
  { icon: <ExploreIcon className="w-5 h-5" />, name: 'Explore' },
  { icon: <LibraryIcon className="w-5 h-5" />, name: 'Library' },
  { icon: <HistoryIcon className="w-5 h-5" />, name: 'History' },
];

const historyGroups = [
  {
    title: 'Today',
    items: [
      "What's something you've learned...",
      'If you could teleport anywhere...',
    ],
  },
  {
    title: '7 Days Ago',
    items: [
      'Ask me anything weird or rand...',
      'How are you feeling today, reall...',
      'What\'s one habit you wish you...',
    ],
  },
];

const suggestionPrompts = [
    { icon: <SparkleIcon className="w-5 h-5" />, text: 'Reasoning' },
    { icon: <ImageIcon className="w-5 h-5" />, text: 'Create Image' },
    { icon: <SearchIcon className="w-5 h-5" />, text: 'Deep Research' },
]

const Sidebar = ({ isOpen, setIsOpen }: { isOpen: boolean, setIsOpen: (isOpen: boolean) => void }) => (
  <aside className={`absolute md:relative z-20 h-full bg-[#101012] p-4 flex flex-col space-y-4 rounded-r-2xl md:rounded-2xl transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 w-72 md:w-auto md:min-w-[280px]`}>
    <div className="flex items-center justify-between p-2">
      <div className="flex items-center space-x-2">
        <ReiliLogo className="h-8 w-8 text-white" />
        <span className="text-xl font-bold text-white">REILI</span>
      </div>
      <button className="p-2 rounded-lg hover:bg-white/10">
        <PlusIcon className="w-5 h-5" />
      </button>
    </div>

    <div className="relative">
      <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
      <input
        type="text"
        placeholder="Search"
        className="w-full bg-[#1D1D20] border border-transparent focus:border-white/20 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none"
      />
    </div>

    <nav className="flex-grow">
      <ul className="space-y-2">
        {navItems.map((item) => (
          <li key={item.name}>
            <a href="#" className={`flex items-center space-x-3 p-2 rounded-lg text-sm font-medium transition-colors ${item.name === 'Home' ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/10 hover:text-white'}`}>
              {item.icon}
              <span>{item.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>

    <div className="flex-shrink-0 overflow-y-auto max-h-[40vh]">
      {historyGroups.map((group) => (
        <div key={group.title} className="mb-4">
          <h3 className="text-xs font-semibold text-gray-500 uppercase px-2 mb-2">{group.title}</h3>
          <ul className="space-y-1">
            {group.items.map((item, index) => (
              <li key={index}>
                <a href="#" className="block p-2 rounded-lg text-sm text-gray-400 hover:bg-white/10 hover:text-white truncate">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </aside>
);

const ChatPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  // Fetch initial messages from Supabase
  useEffect(() => {
    const fetchMessages = async () => {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Error fetching messages:', error);
      } else if (data) {
        const loadedMessages: Message[] = data.map(msg => ({
          id: msg.id,
          text: msg.text,
          sender: msg.sender,
        }));
        setMessages(loadedMessages);
      }
    };
    fetchMessages();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const newUserMessage: Message = {
      id: Date.now(), // Temporary ID for UI
      text,
      sender: 'user',
    };
    setMessages((prev) => [...prev, newUserMessage]);
    setInputValue('');
    setIsLoading(true);

    // Save user message to Supabase
    await supabase.from('messages').insert([{ text: text, sender: 'user' }]);

    try {
      const response = await fetch('https://1230-683.n8nbysnbd.top/webhook-test/reili', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      
      const responseText = await response.text();
      let botText = responseText;
      try {
        const data = JSON.parse(responseText);
        botText = data.reply || data.message || Object.values(data)[0] as string || responseText;
      } catch (e) { /* Not JSON, use raw text */ }

      const botResponse: Message = {
        id: Date.now() + 1,
        text: botText,
        sender: 'bot',
      };
      setMessages((prev) => [...prev, botResponse]);

      // Save bot response to Supabase
      await supabase.from('messages').insert([{ text: botText, sender: 'bot' }]);
    } catch (error) {
      console.error('Error fetching from webhook:', error);
      const errorResponse: Message = {
        id: Date.now() + 1,
        text: 'Sorry, I encountered an error. Please try again later.',
        sender: 'bot',
      };
      setMessages((prev) => [...prev, errorResponse]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  return (
    <div className="h-screen w-screen bg-[#050505] text-gray-200 flex p-0 md:p-4 font-sans overflow-hidden">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
       {isSidebarOpen && <div onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-10 md:hidden" />}

      <main className="flex-1 flex flex-col bg-[#1D1D20] rounded-2xl relative">
        <header className="flex items-center justify-between p-4 border-b border-white/10 flex-shrink-0">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 rounded-lg hover:bg-white/10 md:hidden">
            {isSidebarOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
          <div className="flex items-center space-x-2 p-1 px-3 rounded-lg hover:bg-white/10 cursor-pointer">
            <ReiliLogo className="w-6 h-6" />
            <span className="font-semibold">REILI 4o</span>
            <ChevronDownIcon className="w-4 h-4" />
          </div>
          <div></div>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          {messages.length === 0 && !isLoading ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="relative w-24 h-24 mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full blur-xl animate-pulse"></div>
                    <div className="absolute inset-2 bg-[#1D1D20] rounded-full"></div>
                    <div className="absolute inset-4 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full opacity-70"></div>
                </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white">Good Morning!</h1>
              <h2 className="text-3xl md:text-4xl font-semibold text-white/80 mt-2">How can I assist you today?</h2>
            </div>
          ) : (
            <div className="space-y-6">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex items-end gap-3 animate-fade-in-slide-up ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.sender === 'bot' && <ReiliLogo className="w-7 h-7 flex-shrink-0 mb-1" />}
                  <div className={`max-w-xl p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-[#37373A] text-white rounded-br-none' : 'bg-[#2A2A2C] text-gray-200 rounded-bl-none'}`}>
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </div>
              ))}
              {isLoading && (
                 <div className="flex items-end gap-3 animate-fade-in-slide-up">
                    <ReiliLogo className="w-7 h-7 flex-shrink-0 mb-1" />
                    <div className="bg-[#2A2A2C] p-3 rounded-2xl rounded-bl-none">
                        <div className="flex items-center space-x-1">
                            <span className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-75"></span>
                            <span className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-150"></span>
                            <span className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-300"></span>
                        </div>
                    </div>
                 </div>
              )}
              <div ref={chatEndRef} />
            </div>
          )}
        </div>
        
        <div className="p-4 flex-shrink-0">
          <div className="max-w-3xl mx-auto">
            {messages.length <= 1 && (
                <div className="flex justify-center items-center gap-2 md:gap-4 mb-4 animate-fade-in-up">
                    {suggestionPrompts.map(prompt => (
                         <button key={prompt.text} onClick={() => handleSendMessage(prompt.text)} className="flex items-center gap-2 text-xs md:text-sm bg-[#2A2A2C] hover:bg-[#37373A] transition-colors p-2 px-3 rounded-lg border border-white/10">
                             {prompt.icon}
                             <span>{prompt.text}</span>
                         </button>
                    ))}
                </div>
            )}
            <form onSubmit={handleFormSubmit} className="relative bg-[#101012] border border-white/10 rounded-xl p-2 flex items-center">
              <button type="button" className="p-2 hover:bg-white/10 rounded-lg">
                <PaperclipIcon className="w-5 h-5 text-gray-400" />
              </button>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Initiate a query or send a command to the AI..."
                className="flex-1 bg-transparent text-sm text-gray-200 placeholder-gray-500 focus:outline-none px-3"
              />
              <button type="submit" disabled={!inputValue.trim() || isLoading} className="p-2 bg-white/10 hover:bg-white/20 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed">
                <SendIcon className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ChatPage;