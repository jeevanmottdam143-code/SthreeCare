const { env, assertEnv } = require('./config/env');
const { connectDB } = require('./config/db');

(async () => {
  try {
    assertEnv();
    await connectDB();
    console.log('MongoDB connected');
    const app = require('./app');
    app.listen(env.port, () => console.log(`SthreeCare API running on http://localhost:${env.port}`));
  } catch (e) {
    console.error('Startup failed:', e.message);
    process.exit(1);
  }
})();
