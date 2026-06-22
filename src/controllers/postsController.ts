import { Request, Response } from 'express';

export const getAllPosts = (req: Request, res: Response)=>{
    res.json({message: 'get all posts - coming soon'})
};