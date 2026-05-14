import { useState, useCallback } from 'react';
import { commissionApi } from '@/services/api';
import { Commission, CommissionStatus } from '@/types';
import { toast } from 'sonner';

interface CommissionFilters {
    status?: CommissionStatus;
    artistId?: string;
    customerId?: string;
}

export function useCommissions() {
    const [commissions, setCommissions] = useState<Commission[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchCommissions = useCallback(async (filters?: CommissionFilters) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await commissionApi.getAll(filters);
            const data = response.data || response;
            setCommissions(data);
        } catch (err: any) {
            setError(err.message);
            toast.error('Failed to fetch commissions');
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createCommission = useCallback(async (data: {
        title: string;
        description?: string;
        budget: number;
        artistId: string;
    }) => {
        setIsLoading(true);
        try {
            const response = await commissionApi.create(data);
            const created = response.data || response;
            setCommissions(prev => [...prev, created as Commission]);
            toast.success('Commission request created');
            return created;
        } catch (err: any) {
            toast.error(err.message || 'Failed to create commission');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const updateCommissionStatus = useCallback(async (id: number, status: CommissionStatus) => {
        setIsLoading(true);
        try {
            const response = await commissionApi.updateStatus(id, status);
            const updated = response.data || response;
            setCommissions(prev => prev.map(c =>
                c.id === id ? updated as Commission : c
            ));
            toast.success('Commission status updated');
            return updated;
        } catch (err: any) {
            toast.error(err.message || 'Failed to update commission');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getPendingCount = useCallback(() => {
        return commissions.filter(c => c.status === CommissionStatus.PENDING).length;
    }, [commissions]);

    const getActiveCount = useCallback(() => {
        return commissions.filter(c =>
            c.status === CommissionStatus.ACCEPTED ||
            c.status === CommissionStatus.IN_PROGRESS
        ).length;
    }, [commissions]);

    return {
        commissions,
        isLoading,
        error,
        fetchCommissions,
        createCommission,
        updateCommissionStatus,
        getPendingCount,
        getActiveCount,
    };
}

export default useCommissions;
