import { useState, useCallback } from 'react';
import { equipmentApi } from '@/services/api';
import { Equipment } from '@/types';
import { toast } from 'sonner';

export function useEquipment() {
    const [equipment, setEquipment] = useState<Equipment[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchEquipment = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await equipmentApi.getAll();
            const data = response.data || response;
            setEquipment(data);
        } catch (err: any) {
            setError(err.message);
            toast.error('Failed to fetch equipment');
        } finally {
            setIsLoading(false);
        }
    }, []);

    const fetchEquipmentByCategory = useCallback(async (category: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await equipmentApi.getByCategory(category);
            const data = response.data || response;
            setEquipment(data);
        } catch (err: any) {
            setError(err.message);
            toast.error('Failed to fetch equipment by category');
        } finally {
            setIsLoading(false);
        }
    }, []);

    const addEquipment = useCallback(async (data: Partial<Equipment>) => {
        setIsLoading(true);
        try {
            const response = await equipmentApi.add(data);
            const created = response.data || response;
            setEquipment(prev => [...prev, created]);
            toast.success('Equipment added successfully');
            return created;
        } catch (err: any) {
            toast.error(err.message || 'Failed to add equipment');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    return {
        equipment,
        isLoading,
        error,
        fetchEquipment,
        fetchEquipmentByCategory,
        addEquipment,
    };
}

export default useEquipment;
