
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ReiliLogo, KeyIcon, UserIcon, LinkIcon, LogoutIcon, SearchIcon } from '../components/IconComponents';

type Section = 'webhooks' | 'supabase' | 'users';

const AdminCard: React.FC<{ title: string; children: React.ReactNode; className?: string; }> = ({ title, children, className = '' }) => (
    <div className={`bg-white/5 border border-white/10 rounded-xl shadow-lg animate-fade-in-up ${className}`}>
      <div className="p-4 sm:p-6 border-b border-white/10">
        <h2 className="text-lg sm:text-xl font-semibold text-white">{title}</h2>
      </div>
      <div className="p-4 sm:p-6">
        {children}
      </div>
    </div>
);

const Toast: React.FC<{ message: string; show: boolean; onClose: () => void }> = ({ message, show, onClose }) => {
    useEffect(() => {
        if (show) {
            const timer = setTimeout(() => {
                onClose();
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [show, onClose]);

    return (
        <div className={`fixed bottom-5 right-5 bg-green-500 text-white py-2 px-4 rounded-lg shadow-lg transition-transform duration-300 ${show ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            {message}
        </div>
    );
};

// --- SECTIONS ---

const WebhooksSection: React.FC<{ showToast: (msg: string) => void }> = ({ showToast }) => {
    const [url, setUrl] = useState('https://your-n8n-webhook-url.com/placeholder');
    return (
        <AdminCard title="Webhook URL">
            <p className="text-gray-400 mb-4 text-sm">Update the primary webhook URL for the AI agent or n8n automations.</p>
            <div className="flex flex-col sm:flex-row gap-2">
                <input 
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="flex-grow bg-[#101012] border border-white/20 rounded-lg py-2 px-4 text-sm focus:outline-none focus:border-blue-400 transition-colors"
                />
                <button 
                    onClick={() => showToast('Webhook URL updated successfully.')}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition-colors"
                >
                    Update
                </button>
            </div>
        </AdminCard>
    );
};

const SupabaseSection: React.FC<{ showToast: (msg: string) => void }> = ({ showToast }) => {
    return (
        <AdminCard title="Supabase Credentials">
            <div className="space-y-4">
                 <div>
                    <label className="text-sm font-medium text-gray-300 block mb-2">Project URL</label>
                    <input type="text" placeholder="https://<project-id>.supabase.co" className="w-full bg-[#101012] border border-white/20 rounded-lg py-2 px-4 text-sm focus:outline-none focus:border-blue-400"/>
                </div>
                 <div>
                    <label className="text-sm font-medium text-gray-300 block mb-2">Anon Key</label>
                    <input type="password" placeholder="••••••••••••••••••••" className="w-full bg-[#101012] border border-white/20 rounded-lg py-2 px-4 text-sm focus:outline-none focus:border-blue-400"/>
                </div>
                <div>
                    <label className="text-sm font-medium text-gray-300 block mb-2">Service Role Key</label>
                    <input type="password" placeholder="••••••••••••••••••••" className="w-full bg-[#101012] border border-white/20 rounded-lg py-2 px-4 text-sm focus:outline-none focus:border-blue-400"/>
                </div>
                <div className="pt-2">
                    <button 
                        onClick={() => showToast('Supabase credentials saved.')}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition-colors"
                    >
                        Save
                    </button>
                </div>
            </div>
        </AdminCard>
    );
};

const UsersSection: React.FC = () => {
    const placeholderUsers = [
        { id: 'usr_1a2b3c', email: 'alex@example.com', joinDate: '2024-07-20', lastActive: '2 hours ago' },
        { id: 'usr_4d5e6f', email: 'sarah.j@workplace.com', joinDate: '2024-07-18', lastActive: '1 day ago' },
        { id: 'usr_7g8h9i', email: 'michael.dev@startup.io', joinDate: '2024-07-15', lastActive: '5 days ago' },
        { id: 'usr_j1k2l3', email: 'emily.ux@design.co', joinDate: '2024-07-10', lastActive: '1 week ago' },
    ];
    return (
        <AdminCard title="Users Management">
            <div className="relative mb-4">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input type="text" placeholder="Search users by email..." className="w-full bg-[#101012] border border-white/20 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-blue-400"/>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="text-xs text-gray-400 uppercase border-b border-white/10">
                        <tr>
                            <th className="px-4 py-3">User ID</th>
                            <th className="px-4 py-3">Email</th>
                            <th className="px-4 py-3 hidden md:table-cell">Join Date</th>
                            <th className="px-4 py-3 hidden sm:table-cell">Last Active</th>
                        </tr>
                    </thead>
                    <tbody>
                        {placeholderUsers.map(user => (
                            <tr key={user.id} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                                <td className="px-4 py-3 font-mono text-xs">{user.id}</td>
                                <td className="px-4 py-3">{user.email}</td>
                                <td className="px-4 py-3 hidden md:table-cell">{user.joinDate}</td>
                                <td className="px-4 py-3 hidden sm:table-cell">{user.lastActive}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminCard>
    );
};


// --- PASSWORD GATE ---

const PasswordGate: React.FC<{ onAuthenticated: () => void }> = ({ onAuthenticated }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === '12457') {
            onAuthenticated();
        } else {
            setError('Access Denied — Invalid Password.');
            setPassword('');
        }
    };

    return (
        <div className="flex items-center justify-center h-screen w-screen bg-[#050505] font-sans text-gray-200">
            <div className="w-full max-w-sm mx-auto text-center animate-fade-in-up">
                <ReiliLogo className="h-12 w-12 text-white mx-auto mb-4" />
                <h1 className="text-2xl font-bold text-white mb-2">Admin Access</h1>
                <p className="text-gray-400 mb-6">Enter the password to manage the system.</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        className="w-full bg-[#1D1D20] border border-white/20 rounded-lg py-3 px-4 text-center focus:outline-none focus:border-blue-500 transition-colors"
                        autoFocus
                    />
                    <button type="submit" className="w-full bg-white text-black font-semibold px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors">
                        Authenticate
                    </button>
                </form>
                {error && <p className="text-red-500 mt-4 text-sm">{error}</p>}
            </div>
        </div>
    );
}

// --- MAIN ADMIN PAGE ---

const AdminPage: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeSection, setActiveSection] = useState<Section>('webhooks');
  const [toast, setToast] = useState({ show: false, message: '' });

  const navItems: { id: Section; name: string; icon: React.ReactNode }[] = [
    { id: 'webhooks', name: 'Webhooks', icon: <LinkIcon className="w-5 h-5" /> },
    { id: 'supabase', name: 'Supabase', icon: <KeyIcon className="w-5 h-5" /> },
    { id: 'users', name: 'Users', icon: <UserIcon className="w-5 h-5" /> },
  ];
  
  const showToast = (message: string) => {
    setToast({ show: true, message });
  };
  
  const renderSection = () => {
    switch (activeSection) {
      case 'webhooks': return <WebhooksSection showToast={showToast} />;
      case 'supabase': return <SupabaseSection showToast={showToast} />;
      case 'users': return <UsersSection />;
      default: return <WebhooksSection showToast={showToast} />;
    }
  };

  if (!isAuthenticated) {
      return <PasswordGate onAuthenticated={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="h-screen w-screen bg-[#050505] text-gray-200 flex font-sans overflow-hidden">
        {/* Sidebar */}
        <aside className="w-20 lg:w-64 h-full bg-[#101012] p-4 flex-col hidden md:flex transition-all duration-300">
             <div className="flex items-center justify-center lg:justify-start space-x-2 p-2 mb-8">
                <ReiliLogo className="h-8 w-8 text-white flex-shrink-0" />
                <span className="text-xl font-bold text-white hidden lg:block">Admin</span>
            </div>
            <nav className="flex-grow">
                <ul>
                    {navItems.map(item => (
                        <li key={item.id}>
                            <button 
                                onClick={() => setActiveSection(item.id)}
                                className={`w-full flex items-center justify-center lg:justify-start gap-3 p-3 rounded-lg text-sm font-medium transition-colors mb-2 ${activeSection === item.id ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/10 hover:text-white'}`}
                            >
                               {item.icon}
                               <span className="hidden lg:block">{item.name}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="mt-auto">
                <Link to="/" className="w-full flex items-center justify-center lg:justify-start gap-3 p-3 rounded-lg text-sm font-medium text-gray-400 hover:bg-white/10 hover:text-white transition-colors">
                    <LogoutIcon className="w-5 h-5" />
                    <span className="hidden lg:block">Exit Admin</span>
                </Link>
            </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
            <div className="p-4 sm:p-8">
               {renderSection()}
            </div>
        </main>
        
        <Toast message={toast.message} show={toast.show} onClose={() => setToast({ ...toast, show: false })} />
    </div>
  );
};

export default AdminPage;
