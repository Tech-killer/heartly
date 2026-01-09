import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Star, MapPin, BookOpen, Clock, ChevronLeft } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { cn } from '../../../lib/utils';
import { Input } from '../../../components/ui/Input';

// Mock Data
const MOCK_PROFILES = [
    {
        id: 1,
        name: "Priya Sharma",
        age: 20,
        college: "Delhi University",
        course: "Psychology, 2nd Year",
        bio: "Coffee addict ☕ | Bookworm 📚 | Looking for study buddies who can also vibe to Taylor Swift.",
        interests: ["Reading", "Coffee", "Music", "Travel"],
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        distance: "2 km away"
    },
    {
        id: 2,
        name: "Aisha Verma",
        age: 19,
        college: "NIFT Delhi",
        course: "Fashion Design, 1st Year",
        bio: "Fashion student trying to survive verify submission. Let's explore the city!",
        interests: ["Fashion", "Art", "Photography", "Dancing"],
        image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        distance: "5 km away"
    },
    {
        id: 3,
        name: "Rohan Das",
        age: 21,
        college: "IIT Delhi",
        course: "Computer Science, 4th Year",
        bio: "Coder by day, gamer by night. Looking for player 2.",
        interests: ["Gaming", "Coding", "Anime", "Sci-Fi"],
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
        distance: "8 km away"
    }
];

