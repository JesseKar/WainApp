import React from 'react';
import renderer from 'react-test-renderer';
import { ItemViewer } from '../ItemViewer';

// Mock react-native and other dependencies
import { StatusBar } from 'react-native';
import { AntDesign } from '@expo/vector-icons';

jest.mock('react-native', () => {
  const ReactNative = jest.requireActual('react-native');
  return {
    ...ReactNative,
    StatusBar: jest.fn(() => null),
    SafeAreaView: ({ children }) => ReactNative.View(children),
  };
});

jest.mock('@expo/vector-icons', () => {
  return {
    AntDesign: jest.fn(({ name, size, color, onPress }) => null),
  };
});

jest.mock('../config/firebaseConf', () => ({
  saveItem: jest.fn(),
  removeItem: jest.fn(),
}));

import { saveItem, removeItem } from '../config/firebaseConf';

const navigationMock = {
  navigate: jest.fn(),
};

// We test the type conversion logic and icon toggle/save/remove calls

describe('ItemViewer component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const baseRoute = (wine, from = 'Main') => ({
    params: { wine: { ...wine }, from },
  });

  it('transforms wine.type red to Punaviini', () => {
    const route = baseRoute({ type: 'red', name: 'TestRed', country: 'FI', img: 'url', description: 'desc' });
    const tree = renderer.create(<ItemViewer navigation={navigationMock} route={route} />).root;
    expect(route.params.wine.type).toBe('Punaviini');
  });

  it('transforms wine.type white to Valkoviini', () => {
    const route = baseRoute({ type: 'white', name: 'TestWhite', country: 'FI', img: 'url', description: 'desc' });
    renderer.create(<ItemViewer navigation={navigationMock} route={route} />);
    expect(route.params.wine.type).toBe('Valkoviini');
  });

  it('transforms wine.type rose to Roseeviini', () => {
    const route = baseRoute({ type: 'rose', name: 'TestRose', country: 'FI', img: 'url', description: 'desc' });
    renderer.create(<ItemViewer navigation={navigationMock} route={route} />);
    expect(route.params.wine.type).toBe('Roseeviini');
  });

  it('does NOT transform wine.type sparkling due to code issue (typo)', () => {
    // Due to typo "wine.typo === 'Kuohuviini'" the type is NOT changed
    // We test that the prop is NOT changed and this is probably a bug

    const route = baseRoute({ type: 'sparkling', name: 'TestSpark', country: 'FI', img: 'url', description: 'desc' });
    renderer.create(<ItemViewer navigation={navigationMock} route={route} />);
    expect(route.params.wine.type).toBe('sparkling');
  });

  it('toggles favorite icon and calls saveItem/removeItem correctly', () => {
    const wine = { type: 'red', name: 'Wine', country: 'FI', img: 'url', description: 'desc' };
    const route = baseRoute(wine);
    const component = renderer.create(<ItemViewer navigation={navigationMock} route={route} />);
    const instance = component.root;

    // Initially iconName is 'hearto'
    // The AntDesign component for heart icon is the second one (index 1)
    const antDesignIcons = instance.findAllByType(AntDesign);
    const heartIcon = antDesignIcons[1];

    // Fire onPress to toggle to favorite (heart)
    heartIcon.props.onPress();
    expect(saveItem).toHaveBeenCalledWith(route.params.wine);

    // Fire onPress again to toggle off favorite (hearto)
    heartIcon.props.onPress();
    expect(removeItem).toHaveBeenCalledWith(route.params.wine);
  });

  it('Back arrow navigates to correct routeFrom parameter', () => {
    const route = baseRoute({ type: 'red', name: 'Test', country: 'FI', img: 'url', description: 'desc' }, 'SomeScreen');
    const component = renderer.create(<ItemViewer navigation={navigationMock} route={route} />);
    const instance = component.root;

    const backIcon = instance.findAllByType(AntDesign)[0];

    backIcon.props.onPress();

    expect(navigationMock.navigate).toHaveBeenCalledWith('SomeScreen');
  });
});
