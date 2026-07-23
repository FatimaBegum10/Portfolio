import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';
import { env } from './config/env.js';
import { connectDatabase } from './config/db.js';
import { notFound } from './middlewares/notFound.js';
import { errorHandler } from './middlewares/errorHandler.js';
import apiRoutes from './routes/api/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));
app.use(morgan(env.nodeEnv === 'development' ? 'dev' : 'combined'));
app.use(cors({ origin: env.ALLOWED_ORIGINS, credentials: true }));
app.use('/api/v1', apiRoutes);
app.use('/health', (req, res) => res.status(200).json({ status: 'ok' }));
app.use(notFound);
app.use(errorHandler);

const start = async () => {
  await connectDatabase();
  app.listen(env.port, () => {
    console.log(`Server running in ${env.nodeEnv} on port ${env.port}`);
  });
};

start().catch((error) => {
  console.error('Startup failed', error);
  process.exit(1);
});
