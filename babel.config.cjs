module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      'babel-preset-expo',
      'nativewind/babel', // NativeWind v4: Use as preset, not plugin
    ],
    plugins: [
      'react-native-reanimated/plugin', // MUST be last
    ],
  };
};
