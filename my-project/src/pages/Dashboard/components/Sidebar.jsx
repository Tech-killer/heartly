import React from 'react';
import { Home, Heart, MessageCircle, Bell, Settings, LogOut, User } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { cn } from '../../../lib/utils';
import { Link } from 'react-router-dom';

const Sidebar = ({ activeTab, setActiveTab }) => {
    const navItems = [
        { id: 'discover', icon: Home, label: 'Discover' },
        { id: 'chat', icon: MessageCircle, label: 'Messages' },
        { id: 'notifications', icon: Bell, label: 'Notifications' },
    ];

    return (
        <div className="w-64 border-r border-border h-screen bg-card flex flex-col hidden md:flex sticky top-0">
            <div className="p-6">
                <div className="flex items-center gap-2">
                    <div className="bg-primary/10 p-2 rounded-full">
                        <Heart className="w-5 h-5 text-primary fill-primary" />
                    </div>
                    <span className="text-xl font-bold tracking-tight">Heartly</span>
                </div>
            </div>

            <div className="flex-1 px-4 space-y-2">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={cn(
                            "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                            activeTab === item.id
                                ? "bg-primary/10 text-primary"
                                : "text-muted-foreground hover:bg-muted"
                        )}
                    >
                        <item.icon className={cn("w-5 h-5", activeTab === item.id && "fill-current")} />
                        {item.label}
                    </button>
                ))}
            </div>

            <div className="p-4 border-t border-border space-y-2">
                <button
                    onClick={() => setActiveTab('profile')}
                    className={cn(
                        "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                        activeTab === 'profile'
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:bg-muted"
                    )}
                >
                    <User className="w-5 h-5" />
                    My Profile
                </button>
                <Link to="/">
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors">
                        <LogOut className="w-5 h-5" />
                        Logout
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default Sidebar;
