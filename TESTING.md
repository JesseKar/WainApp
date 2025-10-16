# Jest Testing Setup

This project uses Jest for testing React Native components.

## Test Setup Overview

### Dependencies
- **jest**: JavaScript testing framework
- **@testing-library/react-native**: React Native testing utilities
- **babel-jest**: Babel transformer for Jest
- **react-test-renderer**: React component testing renderer

### Configuration Files

#### `package.json`
Contains Jest configuration with:
- **preset**: "react-native" for React Native support
- **transformIgnorePatterns**: Transforms node_modules for proper testing
- **moduleNameMapper**: Maps mocks for assets, env variables, and styled-components
- **setupFilesAfterEnv**: Runs `jest.setup.js` before tests

#### `jest.setup.js`
Global test setup that mocks:
- React Native Animated module
- ImageBackground component
- Console methods (warn, error)

#### `__mocks__/` Directory
Contains module mocks:
- **envMock.js**: Mocks `@env` module for environment variables
- **fileMock.js**: Mocks image and media files
- **styled-components.js**: Mocks styled-components library

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## Test Example

See `__tests__/HomeScreen.test.js` for a complete example that demonstrates:
- Mocking Firebase functions
- Mocking fetch API
- Mocking navigation
- Testing component rendering
- Testing async operations

## Writing New Tests

1. Create test files in `__tests__/` directory with `.test.js` extension
2. Import the component to test
3. Mock any external dependencies (Firebase, APIs, navigation, etc.)
4. Write test cases using `describe`, `it`, and `expect`

Example:
```javascript
import React from 'react';
import { render } from '@testing-library/react-native';
import MyComponent from '../components/MyComponent';

describe('MyComponent', () => {
  it('renders correctly', () => {
    const { toJSON } = render(<MyComponent />);
    expect(toJSON()).toBeTruthy();
  });
});
```
