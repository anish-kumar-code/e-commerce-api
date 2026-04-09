import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({

    name: { type: String, trim: true, default: "", uppercase: true },
    email: { type: String, lowercase: true, trim: true, default: "" },
    phone: { type: String, trim: true, default: "" },
    password: { type: String, trim: true, default: "" },
    avatar: { type: String, default: "" },
    isVerified: { type: Boolean, default: false },
    isBlocked: { type: Boolean, default: false },

    otp: { type: String, default: "" },
    otpExpire: { type: Date },

    resetPasswordToken: { type: String },
    resetPasswordExpire: { type: Date }

}, { timestamps: true })


const UserModel = mongoose.model("User", userSchema);
export default UserModel;