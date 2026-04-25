import express from 'express';
import Activity from '../models/Activity.js';
import User from '../models/User.js';

const router = express.Router();

// Middleware to check for user id (mocking auth)
const protect = (req, res, next) => {
  const userId = req.headers['x-user-id'];
  if (!userId) {
    return res.status(401).json({ message: 'Not authorized, no user id' });
  }
  req.user = { _id: userId };
  next();
};

// @desc    Fetch all activities
// @route   GET /api/activities
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category, city } = req.query;
    
    let query = {};
    if (category) {
      query.category = category;
    }
    if (city) {
      query.location = { $regex: city, $options: 'i' }; // simple case-insensitive match
    }

    const activities = await Activity.find(query).populate('host', 'name photo');
    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Fetch single activity
// @route   GET /api/activities/:id
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id)
      .populate('host', 'name photo')
      .populate('peopleJoined', 'name photo');

    if (activity) {
      res.json(activity);
    } else {
      res.status(404).json({ message: 'Activity not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Create an activity
// @route   POST /api/activities
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { title, category, location, date, time, image, description, capacity } = req.body;

    const activity = new Activity({
      title,
      category,
      location,
      date,
      time,
      image,
      description,
      capacity,
      host: req.user._id,
      peopleJoined: [req.user._id], // Host is automatically joined
    });

    const createdActivity = await activity.save();

    // Add to user's hostedActivities and joinedActivities
    await User.findByIdAndUpdate(req.user._id, {
      $push: { 
        hostedActivities: createdActivity._id,
        joinedActivities: createdActivity._id
      }
    });

    res.status(201).json(createdActivity);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Join an activity
// @route   PUT /api/activities/:id/join
// @access  Private
router.put('/:id/join', protect, async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({ message: 'Activity not found' });
    }

    // Check if user already joined
    if (activity.peopleJoined.includes(req.user._id)) {
      return res.status(400).json({ message: 'Already joined this activity' });
    }

    // Check capacity
    if (activity.capacity > 0 && activity.peopleJoined.length >= activity.capacity) {
        return res.status(400).json({ message: 'Activity is full' });
    }

    activity.peopleJoined.push(req.user._id);
    await activity.save();

    // Update user's joinedActivities
    await User.findByIdAndUpdate(req.user._id, {
      $push: { joinedActivities: activity._id }
    });

    res.json(activity);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Delete an activity
// @route   DELETE /api/activities/:id
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id);

    if (!activity) {
      return res.status(404).json({ message: 'Activity not found' });
    }

    // Make sure user is the host
    if (activity.host.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to delete this activity' });
    }

    await activity.remove();
    
    // Remove from all users who joined
    await User.updateMany(
      { joinedActivities: req.params.id },
      { $pull: { joinedActivities: req.params.id } }
    );
    
    // Remove from host's hostedActivities
    await User.findByIdAndUpdate(req.user._id, {
      $pull: { hostedActivities: req.params.id }
    });

    res.json({ message: 'Activity removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
