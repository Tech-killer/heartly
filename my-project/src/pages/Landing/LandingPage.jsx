import React from 'react';
import { Button } from '../../components/ui/Button';
import { motion } from 'framer-motion';
import { Heart, ShieldCheck, GraduationCap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-background flex flex-col">
            {/* Navbar */}
            <nav className="w-full py-6 px-4 md:px-12 flex justify-between items-center z-50">
                <div className="flex items-center gap-2">
                    <div className="bg-primary/10 p-2 rounded-full">
                        <Heart className="w-6 h-6 text-primary fill-primary" />
                    </div>
                    <span className="text-2xl font-bold tracking-tight text-foreground">Heartly</span>
                </div>
                <div className="flex gap-4">
                    <Link to="/login">
                        <Button variant="ghost">Login</Button>
                    </Link>
                    <Link to="/register">
                        <Button>Get Started</Button>
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="flex-1 flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
                {/* Background Gradients */}
                <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] -z-10" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-secondary/30 rounded-full blur-[100px] -z-10" />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto space-y-6"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-4 border border-border/50">
                        <ShieldCheck className="w-4 h-4" />
                        <span>Verified Students Only &bull; 100% Safe</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
                        Find Your <span className="text-primary">Campus</span> <br />
                        Soulmate.
                    </h1>

                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        The exclusive dating app for college students. Verify with your college ID, match with peers, and build real connections safely.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                        <Link to="/register">
                            <Button size="lg" className="h-12 px-8 text-lg rounded-full group">
                                Join Now <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Button variant="outline" size="lg" className="h-12 px-8 text-lg rounded-full">
                            Learn More
                        </Button>
                    </div>
                </motion.div>

                {/* Floating Elements (Mockups or Icons) */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-5xl mx-auto w-full px-4"
                >
                    <FeatureCard
                        icon={<GraduationCap className="w-8 h-8 text-primary" />}
                        title="Campus Exclusive"
                        desc="Connect only with verified students from your college or nearby universities."
                    />
                    <FeatureCard
                        icon={<ShieldCheck className="w-8 h-8 text-primary" />}
                        title="ID Verified"
                        desc="Every profile is manually verified via College ID card to ensure 0% bots."
                    />
                    <FeatureCard
                        icon={<Heart className="w-8 h-8 text-primary" />}
                        title="Meaningful Matches"
                        desc="Find friends, dates, or study partners based on course, interests, and vibes."
                    />
                </motion.div>
            </main>
        </div>
    );
};

function FeatureCard({ icon, title, desc }) {
    return (
        <div className="p-6 rounded-2xl bg-card border border-border shadow-sm hover:shadow-md transition-shadow">
            <div className="mb-4 bg-primary/10 w-fit p-3 rounded-xl">{icon}</div>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-muted-foreground">{desc}</p>
        </div>
    )
}

export default LandingPage;
