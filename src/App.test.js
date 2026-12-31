import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the page heading', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'React Mind Map Maker', level: 1 })).toBeInTheDocument();
});
