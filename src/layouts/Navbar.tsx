import {
    Home,
    Bell,
    Search,
    LogOut,
    Asterisk,
    CircleUserRound,
    MessagesSquare,
    UsersRound
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router';

interface NavProps {
    activeNav: string;
    setActiveNav: (nav: string) => void;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
}

export const Navbar = ({ activeNav, setActiveNav, searchQuery, setSearchQuery }: NavProps) => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const navItems = [
        { id: 'Feed', label: 'Feed', icon: Home },
        { id: 'Network', label: 'Network', icon: UsersRound },
        { id: 'Messaging', label: 'Messaging', icon: MessagesSquare },
        { id: 'Notification', label: 'Notification', icon: Bell }
    ];

    const { mutate: logoutUser } = useMutation({
        mutationFn: logout,
        onSuccess: () => {
            navigate('/login')
        }
    })

    return (
        <header className="sticky top-0 z-40 w-full bg-white border-b border-[#e5eae2] shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
                {/* Left: Brand Logo & Nav Links */}
                <div className="flex items-center gap-6 lg:gap-8">
                    <button
                        onClick={() => setActiveNav('Home')}
                        className="flex items-center gap-2.5 focus:outline-none group"
                    >
                        <div className="w-8 h-8 rounded-lg bg-[#006b2e] flex items-center justify-center text-white shadow-sm group-hover:bg-[#005a26] transition-colors">
                            <Asterisk className="w-5 h-5 stroke-[2.8]" />
                        </div>
                        <span className="text-[19px] font-bold tracking-tight text-slate-900">
                            Connectly
                        </span>
                    </button>

                    <nav className="hidden md:flex items-center gap-1.5">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeNav === item.id;
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveNav(item.id)}
                                    className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${isActive
                                        ? 'bg-[#e6f2ea] text-[#006b2e]'
                                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                        }`}
                                >
                                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#006b2e]' : 'text-slate-500'}`} />
                                    {item.label}
                                </button>
                            );
                        })}
                    </nav>
                </div>

                {/* Right: Search Input, User Profile & Logout */}
                <div className="flex items-center gap-3 sm:gap-4 flex-1 justify-end max-w-xl">
                    <div className="relative hidden sm:block flex-1 max-w-[290px]">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search posts, people, skills..."
                            className="w-full h-9 pl-9 pr-3.5 rounded-full bg-[#f4f6f2] border border-[#e5eae2] text-sm text-slate-800 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#006b2e]/20 focus:border-[#006b2e] transition-all"
                        />
                    </div>

                    <div className="flex items-center gap-2.5 pl-1">
                        {
                            user?.avatar?.url ? (
                                <img
                                    src={user?.avatar?.url}
                                    alt={user?.username}
                                    className="w-8 h-8 rounded-full object-cover border border-[#e5eae2]"
                                />
                            ) : <CircleUserRound size={26} className="w-8 h-8 rounded-full object-cover border border-[#e5eae2]" strokeWidth={1} />
                        }

                        <span className="hidden lg:inline text-sm font-semibold text-slate-800">
                            {user?.username ?? 'User'}
                        </span>
                    </div>

                    <button
                        type="button"
                        onClick={() => logoutUser()}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#e5eae2] bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                        <span className="hidden sm:inline">Logout</span>
                        <LogOut className="w-3.5 h-3.5 text-slate-500" />
                    </button>
                </div>
            </div>
        </header>
    );
};