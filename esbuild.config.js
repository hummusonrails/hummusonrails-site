import build from "./config/esbuild.defaults.js"

build({
  alias: { "$components": "./src/_components" },
  globOptions: {
    excludeFilter: /\.(dsd|lit)\.css$/
  }
})
