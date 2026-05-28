import { ConflictException, NotFoundException } from "../common/utils/index.js";
import { UserModel } from "../../DB/models/user.model.js";
import { sendEmail } from "../../common/utils/email/send.email.js";
import { verify } from "node:crypto";

type LoginInput = {
    email: string;
    password: string;
}

type SignUpInput = LoginInput & {
    username: string;
    phone: string;
}

type User = SignUpInput & {
    _id: Object,
}

export const signup = async (inputs: SignUpInput): Promise<User> => {

    const { username, email, password, phone } = inputs

    const checkUserExist = await UserModel.findOne({ email })

    if (checkUserExist) {
        throw ConflictException({ message: 'Email exist' })
    }

    const [user] = await UserModel.create([{ username, email, password, phone }])
    await sendEmail(user!.email);
    return user!;
}

export const login = async (inputs: LoginInput): Promise<User> => {

    const { email, password } = inputs;

    const user = await UserModel.findOne({ email, password });
    if (!user) {
        throw NotFoundException({ message: "Invalid login credentials" })
    }

    return user!;

}
///////////////////////////////////////////////////////////////////////////////////////////////////
//21/5
export const requestForgetPasswordOtp = async (inputs) => {
    const { email } = inputs;

    const account = await findOne({
        model: UserModel,
        filter:{
                email,
                confirmEmail: {$exists: true},
                provider: ProviderEnum.System
        }
    })
    if(!account){
        throw NotFoundException({ message: "Fail to find matching account" })
    }

    await sendEmailOtp({email, subject: EmailEnum.ForgetPassword, title: "reset Code"})

}

export const verifyForgetPasswordOtp = async (inputs) => {
    const {email, otp} = inputs;
    const hashOtp = await get(otpKey({email, subject: EmailEnum.ForgetPassword}))
    if (!hashOtp) {
        throw NotFoundException({message: "Expired otp"})
    }
    if(!await compareHash({ plaintext: otp, cipherText: hashOtp })){
        throw ConflictException({message: "Invalid otp"})
    }

}

export const resetForgetPasswordOtp = async (inputs) => {
    const {email, otp, password} = inputs;

    await verifyForgetPasswordOtp({email, otp})
    const user = await findOneAndUpdate({
        model: UserModel,
        filter: {
            email,
            confirmEmail: { $exists: true },
            provider: ProviderEnum.System
        },
        update: {
            password: await generatHash({ plaintext: password }),
            changeCredentialsTime: new Date()
        }
    })
    if (!user.matchedCount ){
        throw NotFoundException({ message: "account not exist "})
    }

    const tokenKeys = await keys(baseRevokeTokenKey(user._id))
    const otpKeys = await keys(otpkey({email, subject: EmailEnum.ForgetPassword}))

    await deleteKey()

    return;
}
//
/////////////////////////////////////////////////////////////////////////////////////////////////
/*
draft 
يطلب otp للباسورد اللي هوا نسيه
عايز otp عشان نسي الباسورد

export const requestForgetPasswordOtp = async (inputs) => {

    const { email } = inputs;

    const account = await findOne({
        user: UserModel,
        filter: {
            email,
            confirmEmail: {$exists: true},
            provider: ProviderEnum.System
        }
    })
    if(!account){
        throw NotFoundException({
            message: "Fail to find matching account"
        })
    }
    
    await sendEmailOtp({
        email,
        subject: EmailEnum.ForgetPassword,
        title: "reset Code"
    })    
}

export const requestForgetPasswordOtp = async (inputs) =>{

    const { email } = inputs;

    const account = await findOne({
        user: UserModel,
        filter:{
        email,
        confirmEmail: {$exists: true},
        provider: ProviderEnum.System
        }
    })

    if(!account){
        throw NotFoundException(message: "Can't find Email")
    }

    await sendEmailOtp({
        email,
        subject: EmailEnum.ForgetPassword,
        title: "reset Code"
    })

}


export const verifyForgetPasswordOtp = async(inputs) => {
    const {email, otp} = inputs;

    const hashOtp = await get(
        otpKey({email, subject: EmailEnum.ForgetPassword})
    )
    
    if(!hashOtp) {
        throw NotFoundException({message: "Expired OTP"})
    }
    
    if(!await compareHash({ plaintext: otp, ciphertext: hashOtp })){
        throw ConflictException({message: "Invalid Otp"})
    }
}

--------------------------------------------------------------------------------------------------

export const verifyForgetPasswordOtp = async(inputs) => {

    const {email, otp} = inputs;
    
    const hashOtp = await get(
        otpkey({email, subject: EmailEnum.ForgetPassword})
    )

    if(!hashOtp) {
        throw NotFoundException({message: "Expired otp"})
    }

    if(!await compareHash({plaintext: otp, ciphertext: hashOtp})) {
        throw ConflictException({ message: InvalidOTP })
    }
}

-------------------------------------------------------------------------------------------------

export const resetForgetPasswordOtp = async (inputs) => {

    const {email, otp, password} = inputs;
    
    await verifyForgetPasswordOtp({email, otp})
    const user = await findOneAndUpdate({
        model: UserModel,
        filter: {
            email,
            confirmEmail: { $exists: true },
            provider: ProviderEnum.System
        },
        update: {
            password: await generatHash({ plaintext: password }),
            changeCredentialsTime: new Date()
        }
    })
        if (!user.matchCount){
                throw NotFoundException({ message: "account not exist" })
        }

}








*/
// }


