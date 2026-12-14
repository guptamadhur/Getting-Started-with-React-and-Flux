export default {
  server: { port: 3000 },
  build: { outDir: "build" },
  define: {
    "process.env.REACT_APP_API_URL": JSON.stringify(
      process.env.REACT_APP_API_URL || "http://localhost:3001",
    ),
  },
};
