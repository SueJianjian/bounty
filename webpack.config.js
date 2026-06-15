const path = require("path");

module.exports = {
  entry: "./src/index.js",
  output: {
    filename: "bounty.js",
    path: path.resolve(__dirname, "lib"),
    publicPath: "/",
    library: {
      name: "bounty",
      type: "umd",
    },
    globalObject: "this",
    clean: false,
  },
  devServer: {
    static: {
      directory: path.resolve(__dirname, "examples"),
    },
    compress: true,
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
        },
      },
    ],
  },
};
