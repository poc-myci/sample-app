import { app } from './app.js';

app.listen(8080);
process.on('SIGTERM', () => app.close());
