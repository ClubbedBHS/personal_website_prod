const CracoLessPlugin = require('craco-less');

module.exports = {
  plugins: [
    {
      plugin: CracoLessPlugin,
      options: {
        lessLoaderOptions: {
          lessOptions: {
            javascriptEnabled: true, // 允许 LESS 中使用 JavaScript 表达式
            modifyVars: {}, // 可以在这里覆盖 LESS 变量
          },
        },
      },
    },
  ],
};