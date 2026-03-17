
import app from './app';

// Use PORT from environment or default to 3000 
const PORT = Number(process.env.PORT) || 3000;

// Start the HTTP server. This is the ONLY place we call listen().
try {
  const server = app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });

  // Extra safety: log low-level server errors (e.g. port already in use)
  server.on('error', (err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
} catch (err) {
  console.error('Unexpected error while starting server:', err);
  process.exit(1);
}