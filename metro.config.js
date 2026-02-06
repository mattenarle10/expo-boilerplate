const { getDefaultConfig } = require("expo/metro-config");
const { withFacetpack } = require("@ecrindigital/facetpack");

module.exports = withFacetpack(getDefaultConfig(__dirname));
