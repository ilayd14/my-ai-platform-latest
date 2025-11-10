import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { handleApiError } from './errorHandler';

export const API_BASE_URL = 'http://localhost:8080/api';

// Create a query client with default options
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

// API Provider component
export function ApiProvider({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}

// Generic API client function
async function apiClient<T>(
  endpoint: string, 
  config: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...config,
    headers: {
      'Content-Type': 'application/json',
      ...config.headers,
    },
    credentials: 'include',
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'An error occurred while fetching the data.');
  }

  // Handle 204 No Content responses
  if (response.status === 204) {
    return {} as T;
  }

  return response.json();
}

// Custom hook for GET requests
export function useGet<T>(
  queryKey: string[],
  endpoint: string,
  options = {}
) {
  return {
    ...queryClient.getQueryData(queryKey),
    ...queryClient.useQuery({
      queryKey,
      queryFn: () => apiClient<T>(endpoint),
      ...options,
    })
  };
}

// Custom hook for POST, PUT, DELETE requests
export function useMutation<T, V = unknown>(
  method: 'POST' | 'PUT' | 'DELETE',
  endpoint: string,
  options = {}
) {
  return queryClient.useMutation<T, Error, V>({
    mutationFn: async (data) => {
      return apiClient<T>(endpoint, {
        method,
        body: JSON.stringify(data),
      });
    },
    ...options,
  });
}

// Utility hooks for common operations
export const usePost = <T, V = unknown>(
  endpoint: string,
  options = {}
) => useMutation<T, V>('POST', endpoint, options);

export const usePut = <T, V = unknown>(
  endpoint: string,
  options = {}
) => useMutation<T, V>('PUT', endpoint, options);

export const useDelete = <T, V = unknown>(
  endpoint: string,
  options = {}
) => useMutation<T, V>('DELETE', endpoint, options);

// Export the query client for direct access if needed
export { queryClient };
