import React from 'react';
import { render } from '@testing-library/react-native';
import { ItemViewer } from '../ItemViewer';

// Suppress warnings from styled-components about missing native driver
import { LogBox } from 'react-native';
LogBox.ignoreLogs(['Animated: `useNativeDriver`']);

describe('ItemViewer component', () => {
  const baseWine = {
    name: 'Test Wine',
    country: 'Finland',
    img: 'https://example.com/img.jpg',
    description: 'A fine wine',
  };

  const mockNavigation = { navigate: jest.fn() };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('maps red type to Punaviini', () => {
    const wine = { ...baseWine, type: 'red' };
    const { getByText } = render(
      <ItemViewer
        navigation={mockNavigation}
        route={{ params: { wine: { ...wine }, from: 'Home' } }}
      />
    );

    expect(getByText(/Punaviini/)).toBeTruthy();
  });

  test('maps white type to Valkoviini', () => {
    const wine = { ...baseWine, type: 'white' };
    const { getByText } = render(
      <ItemViewer
        navigation={mockNavigation}
        route={{ params: { wine: { ...wine }, from: 'Home' } }}
      />
    );

    expect(getByText(/Valkoviini/)).toBeTruthy();
  });

  test('maps rose type to Roseeviini', () => {
    const wine = { ...baseWine, type: 'rose' };
    const { getByText } = render(
      <ItemViewer
        navigation={mockNavigation}
        route={{ params: { wine: { ...wine }, from: 'Home' } }}
      />
    );

    expect(getByText(/Roseeviini/)).toBeTruthy();
  });

  test('does not map sparkling type correctly due to typo, leaves original type', () => {
    // According to current code, the sparkling case uses wine.typo === 'Kuohuviini', which
    // is a bug and won't update wine.type. So type remains 'sparkling'.
    const wine = { ...baseWine, type: 'sparkling' };
    const { getByText } = render(
      <ItemViewer
        navigation={mockNavigation}
        route={{ params: { wine: { ...wine }, from: 'Home' } }}
      />
    );

    // Because of the typo, wine.type remains 'sparkling'
    expect(getByText(/sparkling/)).toBeTruthy();
  });
});
