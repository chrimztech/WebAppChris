import { useState, useCallback } from 'react';
import { artworkApi } from '@/services/api';
import { Artwork, ArtworkFilter } from '@/types';

export const useArtworks = () => {
    const [artworks, setArtworks] = useState<Artwork[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchArtworks = useCallback(async (filter?: ArtworkFilter) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await artworkApi.getAll(filter);
            const raw = response.data as any;
            setArtworks(raw?.content ?? (Array.isArray(raw) ? raw : []));
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch artworks');
            // Keep existing artworks on error
        } finally {
            setIsLoading(false);
        }
    }, []);

    const createArtwork = useCallback(async (artwork: Partial<Artwork>) => {
        setIsLoading(true);
        setError(null);
        try {
            const formData = new FormData();
            if (artwork.title) formData.append('title', artwork.title);
            if (artwork.description) formData.append('description', artwork.description);
            if (artwork.price) formData.append('price', String(artwork.price));
            if (artwork.category) formData.append('category', artwork.category);

            const response = await artworkApi.upload(formData);
            const newArtwork = response.data || response;
            setArtworks(prev => [...prev, newArtwork]);
            return newArtwork;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to create artwork');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const updateArtwork = useCallback(async (id: number, artwork: Partial<Artwork>) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await artworkApi.update(id, artwork);
            const updated = response.data || response;
            setArtworks(prev => prev.map(a => a.id === id ? updated : a));
            return updated;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update artwork');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const deleteArtwork = useCallback(async (id: number) => {
        setIsLoading(true);
        setError(null);
        try {
            await artworkApi.delete(id);
            setArtworks(prev => prev.filter(a => a.id !== id));
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to delete artwork');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getArtworkById = useCallback(async (id: number) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await artworkApi.getById(id);
            return response.data || response;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch artwork');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    return {
        artworks,
        isLoading,
        error,
        fetchArtworks,
        createArtwork,
        updateArtwork,
        deleteArtwork,
        getArtworkById,
    };
};
