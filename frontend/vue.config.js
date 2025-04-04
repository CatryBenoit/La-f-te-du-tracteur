const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true
})
module.exports = {
  devServer: {
    port: 8080, // Force le port 8080
    host: 'localhost',
    hot: true,
    open: true // Ouvre automatiquement le navigateur
  }
}