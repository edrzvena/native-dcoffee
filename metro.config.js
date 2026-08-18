const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

// `inlineRem` defaults to 14, so on native every rem-based Tailwind utility
// (p-3, gap-2.5, text-xs, rounded-2xl, mt-6 — 81 of the 213 rules this app
// generates) was resolved against 14px while the browser resolved the same
// classes against its 16px root font size. That made ~38% of the styling
// render 12.5% smaller on Android, and since the layout mixes those utilities
// with fixed px arbitrary values (text-[14.5px], w-[150px], gap-[7px]) that do
// not shift, spacing and alignment drifted apart between the two platforms.
module.exports = withNativeWind(config, { input: './global.css', inlineRem: 16 });
