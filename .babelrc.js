module.exports = function (api) {
  api.cache(true);
  const presets = [
    "@babel/preset-env", // Use preset-env for modern JS
    ["@babel/preset-react", { runtime: "automatic" }], // Why runtime: "automatic"? No need to write import React from 'react' in every file. Modern React (17+)
    "@babel/preset-typescript"
  ]; 
  return { presets };
};
