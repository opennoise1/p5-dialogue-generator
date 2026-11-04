const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  entry: {
    main: "./assets/p5index.tsx",
    persona3: "./persona3/p3index.tsx",
    persona4: "./persona4/p4index.tsx",
  },
  target: "web",
  mode: "development",
  output: {
    path: path.resolve(__dirname, "build"),
    clean: true,
    filename: "[name].bundle.js",
    publicPath: '/'
  },
  resolve: {
    extensions: [".js", ".jsx", ".json", ".ts", ".tsx"],
  },
  devServer: { 
    historyApiFallback: true,
    inline: true, 
    contentBase: './build', 
    port: 8080, 
    proxy: { 
      // NOTE: Proxy just includes what paths we're excluding because otherwise
      // it interferes with how React Router routes
      
      // Exclude /persona4 from proxy
      '!/persona4': {
        target: 'http://localhost:3000',
        secure: false,
      },
      // Exclude /persona3 from proxy
      '!/persona3': {
        target: 'http://localhost:3000',
        secure: false,
      },
    },
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, PATCH, OPTIONS",
      "Access-Control-Allow-Headers": "X-Requested-With, content-type, Authorization"
    }
 },
  module: {
    rules: [
      {
        test: /\.(ts|tsx)$/,
        loader: "ts-loader",
      },
      {
        enforce: "pre",
        test: /\.js$|jsx/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react'],
          },
        },
      },
      {
        test: /\.css$/,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif|woff|woff2|eot|ttf|otf)$/,
        loader: 'file-loader',
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      title: 'Persona 5 Generator',
      template: path.resolve(__dirname, "index.html"),
      filename: 'index.html',
      chunks: ['main'],
    }),
    new HtmlWebpackPlugin({
      title: 'Persona 3 Generator',
      template: path.resolve(__dirname, "./persona3/index.html"),
      filename: 'persona3/index.html',
      chunks: ['persona3'],
    }),
    new HtmlWebpackPlugin({
      title: 'Persona 4 Generator',
      template: path.resolve(__dirname, "./persona4/index.html"),
      filename: 'persona4/index.html',
      chunks: ['persona4'],
    }),
  ],
};
