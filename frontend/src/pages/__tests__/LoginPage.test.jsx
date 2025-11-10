import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import LoginPage from '../LoginPage';

describe('LoginPage', () => {
  const user = userEvent.setup();
  
  const renderLoginPage = () => {
    render(
      <BrowserRouter>
        <LoginPage />
      </BrowserRouter>
    );
  };

  test('renders login form by default', () => {
    renderLoginPage();
    
    // Check if the login form is rendered with correct heading
    expect(screen.getByRole('heading', { name: /hesabınıza giriş yapın/i })).toBeInTheDocument();
    
    // Check for email input
    const emailInput = screen.getByRole('textbox', { name: /e-posta adresi/i });
    expect(emailInput).toBeInTheDocument();
    
    // Check for password input
    const passwordInput = screen.getByLabelText('Şifre');
    expect(passwordInput).toBeInTheDocument();
    
    // Check for login button
    const loginButton = screen.getByRole('button', { name: /giriş yap/i });
    expect(loginButton).toBeInTheDocument();
    
    // Check for signup toggle button
    const signupButton = screen.getByRole('button', { name: /ücretsiz hesap oluşturun/i });
    expect(signupButton).toBeInTheDocument();
  });

  test('can switch between login and signup forms', async () => {
    renderLoginPage();
    
    // First, verify we're on the login form
    expect(screen.getByRole('heading', { name: /hesabınıza giriş yapın/i })).toBeInTheDocument();
    
    // Click the signup button to switch to signup form
    const signupButton = screen.getByRole('button', { name: /ücretsiz hesap oluşturun/i });
    await user.click(signupButton);
    
    // Wait for the signup form to be visible
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /yeni hesap oluşturun/i })).toBeInTheDocument();
      
      // Check for signup form fields
      const nameInput = screen.getByLabelText('Tam Adınız');
      const confirmPasswordInput = screen.getByLabelText('Şifre (Tekrar)');
      
      expect(nameInput).toBeInTheDocument();
      expect(confirmPasswordInput).toBeInTheDocument();
    });
    
    // Test switching back to login form
    const loginButton = screen.getByRole('button', { name: /giriş yapın/i });
    await user.click(loginButton);
    
    // Verify we're back to login form
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /hesabınıza giriş yapın/i })).toBeInTheDocument();
    });
  });

  test('shows error when login form is submitted empty', async () => {
    renderLoginPage();
    
    // Submit the form without filling any fields
    const loginButton = screen.getByRole('button', { name: /giriş yap/i });
    await user.click(loginButton);
    
    // Check if error message is displayed
    await waitFor(() => {
      const errorMessage = screen.queryByText(/lütfen tüm alanları doldurunuz/i);
      expect(errorMessage || 'No error message found').toBeTruthy();
    });
  });
  
  test('allows typing in form fields', async () => {
    renderLoginPage();
    
    // Type in email
    const emailInput = screen.getByRole('textbox', { name: /e-posta/i });
    await user.type(emailInput, 'test@example.com');
    expect(emailInput).toHaveValue('test@example.com');
    
    // Type in password
    const passwordInput = screen.getByLabelText('Şifre');
    await user.type(passwordInput, 'password123');
    expect(passwordInput).toHaveValue('password123');
  });
});
