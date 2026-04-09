import express from 'express';

const adminRouter = express.Router();

adminRouter.get('/xyz', (req,res)=>{
    res.send("Hey, i am admin route");
})

export default adminRouter;