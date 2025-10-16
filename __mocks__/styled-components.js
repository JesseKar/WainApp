const React = require('react');
const ReactNative = require('react-native');

const styled = (Component) => {
  return (styles) => Component;
};

// Add all the common React Native components
styled.View = () => ReactNative.View;
styled.Text = () => ReactNative.Text;
styled.TouchableOpacity = () => ReactNative.TouchableOpacity;
styled.ScrollView = () => ReactNative.ScrollView;
styled.Image = () => ReactNative.Image;
styled.ImageBackground = () => ReactNative.ImageBackground;
styled.TextInput = () => ReactNative.TextInput;
styled.FlatList = () => ReactNative.FlatList;
styled.SafeAreaView = () => ReactNative.SafeAreaView;
styled.Pressable = () => ReactNative.Pressable;
styled.ActivityIndicator = () => ReactNative.ActivityIndicator;

module.exports = {
  __esModule: true,
  default: styled,
};
