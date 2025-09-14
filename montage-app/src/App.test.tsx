import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders montage app', () => {
  render(<App />);
  const linkElement = screen.getByText(/Montage/i);
  expect(linkElement).toBeInTheDocument();
});
