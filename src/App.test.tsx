import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le tableau de bord Tirixa', () => {
  render(<App />);
  expect(screen.getAllByText(/^Tirixa$/i).length).toBeGreaterThan(0);
});
