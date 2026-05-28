import { ConflictException } from "../common/utils/index.js"

export const updatePassword = async ({oldPassword, password}, user, issuer) => {

    if(!await compareHash({plaintext: oldPassword, cipherText: user.password})){
        throw ConflictException({ message: "invalid old password" })
    }

    for (const hash of user.oldPassword || []){
        if(await compareHash({ plaintext: password, cipherText: hash })) {
            throw ConflictException({ message: "This password is already used before" })
        }
    }

    user.oldPassword.push(user.password)
    user.password = await generateHash({plaintext: password})
    user.changeCredentialsTime= new Date()
    await user.save();

    await deleteKey(await keys(baseRevokeTokenKey(user._id)))
    return await createLoginCredentials(user, issuer);

}