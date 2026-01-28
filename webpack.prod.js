const path = require("path");
const TerserPlugin = require("terser-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const Dotenv = require('dotenv-webpack');

module.exports = {
  mode: "production",
  entry: "./src/index.tsx", // Entry point file
  output: {
    filename: "bundle.[contenthash].js", // Name of the output file
    path: path.resolve(__dirname, "./dist"), // Absolute path to output directory
    publicPath: "./", // Use "/" for dev server, "./" for production builds
    // clean: true, // Cleans old files in the output directory (Webpack 5+ feature)
  },
  module: {
    rules: [
      {
        test: /\.(jpg|jpeg|png|svg)/,
        use: "file-loader",
      },
      // instead of file-loader, we can use asset/resource which is webpack 5+ feature
      // {
      //   test: /\.(jpg|jpeg|png|svg)$/i,
      //   type: "asset/resource"
      // },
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
        test: /\.(js|jsx|ts|tsx)$/,
        exclude: /node_modules/,
        use: "babel-loader",
      },
    ],
  },
  plugins: [
    new TerserPlugin({
      // removes console.logs, debuggers from the build.
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true
        }
      }
    }),
    new MiniCssExtractPlugin({ filename: "style.[contenthash].css" }), // Extracted CSS file
    new CleanWebpackPlugin(), // Cleans the `dist` folder before each build
    new HtmlWebpackPlugin({
      template: "./public/index.html", // Uses your existing HTML file
      filename: "index.html", // Output file
      inject: "body", // Auto-injects scripts into the `<body>`
    }),
    new Dotenv({
      path: './.env.prod'
    })
  ],
  resolve: {
    extensions: [".js", ".jsx", ".ts", ".tsx"], // imports doesn't need extensions with this config
  },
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
