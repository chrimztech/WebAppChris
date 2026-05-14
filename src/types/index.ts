// Type definitions for the application

// User Types
export interface User {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
    phoneNumber?: string;
    role: UserRole;
    profileImageUrl?: string;
    bio?: string;
    isActive: boolean;
    isVerified: boolean;
    createdAt: string;
}

export enum UserRole {
    ADMIN = 'ADMIN',
    ARTIST = 'ARTIST',
    CUSTOMER = 'CUSTOMER',
}

// Auth Types
export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phoneNumber?: string;
    role?: UserRole;
}

export interface AuthResponse {
    token: string;
    type: string;
    userId: number;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
}

// Artwork Types
export interface Artwork {
    id: number;
    title: string;
    description?: string;
    price: number;
    category: string;
    imageUrl: string;
    artistId: string;
    artistName?: string;
    views: number;
    likes: number;
    sales: number;
    createdAt: string;
    updatedAt: string;
}

export interface ArtworkUploadRequest {
    title: string;
    description?: string;
    price: number;
    category: string;
    artistId: string;
    image: File;
}

// Commission Types
export interface Commission {
    id: number;
    title: string;
    description?: string;
    budget: number;
    status: CommissionStatus;
    artistId: string;
    customerId: string;
    artworkId?: number;
    referenceNumber: string;
    createdAt: string;
    updatedAt: string;
}

export enum CommissionStatus {
    PENDING = 'PENDING',
    ACCEPTED = 'ACCEPTED',
    IN_PROGRESS = 'IN_PROGRESS',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED',
    REJECTED = 'REJECTED',
}

// Message Types
export interface Message {
    id: number;
    senderId: string;
    senderName: string;
    receiverId: string;
    receiverName: string;
    commissionId?: number;
    artworkId?: number;
    content: string;
    isRead: boolean;
    readAt?: string;
    createdAt: string;
}

// Review Types
export interface Review {
    id: number;
    userId: string;
    userName: string;
    userAvatar?: string;
    artistId: string;
    artistName: string;
    artworkId?: number;
    artworkTitle?: string;
    commissionId?: number;
    rating: number;
    comment?: string;
    isVerified: boolean;
    createdAt: string;
}

// Notification Types
export interface Notification {
    id: number;
    userId: string;
    title: string;
    message: string;
    notificationType: 'COMMISSION' | 'MESSAGE' | 'PAYMENT' | 'SYSTEM' | 'ARTWORK' | 'REVIEW';
    isRead: boolean;
    actionUrl?: string;
    createdAt: string;
}

// Favorite Types
export interface Favorite {
    id: number;
    userId: string;
    artworkId: number;
    artworkTitle: string;
    artworkImageUrl: string;
    createdAt: string;
}

// Art Class Types
export interface ArtClass {
    id: number;
    title: string;
    description: string;
    instructorId: string;
    instructorName?: string;
    price: number;
    capacity: number;
    enrolled: number;
    startDate: string;
    endDate: string;
    imageUrl?: string;
    category: string;
    createdAt: string;
}

export interface ArtClassEnrollment {
    id: number;
    classId: number;
    userId: string;
    status: EnrollmentStatus;
    enrolledAt: string;
}

export enum EnrollmentStatus {
    PENDING = 'PENDING',
    CONFIRMED = 'CONFIRMED',
    CANCELLED = 'CANCELLED',
    COMPLETED = 'COMPLETED',
}

// Equipment Types
export interface Equipment {
    id: number;
    name: string;
    description: string;
    category: string;
    price: number;
    imageUrl: string;
    inStock: boolean;
    quantity: number;
    brand: string;
    createdAt: string;
}

// Exhibition Types
export interface Exhibition {
    id: number;
    title: string;
    description: string;
    location: string;
    startDate: string;
    endDate: string;
    imageUrl: string;
    status: ExhibitionStatus;
}

export enum ExhibitionStatus {
    UPCOMING = 'UPCOMING',
    ONGOING = 'ONGOING',
    COMPLETED = 'COMPLETED',
}

// API Response Types
export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data?: T;
    timestamp: number;
}

export interface PaginatedResponse<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
}

// Filter Types
export interface ArtworkFilter {
    category?: string;
    artistId?: string;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
    sortBy?: 'createdAt' | 'price' | 'views' | 'likes';
    sortOrder?: 'asc' | 'desc';
}

export interface ClassFilter {
    category?: string;
    level?: string;
    search?: string;
}

export interface EquipmentFilter {
    category?: string;
    inStock?: boolean;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
}

// Dashboard Types
export interface ArtistStats {
    totalArtworks: number;
    totalSales: number;
    totalRevenue: number;
    totalViews: number;
    pendingCommissions: number;
    recentSales: Artwork[];
    averageRating: number;
    reviewCount: number;
}

export interface AdminStats {
    totalUsers: number;
    totalArtists: number;
    totalArtworks: number;
    totalSales: number;
    monthlyRevenue: number;
    recentRegistrations: User[];
    pendingApprovals: number;
    activeDisputes: number;
}

// Payment Types
export interface PaymentRequest {
    email: string;
    amount: number;
}

export interface PaymentResponse {
    reference: string;
    authorizationUrl: string;
    accessCode: string;
}

// Order/Shopping Cart Types
export interface CartItem {
    id: string;
    type: 'artwork' | 'equipment' | 'class';
    itemId: number;
    name: string;
    price: number;
    imageUrl: string;
}

export interface Order {
    id: number;
    items: CartItem[];
    totalAmount: number;
    status: OrderStatus;
    createdAt: string;
}

export enum OrderStatus {
    PENDING = 'PENDING',
    PAID = 'PAID',
    PROCESSING = 'PROCESSING',
    SHIPPED = 'SHIPPED',
    DELIVERED = 'DELIVERED',
    CANCELLED = 'CANCELLED',
}

// Artist Earnings
export interface ArtistEarnings {
    totalEarnings: number;
    pendingAmount: number;
    completedSales: number;
    monthlyBreakdown: {
        month: string;
        earnings: number;
        sales: number;
    }[];
    recentTransactions: {
        id: number;
        amount: number;
        type: string;
        description: string;
        createdAt: string;
    }[];
}

// Cart DTO (matches backend CartItemDTO)
export interface CartItemDTO {
    id: string;
    userId: string;
    artworkId: number;
    artworkTitle: string;
    artworkImageUrl: string;
    quantity: number;
    price: number;
    subtotal: number;
    addedAt: string;
}

// Order DTOs (match backend)
export interface OrderItemDTO {
    id: number;
    artworkId: number;
    artworkTitle: string;
    artworkImageUrl: string;
    artistId: string;
    quantity: number;
    price: number;
    subtotal: number;
}

export interface OrderDTO {
    id: number;
    userId: string;
    orderNumber: string;
    totalAmount: number;
    status: OrderStatus;
    paymentReference?: string;
    shippingAddress?: string;
    createdAt: string;
    items: OrderItemDTO[];
}
