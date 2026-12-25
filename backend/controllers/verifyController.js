const User = require("../config/schema");
const ResetPassword = require("../config/PasswordReset");

const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const sendEmail = require("../utils/sendEmail");

exports.verifyOTP = async (req, res) => {

    try {

        const { email, otp } = req.body;

        if (
            !email ||
            typeof email !== "string" ||
            !/^\d{6}$/.test(String(otp || ""))
        ) {
            return res.status(400).json({
                message: "Enter valid email and 6 digit OTP"
            });
        }

        // 1. Find record in resetpassword collection

        const resetData = await ResetPassword.findOne({
            email: email,
            verified: false
        });

        if (!resetData) {
            return res.status(400).json({
                message: "OTP request not found"
            });
        }

        // 2. Check OTP expiration

        if (resetData.expiresAt <= new Date()) {

            await ResetPassword.deleteOne({
                _id: resetData._id
            });

            return res.status(400).json({
                message: "OTP expired. Please request again."
            });
        }

        // 3. Check attempts

        if (resetData.attempts >= 5) {

            await ResetPassword.deleteOne({
                _id: resetData._id
            });

            return res.status(429).json({
                message: "Too many attempts. Request a new OTP."
            });
        }

        // 4. Compare entered OTP with hashed OTP

        const isMatch = await bcrypt.compare(
            String(otp),
            resetData.otpHash
        );

        if (!isMatch) {

            resetData.attempts += 1;

            await resetData.save();

            return res.status(400).json({
                message: "Invalid OTP"
            });
        }

        // 5. Generate secure reset token

        const resetToken = crypto.randomBytes(32).toString("hex");

        const resetTokenHash = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        // 6. Update resetpassword collection

        resetData.verified = true;

        resetData.resetTokenHash = resetTokenHash;

        resetData.resetTokenExpiresAt = new Date(
            Date.now() + 10 * 60 * 1000
        );

        // Prevent OTP reuse

        resetData.otpHash = "USED";

        await resetData.save();

        res.status(200).json({

            message: "OTP verified successfully",

            resetToken: resetToken

        });

    } catch (error) {

        console.log("Verify OTP Error:", error);

        res.status(500).json({
            message: "OTP verification failed"
        });

    }

};