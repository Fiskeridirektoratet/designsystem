const branch = process.env.BRANCH_NAME;

const config = {
  plugins: [
    "@semantic-release/commit-analyzer",
    "@semantic-release/release-notes-generator",
    "@semantic-release/npm",
  ],
  branches: [
    "+([0-9])?(.{+([0-9]),x}).x",
    "master",
    {
      name: "alpha/*",
      prerelease: "${name.replace(/^alpha\\//g, '')}",
    },
  ],
};

if (branch === "master") {
  config.plugins.push("@semantic-release/changelog", [
    "@semantic-release/git",
    {
      assets: ["CHANGELOG.md", "package.json"],
      message: "chore(release): ${nextRelease.version} [skip ci]",
    },
  ]);
}

module.exports = config;
