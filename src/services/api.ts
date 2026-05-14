import environment from '@/config/environment';

const API_URL = environment.apiUrl;

async function fetchApi<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const token = localStorage.getItem('token');

    const headers: HeadersInit = {
        ...options.headers,
    };

    if (!(options.body instanceof FormData)) {
        (headers as Record<string, string>)['Content-Type'] = 'application/json';
    }

    if (token) {
        (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }

    return response.json();
}

export const authApi = {
    login: async (credentials: { email: string; password: string }): Promise<any> => {
        return fetchApi<any>('/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials),
        });
    },

    register: async (data: {
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        phoneNumber?: string;
        role?: string;
    }): Promise<any> => {
        return fetchApi<any>('/auth/register', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    getCurrentUser: async (): Promise<any> => {
        return fetchApi<any>('/auth/me', {
            method: 'GET',
        });
    },

    refreshToken: async (refreshToken: string): Promise<any> => {
        return fetchApi<any>('/auth/refresh', {
            method: 'POST',
            body: JSON.stringify({ refreshToken }),
        });
    },
};

export const artworkApi = {
    getAll: async (params?: {
        category?: string;
        artistId?: string;
        search?: string;
        minPrice?: number;
        maxPrice?: number;
        sortBy?: string;
        sortOrder?: string;
        page?: number;
        size?: number;
    }): Promise<any> => {
        const queryParams = new URLSearchParams();
        if (params?.category) queryParams.append('category', params.category);
        if (params?.artistId) queryParams.append('artistId', params.artistId);
        if (params?.search) queryParams.append('search', params.search);
        if (params?.minPrice !== undefined) queryParams.append('minPrice', params.minPrice.toString());
        if (params?.maxPrice !== undefined) queryParams.append('maxPrice', params.maxPrice.toString());
        if (params?.sortBy) queryParams.append('sortBy', params.sortBy);
        if (params?.sortOrder) queryParams.append('sortOrder', params.sortOrder);
        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.size) queryParams.append('size', params.size.toString());

        const query = queryParams.toString();
        return fetchApi<any>(`/artworks${query ? `?${query}` : ''}`, {
            method: 'GET',
        });
    },

    getById: async (id: number): Promise<any> => {
        return fetchApi<any>(`/artworks/${id}`, {
            method: 'GET',
        });
    },

    upload: async (data: FormData): Promise<any> => {
        return fetchApi<any>('/artworks/upload', {
            method: 'POST',
            body: data,
        });
    },

    update: async (id: number, data: any): Promise<any> => {
        return fetchApi<any>(`/artworks/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    },

    delete: async (id: number): Promise<any> => {
        return fetchApi<any>(`/artworks/${id}`, {
            method: 'DELETE',
        });
    },

    getByArtist: async (artistId: string): Promise<any> => {
        return fetchApi<any>(`/artworks/artist/${artistId}`, {
            method: 'GET',
        });
    },

    getByCategory: async (category: string): Promise<any> => {
        return fetchApi<any>(`/artworks/category/${category}`, {
            method: 'GET',
        });
    },

    like: async (id: number): Promise<any> => {
        return fetchApi<any>(`/artworks/${id}/like`, {
            method: 'POST',
        });
    },

    search: async (query: string, category?: string): Promise<any> => {
        const queryParams = new URLSearchParams();
        queryParams.append('query', query);
        if (category) queryParams.append('category', category);
        return fetchApi<any>(`/artworks/search?${queryParams}`, {
            method: 'GET',
        });
    },
};

export const messageApi = {
    getUserMessages: async (userId: string): Promise<any> => {
        return fetchApi<any>(`/messages?userId=${userId}`, {
            method: 'GET',
        });
    },

    getConversation: async (user1Id: string, user2Id: string): Promise<any> => {
        return fetchApi<any>(`/messages/conversation?user1Id=${user1Id}&user2Id=${user2Id}`, {
            method: 'GET',
        });
    },

    getUnread: async (userId: string): Promise<any> => {
        return fetchApi<any>(`/messages/unread?userId=${userId}`, {
            method: 'GET',
        });
    },

    getUnreadCount: async (userId: string): Promise<any> => {
        return fetchApi<any>(`/messages/unread-count?userId=${userId}`, {
            method: 'GET',
        });
    },

    send: async (data: {
        senderId: string;
        receiverId: string;
        content: string;
        commissionId?: number;
        artworkId?: number;
    }): Promise<any> => {
        return fetchApi<any>('/messages', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    markAsRead: async (messageId: number, userId: string): Promise<any> => {
        return fetchApi<any>(`/messages/${messageId}/read?userId=${userId}`, {
            method: 'PUT',
        });
    },
};

export const reviewApi = {
    createArtworkReview: async (data: {
        userId: string;
        artistId: string;
        artworkId: number;
        rating: number;
        comment?: string;
    }): Promise<any> => {
        return fetchApi<any>('/reviews/artwork', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    createCommissionReview: async (data: {
        userId: string;
        commissionId: number;
        rating: number;
        comment?: string;
    }): Promise<any> => {
        return fetchApi<any>('/reviews/commission', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    getArtistReviews: async (artistId: string): Promise<any> => {
        return fetchApi<any>(`/reviews/artist/${artistId}`, {
            method: 'GET',
        });
    },

    getArtistRating: async (artistId: string): Promise<any> => {
        return fetchApi<any>(`/reviews/artist/${artistId}/rating`, {
            method: 'GET',
        });
    },

    getArtistReviewCount: async (artistId: string): Promise<any> => {
        return fetchApi<any>(`/reviews/artist/${artistId}/count`, {
            method: 'GET',
        });
    },
};

export const notificationApi = {
    getUserNotifications: async (userId: string): Promise<any> => {
        return fetchApi<any>(`/notifications?userId=${userId}`, {
            method: 'GET',
        });
    },

    getUnread: async (userId: string): Promise<any> => {
        return fetchApi<any>(`/notifications/unread?userId=${userId}`, {
            method: 'GET',
        });
    },

    getUnreadCount: async (userId: string): Promise<any> => {
        return fetchApi<any>(`/notifications/unread-count?userId=${userId}`, {
            method: 'GET',
        });
    },

    markAsRead: async (notificationId: number, userId: string): Promise<any> => {
        return fetchApi<any>(`/notifications/${notificationId}/read?userId=${userId}`, {
            method: 'PUT',
        });
    },

    markAllAsRead: async (userId: string): Promise<any> => {
        return fetchApi<any>(`/notifications/read-all?userId=${userId}`, {
            method: 'PUT',
        });
    },

    create: async (userId: string, title: string, message: string, notificationType: string, actionUrl?: string): Promise<any> => {
        return fetchApi<any>('/notifications', {
            method: 'POST',
            body: JSON.stringify({ userId, title, message, notificationType, actionUrl }),
        });
    },
};

export const favoriteApi = {
    getUserFavorites: async (userId: string): Promise<any> => {
        return fetchApi<any>(`/favorites?userId=${userId}`, {
            method: 'GET',
        });
    },

    add: async (userId: string, artworkId: number): Promise<any> => {
        return fetchApi<any>('/favorites', {
            method: 'POST',
            body: JSON.stringify({ userId, artworkId }),
        });
    },

    remove: async (userId: string, artworkId: number): Promise<any> => {
        return fetchApi<any>(`/favorites?userId=${userId}&artworkId=${artworkId}`, {
            method: 'DELETE',
        });
    },

    isFavorited: async (userId: string, artworkId: number): Promise<any> => {
        return fetchApi<any>(`/favorites/check?userId=${userId}&artworkId=${artworkId}`, {
            method: 'GET',
        });
    },
};

export const cartApi = {
    getCart: async (userId: string): Promise<any> => {
        return fetchApi<any>(`/cart?userId=${userId}`, {
            method: 'GET',
        });
    },

    getTotal: async (userId: string): Promise<any> => {
        return fetchApi<any>(`/cart/total?userId=${userId}`, {
            method: 'GET',
        });
    },

    add: async (userId: string, artworkId: number): Promise<any> => {
        return fetchApi<any>('/cart', {
            method: 'POST',
            body: JSON.stringify({ userId, artworkId }),
        });
    },

    remove: async (userId: string, artworkId: number): Promise<any> => {
        return fetchApi<any>(`/cart?userId=${userId}&artworkId=${artworkId}`, {
            method: 'DELETE',
        });
    },

    updateQuantity: async (userId: string, artworkId: number, quantity: number): Promise<any> => {
        return fetchApi<any>('/cart/quantity', {
            method: 'PUT',
            body: JSON.stringify({ userId, artworkId, quantity }),
        });
    },

    clear: async (userId: string): Promise<any> => {
        return fetchApi<any>(`/cart/clear?userId=${userId}`, {
            method: 'DELETE',
        });
    },
};

export const orderApi = {
    getUserOrders: async (userId: string): Promise<any> => {
        return fetchApi<any>(`/orders?userId=${userId}`, {
            method: 'GET',
        });
    },

    getAll: async (): Promise<any> => {
        return fetchApi<any>('/orders/all', {
            method: 'GET',
        });
    },

    getById: async (id: number, userId: string): Promise<any> => {
        return fetchApi<any>(`/orders/${id}?userId=${userId}`, {
            method: 'GET',
        });
    },

    checkout: async (userId: string, shippingAddress: string): Promise<any> => {
        return fetchApi<any>('/orders/checkout', {
            method: 'POST',
            body: JSON.stringify({ userId, shippingAddress }),
        });
    },

    updateStatus: async (id: number, status: string): Promise<any> => {
        return fetchApi<any>(`/orders/${id}/status`, {
            method: 'PUT',
            body: JSON.stringify({ status }),
        });
    },
};

export const commissionApi = {
    getAll: async (params?: {
        status?: string;
        artistId?: string;
        customerId?: string;
    }): Promise<any> => {
        const queryParams = new URLSearchParams();
        if (params?.status) queryParams.append('status', params.status);
        if (params?.artistId) queryParams.append('artistId', params.artistId);
        if (params?.customerId) queryParams.append('customerId', params.customerId);

        const query = queryParams.toString();
        return fetchApi<any>(`/commissions${query ? `?${query}` : ''}`, {
            method: 'GET',
        });
    },

    create: async (data: {
        title: string;
        description?: string;
        budget: number;
        artistId: string;
        customerId: string;
    }): Promise<any> => {
        return fetchApi<any>('/commissions', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    updateStatus: async (id: number, status: string): Promise<any> => {
        return fetchApi<any>(`/commissions/${id}/status`, {
            method: 'PUT',
            body: JSON.stringify({ status }),
        });
    },

    getById: async (id: number): Promise<any> => {
        return fetchApi<any>(`/commissions/${id}`, {
            method: 'GET',
        });
    },

    delete: async (id: number): Promise<any> => {
        return fetchApi<any>(`/commissions/${id}`, {
            method: 'DELETE',
        });
    },
};

export const userApi = {
    getAll: async (params?: {
        role?: string;
        page?: number;
        size?: number;
    }): Promise<any> => {
        const queryParams = new URLSearchParams();
        if (params?.role) queryParams.append('role', params.role);
        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.size) queryParams.append('size', params.size.toString());

        const query = queryParams.toString();
        return fetchApi<any>(`/users${query ? `?${query}` : ''}`, {
            method: 'GET',
        });
    },

    getById: async (id: number): Promise<any> => {
        return fetchApi<any>(`/users/${id}`, {
            method: 'GET',
        });
    },

    update: async (id: number, data: any): Promise<any> => {
        return fetchApi<any>(`/users/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    },

    getArtists: async (): Promise<any> => {
        return fetchApi<any>('/users/artists', {
            method: 'GET',
        });
    },

    getArtistStats: async (artistId: string): Promise<any> => {
        return fetchApi<any>(`/users/${artistId}/stats`, {
            method: 'GET',
        });
    },

    getRecentUsers: async (): Promise<any> => {
        return fetchApi<any>('/users/recent', {
            method: 'GET',
        });
    },

    changePassword: async (id: number, currentPassword: string, newPassword: string): Promise<any> => {
        return fetchApi<any>(`/users/${id}/password`, {
            method: 'PUT',
            body: JSON.stringify({ currentPassword, newPassword }),
        });
    },
};

export const analyticsApi = {
    getAdminStats: async (): Promise<any> => {
        return fetchApi<any>('/analytics/admin', {
            method: 'GET',
        });
    },

    getArtistStats: async (artistId: string): Promise<any> => {
        return fetchApi<any>(`/analytics/artist/${artistId}`, {
            method: 'GET',
        });
    },

    getArtistEarnings: async (artistId: string): Promise<any> => {
        return fetchApi<any>(`/analytics/artist/${artistId}/earnings`, {
            method: 'GET',
        });
    },

    getMonthlyAnalytics: async (year?: number, month?: number): Promise<any> => {
        const queryParams = new URLSearchParams();
        if (year) queryParams.append('year', year.toString());
        if (month) queryParams.append('month', month.toString());

        const query = queryParams.toString();
        return fetchApi<any>(`/analytics/monthly${query ? `?${query}` : ''}`, {
            method: 'GET',
        });
    },
};

export const paymentApi = {
    initialize: async (email: string, amount: number): Promise<any> => {
        return fetchApi<any>('/payments/initialize', {
            method: 'POST',
            body: JSON.stringify({ email, amount }),
        });
    },

    verify: async (reference: string): Promise<any> => {
        return fetchApi<any>(`/payments/verify/${reference}`, {
            method: 'GET',
        });
    },

    refund: async (transactionReference: string, amount: number): Promise<any> => {
        return fetchApi<any>('/payments/refund', {
            method: 'POST',
            body: JSON.stringify({ transactionReference, amount }),
        });
    },

    getPublicKey: async (): Promise<any> => {
        return fetchApi<any>('/payments/public-key', {
            method: 'GET',
        });
    },
};

export const classApi = {
    getAll: async (): Promise<any> => {
        return fetchApi<any>('/classes', {
            method: 'GET',
        });
    },

    getByInstructor: async (instructorId: string): Promise<any> => {
        return fetchApi<any>(`/classes/instructor/${instructorId}`, {
            method: 'GET',
        });
    },

    create: async (data: any): Promise<any> => {
        return fetchApi<any>('/classes', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    update: async (id: number, data: any): Promise<any> => {
        return fetchApi<any>(`/classes/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    },

    delete: async (id: number): Promise<any> => {
        return fetchApi<any>(`/classes/${id}`, {
            method: 'DELETE',
        });
    },
};

export const equipmentApi = {
    getAll: async (): Promise<any> => {
        return fetchApi<any>('/equipment', {
            method: 'GET',
        });
    },

    getByCategory: async (category: string): Promise<any> => {
        return fetchApi<any>(`/equipment/category/${category}`, {
            method: 'GET',
        });
    },

    add: async (data: any): Promise<any> => {
        return fetchApi<any>('/equipment', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    update: async (id: number, data: any): Promise<any> => {
        return fetchApi<any>(`/equipment/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    },

    delete: async (id: number): Promise<any> => {
        return fetchApi<any>(`/equipment/${id}`, {
            method: 'DELETE',
        });
    },
};

export const exhibitionApi = {
    getAll: async (): Promise<any> => {
        return fetchApi<any>('/exhibitions', {
            method: 'GET',
        });
    },

    getByStatus: async (status: string): Promise<any> => {
        return fetchApi<any>(`/exhibitions/status/${status}`, {
            method: 'GET',
        });
    },

    create: async (data: any): Promise<any> => {
        return fetchApi<any>('/exhibitions', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },

    update: async (id: number, data: any): Promise<any> => {
        return fetchApi<any>(`/exhibitions/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    },

    delete: async (id: number): Promise<any> => {
        return fetchApi<any>(`/exhibitions/${id}`, {
            method: 'DELETE',
        });
    },
};

export default {
    auth: authApi,
    artwork: artworkApi,
    commission: commissionApi,
    user: userApi,
    analytics: analyticsApi,
    payment: paymentApi,
    class: classApi,
    equipment: equipmentApi,
    exhibition: exhibitionApi,
    message: messageApi,
    review: reviewApi,
    notification: notificationApi,
    favorite: favoriteApi,
    cart: cartApi,
    order: orderApi,
};
