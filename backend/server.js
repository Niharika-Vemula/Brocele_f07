const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/brocele';
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => console.log('MongoDB connection error:', err));

// User Schema
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Wardrobe Schema
const wardrobeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  category: String,
  items: Array,
  createdAt: { type: Date, default: Date.now }
});

const Wardrobe = mongoose.model('Wardrobe', wardrobeSchema);

// Style Preferences Schema
const stylePreferenceSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  colors: Array,
  materials: Array,
  bodyType: String,
  preferences: Object,
  createdAt: { type: Date, default: Date.now }
});

const StylePreference = mongoose.model('StylePreference', stylePreferenceSchema);

// Outfit Suggestions Data
const outfitSuggestions = {
  hourglass: [
    { name: 'Wrap Dress', image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Perfect for hourglass figures' },
    { name: 'Fitted Blazer', image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Accentuates your waist' },
    { name: 'High-waist Jeans', image: 'https://images.pexels.com/photos/1082529/pexels-photo-1082529.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Highlights curves beautifully' },
    { name: 'Pencil Skirt', image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Classic and elegant' },
    { name: 'Bodycon Dress', image: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Shows off your silhouette' },
    { name: 'Belted Coat', image: 'https://images.pexels.com/photos/1631181/pexels-photo-1631181.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Sophisticated style' }
  ],
  pear: [
    { name: 'A-line Dress', image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Balances proportions' },
    { name: 'Boat Neck Top', image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Widens shoulders' },
    { name: 'Dark Bottom Jeans', image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Slims lower body' },
    { name: 'Structured Jacket', image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Adds volume on top' },
    { name: 'Flared Pants', image: 'https://images.pexels.com/photos/1300550/pexels-photo-1300550.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Creates balance' },
    { name: 'Embellished Top', image: 'https://images.pexels.com/photos/1192601/pexels-photo-1192601.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Draws eyes upward' }
  ],
  apple: [
    { name: 'Empire Waist Dress', image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Flattering cut' },
    { name: 'V-neck Blouse', image: 'https://images.pexels.com/photos/1192601/pexels-photo-1192601.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Elongates torso' },
    { name: 'Straight Leg Pants', image: 'https://images.pexels.com/photos/1300550/pexels-photo-1300550.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Streamlined look' },
    { name: 'Long Cardigan', image: 'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Creates vertical lines' },
    { name: 'Tunic Top', image: 'https://images.pexels.com/photos/1192601/pexels-photo-1192601.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Comfortable and stylish' },
    { name: 'Maxi Dress', image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Flows beautifully' }
  ],
  rectangle: [
    { name: 'Peplum Top', image: 'https://images.pexels.com/photos/1192601/pexels-photo-1192601.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Creates curves' },
    { name: 'Ruffled Dress', image: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Adds dimension' },
    { name: 'Skinny Jeans', image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Shows off legs' },
    { name: 'Layered Outfit', image: 'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Adds visual interest' },
    { name: 'Crop Top', image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Modern and trendy' },
    { name: 'Fit-and-Flare Dress', image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Feminine silhouette' }
  ],
  athletic: [
    { name: 'Flowy Dress', image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Softens silhouette' },
    { name: 'Off-shoulder Top', image: 'https://images.pexels.com/photos/1192601/pexels-photo-1192601.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Feminine touch' },
    { name: 'Bootcut Jeans', image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Balances proportions' },
    { name: 'Printed Dress', image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Adds visual interest' },
    { name: 'Gathered Skirt', image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Creates curves' },
    { name: 'Soft Cardigan', image: 'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=400', description: 'Adds softness' }
  ]
};

// Wardrobe Categories Data
const wardrobeData = {
  traditional: [
    { name: 'Silk Saree', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfnGAhi6WThojwbElZQEoeaY6BQLtc7UfDNg&s', category: 'traditional' },
    { name: 'Lehenga Choli', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8e9mx0GbziuRrFQHZflzPAI7vp9bXRNQWDQ&s', category: 'traditional' },
    { name: 'Anarkali Suit', image: 'https://m.media-amazon.com/images/I/71+uD7UoaIL._AC_UY1100_.jpg', category: 'traditional' },
    { name: 'Salwar Kameez', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI_7GsAnoZ-xiU_CWsT3yFbtAVmeq08f7jhw&s', category: 'traditional' },
    { name: 'Palazzo Suit', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrK9NJXSSSvLVDIgW1NGTfpo4cnKNVL7BHrw&s', category: 'traditional' },
    { name: 'Sharara Set', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl9GfSQm4hI01wbcb78S7wCW9_79AasG20PQ&s', category: 'traditional' }
  ],
  western: [
    { name: 'Cocktail Dress', image: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'western' },
    { name: 'Blazer Set', image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'western' },
    { name: 'Denim Jacket', image: 'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'western' },
    { name: 'Summer Dress', image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'western' },
    { name: 'Trench Coat', image: 'https://images.pexels.com/photos/1631181/pexels-photo-1631181.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'western' },
    { name: 'Jumpsuit', image: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'western' }
  ],
  formal: [
    { name: 'Business Suit', image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'formal' },
    { name: 'Pencil Skirt', image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'formal' },
    { name: 'Formal Shirt', image: 'https://images.pexels.com/photos/1192601/pexels-photo-1192601.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'formal' },
    { name: 'Evening Gown', image: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'formal' },
    { name: 'Tailored Pants', image: 'https://images.pexels.com/photos/1300550/pexels-photo-1300550.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'formal' },
    { name: 'Formal Blazer', image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'formal' }
  ],
  casual: [
    { name: 'T-shirt & Jeans', image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'casual' },
    { name: 'Casual Dress', image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'casual' },
    { name: 'Shorts Set', image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'casual' },
    { name: 'Cardigan', image: 'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'casual' },
    { name: 'Hoodie', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7A-qJ08kvD5j6OMBZxSg6gfAFsyjdxoirkA&s', category: 'casual' },
    { name: 'Sneakers Look', image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'casual' }
  ],
  party: [
    { name: 'Sequin Dress', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRg6aDLMt48PhxpyROwItBAboXbNBaLJtbeCQ&s', category: 'party' },
    { name: 'Cocktail Attire', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3XvEyc-qAHsfzlTVNHVSst1vmRrFHqIJ2Fw&s', category: 'party' },
    { name: 'Metallic Dress', image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'party' },
    { name: 'Party Jumpsuit', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ4-xIS_bi52nhu-t7WvfHooIIAG-mtfhJ7A&s', category: 'party' },
    { name: 'Glitter Top', image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'party' },
    { name: 'Mini Dress', image: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'party' }
  ],
  sports: [
    { name: 'Yoga Set', image: 'https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'sports' },
    { name: 'Running Gear', image: 'https://images.pexels.com/photos/2803158/pexels-photo-2803158.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'sports' },
    { name: 'Sports Bra', image: 'https://images.pexels.com/photos/4662438/pexels-photo-4662438.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'sports' },
    { name: 'Gym Suit', image: 'https://images.pexels.com/photos/6456304/pexels-photo-6456304.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'sports' },
    { name: 'Track Shorts', image: 'https://images.pexels.com/photos/7031591/pexels-photo-7031591.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'sports' },
    { name: 'Athletic Wear', image: 'https://images.pexels.com/photos/3775593/pexels-photo-3775593.jpeg?auto=compress&cs=tinysrgb&w=400', category: 'sports' }
  ]
};

// Mood-based suggestions
const moodSuggestions = {
  happy: [
    { name: 'Bright Yellow Dress', image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=400', mood: 'happy' },
    { name: 'Colorful Outfit', image: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=400', mood: 'happy' },
    { name: 'Floral Dress', image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=400', mood: 'happy' },
    { name: 'Vibrant Top', image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400', mood: 'happy' }
  ],
  confident: [
    { name: 'Power Suit', image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400', mood: 'confident' },
    { name: 'Bold Red Dress', image: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=400', mood: 'confident' },
    { name: 'Statement Blazer', image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400', mood: 'confident' },
    { name: 'Leather Jacket', image: 'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=400', mood: 'confident' }
  ],
  relaxed: [
    { name: 'Comfortable Loungewear', image: 'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=400', mood: 'relaxed' },
    { name: 'Soft Sweater', image: 'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=400', mood: 'relaxed' },
    { name: 'Casual Jeans', image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=400', mood: 'relaxed' },
    { name: 'Cozy Dress', image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=400', mood: 'relaxed' }
  ],
  romantic: [
    { name: 'Lace Dress', image: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=400', mood: 'romantic' },
    { name: 'Pink Outfit', image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=400', mood: 'romantic' },
    { name: 'Flowy Skirt', image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400', mood: 'romantic' },
    { name: 'Elegant Blouse', image: 'https://images.pexels.com/photos/1192601/pexels-photo-1192601.jpeg?auto=compress&cs=tinysrgb&w=400', mood: 'romantic' }
  ],
  professional: [
    { name: 'Business Suit', image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=400', mood: 'professional' },
    { name: 'Formal Dress', image: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=400', mood: 'professional' },
    { name: 'Tailored Pants', image: 'https://images.pexels.com/photos/1300550/pexels-photo-1300550.jpeg?auto=compress&cs=tinysrgb&w=400', mood: 'professional' },
    { name: 'Classic Shirt', image: 'https://images.pexels.com/photos/1192601/pexels-photo-1192601.jpeg?auto=compress&cs=tinysrgb&w=400', mood: 'professional' }
  ]
};

// Tailors data based on materials
const tailorsData = {
  Cotton: [
    { name: 'Cotton Crafters Studio', location: 'Downtown', rating: 4.9, specialties: ['Cotton Wear', 'Summer Dresses', 'Casual Attire'], contact: '+91-98765-43210' },
    { name: 'Natural Threads', location: 'City Center', rating: 4.7, specialties: ['Organic Cotton', 'Eco-friendly Fashion', 'Sustainable Wear'], contact: '+91-98765-43211' },
  ],
  Silk: [
    { name: 'Silk Elegance Boutique', location: 'Fashion District', rating: 4.9, specialties: ['Silk Sarees', 'Designer Silk Wear', 'Bridal Silk'], contact: '+91-98765-43212' },
    { name: 'Royal Silk Tailors', location: 'Heritage Lane', rating: 4.8, specialties: ['Traditional Silk', 'Silk Lehenga', 'Custom Silk Design'], contact: '+91-98765-43213' },
  ],
  Linen: [
    { name: 'Linen Luxe', location: 'Beach Road', rating: 4.6, specialties: ['Linen Suits', 'Summer Wear', 'Breathable Fashion'], contact: '+91-98765-43214' },
    { name: 'Cool Threads Studio', location: 'Coastal Avenue', rating: 4.7, specialties: ['Linen Dresses', 'Resort Wear', 'Casual Linen'], contact: '+91-98765-43215' },
  ],
  Wool: [
    { name: 'Wool Warmers', location: 'Highland Street', rating: 4.8, specialties: ['Wool Coats', 'Winter Wear', 'Wool Suits'], contact: '+91-98765-43216' },
    { name: 'Cozy Couture', location: 'Mountain View', rating: 4.7, specialties: ['Wool Sweaters', 'Cold Weather Fashion', 'Wool Blends'], contact: '+91-98765-43217' },
  ],
  Polyester: [
    { name: 'Modern Mix Tailors', location: 'Tech Park', rating: 4.5, specialties: ['Sports Wear', 'Quick-Dry Fashion', 'Casual Polyester'], contact: '+91-98765-43218' },
    { name: 'Fusion Fashion House', location: 'Mall Avenue', rating: 4.6, specialties: ['Blend Fabrics', 'Affordable Fashion', 'Daily Wear'], contact: '+91-98765-43219' },
  ],
  Chiffon: [
    { name: 'Chiffon Dreams', location: 'Designer Lane', rating: 4.9, specialties: ['Chiffon Sarees', 'Party Wear', 'Elegant Draping'], contact: '+91-98765-43220' },
    { name: 'Ethereal Fabrics', location: 'Fashion Hub', rating: 4.8, specialties: ['Chiffon Dresses', 'Flowy Gowns', 'Evening Wear'], contact: '+91-98765-43221' },
  ],
  Velvet: [
    { name: 'Velvet Touch Studio', location: 'Luxury District', rating: 4.9, specialties: ['Velvet Gowns', 'Winter Parties', 'Rich Textures'], contact: '+91-98765-43222' },
    { name: 'Regal Velvet Couture', location: 'Palace Road', rating: 4.8, specialties: ['Velvet Suits', 'Formal Velvet', 'Luxury Fashion'], contact: '+91-98765-43223' },
  ],
  Denim: [
    { name: 'Denim Dynamics', location: 'Street Fashion Ave', rating: 4.7, specialties: ['Custom Denim', 'Jeans Alteration', 'Denim Jackets'], contact: '+91-98765-43224' },
    { name: 'Blue Thread Studio', location: 'Casual Corner', rating: 4.6, specialties: ['Denim Wear', 'Street Style', 'Urban Fashion'], contact: '+91-98765-43225' },
  ]
};

// Routes

// User Registration
app.post('/api/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = new User({ email, password, name });
    await user.save();
    
    res.status(201).json({ message: 'User registered successfully', userId: user._id });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// User Login
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email, password });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    res.json({ message: 'Login successful', userId: user._id, name: user.name });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get outfit suggestions based on body type
app.post('/api/outfit-suggestions', async (req, res) => {
  try {
    const { bodyType } = req.body;
    const suggestions = outfitSuggestions[bodyType.toLowerCase()] || outfitSuggestions.hourglass;
    res.json({ suggestions });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Save style preferences
app.post('/api/style-preferences', async (req, res) => {
  try {
    const { userId, colors, materials, bodyType, preferences } = req.body;
    
    let stylePreference = await StylePreference.findOne({ userId });
    
    if (stylePreference) {
      stylePreference.colors = colors;
      stylePreference.materials = materials;
      stylePreference.bodyType = bodyType;
      stylePreference.preferences = preferences;
      await stylePreference.save();
    } else {
      stylePreference = new StylePreference({ userId, colors, materials, bodyType, preferences });
      await stylePreference.save();
    }
    
    res.json({ message: 'Style preferences saved', stylePreference });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get tailors by materials
app.post('/api/tailors', async (req, res) => {
  try {
    const { materials } = req.body;
    let allTailors = [];
    
    if (materials && materials.length > 0) {
      materials.forEach(material => {
        if (tailorsData[material]) {
          allTailors = [...allTailors, ...tailorsData[material]];
        }
      });
    } else {
      // If no materials selected, show all tailors
      Object.values(tailorsData).forEach(tailorArray => {
        allTailors = [...allTailors, ...tailorArray];
      });
    }
    
    res.json({ tailors: allTailors });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get wardrobe by category
app.get('/api/wardrobe/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const items = wardrobeData[category] || [];
    res.json({ items });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all wardrobe categories
app.get('/api/wardrobe', async (req, res) => {
  try {
    res.json({ categories: Object.keys(wardrobeData), data: wardrobeData });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get suggestions by mood
app.get('/api/mood-suggestions/:mood', async (req, res) => {
  try {
    const { mood } = req.params;
    const suggestions = moodSuggestions[mood.toLowerCase()] || [];
    res.json({ suggestions });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Virtual try-on
app.post('/api/virtual-tryon', async (req, res) => {
  try {
    const { image, dressType } = req.body;
    
    const suggestions = [
      { name: 'Summer Floral Dress', image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=400', match: '95%' },
      { name: 'Elegant Evening Gown', image: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=400', match: '92%' },
      { name: 'Casual Day Dress', image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=400', match: '88%' },
      { name: 'Cocktail Dress', image: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=400', match: '85%' }
    ];
    
    res.json({ message: 'Virtual try-on processed', suggestions });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
