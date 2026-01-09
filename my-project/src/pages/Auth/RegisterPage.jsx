import React, { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import AccountSetup from './steps/AccountSetup';
import CollegeVerification from './steps/CollegeVerification';
import ProfileSetup from './steps/ProfileSetup';
import SafetySetup from './steps/SafetySetup';

const RegisterPage = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        // Account
        email: '',
        password: '',
        isVerified: false,
        // Verification
        idFront: null,
        idBack: null,
        selfie: null,
        // Profile
        name: '',
        age: '',
        gender: '',
        course: '',
        bio: '',
        interests: [],
        // Safety
        safety: {
            visibility: true,
            collegeOnly: false,
            messageRequest: true
        }
    });

    const updateFormData = (updates) => {
        setFormData(prev => ({ ...prev, ...updates }));
    };

    const nextStep = () => {
        if (step < 4) setStep(s => s + 1);
        else {
            // Submit logic here
            // For now, just redirect
            navigate('/dashboard');
        }
    };

    const prevStep = () => setStep(s => s - 1);

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-background">
            {/* Sidebar / Info Panel */}
            <div className="hidden md:flex flex-col justify-between w-1/3 bg-muted/30 p-8 border-r border-border relative overflow-hidden">
                {/* Decorative Background */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 to-secondary/5 -z-10" />

                <div>
                    <div className="flex items-center gap-2 mb-8">
                        <span className="text-2xl font-bold tracking-tight text-primary">Heartly</span>
                    </div>
                    <h2 className="text-3xl font-bold mb-4 text-foreground">Find real connections.</h2>
                    <p className="text-muted-foreground text-lg">Join the safest college dating community today.</p>
                </div>

                <div className="space-y-6 py-8">
                    <StepIndicator currentStep={step} stepNumber={1} label="Account Setup" desc="Secure your account" />
                    <StepIndicator currentStep={step} stepNumber={2} label="College Verification" desc="Upload ID for safety" />
                    <StepIndicator currentStep={step} stepNumber={3} label="Build Profile" desc="Show who you are" />
                    <StepIndicator currentStep={step} stepNumber={4} label="Safety" desc="Your privacy rules" />
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>Already have an account?</span>
                    <Button variant="link" className="p-0 h-auto font-semibold">Login</Button>
                </div>
            </div>

            {/* Main Form Area */}
            <div className="flex-1 p-6 md:p-12 flex flex-col justify-center max-w-2xl mx-auto w-full">
                <div className="mb-8">
                    <Button variant="ghost" size="sm" onClick={prevStep} disabled={step === 1} className={`pl-0 hover:bg-transparent ${step === 1 ? 'invisible' : ''}`}>
                        <ChevronLeft className="w-4 h-4 mr-1" /> Back
                    </Button>
                    <h1 className="text-3xl font-bold mt-4 tracking-tight">
                        {step === 1 && "Create your account"}
                        {step === 2 && "Verified Identity"}
                        {step === 3 && "Tell us about yourself"}
                        {step === 4 && "Privacy controls"}
                    </h1>
                    <p className="text-muted-foreground mt-2 text-lg">
                        {step === 1 && "Enter your details to get started."}
                        {step === 2 && "We need your college ID to keep the community safe."}
                        {step === 3 && "Let's make your profile stand out."}
                        {step === 4 && "You're in control of your profile."}
                    </p>
                </div>

                <div className="flex-1 min-h-[400px]">
                    {step === 1 && <AccountSetup data={formData} updateData={updateFormData} />}
                    {step === 2 && <CollegeVerification data={formData} updateData={updateFormData} />}
                    {step === 3 && <ProfileSetup data={formData} updateData={updateFormData} />}
                    {step === 4 && <SafetySetup data={formData} updateData={updateFormData} />}
                </div>

                <div className="mt-8 flex justify-end pt-6 border-t border-border">
                    <Button size="lg" onClick={nextStep} className="w-full md:w-auto px-8">
                        {step === 4 ? "Complete Verification" : "Continue"}
                        {step === 4 ? <Check className="w-4 h-4 ml-2" /> : <ChevronRight className="w-4 h-4 ml-2" />}
                    </Button>
                </div>
            </div>
        </div>
    );
};

function StepIndicator({ currentStep, stepNumber, label, desc }) {
    const isActive = currentStep === stepNumber;
    const isCompleted = currentStep > stepNumber;

    return (
        <div className={`flex items-start gap-4 transition-opacity duration-300 ${isActive || isCompleted ? 'opacity-100' : 'opacity-40'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border shrink-0 transition-colors duration-300
                ${(isActive || isCompleted) ? 'bg-primary text-primary-foreground border-primary' : 'bg-transparent border-gray-400 text-gray-400'}`}>
                {isCompleted ? <Check className="w-5 h-5" /> : stepNumber}
            </div>
            <div className="pt-1">
                <p className={`font-semibold leading-none mb-1 ${(isActive || isCompleted) ? 'text-primary' : 'text-foreground'}`}>{label}</p>
                <p className="text-xs text-muted-foreground">{desc}</p>
            </div>
        </div>
    )
}

export default RegisterPage;
