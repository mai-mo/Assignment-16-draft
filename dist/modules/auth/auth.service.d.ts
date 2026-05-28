type LoginInput = {
    email: string;
    password: string;
};
type SignUpInput = LoginInput & {
    username: string;
    phone: string;
};
type User = SignUpInput & {
    _id: Object;
};
export declare const signup: (inputs: SignUpInput) => Promise<User>;
export declare const login: (inputs: LoginInput) => Promise<User>;
export {};
//# sourceMappingURL=auth.service.d.ts.map