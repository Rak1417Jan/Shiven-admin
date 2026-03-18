/**
 * Standard API Response Types (Phase 1 Specification)
 */

export type SuccessResponse<T> = {
  success: true;
  data?: T;
  message?: string;
  traceId?: string; // Appended by client for debugging
  error?: undefined; // Allows safe optional chaining
};

export type ErrorDetail = {
  field?: string;
  message: string;
};

export type ErrorResponse = {
  success: false;
  error: {
    code: string;
    message: string;
    details?: ErrorDetail[];
    traceId?: string;
  };
  data?: undefined; // Allows safe optional chaining
};

export type ApiResponse<T> = SuccessResponse<T> | ErrorResponse;

/**
 * Base API Client configured for the Backend 1.0.0
 */
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

type FetchOptions = RequestInit & {
  params?: Record<string, string | number | boolean | undefined>;
};

export async function fetchApi<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<ApiResponse<T>> {
  const { params, headers, ...customConfig } = options;

  // Construct URL with optional query parameters
  const url = new URL(`${API_BASE_URL}${endpoint}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.append(key, String(value));
      }
    });
  }

  // Set up default headers
  const config: RequestInit = {
    ...customConfig,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...headers,
    },
  };

  try {
    const response = await fetch(url.toString(), config);
    const traceId = response.headers.get("X-Request-ID") || undefined;

    // Handle 204 No Content
    if (response.status === 204) {
      return { success: true, traceId };
    }

    let data: Record<string, unknown>;
    try {
      data = await response.json();
    } catch {
      return {
        success: false,
        error: {
          code: `HTTP_${response.status}`,
          message: response.statusText || `HTTP ${response.status}`,
          traceId,
        },
      };
    }

    if (data.success === true) {
      return { ...(data as SuccessResponse<T>), traceId };
    }
    if (data.success === false && data.error && typeof (data.error as ErrorResponse["error"]).message === "string") {
      const err = data as ErrorResponse;
      if (traceId && err.error && !err.error.traceId) err.error.traceId = traceId;
      return err;
    }

    // FastAPI-style errors (405, 404, etc.) often return { detail: "..." } with no success field
    if (!response.ok) {
      const detail = data.detail;
      const msg =
        typeof detail === "string"
          ? detail
          : Array.isArray(detail)
            ? (detail as { msg?: string }[]).map((d) => d.msg ?? JSON.stringify(d)).join("; ")
            : response.status === 405
              ? "Method not allowed — this route may be missing on the server (e.g. POST /api/admin/staff)."
              : response.statusText || `HTTP ${response.status}`;
      return {
        success: false,
        error: {
          code: `HTTP_${response.status}`,
          message: msg,
          traceId,
        },
      };
    }

    return {
      success: false,
      error: {
        code: "INVALID_RESPONSE",
        message: "Invalid response format from server",
        traceId,
      },
    };
  } catch (error) {
    console.error(`[API Error] ${endpoint}:`, error);
    
    // Construct a standard ErrorResponse for network/parsing failures
    return {
      success: false,
      error: {
        code: "NETWORK_OR_PARSE_ERROR",
        message: error instanceof Error ? error.message : "An unknown error occurred",
      },
    };
  }
}

/**
 * Helper methods for common HTTP verbs
 */
export const api = {
  get: <T>(endpoint: string, options?: FetchOptions) => 
    fetchApi<T>(endpoint, { ...options, method: "GET" }),
    
  post: <T>(endpoint: string, body: any, options?: FetchOptions) =>
    fetchApi<T>(endpoint, {
      ...options,
      method: "POST",
      body: JSON.stringify(body),
    }),
    
  put: <T>(endpoint: string, body: any, options?: FetchOptions) =>
    fetchApi<T>(endpoint, {
      ...options,
      method: "PUT",
      body: JSON.stringify(body),
    }),
    
  patch: <T>(endpoint: string, body: any, options?: FetchOptions) =>
    fetchApi<T>(endpoint, {
      ...options,
      method: "PATCH",
      body: JSON.stringify(body),
    }),
    
  delete: <T>(endpoint: string, options?: FetchOptions) =>
    fetchApi<T>(endpoint, { ...options, method: "DELETE" }),
};
