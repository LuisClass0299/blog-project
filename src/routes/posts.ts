import { Router } from 'express';
import { getAllPosts } from '../controllers/postsController';

//creates routers for /posts
const router = Router();
//returns /posts router
export default router;

router.get('/', getAllPosts);