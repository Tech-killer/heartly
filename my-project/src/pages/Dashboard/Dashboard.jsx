import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Feed from './components/Feed';
import Matches from './components/Matches';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('discover');

    return (
        <div className="flex bg-background min-h-screen">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            <main className="flex-1 h-screen overflow-y-auto w-full relative">
                {/* Decorative Background */}
                <div className="fixed inset-0 pointer-events-none z-0">
                    <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
                    <div className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px]" />
                </div>

                <div className="max-w-5xl mx-auto h-full relative z-10 px-6">
                    {activeTab === 'discover' && <Feed />}
                    {activeTab === 'matches' && <Matches />}
                    {activeTab === 'chat' && <Matches />} {/* Reuse Matches for now */}
                    {activeTab === 'notifications' && (
                        <div className="flex items-center justify-center h-full text-muted-foreground">No new notifications</div>
                    )}
                    {activeTab === 'profile' && (
                        <div className="flex items-center justify-center h-full text-muted-foreground">Profile Edit Mode Coming Soon</div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
