import React from 'react';
import { Label } from '../../../components/ui/Label';

const SafetySetup = ({ data, updateData }) => {
    return (
        <div className="space-y-6 animate-in slide-in-from-right duration-500">

            <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 border rounded-lg bg-card">
                    <input
                        type="checkbox"
                        id="visibility"
                        className="mt-1 w-4 h-4 accent-primary"
                        checked={data.safety?.visibility !== false} // Default true
                        onChange={(e) => updateData({ safety: { ...data.safety, visibility: e.target.checked } })}
                    />
                    <div>
                        <Label htmlFor="visibility" className="text-base">Profile Visibility</Label>
                        <p className="text-sm text-muted-foreground">Show my profile to other students in the discover feed.</p>
                    </div>
                </div>

                <div className="flex items-start gap-3 p-4 border rounded-lg bg-card">
                    <input
                        type="checkbox"
                        id="collegeOnly"
                        className="mt-1 w-4 h-4 accent-primary"
                        checked={data.safety?.collegeOnly || false}
                        onChange={(e) => updateData({ safety: { ...data.safety, collegeOnly: e.target.checked } })}
                    />
                    <div>
                        <Label htmlFor="collegeOnly" className="text-base">College Only Mode</Label>
                        <p className="text-sm text-muted-foreground">Only show me to students from my own college.</p>
                    </div>
                </div>

                <div className="flex items-start gap-3 p-4 border rounded-lg bg-card">
                    <input
                        type="checkbox"
                        id="messageRequest"
                        className="mt-1 w-4 h-4 accent-primary"
                        checked={data.safety?.messageRequest !== false} // Default true
                        onChange={(e) => updateData({ safety: { ...data.safety, messageRequest: e.target.checked } })}
                    />
                    <div>
                        <Label htmlFor="messageRequest" className="text-base">Allow Message Requests</Label>
                        <p className="text-sm text-muted-foreground">Allow people to send message requests before matching.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SafetySetup;
