import HtmlWebpackPlugin from "html-webpack-plugin";
import webpack from 'webpack';

const { ModuleFederationPlugin } = webpack.container;

export default {
    mode: 'development',
    entry: './src/index.js',
    output: {
        filename: 'bundle.js'
    },
    devServer: {
        port: 4000
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'cart',
            filename: 'remoteEntry.js',
            exposes: {
                './CartIndex': './src/lib/index.js'
            },
            shared: {
                '@ngneat/falso': { singleton: true }
            }
        }),
        new HtmlWebpackPlugin({
            template: './public/index.html'
        }),
    ]
};