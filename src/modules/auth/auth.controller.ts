
import { Router } from 'express'
import { signup, login } from './auth.service';
import { successResponse } from '../../common/utils/index';

const router = Router();

router.post("/signup", async (req, res) => {
    const account = await signup(req.body)
    return successResponse({res, data: {account}})

})

router.post("/login", async (req, res, next) => {
    const account = await login(req.body)
    return successResponse({res, data: {account}})
})


export default router

