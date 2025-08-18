import { render, screen } from '@testing-library/react';
import App from './App';

test('renders APMS portal link', () => {
  render(<App />);
  const linkElement = screen.getByText(/APMS/i);
  expect(linkElement).toBeInTheDocument();
});
