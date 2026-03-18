/**
 * Backend Data Models (Phase 2 Specification)
 * These types match the actual database schemas and future API responses.
 */

// ==========================================
// 1. ENUMS AND CONSTANTS
// ==========================================

// User
export const ROLES = ["customer", "subscriber", "admin", "superAdmin"] as const;
export type Role = typeof ROLES[number];

export const PLATFORMS = ["astrology", "vastu", "poojari", "handyman", "all"] as const;
export type Platform = typeof PLATFORMS[number];

export const USER_STATUS = ["active", "inactive", "suspended", "deleted"] as const;
export type UserStatus = typeof USER_STATUS[number];

// Address
export const ADDRESS_TYPES = ["home", "work", "other", "billing", "shipping"] as const;
export type AddressType = typeof ADDRESS_TYPES[number];

// Booking
export const BOOKING_STATUS = [
  "pending", "confirmed", "assigned", "in-progress", "completed",
  "cancelled", "rejected", "rescheduled", "no-show", "refunded", "disputed"
] as const;
export type BookingStatus = typeof BOOKING_STATUS[number];

export const LOCATION_TYPES = ["online", "site-visit", "phone"] as const;
export type LocationType = typeof LOCATION_TYPES[number];

export const PAYMENT_STATUS = ["pending", "partial", "completed", "refunded", "failed"] as const;
export type PaymentStatus = typeof PAYMENT_STATUS[number];

// Service
export const PRICING_MODELS = ["fixed", "hourly", "range", "quote-based", "package"] as const;
export type PricingModel = typeof PRICING_MODELS[number];

export const SERVICE_MODES = ["online", "site-visit", "both"] as const;
export type ServiceMode = typeof SERVICE_MODES[number];

export const SERVICE_STATUS = ["active", "paused", "deleted"] as const;
export type ServiceStatus = typeof SERVICE_STATUS[number];

// ==========================================
// 2. RESOURCE TYPES
// ==========================================

/**
 * Basic user summary used in auth responses and small profile widgets
 */
export interface UserSummary {
  userId: string;
  email: string;
  firstName?: string;
  lastName?: string;
  displayName?: string;
  profilePhoto?: string;
  role: Role;
  platforms?: Platform[];
}

/**
 * Detailed user profile returned by /api/user/profile
 */
export interface UserProfile {
  userId: string;
  email: string;
  phone: string;
  firstName?: string;
  lastName?: string;
  displayName?: string;
  profilePhoto?: string;
  profilePhotoThumbnail?: string;
  dateOfBirth?: string; // ISO 8601 string
  gender?: string;
  addresses?: Address[];
  verification?: {
    isVerified: boolean;
    // ... further verification fields as needed
  };
  preferences?: Record<string, any>;
  wallet?: {
    balance: number;
    currency: string;
  };
}

export interface Address {
  addressId: string;
  type: AddressType;
  isDefault: boolean;
  addressLine1?: string;
  addressLine2?: string;
  landmark?: string;
  city?: string;
  state?: string;
  pincode?: string;
  country?: string;
  coordinates?: [number, number]; // [lng, lat]
}

/**
 * Service Summary for Search / Listings
 */
export interface ServiceSummary {
  serviceId: string;
  serviceName: string;
  description?: string;
  shortDescription?: string;
  category: string;
  subCategory?: string;
  pricing: {
    pricingModel: PricingModel;
    price?: number;
    minPrice?: number;
    maxPrice?: number;
    currency: string;
  };
  duration?: {
    min?: number;
    max?: number;
    average?: number;
  };
  images?: Array<{
    url: string;
    isPrimary?: boolean;
    caption?: string;
  }>;
  features?: string[];
  tags?: string[];
  status: ServiceStatus;
  subscriber?: SubscriberSummary; // included when returned from search/detail
}

export interface SubscriberSummary {
  subscriberId: string;
  businessName?: string;
  profilePhoto?: string;
  rating?: number;
  totalReviews?: number;
  distance?: number;
  badges?: string[];
}

/**
 * Booking Summary for Lists and Detail pages
 */
export interface BookingSummary {
  bookingId: string;
  platform: Platform;
  status: BookingStatus;
  service?: {
    name: string;
    image?: string;
  };
  subscriber?: {
    name: string;
    photo?: string;
    phone?: string;
  };
  scheduling?: {
    confirmedDate?: string; // ISO 8601 string
    confirmedTime?: string;
    status?: string;
  };
  pricing?: {
    totalAmount: number;
    paymentStatus: PaymentStatus;
  };
  actions?: string[]; // e.g., ['reschedule', 'cancel', 'message']
}

// ==========================================
// 3. PAGINATION WRAPPERS
// ==========================================

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

/**
 * Generic shape for paginated API responses
 */
export interface PaginatedResponse<T> {
  items: T[];
  pagination: PaginationMeta;
}
