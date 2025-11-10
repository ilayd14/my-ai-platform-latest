import { toast } from 'react-toastify';

export class AppError extends Error {
  constructor(message: string, public statusCode?: number) {
    super(message);
    this.name = 'AppError';
  }
}

export const handleApiError = (error: unknown, defaultMessage = 'An error occurred') => {
  let errorMessage = defaultMessage;
  let statusCode: number | undefined;

  if (error instanceof AppError) {
    errorMessage = error.message;
    statusCode = error.statusCode;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  } else if (typeof error === 'string') {
    errorMessage = error;
  }

  // Log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.error('API Error:', error);
  }

  // Show user-friendly error message
  showErrorMessage(errorMessage, statusCode);
};

export const showErrorMessage = (message: string, statusCode?: number) => {
  const statusMessage = statusCode ? ` (${statusCode})` : '';
  toast.error(`${message}${statusMessage}`, {
    position: 'top-right',
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
  });
};

export const showSuccessMessage = (message: string) => {
  toast.success(message, {
    position: 'top-right',
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
  });
};
