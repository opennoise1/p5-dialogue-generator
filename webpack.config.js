const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

module.exports = {
  entry: "./assets/p5index.tsx",
  target: "web",
  mode: "production",
  output: {
    path: path.resolve(__dirname, "build"),
    filename: "bundle.js",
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
        exclude: /node_modules/,
      },
      {
        enforce: "pre",
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [
              '@babel/preset-env', 
              ['@babel/preset-react', { runtime: 'automatic' }]
          ],
        }
        }
      },
      {
        test: /\.css$/,
        loader: "css-loader",
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      title: 'Persona 5 Generator',
      template: path.resolve(__dirname, "index.html"),
    }),
    new MiniCssExtractPlugin({
      filename: "./assets/p5styles.css",
      filename: "./assets/p4styles.css",
      filename: "./assets/p3styles.css",
    }),
  ],
  // Prevents there from being multiple instances of React and ReactDOM. Instead, Webpack will bundle from one source.
  externals: {
    'react': 'React', 
    'react-dom': 'ReactDOM' 
  },
};
