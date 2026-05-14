import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePayment } from '@/hooks/usePayment';
import { Loader2, CreditCard, Lock } from 'lucide-react';

interface PaymentModalProps {
    isOpen: boolean;
    onClose: () => void;
    amount: number;
    email: string;
    onSuccess: (reference: string) => void;
    itemName?: string;
}

const PaymentModal: React.FC<PaymentModalProps> = ({
    isOpen,
    onClose,
    amount,
    email,
    onSuccess,
    itemName = 'Purchase'
}) => {
    const {
        isLoading,
        error,
        reference,
        initializePayment,
        verifyPayment
    } = usePayment();

    const [paymentStep, setPaymentStep] = useState<'form' | 'processing' | 'success'>('form');
    const [currentEmail, setCurrentEmail] = useState(email);

    useEffect(() => {
        if (email) {
            setCurrentEmail(email);
        }
    }, [email]);

    const handlePayment = async () => {
        try {
            const paymentData = await initializePayment(currentEmail, amount);

            if (paymentData.authorizationUrl) {
                setPaymentStep('processing');

                // In a real implementation, you would redirect to Paystack
                // For demo purposes, we'll simulate verification
                setTimeout(async () => {
                    try {
                        const referenceCode = paymentData.reference;
                        await verifyPayment(referenceCode);
                        setPaymentStep('success');
                        onSuccess(referenceCode);
                    } catch (err) {
                        setPaymentStep('form');
                    }
                }, 2000);
            }
        } catch (err) {
            // Error is handled by the hook
        }
    };

    const handleClose = () => {
        setPaymentStep('form');
        onClose();
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
            <DialogContent className="sm:max-w-[450px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <CreditCard className="h-5 w-5" />
                        Complete Payment
                    </DialogTitle>
                    <DialogDescription>
                        Secure payment powered by Paystack
                    </DialogDescription>
                </DialogHeader>

                {paymentStep === 'form' && (
                    <div className="space-y-4 py-4">
                        {error && (
                            <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm">
                                {error}
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label htmlFor="paymentEmail">Email Address</Label>
                            <Input
                                id="paymentEmail"
                                type="email"
                                placeholder="your@email.com"
                                value={currentEmail}
                                onChange={(e) => setCurrentEmail(e.target.value)}
                            />
                        </div>

                        <div className="bg-muted p-4 rounded-lg space-y-2">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Item</span>
                                <span>{itemName}</span>
                            </div>
                            <div className="flex justify-between font-semibold">
                                <span>Total</span>
                                <span>ZMW {amount.toLocaleString()}</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Lock className="h-4 w-4" />
                            <span>Your payment information is secure and encrypted</span>
                        </div>

                        <Button
                            className="w-full"
                            onClick={handlePayment}
                            disabled={isLoading || !currentEmail}
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Processing...
                                </>
                            ) : (
                                `Pay ZMW ${amount.toLocaleString()}`
                            )}
                        </Button>
                    </div>
                )}

                {paymentStep === 'processing' && (
                    <div className="py-8 text-center space-y-4">
                        <Loader2 className="h-12 w-12 animate-spin mx-auto text-primary" />
                        <div>
                            <p className="font-medium">Processing Payment</p>
                            <p className="text-sm text-muted-foreground">Please wait while we confirm your payment...</p>
                        </div>
                    </div>
                )}

                {paymentStep === 'success' && (
                    <div className="py-8 text-center space-y-4">
                        <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                            <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <div>
                            <p className="font-medium text-lg">Payment Successful!</p>
                            <p className="text-sm text-muted-foreground">
                                Your payment has been processed successfully.
                            </p>
                        </div>
                        <Button onClick={handleClose} className="w-full">
                            Done
                        </Button>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
};

export default PaymentModal;
