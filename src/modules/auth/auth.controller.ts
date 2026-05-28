import { Router } from 'express'
import { signup, login, verifyForgetPasswordOtp } from './auth.service.js';
import { successResponse } from '../common/utils/index.js';
import { verify } from 'node:crypto';

    

const router = Router();

router.post("/signup", async (req, res) => {
    const account = await signup(req.body)
    return successResponse(res, {
    message: "Signup successful",
    results: account
});
})

router.post("/login", async (req, res, next) => {
    const account = await login(req.body)
    return successResponse(res, {
    message: "Login successful",
    results: account
});
})
///////////////////////////////////////////////////////////////////////////////////////////////////
//21/5
router.patch(
    "/verify-forget-password-code",
    validation(validators.confirmEmail),
    async (req, res, next) => {
        await (req, res, next) => {
            await verifyForgetPasswordOtp(req.body)
            return successResponse({ res })
        }
    }
)
///////////////////////////////////////////////////////////////////////////////////////////////////


export default router

