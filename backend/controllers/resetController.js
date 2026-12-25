const User = require("../config/schema");
const ResetPassword = require("../config/PasswordReset");

const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const sendEmail = require("../utils/sendEmail");

exports.resetPassword = async (req, res) => {

    try {

        const { resetToken, newPassword } = req.body;

        if (
            typeof resetToken !== "string" ||
            !/^[a-f0-9]{64}$/i.test(resetToken) ||
            typeof newPassword !== "string" ||
            newPassword.length < 8 ||
            newPassword.length > 128
        ) {

            return res.status(400).json({
                message: "Invalid token or password. Password must be 8-128 characters."
            });

        }

        // 1. Hash received reset token

        const resetTokenHash = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        // 2. Atomically find and consume verified reset record

        const resetData = await ResetPassword.findOneAndDelete({

            resetTokenHash: resetTokenHash,

            verified: true,

            resetTokenExpiresAt: {
                $gt: new Date()
            }

        });

        if (!resetData) {

            return res.status(400).json({
                message: "Invalid or expired reset session"
            });

        }

        // 3. Get original user ID

        const userId = resetData.userId;

        // 4. Hash new password

        const hashedPassword = await bcrypt.hash(
            newPassword,
            10
        );

        // 5. Update original users collection using userId

        const updatedUser = await User.findByIdAndUpdate(

            userId,

            {
                $set: {
                    password: hashedPassword
                }
            },

            {
                new: true
            }

        );

        if (!updatedUser) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        // 6. Return success

        res.status(200).json({

            message: "Password updated successfully. Please login."

        });

    } catch (error) {

        console.log("Reset Password Error:", error);

        res.status(500).json({
            message: "Password reset failed"
        });

    }

};