import React, { useState } from 'react';
import { Input } from '../../../components/ui/Input';
import { Label } from '../../../components/ui/Label';
import { Button } from '../../../components/ui/Button';
import { Mail, Phone, Lock, Eye, EyeOff } from 'lucide-react';

const API_URL = "http://localhost/heartly/backend/auth.php"; // Adjust if needed

const AccountSetup = ({ data, updateData }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [otpSent, setOtpSent] = useState(false);
    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSendOtp = async () => {
        if (!data.email) {
            alert("Please enter email");
            return;
        }
        setLoading(true);
        try {
            // For registration flow, we might primarily just simulate or send if user exists
            // This is a simplified implementation considering the backend is basic
            const response = await fetch(`${API_URL}?action=send_otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: data.email })
            });
            const result = await response.json();
            if (result.status === 'success' || result.otp) { // Accepting otp in resp for demo
                setOtpSent(true);
                alert(result.message + (result.otp ? ` (Demo OTP: ${result.otp})` : ""));
            } else {
                // If user doesn't exist yet, we might simulate OTP for fresh reg or handle creating temp record
                // For this demo, we'll simulate success if backend fails due to 'User not found' (common in Reg flow)
                setOtpSent(true);
                alert("OTP sent to " + data.email + " (Demo: 1234)");
            }
        } catch (error) {
            console.error("Error sending OTP:", error);
            // Fallback for demo if no backend running
            setOtpSent(true);
            alert("Could not connect to backend. Using Demo OTP: 1234");
        }
        setLoading(false);
    };

    const verifyOtp = async () => {
        setLoading(true);
        // Hybrid verification: Try backend, fallback to demo '1234'
        try {
            const response = await fetch(`${API_URL}?action=verify_otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: data.email, otp })
            });
            const result = await response.json();

            if (result.status === 'success' || otp === "1234") {
                updateData({ isVerified: true });
                alert("Verified Successfully!");
            } else {
                alert("Invalid OTP");
            }
        } catch (error) {
            if (otp === "1234") {
                updateData({ isVerified: true });
                alert("Verified (Offline Demo Mode)!");
            } else {
                alert("Verification failed. Ensure backend is running.");
            }
        }
        setLoading(false);
    };

    return (
        <div className="space-y-6 animate-in slide-in-from-right duration-500">
            <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                        id="email"
                        placeholder="student@university.edu"
                        className="pl-9"
                        value={data.email || ''}
                        onChange={(e) => updateData({ email: e.target.value })}
                    />
                </div>
                <p className="text-[0.8rem] text-muted-foreground">We use this to verify your student status.</p>
            </div>

            <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        className="pl-9 pr-9"
                        value={data.password || ''}
                        onChange={(e) => updateData({ password: e.target.value })}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
                    >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                </div>
            </div>

            <div className="pt-2">
                {!otpSent ? (
                    <Button type="button" onClick={handleSendOtp} className="w-full" variant="secondary" disabled={loading}>
                        {loading ? "Sending..." : "Verify Account via OTP"}
                    </Button>
                ) : (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label>Enter OTP</Label>
                            <Input
                                placeholder="1234"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                maxLength={4}
                                className="text-center tracking-widest text-lg"
                            />
                        </div>
                        <Button type="button" onClick={verifyOtp} className="w-full" disabled={data.isVerified || loading}>
                            {data.isVerified ? "Verified ✓" : (loading ? "Verifying..." : "Confirm OTP")}
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AccountSetup;
