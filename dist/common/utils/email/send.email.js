import nodemailer from "nodemailer";
import { APPLICATION_NAME, EMAIL_APP, EMAIL_APP_PASSWORD } from "../../../config/config.service.js";
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: EMAIL_APP,
        pass: EMAIL_APP_PASSWORD,
    }
});
// const info = await transporter.sendMail({
//   from: `"${APPLICATION_NAME}" <${EMAIL_APP}>`,
//   to: "mymhmd@gmail.com",
//   subject: "Welcome",
//   html: "<h1>Hello Mai</h1>"
// })
export const sendEmail = async (to) => {
    await transporter.sendMail({
        from: `"${APPLICATION_NAME}" <${EMAIL_APP}>`,
        to,
        subject: "Welcome",
        html: "<h1>Hello Mai</h1>"
    });
    console.log("Email Sent");
};
//# sourceMappingURL=send.email.js.map