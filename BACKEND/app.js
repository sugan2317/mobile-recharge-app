// Wrapper to allow running backend from the repository root
// It loads the real server implementation located in ./app/app.js
try {
  require('./app/app.js');
} catch (err) {
  console.error('Failed to start backend from BACKEND/app.js wrapper:', err);
  process.exit(1);
}
