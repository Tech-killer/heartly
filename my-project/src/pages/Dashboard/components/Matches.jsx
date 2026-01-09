import React, { useState } from 'react';
import { Send, MoreVertical, Phone, Video, Search, ChevronLeft, Check, X, Shield, MapPin, BookOpen } from 'lucide-react';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import { cn } from '../../../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_MATCHES = [
    { id: 1, name: "Priya Sharma", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=60", lastMsg: "Hey! Loved your bio haha", time: "2m", unread: 2 },
    { id: 2, name: "Rahul Verma", image: "https://i.pravatar.cc/150?img=11", lastMsg: "Are you coming to the fest?", time: "1h", unread: 0 },
    { id: 3, name: "Sneha Gupta", image: "https://i.pravatar.cc/150?img=5", lastMsg: "Sent a photo", time: "3h", unread: 0 },
    { id: 4, name: "Arjun Singh", image: "https://i.pravatar.cc/150?img=33", lastMsg: "Let's catch up soon!", time: "1d", unread: 0 },
];

const MOCK_REQUESTS = [
    {
        id: 101,
        name: "Vikram Malhotra",
        age: 21,
        image: "https://i.pravatar.cc/150?img=60",
        bio: "Guitarist & Coder. Let's make some noise! 🎸",
        college: "BITS Pilani",
        course: "CS, 3rd Year",
        mutuals: 3,
        message: "Hey! Saw you like Anime too. Which one's your fav?",
        time: "10m"
    },
    {
        id: 102,
        name: "Ananya Roy",
        age: 19,
        image: "https://i.pravatar.cc/150?img=44",
        bio: "Travel | Food | Art. Looking for a travel buddy.",
        college: "NIFT Delhi",
        course: "Fashion Comm, 1st Year",
        mutuals: 1,
        message: "Love your style! 👋",
        time: "2h"
    }
];

const MOCK_MESSAGES = [
    { id: 1, sender: "them", text: "Hey! I saw you're also into Photography?", time: "10:00 AM" },
    { id: 2, sender: "me", text: "Hi! Yes, absolutely love it. Do you shoot often?", time: "10:05 AM" },
    { id: 3, sender: "them", text: "Mostly street photography around CP. We should go on a photowalk sometime!", time: "10:10 AM" },
];

