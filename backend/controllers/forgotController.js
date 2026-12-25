const User = require("../config/schema");
const ResetPassword = require("../config/PasswordReset");

const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const sendEmail = require("../utils/sendEmail");


exports.forgotPassword = async (req, res) => {

    try {

        const { email } = req.body;

        if (!email || typeof email !== "string") {
            return res.status(400).json({
                message: "Please enter email"
            });
        }

        // 1. Find user in users collection

        const user = await User.findOne({
            email: email
        });

        // 2. Check email exists

        if (!user) {
            return res.status(404).json({
                message: "Email does not exist"
            });
        }

        // 3. Get user details

        const userId = user._id;
        const name = user.name;
        const userEmail = user.email;

        // 4. Generate 6 digit OTP

        const otp = crypto
            .randomInt(100000, 1000000)
            .toString();

        // 5. Hash OTP

        const otpHash = await bcrypt.hash(otp, 10);

        // 6. Remove previous reset request

        await ResetPassword.deleteMany({
            userId: userId
        });

        // 7. Store details in resetpassword collection

        await ResetPassword.create({

            userId: userId,
            name: name,
            email: userEmail,
            otpHash: otpHash,

            expiresAt: new Date(
                Date.now() + 5 * 60 * 1000
            )

        });

        // 8. Send OTP to registered email

        try {

            await sendEmail(userEmail, otp, name);

        } catch (emailError) {

            await ResetPassword.deleteMany({
                userId: userId
            });

            throw emailError;

        }

        res.status(200).json({
            message: "OTP sent successfully to your email"
        });

    } catch (error) {

        console.log("Forgot Password Error:", error);

        res.status(500).json({
            message: "Failed to send OTP"
        });

    }

};