const Feed = () => {
    const [profiles, setProfiles] = useState(MOCK_PROFILES);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(null);
    const [viewingStoryId, setViewingStoryId] = useState(null);

    // Derived state for story navigation
    const storyIds = [1, 2, 3, 4, 5, 6];
    const activeStoryIndex = storyIds.indexOf(viewingStoryId);

    const currentProfile = profiles[currentIndex] || {};

    const handleSwipe = (dir) => {
        setDirection(dir);
        setTimeout(() => {
            setCurrentIndex(prev => prev + 1);
            setDirection(null);
        }, 200); // Wait for animation
    };

    const handleNextStory = (e) => {
        e?.stopPropagation();
        if (activeStoryIndex < storyIds.length - 1) {
            setViewingStoryId(storyIds[activeStoryIndex + 1]);
        } else {
            setViewingStoryId(null);
        }
    };

    const handlePrevStory = (e) => {
        e?.stopPropagation();
        if (activeStoryIndex > 0) {
            setViewingStoryId(storyIds[activeStoryIndex - 1]);
        }
    };

    if (currentIndex >= profiles.length) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center p-8">
                <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-4">
                    <Heart className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2">That's everyone for now!</h3>
                <p className="text-muted-foreground mb-6">Check back later for more profiles.</p>
                <Button onClick={() => setCurrentIndex(0)}>Refresh Suggestions</Button>
            </div>
        )
    }

    return (
        <div className="flex h-full max-w-4xl mx-auto py-6 gap-8 relative">
            {/* Story Viewer Overlay */}
            <AnimatePresence mode="wait">
                {viewingStoryId && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md"
                        onClick={() => setViewingStoryId(null)}
                    >
                        {/* Left Slider / Check */}
                        {activeStoryIndex > 0 && (
                            <button
                                onClick={handlePrevStory}
                                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-50 md:flex hidden"
                            >
                                <ChevronLeft className="w-8 h-8" />
                            </button>
                        )}

                        <motion.div
                            key={viewingStoryId}
                            initial={{ scale: 0.9, opacity: 0, x: 50 }}
                            animate={{ scale: 1, opacity: 1, x: 0 }}
                            exit={{ scale: 0.9, opacity: 0, x: -50 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="w-full h-full md:max-w-[400px] md:max-h-[85vh] bg-black md:rounded-3xl overflow-hidden relative shadow-2xl flex flex-col"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Tap Areas for Mobile */}
                            <div className="absolute inset-y-0 left-0 w-1/3 z-20" onClick={handlePrevStory} />
                            <div className="absolute inset-y-0 right-0 w-1/3 z-20" onClick={handleNextStory} />

                            {/* Story Image */}
                            <img
                                src={`https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3`}
                                className="w-full h-full object-cover absolute inset-0"
                                alt="Story"
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60 pointer-events-none" />

                            {/* Story Header */}
                            <div className="absolute top-0 left-0 right-0 p-4 pt-6 flex items-center justify-between z-30">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full border-2 border-primary overflow-hidden">
                                        <img src={`https://i.pravatar.cc/150?img=${viewingStoryId * 5}`} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <span className="text-white font-bold text-sm block drop-shadow-md">User {viewingStoryId}</span>
                                        <span className="text-white/80 text-xs flex items-center gap-1"><Clock className="w-3 h-3" /> 2h ago</span>
                                    </div>
                                </div>
                                <button onClick={() => setViewingStoryId(null)} className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors backdrop-blur-md">
                                    <X className="text-white w-5 h-5" />
                                </button>
                            </div>

                            {/* Story Progress Bar */}
                            <div className="absolute top-2 left-2 right-2 flex gap-1 z-30">
                                {storyIds.map((id, idx) => (
                                    <div key={id} className="h-1 bg-white/30 flex-1 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: idx < activeStoryIndex ? "100%" : "0%" }}
                                            animate={{ width: idx === activeStoryIndex ? "100%" : (idx < activeStoryIndex ? "100%" : "0%") }}
                                            transition={{ duration: idx === activeStoryIndex ? 5 : 0, ease: "linear" }}
                                            className="h-full bg-white"
                                            onAnimationComplete={() => {
                                                if (idx === activeStoryIndex) handleNextStory();
                                            }}
                                        />
                                    </div>
                                ))}
                            </div>

                            {/* Reply Input */}
                            <div className="absolute bottom-4 left-4 right-4 flex gap-2 z-30">
                                <Input
                                    placeholder="Send a message..."
                                    className="bg-white/10 border-white/10 text-white placeholder:text-white/70 rounded-full h-12 backdrop-blur-md focus-visible:ring-0 focus-visible:border-white/30 flex-1"
                                />
                                <Button size="icon" className="rounded-full h-12 w-12 bg-primary hover:bg-primary/90 shrink-0 border border-white/10">
                                    <Heart className="w-5 h-5 fill-current" />
                                </Button>
                            </div>
                        </motion.div>

                        {/* Right Slider */}
                        <button
                            onClick={handleNextStory}
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-50 md:flex hidden"
                        >
                            <ChevronLeft className="w-8 h-8 rotate-180" />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Feed Area (Left) */}
            <div className="flex-1 flex flex-col max-w-md mx-auto relative z-10 h-full">
                {/* Main Card */}
                <div className="flex-1 relative w-full h-full flex flex-col justify-center">
                    <AnimatePresence>
                        {/* Stack Effect Cards (Decorative) */}
                        <div className="absolute top-4 left-4 right-4 bottom-4 bg-card/40 border border-border/40 rounded-3xl scale-95 translate-y-4 -z-10 transition-transform duration-300" />
                        <div className="absolute top-8 left-8 right-8 bottom-0 bg-card/20 border border-border/20 rounded-3xl scale-90 translate-y-8 -z-20 transition-transform duration-300" />

                        <motion.div
                            key={currentProfile.id}
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ x: direction === 'right' ? 200 : -200, opacity: 0, rotate: direction === 'right' ? 20 : -20 }}
                            transition={{ duration: 0.3 }}
                            className="w-full h-full max-h-[640px] rounded-3xl overflow-hidden shadow-2xl border border-border bg-card relative group z-0 cursor-grab active:cursor-grabbing"
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            onDragEnd={(e, { offset, velocity }) => {
                                const swipe = Math.abs(offset.x) * velocity.x;
                                if (swipe < -10000) {
                                    handleSwipe('left');
                                } else if (swipe > 10000) {
                                    handleSwipe('right');
                                }
                            }}
                        >
                            {/* Image */}
                            <img src={currentProfile.image} alt={currentProfile.name} className="w-full h-full object-cover pointer-events-none" />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 right-0 p-8 text-white space-y-3 pointer-events-none">
                                <div className="flex items-end gap-3">
                                    <h2 className="text-4xl font-bold tracking-tight">{currentProfile.name}, {currentProfile.age}</h2>
                                    {currentProfile.id === 1 && <div className="bg-blue-500 p-1.5 rounded-full mb-2 order-last"><span className="sr-only">Verified</span><Star className="w-3 h-3 fill-white text-white" /></div>}
                                </div>

                                <div className="flex flex-col gap-1 text-white/90 font-medium">
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-4 h-4 text-primary" />
                                        <span>{currentProfile.college} &bull; {currentProfile.distance}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <BookOpen className="w-4 h-4 text-primary" />
                                        <span>{currentProfile.course}</span>
                                    </div>
                                </div>

                                <p className="text-white/80 line-clamp-2 text-lg leading-relaxed">{currentProfile.bio}</p>

                                <div className="flex flex-wrap gap-2 pt-2">
                                    {currentProfile.interests.map(tag => (
                                        <span key={tag} className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-semibold border border-white/20">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-center gap-8 mt-8 shrink-0 z-20">
                    <button
                        onClick={() => handleSwipe('left')}
                        className="w-16 h-16 rounded-full bg-background border border-border shadow-soft flex items-center justify-center text-destructive hover:scale-110 hover:bg-destructive/10 transition-all active:scale-95"
                    >
                        <X className="w-8 h-8" />
                    </button>

                    <button
                        className="w-12 h-12 rounded-full bg-background border border-border shadow-soft flex items-center justify-center text-blue-500 hover:scale-110 hover:bg-blue-500/10 transition-all active:scale-95"
                    >
                        <Star className="w-6 h-6 fill-current" />
                    </button>
                    <button
                        onClick={() => handleSwipe('right')}
                        className="w-16 h-16 rounded-full bg-primary text-primary-foreground shadow-soft flex items-center justify-center hover:scale-110 hover:bg-primary/90 transition-all active:scale-95"
                    >
                        <Heart className="w-8 h-8 fill-current" />
                    </button>
                </div>
            </div>

            {/* Stories Side Bar (Right) */}
            <div className="w-24 shrink-0 flex flex-col gap-5 overflow-y-auto pb-4 scrollbar-hide items-center border-l border-border/60 pl-6 h-full py-4">
                <StoryCircle isAdd />
                <div className="w-10 h-[2px] bg-border/50 rounded-full" />
                {[1, 2, 3, 4, 5, 6].map(i => (
                    <StoryCircle key={i} id={i} onClick={() => setViewingStoryId(i)} />
                ))}
            </div>
        </div>
    );
};

function StoryCircle({ isAdd, id, onClick }) {
    return (
        <button onClick={onClick} className="flex flex-col items-center gap-2 w-16 group shrink-0 relative focus:outline-none transition-all hover:-translate-y-1">
            {/* Gradient Ring for Unread */}
            <div className={cn(
                "p-[3px] rounded-full transition-all duration-300 group-hover:shadow-lg",
                isAdd ? "bg-muted border border-border" : "bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600"
            )}>
                <div className={cn(
                    "w-14 h-14 rounded-full border-[3px] border-background overflow-hidden relative",
                    isAdd ? "flex items-center justify-center bg-card" : "bg-muted"
                )}>
                    {isAdd ? (
                        <span className="text-3xl font-light text-muted-foreground">+</span>
                    ) : (
                        <img src={`https://i.pravatar.cc/150?img=${id * 5}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    )}
                </div>
            </div>
            <span className="text-[11px] font-semibold truncate w-full text-center text-muted-foreground group-hover:text-foreground transition-colors">
                {isAdd ? "My Story" : `User ${id}`}
            </span>
        </button>
    )
}

export default Feed;
