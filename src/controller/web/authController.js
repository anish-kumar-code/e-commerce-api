import UserModel from "../../models/userModel.js";
import bcrypt from "bcryptjs";


export const registerUser = async (req, res) => {
    try {

        const { name, email, phone, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Please provide email and password'
            })
        }

        let user = await UserModel.findOne({ email });

        if (user) {
            return res.status(400).json({
                success: false,
                message: 'User with this email already exists'
            })
        }

        let hashedPassword = await bcrypt.hash(password, 10)

        user = await UserModel.create({
            name, email, phone, password: hashedPassword
        })

        res.status(200).json(
            {
                sucess: true,
                message: "User Registred Successfully",
                user
            }
        )


    } catch (error) {
        console.log(error);
        res.status(500).json(
            {
                sucess: false,
                message: "Server Error",
                error
            }
        )
    }
}

export const loginUser = async (req, res) => {
    try {

        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Please provide email and password'
            })
        }

        let user = await UserModel.findOne({ email })

        if (!user) {
            return res.status(400).json({
                success: false,
                message: 'Email or Password is wrong'
            })
        }

        let userHasedPassword = user.password;

        const isMatched = await bcrypt.compare(password, userHasedPassword)

        if (!isMatched) {
            return res.status(400).json({
                success: false,
                message: 'Email or Password is wrong'
            })
        }

        res.status(200).json({
            success: true,
            message: 'User loggedin successfully',
            user
        })


    } catch (error) {
        console.log(error);
        res.status(500).json(
            {
                sucess: false,
                message: "Server Error",
                error
            }
        )
    }
}

export const profile = async (req, res) => {
    try {

        res.status(500).json(
            {
                sucess: true,
                message: "Profile Details",
                name: "Abhishek",
                age: "20",
                designation: "Software Developer"
            }
        )

    } catch (error) {
        console.log(error);
        res.status(500).json(
            {
                sucess: false,
                message: "Server Error",
                error
            }
        )
    }
}