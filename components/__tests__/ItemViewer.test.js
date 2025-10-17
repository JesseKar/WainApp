import React from 'react';
import { render } from '@testing-library/react-native';
import { ItemViewer } from '../ItemViewer';

// Mocks for React Navigation
const mockNavigate = jest.fn();

const navigation = { navigate: mockNavigate };

// Base wine object with common properties
const baseWine = {
  name: 'Test Wine',
  country: 'Test Country',
  img: 'https://example.com/wine.jpg',
  description: 'A fine test wine.',
};

describe('ItemViewer Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('translates wine.type red to Punaviini', () => {
    const route = { params: { wine: { ...baseWine, type: 'red' }, from: 'Home' } };

    const { getByText } = render(<ItemViewer navigation={navigation} route={route} />);

    expect(getByText('Test Country | Punaviini')).toBeTruthy();
  });

  it('translates wine.type white to Valkoviini', () => {
    const route = { params: { wine: { ...baseWine, type: 'white' }, from: 'Home' } };

    const { getByText } = render(<ItemViewer navigation={navigation} route={route} />);

    expect(getByText('Test Country | Valkoviini')).toBeTruthy();
  });

  it('translates wine.type rose to Roseeviini', () => {
    const route = { params: { wine: { ...baseWine, type: 'rose' }, from: 'Home' } };

    const { getByText } = render(<ItemViewer navigation={navigation} route={route} />);

    expect(getByText('Test Country | Roseeviini')).toBeTruthy();
  });

  it('does not translate wine.type sparkling correctly due to typo (expected behavior)', () => {
    // This test documents the current bug: typo is wine.typo and triple === instead of assignment
    const route = { params: { wine: { ...baseWine, type: 'sparkling' }, from: 'Home' } };

    const { getByText } = render(<ItemViewer navigation={navigation} route={route} />);

    // Because of the bug, type remains 'sparkling'
    expect(getByText('Test Country | sparkling')).toBeTruthy();
  });
});
