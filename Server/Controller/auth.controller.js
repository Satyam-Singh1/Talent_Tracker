    import User from "../Models/user.js";
    import bcrypt from "bcryptjs";
    import { generateToken } from "../lib/jwtToken.js";
    export const signup = async (req, res) => {
      const { firstName, lastName, email, phone, company, role, password } = req.body;

      try {
        // 1. Validate required fields
        if (!firstName || !lastName || !email || !company || !role || !password) {
          return res.status(400).json({ message: "All required fields must be provided" });
        }

        // 2. Password validation
        if (password.length < 6) {
          return res.status(400).json({ message: "Password must be at least 6 characters long" });
        }

        // 3. Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
          return res.status(400).json({ message: "Email already exists" });
        }

        // 4. Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 5. Create new user
        const newUser = new User({
          firstName,
          lastName,
          email,
          phone,
          company,
          role,
          password: hashedPassword,
        });

        await newUser.save();

        // 6. Generate JWT token
        generateToken(newUser._id, res);

        // 7. Send response (don’t send password)
        res.status(201).json({
          _id: newUser._id,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          email: newUser.email,
          phone: newUser.phone,
          company: newUser.company,
          role: newUser.role,
        });
      } catch (error) {
        console.error("Error in signup controller:", error.message);
        res.status(500).json({ message: "Internal Server Error" });
      }
    };

    export const login = async (req, res) => {
      const { email, password } = req.body;

      try {
        // Find user by email, include password explicitly (since select: false in schema)
        const user = await User.findOne({ email }).select("+password");

        if (!user) {
          return res.status(400).json({ message: "Invalid credentials" });
        }

        // Compare password
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
          return res.status(400).json({ message: "Invalid credentials" });
        }

        // (Optional) generate JWT token here
        generateToken(user._id, res);

        // Send response with necessary fields
        res.status(200).json({
          _id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          phone: user.phone,
          company: user.company,
          role: user.role,
        });
      } catch (error) {
        console.error("Error in login controller:", error.message);
        res.status(500).json({ message: "Internal Server Error" });
      }
    };
    export const logout = (req, res) => {
  try {
    res.cookie("jwt", "", { maxAge: 0 });
    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.log("Error in logout controller", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

    export const checkAuth = (req, res) => {
      try {
        res.status(200).json(req.user);
      } catch (error) {
        console.log("Error in checkAuth controller", error.message);
        res.status(500).json({ message: "Internal Server Error" });
      }
    };