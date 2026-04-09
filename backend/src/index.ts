import express from 'express';
import serverlessExpress from '@vendia/serverless-express';
import healthRouter from './routes/health';

const app = express();

app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/health', healthRouter);

if (process.env.NODE_ENV !== 'production') {
  const port = process.env.PORT || 3001;
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

export const handler = serverlessExpress({ app });
