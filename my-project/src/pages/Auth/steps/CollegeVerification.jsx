import React, { useState } from 'react';
import { Button } from '../../../components/ui/Button';
import { Label } from '../../../components/ui/Label';
import { Upload, Camera, CheckCircle, AlertCircle } from 'lucide-react';

const CollegeVerification = ({ data, updateData }) => {
    const [verificationStatus, setVerificationStatus] = useState('idle'); // idle, analyzing, success, failure

    const handleFileUpload = (field, e) => {
        const file = e.target.files[0];
        if (file) {
            // Create a fake local URL for preview
            const url = URL.createObjectURL(file);
            updateData({ [field]: url });
        }
    };

    const simulateVerification = () => {
        if (!data.idFront || !data.idBack || !data.selfie) {
            alert("Please upload all required photos first.");
            return;
        }
        setVerificationStatus('analyzing');
        setTimeout(() => {
            setVerificationStatus('success');
        }, 2000);
    };

    return (
        <div className="space-y-6 animate-in slide-in-from-right duration-500">

            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800 flex gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-500 shrink-0" />
                <p className="text-sm text-yellow-700 dark:text-yellow-400">
                    Your ID is only used for verification and will not be shared publicly.
                </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {/* Front ID */}
                <div className="space-y-2">
                    <Label>ID Card (Front)</Label>
                    <div className="h-32 border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center bg-muted/50 hover:bg-muted transition-colors relative overflow-hidden group">
                        {data.idFront ? (
                            <img src={data.idFront} alt="ID Front" className="w-full h-full object-cover" />
                        ) : (
                            <>
                                <Upload className="w-6 h-6 text-muted-foreground mb-2" />
                                <span className="text-xs text-muted-foreground">Upload Front</span>
                            </>
                        )}
                        <input
                            type="file"
                            accept="image/*"
                            className="absolute inset-0 opacity-0 cursor-pointer"
                            onChange={(e) => handleFileUpload('idFront', e)}
                        />
                    </div>
                </div>

                {/* Back ID */}
                <div className="space-y-2">
                    <Label>ID Card (Back)</Label>
                    <div className="h-32 border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center bg-muted/50 hover:bg-muted transition-colors relative overflow-hidden group">
                        {data.idBack ? (
                            <img src={data.idBack} alt="ID Back" className="w-full h-full object-cover" />
                        ) : (
                            <>
                                <Upload className="w-6 h-6 text-muted-foreground mb-2" />
                                <span className="text-xs text-muted-foreground">Upload Back</span>
                            </>
                        )}
                        <input
                            type="file"
                            accept="image/*"
                            className="absolute inset-0 opacity-0 cursor-pointer"
                            onChange={(e) => handleFileUpload('idBack', e)}
                        />
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                <Label>Live Camera Verification</Label>
                <div className="w-full h-48 bg-black rounded-lg flex flex-col items-center justify-center relative overflow-hidden">
                    {data.selfie ? (
                        <img src={data.selfie} alt="Selfie" className="w-full h-full object-cover" />
                    ) : (
                        <div className="text-center p-4">
                            <Camera className="w-8 h-8 text-white mx-auto mb-2 opacity-80" />
                            <p className="text-white text-sm opacity-80">Take a selfie to match with your ID</p>
                        </div>
                    )}

                    <input
                        type="file"
                        accept="image/*"
                        capture="user"
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        onChange={(e) => handleFileUpload('selfie', e)}
                    />
                </div>
                <p className="text-xs text-muted-foreground text-center">Tap to open camera</p>
            </div>

            <Button
                type="button"
                className="w-full"
                onClick={simulateVerification}
                disabled={verificationStatus === 'analyzing' || verificationStatus === 'success'}
            >
                {verificationStatus === 'idle' && "Verify Identity"}
                {verificationStatus === 'analyzing' && "Analyzing Face Match..."}
                {verificationStatus === 'success' && <>Verified <CheckCircle className="w-4 h-4 ml-2" /></>}
            </Button>
        </div>
    );
};

export default CollegeVerification;
