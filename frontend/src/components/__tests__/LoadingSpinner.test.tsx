import React from 'react';
import { render, screen } from '@testing-library/react';
import { LoadingSpinner, PageLoading, InlineLoading } from '../LoadingSpinner';

describe('LoadingSpinner', () => {
  it('renders with default size', () => {
    render(<LoadingSpinner />);
    const spinner = screen.getByRole('status');
    expect(spinner).toBeInTheDocument();
    expect(spinner.firstChild).toHaveClass('h-8 w-8');
  });

  it('renders with small size', () => {
    render(<LoadingSpinner size="sm" />);
    expect(screen.getByRole('status').firstChild).toHaveClass('h-4 w-4');
  });

  it('renders with custom className', () => {
    render(<LoadingSpinner className="custom-class" />);
    expect(screen.getByRole('status')).toHaveClass('custom-class');
  });
});

describe('PageLoading', () => {
  it('renders with large spinner', () => {
    render(<PageLoading />);
    const spinner = screen.getByRole('status');
    expect(spinner).toBeInTheDocument();
    expect(spinner.firstChild).toHaveClass('h-12 w-12');
  });
});

describe('InlineLoading', () => {
  it('renders with default text', () => {
    render(<InlineLoading />);
    expect(screen.getByText('Yükleniyor...')).toBeInTheDocument();
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('renders with custom text', () => {
    const customText = 'Loading data...';
    render(<InlineLoading text={customText} />);
    expect(screen.getByText(customText)).toBeInTheDocument();
  });
});
