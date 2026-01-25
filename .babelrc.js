module.exports = function (api) {
  api.cache(true);
  const presets = ["@babel/preset-env"]; // Use preset-env for modern JS
  return { presets };
};
