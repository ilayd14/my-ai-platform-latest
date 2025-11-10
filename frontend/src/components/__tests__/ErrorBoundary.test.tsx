import React from 'react';
import { render, screen } from '@testing-library/react';
import ErrorBoundary from '../ErrorBoundary';

describe('ErrorBoundary', () => {
  // Mock console.error to avoid error logs in test output
  const originalError = console.error;
  beforeAll(() => {
    console.error = jest.fn();
  });

  afterAll(() => {
    console.error = originalError;
  });

  it('renders children when there is no error', () => {
    const Child = () => <div>Child Component</div>;
    
    render(
      <ErrorBoundary>
        <Child />
      </ErrorBoundary>
    );

    expect(screen.getByText('Child Component')).toBeInTheDocument();
  });

  it('displays error message when child throws an error', () => {
    const ErrorComponent = () => {
      throw new Error('Test Error');
    };

    render(
      <ErrorBoundary>
        <ErrorComponent />
      </ErrorBoundary>
    );

    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    expect(screen.getByText('Test Error')).toBeInTheDocument();
  });

  it('uses custom fallback when provided', () => {
    const ErrorComponent = () => {
      throw new Error('Test Error');
    };
    const CustomFallback = ({ error }: { error: Error | null }) => (
      <div>Custom Fallback: {error?.message}</div>
    );

    render(
      <ErrorBoundary fallback={<CustomFallback error={new Error('Test Error')} />}>
        <ErrorComponent />
      </ErrorBoundary>
    );

    expect(screen.getByText('Custom Fallback: Test Error')).toBeInTheDocument();
  });
});
