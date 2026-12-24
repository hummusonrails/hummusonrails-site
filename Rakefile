require "bridgetown"

Bridgetown.load_tasks

task default: :deploy

desc "Build the site for deployment"
task deploy: [:clean, "frontend:build"] do
  Bridgetown::Commands::Build.start
end

desc "Remove the built site and its caches"
task :clean do
  Bridgetown::Commands::Clean.start
end

namespace :frontend do
  desc "Build the CSS and JavaScript with esbuild"
  task :build do
    sh "yarn run esbuild"
  end

  desc "Rebuild the CSS and JavaScript as they change"
  task :dev do
    sh "yarn run esbuild-dev"
  rescue Interrupt
  end
end
