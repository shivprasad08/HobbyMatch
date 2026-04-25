import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Activity from './models/Activity.js';
import User from './models/User.js';

dotenv.config();

const activities = [
	// Sports
	{
		title: 'Weekend Football 5v5',
		category: 'Sports',
		location: 'Baner, Pune',
		date: 'Saturday 21 Mar',
		time: '7AM',
		image: 'https://images.unsplash.com/photo-1518605368461-1ee125230c5e?w=400&q=80',
		description: 'Friendly 5v5 football match on turf. All skill levels welcome, just bring your boots and energy.',
		capacity: 14
	},
	{
		title: 'Tennis Doubles Match',
		category: 'Sports',
		location: 'Deccan Gymkhana, Pune',
		date: 'Sunday 22 Mar',
		time: '8AM',
		image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=400&q=80',
		description: 'Looking for intermediate players to join a casual doubles match this Sunday.',
		capacity: 4
	},
	{
		title: 'Evening Badminton',
		category: 'Sports',
		location: 'Wakad, Pune',
		date: 'Friday 20 Mar',
		time: '6PM',
		image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=400&q=80',
		description: 'Booked an indoor badminton court for 2 hours. Need a few more players to join.',
		capacity: 8
	},
	{
		title: 'Group Swimming Session',
		category: 'Sports',
		location: 'Kothrud, Pune',
		date: 'Saturday 21 Mar',
		time: '9AM',
		image: 'https://images.unsplash.com/photo-1519315901367-f34f8a5b28d0?w=400&q=80',
		description: 'Morning swimming session at the Olympic size pool. Good for cardio and cooling off.',
		capacity: 15
	},
	{
		title: 'Morning Yoga in the Park',
		category: 'Sports',
		location: 'Osho Teerth Park, Pune',
		date: 'Sunday 22 Mar',
		time: '6AM',
		image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80',
		description: 'Start your day with a refreshing outdoor yoga session. Bring your own mat!',
		capacity: 25
	},

	// Art
	{
		title: 'Pottery Workshop',
		category: 'Art',
		location: 'Kalyani Nagar, Pune',
		date: 'Saturday 21 Mar',
		time: '4PM',
		image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=400&q=80',
		description: 'Learn the basics of pottery and create your own ceramic bowl. Materials provided.',
		capacity: 15
	},
	{
		title: 'Watercolor Painting Class',
		category: 'Art',
		location: 'Camp, Pune',
		date: 'Sunday 22 Mar',
		time: '10AM',
		image: 'https://images.unsplash.com/photo-1460661419907-4a21d36c2756?w=400&q=80',
		description: 'Learn watercolor techniques from a professional artist. All materials included.',
		capacity: 12
	},
	{
		title: 'Sketching in the Garden',
		category: 'Art',
		location: 'Empress Garden, Pune',
		date: 'Saturday 28 Mar',
		time: '8AM',
		image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80',
		description: 'Bring your sketchbook and pencils for a peaceful morning of outdoor sketching.',
		capacity: 20
	},
	{
		title: 'Mandala Art Workshop',
		category: 'Art',
		location: 'Viman Nagar, Pune',
		date: 'Friday 20 Mar',
		time: '5PM',
		image: 'https://images.unsplash.com/photo-1582201942988-13e60e4556ee?w=400&q=80',
		description: 'Create beautiful mandala patterns. Relaxing, meditative, and fun for all skill levels.',
		capacity: 15
	},
	{
		title: 'Calligraphy Basics',
		category: 'Art',
		location: 'Aundh, Pune',
		date: 'Sunday 29 Mar',
		time: '3PM',
		image: 'https://images.unsplash.com/photo-1455390582262-044cdead2708?w=400&q=80',
		description: 'Learn the art of beautiful handwriting with brush pens. Beginners welcome.',
		capacity: 10
	},

	// Music
	{
		title: 'Open Mic Night',
		category: 'Music',
		location: 'Koregaon Park, Pune',
		date: 'Friday 20 Mar',
		time: '8PM',
		image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?w=400&q=80',
		description: 'Sing, perform spoken word, or play your instrument. A friendly crowd guaranteed.',
		capacity: 50
	},
	{
		title: 'Guitar Jam Session',
		category: 'Music',
		location: 'FC Road, Pune',
		date: 'Saturday 21 Mar',
		time: '6PM',
		image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&q=80',
		description: 'Bring your guitar and jam with fellow musicians. All genres welcome.',
		capacity: 15
	},
	{
		title: 'Bollywood Karaoke Night',
		category: 'Music',
		location: 'Baner, Pune',
		date: 'Saturday 28 Mar',
		time: '7PM',
		image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80',
		description: 'Sing your favorite Bollywood songs at this fun karaoke night. No judgement zone!',
		capacity: 30
	},
	{
		title: 'Tabla Workshop',
		category: 'Music',
		location: 'Shivajinagar, Pune',
		date: 'Sunday 22 Mar',
		time: '11AM',
		image: 'https://images.unsplash.com/photo-1459305272254-33a7d593a851?w=400&q=80',
		description: 'Introduction to Indian classical percussion. Instruments provided for the session.',
		capacity: 8
	},
	{
		title: 'DJ Mixing 101',
		category: 'Music',
		location: 'Hinjewadi, Pune',
		date: 'Friday 27 Mar',
		time: '7PM',
		image: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=400&q=80',
		description: 'Learn the basics of DJ mixing with professional equipment. Hands-on session.',
		capacity: 10
	},

	// Food
	{
		title: 'Local Food Tasting Walk',
		category: 'Food',
		location: 'Shivajinagar, Pune',
		date: 'Sunday 22 Mar',
		time: '1PM',
		image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80',
		description: 'A curated food walk covering the oldest and most iconic eateries in the city.',
		capacity: 15
	},
	{
		title: 'Baking Masterclass',
		category: 'Food',
		location: 'Aundh, Pune',
		date: 'Sunday 29 Mar',
		time: '11AM',
		image: 'https://images.unsplash.com/photo-1556910110-a5a63dfd393c?w=400&q=80',
		description: 'Learn how to bake the perfect sourdough bread from scratch with our expert baker.',
		capacity: 10
	},
	{
		title: 'Sushi Making Workshop',
		category: 'Food',
		location: 'Kalyani Nagar, Pune',
		date: 'Saturday 21 Mar',
		time: '12PM',
		image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&q=80',
		description: 'Roll your own sushi with fresh ingredients. Chef-guided, eat what you make!',
		capacity: 12
	},
	{
		title: 'Coffee Brewing Experience',
		category: 'Food',
		location: 'Kothrud, Pune',
		date: 'Saturday 28 Mar',
		time: '10AM',
		image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80',
		description: 'Learn pour-over, French press, and AeroPress techniques from a certified barista.',
		capacity: 8
	},
	{
		title: 'Indian Street Food Cook-off',
		category: 'Food',
		location: 'Wakad, Pune',
		date: 'Friday 20 Mar',
		time: '5PM',
		image: 'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=400&q=80',
		description: 'Compete to make the best pani puri, vada pav, or chaat. Fun, tasty, and social!',
		capacity: 20
	},

	// Education
	{
		title: 'Tech Startup Meetup',
		category: 'Education',
		location: 'Hinjewadi, Pune',
		date: 'Wednesday 18 Mar',
		time: '6PM',
		image: 'https://images.unsplash.com/photo-1515169067868-5387ec356754?w=400&q=80',
		description: 'Network with local founders, developers, and investors. Includes pitch sessions.',
		capacity: 40
	},
	{
		title: 'Book Club Discussion',
		category: 'Education',
		location: 'Aundh, Pune',
		date: 'Saturday 21 Mar',
		time: '4PM',
		image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&q=80',
		description: 'This month we discuss "Dune" by Frank Herbert. Join for lively conversation over coffee.',
		capacity: 12
	},
	{
		title: 'Language Exchange Meetup',
		category: 'Education',
		location: 'Koregaon Park, Pune',
		date: 'Wednesday 25 Mar',
		time: '6PM',
		image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=400&q=80',
		description: 'Practice French, Spanish, or German with native speakers in a casual setting.',
		capacity: 30
	},
	{
		title: 'Public Speaking Workshop',
		category: 'Education',
		location: 'Deccan, Pune',
		date: 'Sunday 22 Mar',
		time: '10AM',
		image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400&q=80',
		description: 'Overcome stage fright and polish your presentation skills in a supportive environment.',
		capacity: 20
	},
	{
		title: 'Financial Literacy Session',
		category: 'Education',
		location: 'Viman Nagar, Pune',
		date: 'Saturday 28 Mar',
		time: '3PM',
		image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80',
		description: 'Learn basics of investing, mutual funds, and personal finance management.',
		capacity: 25
	},

	// Travel
	{
		title: 'Sinhagad Fort Trek',
		category: 'Travel',
		location: 'Sinhagad, Pune',
		date: 'Sunday 22 Mar',
		time: '5AM',
		image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=400&q=80',
		description: 'Early morning trek to the historic Sinhagad Fort. Breakfast at the top included!',
		capacity: 30
	},
	{
		title: 'Lonavala Day Trip',
		category: 'Travel',
		location: 'Lonavala, Pune',
		date: 'Saturday 21 Mar',
		time: '6AM',
		image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=400&q=80',
		description: 'A full-day trip covering Tiger Point, Bushy Dam, and local chikki shops.',
		capacity: 20
	},
	{
		title: 'Camping at Pawna Lake',
		category: 'Travel',
		location: 'Pawna Lake, Pune',
		date: 'Saturday 28 Mar',
		time: '4PM',
		image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400&q=80',
		description: 'Overnight lakeside camping with bonfire, BBQ, music, and stargazing.',
		capacity: 25
	},
	{
		title: 'Rajmachi Fireflies Trek',
		category: 'Travel',
		location: 'Rajmachi, Pune',
		date: 'Friday 20 Mar',
		time: '3PM',
		image: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=400&q=80',
		description: 'Night trek through forests lit up by thousands of fireflies. A magical experience.',
		capacity: 15
	},
	{
		title: 'Heritage Cycle Tour',
		category: 'Travel',
		location: 'Old City, Pune',
		date: 'Sunday 29 Mar',
		time: '6AM',
		image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&q=80',
		description: 'Cycle through Pune\'s historic lanes visiting temples, wadas, and hidden gems.',
		capacity: 15
	},

	// Photography
	{
		title: 'Photography Walk',
		category: 'Photography',
		location: 'Camp, Pune',
		date: 'Sunday 22 Mar',
		time: '6AM',
		image: 'https://images.unsplash.com/photo-1516961642265-531546e84af2?w=400&q=80',
		description: 'Explore the heritage streets of Pune Camp early morning. DSLR or smartphone welcome.',
		capacity: 20
	},
	{
		title: 'Golden Hour Portrait Shoot',
		category: 'Photography',
		location: 'Lavale, Pune',
		date: 'Saturday 21 Mar',
		time: '5PM',
		image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=400&q=80',
		description: 'Practice portrait photography during golden hour with volunteer models.',
		capacity: 10
	},
	{
		title: 'Bird Photography Outing',
		category: 'Photography',
		location: 'Pashan Lake, Pune',
		date: 'Sunday 29 Mar',
		time: '6AM',
		image: 'https://images.unsplash.com/photo-1470114716159-e389f8712fda?w=400&q=80',
		description: 'Capture migratory and local birds at one of Pune\'s best birding spots.',
		capacity: 12
	},
	{
		title: 'Night Photography Workshop',
		category: 'Photography',
		location: 'Shaniwar Wada, Pune',
		date: 'Friday 27 Mar',
		time: '8PM',
		image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&q=80',
		description: 'Learn long exposure, light trails, and night cityscape techniques.',
		capacity: 15
	},
	{
		title: 'Mobile Photography Masterclass',
		category: 'Photography',
		location: 'Aga Khan Palace, Pune',
		date: 'Saturday 28 Mar',
		time: '9AM',
		image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&q=80',
		description: 'No DSLR needed! Learn composition, lighting, and editing on your phone.',
		capacity: 25
	},

	// Meetups
	{
		title: 'Board Game Night',
		category: 'Meetups',
		location: 'Viman Nagar, Pune',
		date: 'Thursday 19 Mar',
		time: '7PM',
		image: 'https://images.unsplash.com/photo-1611891487122-207579d67d98?w=400&q=80',
		description: 'Settlers of Catan, Ticket to Ride, and many more strategy board games.',
		capacity: 12
	},
	{
		title: 'Stand-up Comedy Night',
		category: 'Meetups',
		location: 'Koregaon Park, Pune',
		date: 'Friday 20 Mar',
		time: '8PM',
		image: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?w=400&q=80',
		description: 'Watch local comedians perform or try your own material at the open mic.',
		capacity: 40
	},
	{
		title: 'Poetry Slam Evening',
		category: 'Meetups',
		location: 'FC Road, Pune',
		date: 'Saturday 28 Mar',
		time: '7PM',
		image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&q=80',
		description: 'Share your original poetry or listen to talented local artists in a cafe setting.',
		capacity: 30
	},
	{
		title: 'Entrepreneurs Mixer',
		category: 'Meetups',
		location: 'Baner, Pune',
		date: 'Wednesday 25 Mar',
		time: '6PM',
		image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&q=80',
		description: 'Casual networking for founders, freelancers, and side-project builders.',
		capacity: 35
	},
	{
		title: 'Dog Owners Social',
		category: 'Meetups',
		location: 'Bund Garden, Pune',
		date: 'Sunday 22 Mar',
		time: '7AM',
		image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&q=80',
		description: 'Bring your pup for a playdate! Treats and toys provided. All breeds welcome.',
		capacity: 20
	},
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    await Activity.deleteMany();
    await User.deleteMany();

    const createdUser = await User.create({
      name: 'Raj Sharma',
      email: 'raj@example.com',
      password: 'password123',
      city: 'Pune'
    });

    const sampleActivities = activities.map(activity => {
      return { ...activity, host: createdUser._id, peopleJoined: [] };
    });

    await Activity.insertMany(sampleActivities);

    console.log(`Data Imported! ${sampleActivities.length} activities seeded.`);
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
