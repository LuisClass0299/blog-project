import express from 'express';
import postRouter from './routes/posts';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/posts', postRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});