import React from 'react';
import { render } from '@testing-library/react-native';
import HomeScreen from '../components/HomeScreen';

// Mock the navigation
const mockNavigation = {
  navigate: jest.fn(),
};

// Mock Firebase functions
jest.mock('../config/firebaseConf', () => ({
  removeItem: jest.fn(),
  saveItem: jest.fn(),
}));

// Mock expo vector icons
jest.mock('@expo/vector-icons', () => ({
  AntDesign: 'AntDesign',
}));

describe('HomeScreen', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();

    // Mock fetch globally
    global.fetch = jest.fn(() =>
      Promise.resolve({
        json: () =>
          Promise.resolve([
            { id: 1, name: 'Wine 1', type: 'Red' },
            { id: 2, name: 'Wine 2', type: 'White' },
            { id: 3, name: 'Wine 3', type: 'Rosé' },
            { id: 4, name: 'Wine 4', type: 'Red' },
          ]),
      })
    );
  });

  afterEach(() => {
    // Clean up after each test
    jest.restoreAllMocks();
  });

  it('renders without crashing', () => {
    const { toJSON } = render(<HomeScreen navigation={mockNavigation} />);
    expect(toJSON()).toBeTruthy();
  });

  it('fetches wine suggestions on mount', async () => {
    render(<HomeScreen navigation={mockNavigation} />);

    // Wait a bit for useEffect to run
    await new Promise(resolve => setTimeout(resolve, 100));

    expect(global.fetch).toHaveBeenCalledWith('https://mock-api.example.com/wines');
  });

  it('calls fetch with the correct URL', async () => {
    render(<HomeScreen navigation={mockNavigation} />);

    await new Promise(resolve => setTimeout(resolve, 100));

    expect(global.fetch).toHaveBeenCalledTimes(1);
  });
});
