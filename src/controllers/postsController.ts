import { Request, Response } from 'express';
import prisma from '../prisma'

export const getAllPosts = async (req: Request, res: Response)=>{
    const posts = await prisma.post.findMany();
    res.json(posts);
};