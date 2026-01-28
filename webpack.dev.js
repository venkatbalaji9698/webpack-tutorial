const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const Dotenv = require('dotenv-webpack');

module.exports = {
  mode: "development",
  entry: "./src/index.tsx", // Entry point file
  output: {
    filename: "bundle.js", // Name of the output file
    path: path.resolve(__dirname, "./dist"), // Absolute path to output directory
    publicPath: "/", // Use "/" for dev server, "./" for production builds
  },
  devtool: "eval-source-map",
  module: {
    rules: [
      {
        test: /\.(jpg|jpeg|png|svg)/,
        use: "file-loader",
      },
      // instead of file-loader, we can use asset/resource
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
          "style-loader",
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
    new HtmlWebpackPlugin({
      template: "./public/index.html", // Uses your existing HTML file
      filename: "index.html", // Output file
      inject: "body", // Auto-injects scripts into the `<body>`
    }),
    new Dotenv({
      path: './.env.dev'
    })
  ],
  devServer: {
    port: 3000, // Change this to your desired port (default is 8080)
    open: true, // Automatically open browser
    hot: true, // Enable hot module replacement
    static: {
      directory: path.join(__dirname, "dist"),
    },
  },
  resolve: {
    extensions: [".js", ".jsx", ".ts", ".tsx"], // imports doesn't need extensions with this config
  },
};
