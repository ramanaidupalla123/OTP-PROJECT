
const nodemailer = require("nodemailer");

// Create Gmail SMTP transporter
const transporter = nodemailer.createTransport({

    host: "smtp.gmail.com",
    port: 587,
    secure: false,

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    },

    tls: {
        minVersion: "TLSv1.2"
    },

    connectionTimeout: 20000,
    greetingTimeout: 20000,
    socketTimeout: 30000

});


// Test SMTP connection when server starts
transporter.verify((error, success) => {

    if (error) {
        console.log("SMTP Connection Failed:", error.message);
    } else {
        console.log("SMTP Connection Successful!");
        console.log("Gmail Server Ready to Send Emails");
    }

});


// Send OTP Email
const sendEmail = async (email, otp) => {

    try {

        const info = await transporter.sendMail({

            from: `"Password Reset" <${process.env.EMAIL_USER}>`,

            to: email,

            subject: "Password Reset OTP",

            html: `
                <div style="font-family: Arial; padding: 20px;">

                    <h2>Password Reset Request</h2>

                    <p>Hello,</p>

                    <p>Your OTP for resetting your password is:</p>

                    <h1 style="color: blue; letter-spacing: 5px;">
                        ${otp}
                    </h1>

                    <p>This OTP is valid for 5 minutes.</p>

                    <p>Do not share this OTP with anyone.</p>

                    <p>If you did not request a password reset,
                    please ignore this email.</p>

                    <br>

                    <p>Thank you!</p>

                </div>
            `

        });

        console.log("OTP Email Sent Successfully:", info.messageId);

        return info;

    } catch (error) {

        console.log("OTP Email Sending Failed:", error.message);

        throw error;

    }

};


// Export sendEmail function
module.exports = sendEmail;
