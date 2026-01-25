const path = require("path");
const TerserPlugin = require("terser-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  entry: "./src/index.js", // Entry point file
  output: {
    filename: "bundle.[contenthash].js", // Name of the output file
    path: path.resolve(__dirname, "./dist"), // Absolute path to output directory
    publicPath: "/", // Use "/" for dev server, "./" for production builds
    // clean: true, // Cleans old files in the output directory (Webpack 5+ feature)
  },
  mode: "development",
  module: {
    rules: [
      {
        test: /\.(jpg|jpeg|png|svg)/,
        use: "file-loader",
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.scss$/,
        use: [
          MiniCssExtractPlugin.loader, // Extract CSS instead of injecting it in JS
          "css-loader", // Processes CSS files
          {
            loader: "sass-loader", // Compiles SCSS to CSS
            options: {
              implementation: require("sass"),
            },
          },
        ],
      },
      {
        test: /\.js|jsx$/,
        exclude: /node_modules/,
        use: "babel-loader",
      },
    ],
  },
  plugins: [
    new TerserPlugin(), // to minify javascript code
    new MiniCssExtractPlugin({ filename: "style.[contenthash].css" }), // Extracted CSS file
    new CleanWebpackPlugin(), // Cleans the `dist` folder before each build
    new HtmlWebpackPlugin({
      template: "./public/index.html", // Uses your existing HTML file
      filename: "index.html", // Output file
      inject: "body", // Auto-injects scripts into the `<body>`
    }),
  ],
  devServer: {
    port: 3000, // Change this to your desired port (default is 8080)
    open: true, // Automatically open browser
    hot: true, // Enable hot module replacement
    static: {
      directory: path.join(__dirname, "dist"),
    },
  }
};

// Dynamic Output Filenames (For Caching)
// output: {
//   filename: "bundle.[contenthash].js", // Unique hash for cache busting
// }

// Output for Multiple Entry Points
// module.exports = {
//   entry: {
//     main: "./src/index.js",
//     admin: "./src/admin.js",
//   },
//   output: {
//     filename: "[name].[contenthash].js",
//     path: path.resolve(__dirname, "dist"),
//   },
// };
// Example Output:
// main.abc123.js;
// admin.def456.js;
