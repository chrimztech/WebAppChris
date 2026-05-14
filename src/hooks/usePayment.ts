import { useState, useCallback } from 'react';
import { paymentApi } from '@/services/api';
import { toast } from 'sonner';

interface PaymentState {
    isLoading: boolean;
    error: string | null;
    reference: string | null;
}

export function usePayment() {
    const [paymentState, setPaymentState] = useState<PaymentState>({
        isLoading: false,
        error: null,
        reference: null,
    });

    const initializePayment = useCallback(async (email: string, amount: number) => {
        setPaymentState({ isLoading: true, error: null, reference: null });
        try {
            const response = await paymentApi.initialize(email, amount);
            if (response.success && response.data) {
                const reference = response.data.reference;
                setPaymentState(prev => ({ ...prev, reference }));
                return response.data;
            }
            throw new Error(response.message || 'Failed to initialize payment');
        } catch (error: any) {
            const errorMessage = error.message || 'Failed to initialize payment';
            setPaymentState(prev => ({ ...prev, error: errorMessage }));
            toast.error(errorMessage);
            throw error;
        } finally {
            setPaymentState(prev => ({ ...prev, isLoading: false }));
        }
    }, []);

    const verifyPayment = useCallback(async (reference: string) => {
        setPaymentState({ isLoading: true, error: null, reference });
        try {
            const response = await paymentApi.verify(reference);
            if (response.success && response.data) {
                toast.success('Payment verified successfully!');
                return response.data;
            }
            throw new Error(response.message || 'Payment verification failed');
        } catch (error: any) {
            const errorMessage = error.message || 'Failed to verify payment';
            setPaymentState(prev => ({ ...prev, error: errorMessage }));
            toast.error(errorMessage);
            throw error;
        } finally {
            setPaymentState(prev => ({ ...prev, isLoading: false }));
        }
    }, []);

    const processRefund = useCallback(async (transactionReference: string, amount: number) => {
        setPaymentState({ isLoading: true, error: null, reference: null });
        try {
            const response = await paymentApi.refund(transactionReference, amount);
            if (response.success && response.data) {
                toast.success('Refund processed successfully!');
                return response.data;
            }
            throw new Error(response.message || 'Refund processing failed');
        } catch (error: any) {
            const errorMessage = error.message || 'Failed to process refund';
            setPaymentState(prev => ({ ...prev, error: errorMessage }));
            toast.error(errorMessage);
            throw error;
        } finally {
            setPaymentState(prev => ({ ...prev, isLoading: false }));
        }
    }, []);

    const getPublicKey = useCallback(async () => {
        try {
            const response = await paymentApi.getPublicKey();
            if (response.success && response.data) {
                return response.data.publicKey;
            }
            return null;
        } catch (error) {
            console.error('Failed to get payment public key:', error);
            return null;
        }
    }, []);

    return {
        ...paymentState,
        initializePayment,
        verifyPayment,
        processRefund,
        getPublicKey,
    };
}

export default usePayment;
