import { TokenTypeEnum } from "../common/enums/index.js";
import { decodeToken } from "../common/utils/index.js";

export const authentication = (tokenType = TokenTypeEnum.Access) => {
    return async (req, res, next) => {
        const { authorization } = req.headers;
        const [schema, credentials] = authorization.split(" ")
        console.log({ schema, credentials, authorization })
        switch (schema) {
            case "Basic":
                const [email, password] = Buffer.from(credentials, 'base64')?.toString()?.split(":") || [];
                await login({ email, password }, `${req.protocol}://${req.host}`)
                console.log(data);
                break;
            case 'Bearer':
                req.user = await decodeToken({ token: credentials, tokenType })
                break;
            default:
                BadRequestException({message: "Invalid authentication schema" })
                break;
            }
            next ()
        }}
/////////////////////////////////////////////////////////////////////////////////////
/*
    import { TokenTypeEnum } from "../common/enum/index.js"
    import { decodeToken } from "../common/utils/index.js"

    export const authentication = (tokenType = TokenTypeEnum.Access) => {
        return async (req, res, next) => {
            const { authorization } = req.headers;
            const [schema, credentials] = authorization.split(" ")
            switch (schema) {
                case "Basic":
                    const [email, password] = Buffer.from(credentials, 'base64')?.toString()?.split(":") || [];
                    await login({ email, password }, `${req.protocol}://${req.host}`)
                    console.log(data);
                    break;
                case 'Bearer':
                    req.user = await decodeToken({ token: credentials, tokenType })
                    break;
                default:
                    BadRequestException({ message: "Invalid authentication schema" })
                    break;
            }
                    next()
        }    
    }
    


*/

