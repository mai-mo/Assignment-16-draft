import joi from 'joi';
import { generalValidationFields } from '../../common/utils/validation.ts';
import { fileFieldValidation } from '../../common/utils/index.js';


export const updatePassword = {
    body: joi.object().keys({
            oldPassword: generalValidationFields.password.required(),
            password: generalValidationFields.password.not(joi.ref("oldPassword")).required(),
            confirmPassword: generalValidationFields.confirmPassword("password").requires(),  
    }).required()
}


