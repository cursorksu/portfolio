import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the portfolio title as the main heading', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: 'Professional Portfolio' })).toBeInTheDocument();
});
