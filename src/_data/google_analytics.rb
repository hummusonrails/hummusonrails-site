# Visits are counted on the live site only: Render sets both variables, and previews are pull requests.
{
  id: "G-W9VML9DSJE",
  live: ENV["RENDER"] == "true" && ENV["IS_PULL_REQUEST"] != "true",
}
