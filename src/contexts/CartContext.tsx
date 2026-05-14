import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { cartApi } from '@/services/api';
import { CartItemDTO } from '@/types';
import { toast } from 'sonner';

interface CartContextType {
    items: CartItemDTO[];
    total: number;
    itemCount: number;
    isLoading: boolean;
    addToCart: (artworkId: number) => Promise<void>;
    removeFromCart: (artworkId: number) => Promise<void>;
    updateQuantity: (artworkId: number, quantity: number) => Promise<void>;
    clearCart: () => Promise<void>;
    refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartProviderProps {
    children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
    const [items, setItems] = useState<CartItemDTO[]>([]);
    const [total, setTotal] = useState(0);
    const [isLoading, setIsLoading] = useState(false);

    const refreshCart = async () => {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        if (!user.id) return;

        try {
            const [cartResponse, totalResponse] = await Promise.all([
                cartApi.getCart(user.id.toString()),
                cartApi.getTotal(user.id.toString()),
            ]);

            if (cartResponse.data) {
                setItems(cartResponse.data as CartItemDTO[]);
            }
            if (totalResponse.data) {
                setTotal(totalResponse.data as number);
            }
        } catch (error) {
            console.error('Failed to load cart:', error);
        }
    };

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        if (user.id) {
            refreshCart();
        }
    }, []);

    const addToCart = async (artworkId: number) => {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        if (!user.id) {
            toast.error('Please login to add items to cart');
            return;
        }

        setIsLoading(true);
        try {
            await cartApi.add(user.id.toString(), artworkId);
            await refreshCart();
            toast.success('Added to cart!');
        } catch (error: any) {
            toast.error(error.message || 'Failed to add to cart');
        } finally {
            setIsLoading(false);
        }
    };

    const removeFromCart = async (artworkId: number) => {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        setIsLoading(true);
        try {
            await cartApi.remove(user.id.toString(), artworkId);
            await refreshCart();
            toast.success('Removed from cart');
        } catch (error: any) {
            toast.error(error.message || 'Failed to remove from cart');
        } finally {
            setIsLoading(false);
        }
    };

    const updateQuantity = async (artworkId: number, quantity: number) => {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        setIsLoading(true);
        try {
            await cartApi.updateQuantity(user.id.toString(), artworkId, quantity);
            await refreshCart();
        } catch (error: any) {
            toast.error(error.message || 'Failed to update quantity');
        } finally {
            setIsLoading(false);
        }
    };

    const clearCart = async () => {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        setIsLoading(true);
        try {
            await cartApi.clear(user.id.toString());
            await refreshCart();
            toast.success('Cart cleared');
        } catch (error: any) {
            toast.error(error.message || 'Failed to clear cart');
        } finally {
            setIsLoading(false);
        }
    };

    const value = {
        items,
        total,
        itemCount: items.length,
        isLoading,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        refreshCart,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = (): CartContextType => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

export default CartContext;
