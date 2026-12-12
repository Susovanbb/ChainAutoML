// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders ChainAutoML title', () => {
    render(<App />);
    const titleElement = screen.getByText(/ChainAutoML/i);
    expect(titleElement).toBeInTheDocument();
});
