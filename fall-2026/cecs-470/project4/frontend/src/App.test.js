import { render, screen, fireEvent } from '@testing-library/react';
import axios from 'axios';
import App from './App';

jest.mock('axios');

test('renders name and email inputs with add and display all buttons', () => {
  render(<App />);
  expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
  expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  expect(screen.getByText('Add User')).toBeInTheDocument();
  expect(screen.getByText('Display All Users')).toBeInTheDocument();
});

test('display all shows each user with read, update and delete buttons', async () => {
  axios.get.mockResolvedValue({
    data: [{ _id: '1', name: 'Ada', email: 'ada@test.com' }],
  });
  render(<App />);
  fireEvent.click(screen.getByText('Display All Users'));

  expect(await screen.findByText('Ada - ada@test.com')).toBeInTheDocument();
  expect(screen.getByText('Read')).toBeInTheDocument();
  expect(screen.getByText('Update')).toBeInTheDocument();
  expect(screen.getByText('Delete')).toBeInTheDocument();
});
