# Settings for the whole site. Restart the server after a change.
# Title, description and social handles are in src/_data/site_metadata.yml.
Bridgetown.configure do |config|
  url "https://www.hummusonrails.com"
  template_engine "liquid"
  permalink "pretty"

  config.defaults << {
    "scope" => { "path" => "" },
    "values" => {
      "image" => {
        "path" => "/images/links-preview.jpg",
        "width" => 1200,
        "height" => 630,
        "alt" => "Ben Greenberg teaching a workshop alongside the Hummus on Rails logo",
      },
    },
  }

  init :"bridgetown-seo-tag"
  init :"bridgetown-sitemap"
end
