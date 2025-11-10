import { useRouteError, Link } from 'react-router-dom';
// Using a simple button since the UI component is not available

interface RouteError {
  statusText?: string;
  message?: string;
  status?: number;
}

export default function ErrorPage() {
  const error = useRouteError() as RouteError;
  console.error(error);

  const errorMessage = error.statusText || error.message || 'Beklenmeyen bir hata oluştu';
  const errorCode = error.status ? `Hata Kodu: ${error.status}` : '';

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full space-y-6 text-center p-8 bg-white rounded-lg shadow-lg">
        <div className="text-red-500">
          <svg
            className="mx-auto h-16 w-16"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-800">Bir Hata Oluştu</h1>
        <div className="space-y-2">
          <p className="text-gray-600">{errorMessage}</p>
          {errorCode && <p className="text-sm text-gray-500">{errorCode}</p>}
        </div>
        <div className="pt-4">
          <Link 
            to="/" 
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    </div>
  );
}
