module.exports = {
  apps: [{
    name: "cavrixcore",
    script: "server.ts",
    interpreter: "node",
    watch: false,
    env: {
      NODE_ENV: "production"
    }
  }]
};
