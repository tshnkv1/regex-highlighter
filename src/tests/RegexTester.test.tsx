import { render, screen, fireEvent } from '@testing-library/react';
import { RegexTester } from '../components/RegexTester';
import { describe, it, expect } from 'vitest';

describe('RegexTester', () => {
  it('renders default state', () => {
    render(<RegexTester />);
    expect(screen.getByLabelText(/Regex pattern/i)).toBeInTheDocument();
  });

  it('highlights matches correctly', () => {
    render(<RegexTester />);
    fireEvent.change(screen.getByLabelText(/Regex pattern/i), {
      target: { value: 'test' },
    });
    fireEvent.change(screen.getByLabelText(/Test text/i), {
      target: { value: 'This is a test' },
    });
    expect(screen.getByText('test')).toBeInTheDocument();
  });
});
