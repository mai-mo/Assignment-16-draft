
import type { NextFunction, Request, Response } from "express"
import { RoleEnum } from "../common/enums"
import { ForbiddenException } from "../common/exception"

export const isAuthorized = async ( accessRoles: RoleEnum[], user: HydratedDocument<IUser>) => {
    if(!accessRoles.includes(user.role)){
        throw GqlError(new ForbiddenException("Not authorized account"))
    } else {
        return true
    } 
}

export const authorization = (accessRoles: RoleEnum[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if(!accessRoles.includes(req.user.role)){
            throw new ForbiddenException( "Not authorized account" )
        }
        return next()
    } 
}

