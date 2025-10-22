import React from 'react';
import { render } from '@testing-library/react-native';
import { ItemViewer } from '../ItemViewer';

const mockNavigate = jest.fn();

const defaultProps = {
  navigation: { navigate: mockNavigate },
  route: { params: { wine: {}, from: 'Home' } }
};

describe('ItemViewer wine.type translation', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('translates red to Punaviini', () => {
    const wine = { type: 'red', name: 'Test Wine', img: 'url', country: 'Test Country', description: 'desc' };
    const route = { params: { wine, from: 'Home' } };

    const { getByText } = render(<ItemViewer navigation={defaultProps.navigation} route={route} />);

    // The wine.type is mutated in place, so we check the displayed text
    expect(getByText(/Punaviini/)).toBeTruthy();
  });

  it('translates white to Valkoviini', () => {
    const wine = { type: 'white', name: 'Test Wine', img: 'url', country: 'Test Country', description: 'desc' };
    const route = { params: { wine, from: 'Home' } };

    const { getByText } = render(<ItemViewer navigation={defaultProps.navigation} route={route} />);

    expect(getByText(/Valkoviini/)).toBeTruthy();
  });

  it('translates rose to Roseeviini', () => {
    const wine = { type: 'rose', name: 'Test Wine', img: 'url', country: 'Test Country', description: 'desc' };
    const route = { params: { wine, from: 'Home' } };

    const { getByText } = render(<ItemViewer navigation={defaultProps.navigation} route={route} />);

    expect(getByText(/Roseeviini/)).toBeTruthy();
  });

  it('does NOT translate sparkling because of typo (keeps original type)', () => {
    // According to code, sparkling does not translate correctly because of bug: wine.typo === 'Kuohuviini'
    const wine = { type: 'sparkling', name: 'Test Sparkling', img: 'url', country: 'Test Country', description: 'desc' };
    const route = { params: { wine, from: 'Home' } };

    // Render
    const { getByText } = render(<ItemViewer navigation={defaultProps.navigation} route={route} />);

    // Because of bug, the type should remain 'sparkling'
    expect(getByText(/sparkling/)).toBeTruthy();
  });

  it('does not mutate type if wine.type is unhandled', () => {
    const wine = { type: 'dessert', name: 'Dessert Wine', img: 'url', country: 'Test Country', description: 'desc' };
    const route = { params: { wine, from: 'Home' } };

    const { getByText } = render(<ItemViewer navigation={defaultProps.navigation} route={route} />);

    expect(getByText(/dessert/)).toBeTruthy();
  });
});
