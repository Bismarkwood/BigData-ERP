/**
 * Reusable base API Client for communicating with back-end microservices.
 */

export interface RequestOptions extends RequestInit {
  params?: Record<string, string>;
}

export class ApiError extends Error {
  status: number;
  data: unknown;

  constructor(message: string, status: number, data?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

/**
 * Creates an instance of a microservice fetch wrapper
 * @param serviceName Name of the microservice (for logging/identification)
 * @param defaultBaseUrl Default URL of the microservice
 */
export function createServiceClient(serviceName: string, defaultBaseUrl: string) {
  // Can override base URL via env variables
  const envKey = `NEXT_PUBLIC_${serviceName.toUpperCase()}_SERVICE_URL`;
  const baseUrl = (typeof process !== 'undefined' && process.env?.[envKey]) || defaultBaseUrl;

  const request = async <T = unknown>(path: string, options: RequestOptions = {}): Promise<T> => {
    const { params, headers, ...restOptions } = options;
    
    // Construct Query Parameters
    let urlString = `${baseUrl.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
    if (params) {
      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, val]) => {
        if (val !== undefined && val !== null) {
          searchParams.append(key, val);
        }
      });
      urlString += `?${searchParams.toString()}`;
    }

    // Default Headers
    const reqHeaders = new Headers(headers);
    if (!reqHeaders.has('Content-Type')) {
      reqHeaders.set('Content-Type', 'application/json');
    }

    // Include Auth Token if present in localStorage (Client side only)
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('auth_token');
      if (token && !reqHeaders.has('Authorization')) {
        reqHeaders.set('Authorization', `Bearer ${token}`);
      }
    }

    const response = await fetch(urlString, {
      ...restOptions,
      headers: reqHeaders,
    });

    if (!response.ok) {
      let errorData;
      try {
        errorData = await response.json();
      } catch {
        errorData = await response.text();
      }
      throw new ApiError(
        `Failed API call to microservice: ${serviceName}`,
        response.status,
        errorData
      );
    }

    // Handle No Content
    if (response.status === 204) {
      return {} as T;
    }

    return response.json() as Promise<T>;
  };

  return {
    get: <T = unknown>(path: string, options?: RequestOptions) => 
      request<T>(path, { ...options, method: 'GET' }),
    post: <T = unknown>(path: string, body?: unknown, options?: RequestOptions) => 
      request<T>(path, { ...options, method: 'POST', body: body ? JSON.stringify(body) : undefined }),
    put: <T = unknown>(path: string, body?: unknown, options?: RequestOptions) => 
      request<T>(path, { ...options, method: 'PUT', body: body ? JSON.stringify(body) : undefined }),
    delete: <T = unknown>(path: string, options?: RequestOptions) => 
      request<T>(path, { ...options, method: 'DELETE' }),
  };
}
