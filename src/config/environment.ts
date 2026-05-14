// Frontend environment configuration
// This file provides environment-specific configuration for the frontend

export const environment = {
    // API Configuration
    apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1',

    // S3/CloudFront Configuration
    s3Bucket: import.meta.env.VITE_S3_BUCKET || 'chrisepic-arts',
    cloudFrontUrl: import.meta.env.VITE_CLOUD_FRONT_URL || '',

    // Paystack Configuration
    paystackPublicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || '',

    // App Configuration
    appName: 'ChrisEpic Arts',
    version: '1.0.0',

    // Feature Flags
    features: {
        enableGoogleAuth: import.meta.env.VITE_ENABLE_GOOGLE_AUTH === 'true',
        enableFacebookAuth: import.meta.env.VITE_ENABLE_FACEBOOK_AUTH === 'true',
        enablePayments: import.meta.env.VITE_ENABLE_PAYMENTS === 'true',
    },
};

export default environment;
