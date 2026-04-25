import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, city } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({
      name,
      email,
      password: '', // Skipping password hash as requested
      city: city || 'Pune',
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        city: user.city,
        photo: user.photo,
        joinedActivities: user.joinedActivities,
        hostedActivities: user.hostedActivities,
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Auth user & get token (Token skipped, just returning user)
// @route   POST /api/auth/login
// @access  Public
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    // Skipping password check for now
    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        city: user.city,
        photo: user.photo,
        joinedActivities: user.joinedActivities,
        hostedActivities: user.hostedActivities,
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get user profile
// @route   GET /api/auth/me
// @access  Private (Using x-user-id header instead of JWT)
router.get('/me', async (req, res) => {
  try {
    const userId = req.headers['x-user-id'];
    
    if (!userId) {
      return res.status(401).json({ message: 'Not authorized, no user id provided' });
    }

    const user = await User.findById(userId).populate('joinedActivities').populate('hostedActivities');

    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        city: user.city,
        photo: user.photo,
        joinedActivities: user.joinedActivities,
        hostedActivities: user.hostedActivities,
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update user profile (name, photo, city)
// @route   PUT /api/auth/profile
// @access  Private (Using x-user-id header)
router.put('/profile', async (req, res) => {
  try {
    const userId = req.headers['x-user-id'];

    if (!userId) {
      return res.status(401).json({ message: 'Not authorized, no user id provided' });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Update allowed fields
    if (req.body.name !== undefined) user.name = req.body.name;
    if (req.body.photo !== undefined) user.photo = req.body.photo;
    if (req.body.city !== undefined) user.city = req.body.city;
    if (req.body.email !== undefined) user.email = req.body.email;

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      city: updatedUser.city,
      photo: updatedUser.photo,
      joinedActivities: updatedUser.joinedActivities,
      hostedActivities: updatedUser.hostedActivities,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
