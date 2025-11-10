import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import HomePage from '../HomePage';
import { MemoryRouter } from 'react-router-dom';

// Mock the API call
jest.mock('../../lib/apiClient', () => ({
  useGet: jest.fn().mockReturnValue({
    data: {
      message: 'Welcome to the Quiz App',
      stats: {
        totalQuizzes: 10,
        totalUsers: 100,
      },
    },
    isLoading: false,
    error: null,
  }),
}));

describe('HomePage', () => {
  const queryClient = new QueryClient();

  const renderComponent = () => {
    return render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </QueryClientProvider>
    );
  };

  it('displays the welcome message', async () => {
    renderComponent();
    
    await waitFor(() => {
      expect(screen.getByText(/Welcome to the Quiz App/i)).toBeInTheDocument();
    });
  });

  it('displays the quiz statistics', async () => {
    renderComponent();
    
    await waitFor(() => {
      expect(screen.getByText(/10 quizzes created/i)).toBeInTheDocument();
      expect(screen.getByText(/100 users/i)).toBeInTheDocument();
    });
  });

  it('has a link to create a new quiz', async () => {
    renderComponent();
    
    const createButton = screen.getByRole('link', { name: /create a new quiz/i });
    expect(createButton).toHaveAttribute('href', '/create-quiz');
  });
});
