import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('displays Hello World', () => {
    render(<App />);
    expect(screen.getByText('Hello World!')).toBeTruthy();
});

test('counter increments', () => {
    render(<App />);
    fireEvent.click(screen.getByText('Increment'));
    expect(screen.getByText('6')).toBeTruthy();
});

test('search filters produce', () => {
    render(<App />);
    fireEvent.change(screen.getByPlaceholderText('Search produce...'), {
        target: { value: 'app' }
    });
    expect(screen.getByText('Apple')).toBeTruthy();
    expect(screen.queryByText('Banana')).toBeNull();
});