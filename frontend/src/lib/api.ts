import { 
  useQuery, 
  useMutation, 
  UseQueryOptions, 
  UseMutationOptions,
  QueryClient, 
  QueryClientProvider 
} from '@tanstack/react-query';
import { ReactNode } from 'react';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

// Export the provider
interface ApiProviderProps {
  children: ReactNode;
}

export function ApiProvider({ children }: ApiProviderProps) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}

// Generic API client function
async function apiClient<T>(endpoint: string, config: RequestInit = {}): Promise<T> {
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
interface QueryOptions<T> extends Omit<UseQueryOptions<T, Error, T, string[]>, 'queryKey' | 'queryFn'> {}

export function useApiQuery<T>(
  queryKey: string[],
  endpoint: string,
  options?: QueryOptions<T>
) {
  return useQuery({
    queryKey,
    queryFn: () => apiClient<T>(endpoint),
    ...options,
  });
}

// Custom hook for POST, PUT, DELETE requests
interface MutationOptions<T, V> extends Omit<UseMutationOptions<T, Error, V>, 'mutationFn'> {}

export function useApiMutation<T, V = unknown>(
  method: 'POST' | 'PUT' | 'DELETE',
  endpoint: string,
  options?: MutationOptions<T, V>
) {
  return useMutation({
    mutationFn: async (data: V) => {
      return apiClient<T>(endpoint, {
        method,
        body: JSON.stringify(data),
      });
    },
    ...options,
  });
}

// Utility hooks for common operations
export const useGet = <T>(
  key: string, 
  endpoint: string, 
  options?: QueryOptions<T>
) => useApiQuery<T>([key], endpoint, options);

export const usePost = <T, V = unknown>(
  endpoint: string, 
  options?: MutationOptions<T, V>
) => useApiMutation<T, V>('POST', endpoint, options);

export const usePut = <T, V = unknown>(
  endpoint: string, 
  options?: MutationOptions<T, V>
) => useApiMutation<T, V>('PUT', endpoint, options);

export const useDelete = <T, V = unknown>(
  endpoint: string, 
  options?: MutationOptions<T, V>
) => useApiMutation<T, V>('DELETE', endpoint, options);

// Export the query client for direct access if needed
export { queryClient };
