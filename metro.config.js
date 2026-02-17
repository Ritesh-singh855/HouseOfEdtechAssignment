const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// simple-url-polyfill and whatwg-url-without-unicode use .cjs files
config.resolver.sourceExts.push('cjs');

module.exports = config;