import express from 'express';
import serverlessExpress from '@vendia/serverless-express';

const app = express();

app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Add new routes here, e.g.:
// import exampleRouter from './routes/example';
// app.use('/example', exampleRouter);

if (process.env.NODE_ENV !== 'production') {
  const port = process.env.PORT || 3001;
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

export const handler = serverlessExpress({ app });
