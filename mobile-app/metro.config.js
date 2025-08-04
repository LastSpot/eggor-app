const { withNativeWind } = require("nativewind/metro");
const {
  getSentryExpoConfig
} = require("@sentry/react-native/metro");

const config = getSentryExpoConfig(__dirname);

// Add SVG transformer configuration
config.transformer.babelTransformerPath = require.resolve(
  "react-native-svg-transformer"
);

// This tells Metro's resolver how to handle SVG files:
// 1. Remove 'svg' from the default asset extensions so it's not treated as a generic asset.
// 2. Add 'svg' to the source extensions so it's treated as a transformable source file.
const { assetExts, sourceExts } = config.resolver;
config.resolver.assetExts = assetExts.filter((ext) => ext !== "svg");
config.resolver.sourceExts = [...sourceExts, "svg"];

module.exports = withNativeWind(config, { input: "./global.css" });