/**
 * Auth controller - handles user registration and login.
 * Returns consistent { success, data } or { success: false, message } format.
 */

import User from '../models/User.js';
import bcrypt from 'bcryptjs';

/**
 * POST /auth/register - Create new user
 */
export const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email: email?.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email',
      });
    }

    const user = await User.create({
      name,
      email: email?.toLowerCase(),
      password,
      role: role || 'patient',
    });

    // Return user without password
    const userData = user.toObject();
    delete userData.password;

    res.status(201).json({
      success: true,
      data: userData,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /auth/login - Simple email + password check
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required',
      });
    }

    const user = await User.findOne({ email: email?.toLowerCase() }).select(
      '+password'
    );

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // Return user without password
    const userData = user.toObject();
    delete userData.password;

    res.json({
      success: true,
      data: userData,
    });
  } catch (error) {
    next(error);
  }
};