const Matches = () => {
    const [activeTab, setActiveTab] = useState('matches'); // 'matches' | 'requests'
    const [selectedItem, setSelectedItem] = useState(null); // Can be a match or a request
    const [messages, setMessages] = useState(MOCK_MESSAGES);
    const [inputText, setInputText] = useState("");
    const [requests, setRequests] = useState(MOCK_REQUESTS);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!inputText.trim()) return;

        const newMsg = {
            id: messages.length + 1,
            sender: "me",
            text: inputText,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages([...messages, newMsg]);
        setInputText("");
    };

    const handleAcceptRequest = (id) => {
        setRequests(prev => prev.filter(r => r.id !== id));
        setSelectedItem(null);
        alert("Request Accepted! You can now chat.");
    };

    const handleRejectRequest = (id) => {
        setRequests(prev => prev.filter(r => r.id !== id));
        setSelectedItem(null);
    };

    return (
        <div className="flex h-[calc(100vh-2rem)] gap-6 py-4">
            {/* Sidebar List */}
            <div className={cn(
                "w-full md:w-80 flex flex-col bg-card border border-border rounded-3xl overflow-hidden shadow-sm transition-all duration-300",
                selectedItem ? "hidden md:flex" : "flex"
            )}>
                <div className="p-4 border-b border-border bg-muted/30">
                    <div className="flex bg-muted p-1 rounded-xl mb-4">
                        <button
                            className={cn("flex-1 text-sm font-medium py-1.5 rounded-lg transition-all", activeTab === 'matches' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}
                            onClick={() => { setActiveTab('matches'); setSelectedItem(null); }}
                        >
                            Matches
                        </button>
                        <button
                            className={cn("flex-1 text-sm font-medium py-1.5 rounded-lg transition-all flex items-center justify-center gap-2", activeTab === 'requests' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground")}
                            onClick={() => { setActiveTab('requests'); setSelectedItem(null); }}
                        >
                            Requests
                            {requests.length > 0 && <span className="bg-primary text-primary-foreground text-[10px] px-1.5 py-0.5 rounded-full">{requests.length}</span>}
                        </button>
                    </div>

                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder={`Search ${activeTab}...`} className="pl-9 bg-background/50 border-transparent focus:bg-background transition-colors" />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                    {activeTab === 'matches' ? (
                        MOCK_MATCHES.map(match => (
                            <button
                                key={match.id}
                                onClick={() => setSelectedItem(match)}
                                className={cn(
                                    "w-full text-left p-3 rounded-xl flex items-center gap-3 transition-colors hover:bg-muted/50",
                                    selectedItem?.id === match.id ? "bg-muted" : ""
                                )}
                            >
                                <div className="relative shrink-0">
                                    <img src={match.image} className="w-12 h-12 rounded-full object-cover border border-border" />
                                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full"></span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-baseline mb-0.5">
                                        <h3 className="font-semibold truncate text-sm">{match.name}</h3>
                                        <span className="text-[10px] text-muted-foreground">{match.time}</span>
                                    </div>
                                    <p className={cn(
                                        "text-xs truncate",
                                        match.unread > 0 ? "text-foreground font-medium" : "text-muted-foreground"
                                    )}>
                                        {match.unread > 0 ? <span className="text-primary mr-1">●</span> : null}
                                        {match.lastMsg}
                                    </p>
                                </div>
                            </button>
                        ))
                    ) : (
                        requests.length === 0 ? (
                            <div className="flex flex-col items-center justify-center p-8 text-center text-muted-foreground">
                                <p className="text-sm">No new requests</p>
                            </div>
                        ) : (
                            requests.map(req => (
                                <button
                                    key={req.id}
                                    onClick={() => setSelectedItem(req)}
                                    className={cn(
                                        "w-full text-left p-3 rounded-xl flex items-center gap-3 transition-colors hover:bg-muted/50",
                                        selectedItem?.id === req.id ? "bg-muted" : ""
                                    )}
                                >
                                    <div className="relative shrink-0">
                                        <img src={req.image} className="w-12 h-12 rounded-full object-cover border border-border" />
                                        <div className="absolute -bottom-1 -right-1 bg-background rounded-full p-0.5">
                                            <Shield className="w-3 h-3 text-blue-500 fill-current" />
                                        </div>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-baseline mb-0.5">
                                            <h3 className="font-semibold truncate text-sm">{req.name}, {req.age}</h3>
                                            <span className="text-[10px] text-muted-foreground">{req.time}</span>
                                        </div>
                                        <p className="text-xs text-muted-foreground truncate">{req.message}</p>
                                    </div>
                                </button>
                            ))
                        )
                    )}
                </div>
            </div>

            {/* Main Content Area */}
            {selectedItem ? (
                <div className="flex-1 flex flex-col bg-card border border-border rounded-3xl overflow-hidden shadow-sm relative">

                    {activeTab === 'matches' ? (
                        <>
                            {/* Chat Header */}
                            <div className="p-4 border-b border-border flex items-center justify-between bg-muted/30 backdrop-blur-sm z-10">
                                <div className="flex items-center gap-3">
                                    <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setSelectedItem(null)}>
                                        <ChevronLeft className="w-5 h-5" />
                                    </Button>
                                    <div className="w-10 h-10 rounded-full overflow-hidden border border-border">
                                        <img src={selectedItem.image} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-sm">{selectedItem.name}</h3>
                                        <p className="text-xs text-green-500 font-medium flex items-center gap-1">Online</p>
                                    </div>
                                </div>
                                <div className="flex gap-1">
                                    <Button variant="ghost" size="icon"><Phone className="w-4 h-4" /></Button>
                                    <Button variant="ghost" size="icon"><Video className="w-4 h-4" /></Button>
                                    <Button variant="ghost" size="icon"><MoreVertical className="w-4 h-4" /></Button>
                                </div>
                            </div>

                            {/* Messages */}
                            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-dots">
                                {messages.map((msg) => (
                                    <div key={msg.id} className={cn("flex", msg.sender === 'me' ? "justify-end" : "justify-start")}>
                                        <div className={cn(
                                            "max-w-[70%] rounded-2xl px-4 py-2.5 shadow-sm text-sm relative group",
                                            msg.sender === 'me'
                                                ? "bg-primary text-primary-foreground rounded-br-none"
                                                : "bg-secondary text-secondary-foreground rounded-bl-none"
                                        )}>
                                            {msg.text}
                                            <span className={cn(
                                                "text-[10px] absolute -bottom-5 min-w-max opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-muted-foreground",
                                                msg.sender === 'me' ? "right-0" : "left-0"
                                            )}>
                                                {msg.time}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Input Area */}
                            <form onSubmit={handleSendMessage} className="p-3 m-3 bg-muted/50 rounded-2xl flex gap-2 border border-border">
                                <Input
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    placeholder="Type a message..."
                                    className="bg-transparent border-none focus-visible:ring-0 shadow-none px-4"
                                />
                                <Button type="submit" size="icon" className="rounded-xl shrink-0">
                                    <Send className="w-4 h-4" />
                                </Button>
                            </form>
                        </>
                    ) : (
                        /* Request Review View */
                        <div className="flex-1 flex flex-col overflow-y-auto">
                            <div className="relative h-64 md:h-80 shrink-0">
                                <img src={selectedItem.image} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                                <Button variant="ghost" size="icon" className="md:hidden absolute top-4 left-4 bg-background/50 backdrop-blur-md rounded-full" onClick={() => setSelectedItem(null)}>
                                    <ChevronLeft className="w-5 h-5" />
                                </Button>
                            </div>

                            <div className="px-8 -mt-12 relative z-10 flex-1">
                                <div className="flex justify-between items-end mb-4">
                                    <div>
                                        <h2 className="text-3xl font-bold">{selectedItem.name}, {selectedItem.age}</h2>
                                        <p className="text-muted-foreground flex items-center gap-1 mt-1">
                                            <MapPin className="w-4 h-4" /> {selectedItem.college}
                                        </p>
                                    </div>
                                    <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">
                                        {selectedItem.mutuals} Mutual Friends
                                    </div>
                                </div>

                                <div className="bg-muted/50 p-4 rounded-2xl border border-border mb-6">
                                    <p className="text-sm font-medium text-muted-foreground mb-1">Message Request:</p>
                                    <p className="italic text-foreground">"{selectedItem.message}"</p>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <h3 className="font-semibold mb-2">About</h3>
                                        <p className="text-muted-foreground text-sm leading-relaxed">{selectedItem.bio}</p>
                                    </div>

                                    <div>
                                        <h3 className="font-semibold mb-2">Course</h3>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <BookOpen className="w-4 h-4" /> {selectedItem.course}
                                        </div>
                                    </div>
                                </div>

                                <div className="sticky bottom-0 bg-background/80 backdrop-blur-md py-6 mt-6 border-t border-border flex gap-4">
                                    <Button
                                        variant="outline"
                                        className="flex-1 h-12 text-lg border-2 hover:bg-destructive/10 hover:text-destructive hover:border-destructive transition-colors"
                                        onClick={() => handleRejectRequest(selectedItem.id)}
                                    >
                                        <X className="w-5 h-5 mr-2" /> Reject
                                    </Button>
                                    <Button
                                        className="flex-1 h-12 text-lg"
                                        onClick={() => handleAcceptRequest(selectedItem.id)}
                                    >
                                        <Check className="w-5 h-5 mr-2" /> Accept
                                    </Button>
                                </div>
                            </div>
                        </div>
                    )}

                </div>
            ) : (
                <div className="flex-1 hidden md:flex flex-col items-center justify-center bg-card/50 border border-border/50 rounded-3xl text-center p-8 select-none">
                    <div className="w-24 h-24 bg-muted/50 rounded-full flex items-center justify-center mb-6 animate-pulse">
                        {activeTab === 'matches' ? <Send className="w-10 h-10 text-muted-foreground/50" /> : <Shield className="w-10 h-10 text-muted-foreground/50" />}
                    </div>
                    <h2 className="text-2xl font-bold mb-2">
                        {activeTab === 'matches' ? "Your Conversations" : "Message Requests"}
                    </h2>
                    <p className="text-muted-foreground max-w-xs">
                        {activeTab === 'matches'
                            ? "Select a match to start chatting."
                            : "Review requests from students who want to connect with you."}
                    </p>
                </div>
            )}
        </div>
    );
};

export default Matches;
