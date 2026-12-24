import build from "./config/esbuild.defaults.js"

build({
  globOptions: {
    excludeFilter: /\.(dsd|lit)\.css$/
  }
})
