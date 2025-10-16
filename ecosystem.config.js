module.exports = {
  apps: [
    {
      name: "mvs dashboard",
      script: "npm",
      args: "run start",
      env_dev: {
        NODE_ENV: "development",
        NEXT_PUBLIC_API_BASE_URL: "https://mvs-b.cbs.com.mm",
        PORT: 3003,
      },
      env_prod: {
        NODE_ENV: "production",
        NEXT_PUBLIC_API_BASE_URL: "https://api.newstyletour.com",
        PORT: 3003,
      },
      watch: false,
      max_memory_restart: "300M",
    },
  ],
};
