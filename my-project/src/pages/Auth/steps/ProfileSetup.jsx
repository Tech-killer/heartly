import React from 'react';
import { Input } from '../../../components/ui/Input';
import { Label } from '../../../components/ui/Label';
import { cn } from '../../../lib/utils';
import { Plus, X } from 'lucide-react';

const INTERESTS_LIST = [
    "Sports", "Music", "Travel", "Movies", "Reading", "Gaming", "Art", "Dancing", "Photography", "Foodie", "Fitness"
];

const ProfileSetup = ({ data, updateData }) => {
    const toggleInterest = (interest) => {
        const current = data.interests || [];
        if (current.includes(interest)) {
            updateData({ interests: current.filter(i => i !== interest) });
        } else {
            if (current.length >= 5) return; // Max 5
            updateData({ interests: [...current, interest] });
        }
    };

    return (
        <div className="space-y-6 animate-in slide-in-from-right duration-500">

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input
                        placeholder="John Doe"
                        value={data.name || ''}
                        onChange={e => updateData({ name: e.target.value })}
                    />
                </div>
                <div className="space-y-2">
                    <Label>Age</Label>
                    <Input
                        type="number"
                        min="18"
                        placeholder="20"
                        value={data.age || ''}
                        onChange={e => updateData({ age: e.target.value })}
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label>Gender</Label>
                    <select
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        value={data.gender || ''}
                        onChange={e => updateData({ gender: e.target.value })}
                    >
                        <option value="">Select</option>
                        <option value="male">Boy</option>
                        <option value="female">Girl</option>
                        <option value="other">Other</option>
                    </select>
                </div>
                <div className="space-y-2">
                    <Label>Course / Year</Label>
                    <Input
                        placeholder="B.Tech, 2nd Year"
                        value={data.course || ''}
                        onChange={e => updateData({ course: e.target.value })}
                    />
                </div>
            </div>

            <div className="space-y-2">
                <Label>Bio</Label>
                <textarea
                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Tell us about yourself..."
                    value={data.bio || ''}
                    onChange={e => updateData({ bio: e.target.value })}
                />
            </div>

            <div className="space-y-2">
                <Label>Interests (Pick up to 5)</Label>
                <div className="flex flex-wrap gap-2">
                    {INTERESTS_LIST.map(interest => {
                        const isSelected = (data.interests || []).includes(interest);
                        return (
                            <button
                                key={interest}
                                type="button"
                                onClick={() => toggleInterest(interest)}
                                className={cn(
                                    "px-3 py-1 rounded-full text-sm border transition-all",
                                    isSelected
                                        ? "bg-primary text-primary-foreground border-primary"
                                        : "bg-secondary text-secondary-foreground border-transparent hover:bg-secondary/80"
                                )}
                            >
                                {interest}
                            </button>
                        )
                    })}
                </div>
            </div>
        </div>
    );
};

export default ProfileSetup;
