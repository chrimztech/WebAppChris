import { useState, useCallback } from 'react';
import { classApi } from '@/services/api';
import { ArtClass } from '@/types';
import { toast } from 'sonner';

export function useClasses() {
    const [classes, setClasses] = useState<ArtClass[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchClasses = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await classApi.getAll();
            const data = response.data || response;
            setClasses(data);
        } catch (err: any) {
            setError(err.message);
            toast.error('Failed to fetch classes');
        } finally {
            setIsLoading(false);
        }
    }, []);

    const fetchClassesByInstructor = useCallback(async (instructorId: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await classApi.getByInstructor(instructorId);
            const data = response.data || response;
            setClasses(data);
        } catch (err: any) {
            setError(err.message);
            toast.error('Failed to fetch instructor classes');
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createClass = useCallback(async (data: Partial<ArtClass>) => {
        setIsLoading(true);
        try {
            const response = await classApi.create(data);
            const created = response.data || response;
            setClasses(prev => [...prev, created]);
            toast.success('Class created successfully');
            return created;
        } catch (err: any) {
            toast.error(err.message || 'Failed to create class');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    return {
        classes,
        isLoading,
        error,
        fetchClasses,
        fetchClassesByInstructor,
        createClass,
    };
}

export default useClasses;
