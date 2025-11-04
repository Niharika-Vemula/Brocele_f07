import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });
  const [isLogin, setIsLogin] = useState(true);
  
  // Feature states
  const [bodyType, setBodyType] = useState('');
  const [outfitSuggestions, setOutfitSuggestions] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [tailors, setTailors] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('traditional');
  const [wardrobeItems, setWardrobeItems] = useState([]);
  const [selectedMood, setSelectedMood] = useState('happy');
  const [moodItems, setMoodItems] = useState([]);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [tryOnResults, setTryOnResults] = useState([]);
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);

  const colors = ['#FF6B9D', '#C44569', '#FFA07A', '#98D8C8', '#6A89CC', '#B8A9C9'];
  const materials = ['Cotton', 'Silk', 'Linen', 'Wool', 'Polyester', 'Chiffon', 'Velvet', 'Denim'];
  const categories = ['traditional', 'western', 'formal', 'casual', 'party', 'sports'];
  const moods = ['happy', 'confident', 'relaxed', 'romantic', 'professional'];

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      const endpoint = isLogin ? '/login' : '/register';
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      
      if (response.ok) {
        if (isLogin) {
          setUser({ id: data.userId, name: data.name });
          setCurrentPage('home');
        } else {
          alert('Registration successful! Please login.');
          setIsLogin(true);
        }
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  const handleBodyTypeSubmit = async () => {
    if (!bodyType) {
      alert('Please select a body type');
      return;
    }
    
    try {
      const response = await fetch(`${API_URL}/outfit-suggestions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bodyType })
      });
      const data = await response.json();
      setOutfitSuggestions(data.suggestions);
    } catch (error) {
      alert('Error fetching suggestions: ' + error.message);
    }
  };

  const fetchTailors = async () => {
    try {
      const response = await fetch(`${API_URL}/tailors`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ materials: selectedMaterials })
      });
      const data = await response.json();
      setTailors(data.tailors);
    } catch (error) {
      alert('Error fetching tailors: ' + error.message);
    }
  };

  const fetchWardrobeByCategory = async (category) => {
    try {
      const response = await fetch(`${API_URL}/wardrobe/${category}`);
      const data = await response.json();
      setWardrobeItems(data.items);
    } catch (error) {
      alert('Error fetching wardrobe: ' + error.message);
    }
  };

  const fetchMoodSuggestions = async (mood) => {
    try {
      const response = await fetch(`${API_URL}/mood-suggestions/${mood}`);
      const data = await response.json();
      setMoodItems(data.suggestions);
    } catch (error) {
      alert('Error fetching mood suggestions: ' + error.message);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result);
        processVirtualTryOn(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (error) {
      alert('Error accessing camera: ' + error.message);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;
      context.drawImage(videoRef.current, 0, 0);
      const imageData = canvasRef.current.toDataURL('image/png');
      setUploadedImage(imageData);
      processVirtualTryOn(imageData);
      stopCamera();
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const processVirtualTryOn = async (image) => {
    try {
      const response = await fetch(`${API_URL}/virtual-tryon`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image, dressType: 'general' })
      });
      const data = await response.json();
      setTryOnResults(data.suggestions);
    } catch (error) {
      alert('Error processing virtual try-on: ' + error.message);
    }
  };

  useEffect(() => {
    if (selectedCategory) {
      fetchWardrobeByCategory(selectedCategory);
    }
  }, [selectedCategory]);

  useEffect(() => {
    if (selectedMood) {
      fetchMoodSuggestions(selectedMood);
    }
  }, [selectedMood]);

  useEffect(() => {
    if (selectedMaterials.length > 0) {
      fetchTailors();
    }
  }, [selectedMaterials]);

  const renderLogin = () => (
    <div className="login-container">
      <div className="login-box">
        <h1 className="brand-title">BROCELE</h1>
        <p className="brand-subtitle">AI Stylist Boutique</p>
        
        <div className="auth-tabs">
          <button 
            className={`tab-btn ${isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button 
            className={`tab-btn ${!isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(false)}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleAuth} className="auth-form">
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required={!isLogin}
              className="input-field"
            />
          )}
          <input
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
            className="input-field"
          />
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
            className="input-field"
          />
          <button type="submit" className="submit-btn">
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );

  const renderHome = () => (
    <div className="home-container">
      <div className="hero-section">
        <h1 className="hero-title">Welcome to BROCELE</h1>
        <p className="hero-subtitle">Your Personal AI Fashion Assistant</p>
        <div className="features-grid">
          <div className="feature-card" onClick={() => setCurrentPage('outfit-suggestions')}>
            <div className="feature-icon">👗</div>
            <h3>AI Outfit Suggestions</h3>
            <p>Get personalized outfit recommendations based on your body type</p>
          </div>
          <div className="feature-card" onClick={() => setCurrentPage('style-analysis')}>
            <div className="feature-icon">🎨</div>
            <h3>Style Analysis</h3>
            <p>Discover your personal style with AI-powered analysis</p>
          </div>
          <div className="feature-card" onClick={() => setCurrentPage('wardrobe')}>
            <div className="feature-icon">🛍</div>
            <h3>Wardrobe Management</h3>
            <p>Organize and explore your virtual wardrobe</p>
          </div>
          <div className="feature-card" onClick={() => setCurrentPage('virtual-tryon')}>
            <div className="feature-icon">📸</div>
            <h3>Virtual Try-On</h3>
            <p>See how outfits look on you with AI technology</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAbout = () => (
    <div className="about-container">
      <div className="about-content">
        <h1 className="about-title">Our Story</h1>
        <div className="story-section">
          <p className="story-text">
            BROCELE was born from a simple idea: fashion should be personal, accessible, and empowering. 
            In a world where everyone's style is unique, we believed there had to be a better way to 
            discover outfits that truly reflect who you are.
          </p>
          <p className="story-text">
            Our journey began when our founder, frustrated with generic fashion advice, decided to combine 
            cutting-edge AI technology with the timeless art of personal styling. We assembled a team of 
            fashion experts, data scientists, and designers who shared a common vision: to make personalized 
            fashion accessible to everyone.
          </p>
          <p className="story-text">
            Today, BROCELE uses advanced artificial intelligence to understand your body type, preferences, 
            and lifestyle. We analyze thousands of fashion trends, body proportions, and style combinations 
            to provide you with outfit suggestions that are uniquely yours. Whether you're dressing for a 
            special occasion or your daily routine, we're here to help you look and feel your best.
          </p>
          <p className="story-text">
            But we're more than just an app – we're a community of fashion enthusiasts who believe that 
            everyone deserves to feel confident in what they wear. Our virtual try-on technology, smart 
            wardrobe management, and connections with talented tailors are all designed to make your 
            fashion journey seamless and enjoyable.
          </p>
          <p className="story-text">
            Join us in revolutionizing the way we approach personal style. With BROCELE, your perfect 
            outfit is just a click away.
          </p>
        </div>
      </div>
    </div>
  );

  const renderContact = () => (
    <div className="contact-container">
      <h1 className="page-title">Contact Us</h1>
      <div className="contact-content-centered">
        <div className="contact-info-full">
          <div className="contact-item-large">
            <h3>📧 Email</h3>
            <p>support@brocele.com</p>
            <p>info@brocele.com</p>
          </div>
          <div className="contact-item-large">
            <h3>📞 Phone</h3>
            <p>Customer Support: +91-98765-43200</p>
            <p>Business Inquiries: +91-98765-43201</p>
          </div>
          <div className="contact-item-large">
            <h3>📍 Address</h3>
            <p>BROCELE Fashion Technologies<br/>
            123 Fashion Street, Designer Plaza<br/>
            Style City, SC 500001<br/>
            India</p>
          </div>
          <div className="contact-item-large">
            <h3>🕒 Working Hours</h3>
            <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
            <p>Saturday: 10:00 AM - 4:00 PM</p>
            <p>Sunday: Closed</p>
          </div>
          <div className="contact-item-large">
            <h3>🌐 Connect With Us</h3>
            <p>Follow us on social media for the latest fashion updates and style tips!</p>
            <div className="social-links">
              <span>Facebook | Instagram | Twitter | Pinterest</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderOutfitSuggestions = () => (
    <div className="feature-page">
      <h1 className="page-title">AI-Powered Outfit Suggestions</h1>

      <div className="body-type-selector">
        <h2 className="section-title">Select Your Body Type</h2>
        <div className="body-types">
          {['Hourglass', 'Pear', 'Apple', 'Rectangle', 'Athletic'].map(type => (
            <button
              key={type}
              className={`body-type-btn ${bodyType === type ? 'active' : ''}`}
              onClick={() => setBodyType(type)}
            >
              {type}
            </button>
          ))}
        </div>
        <button onClick={handleBodyTypeSubmit} className="submit-btn">Get Suggestions</button>
      </div>

      {outfitSuggestions.length > 0 && (
        <div className="suggestions-container">
          <h2 className="section-title">Recommended Outfits</h2>
          <div className="suggestions-grid">
            {outfitSuggestions.map((outfit, index) => (
              <div key={index} className="suggestion-card">
                <img src={outfit.image} alt={outfit.name} />
                <h3>{outfit.name}</h3>
                <p>{outfit.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderStyleAnalysis = () => (
    <div className="feature-page">
      <h1 className="page-title">Personalized Style Analysis</h1>

      <div className="style-section">
        <h2 className="section-title">Choose Your Preferred Colors</h2>
        <div className="color-grid">
          {colors.map(color => (
            <div
              key={color}
              className={`color-box ${selectedColors.includes(color) ? 'selected' : ''}`}
              style={{ backgroundColor: color }}
              onClick={() => {
                if (selectedColors.includes(color)) {
                  setSelectedColors(selectedColors.filter(c => c !== color));
                } else {
                  setSelectedColors([...selectedColors, color]);
                }
              }}
            >
              {selectedColors.includes(color) && <span className="checkmark">✓</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="style-section">
        <h2 className="section-title">Preferred Materials</h2>
        <div className="materials-grid">
          {materials.map(material => (
            <button
              key={material}
              className={`material-btn ${selectedMaterials.includes(material) ? 'active' : ''}`}
              onClick={() => {
                if (selectedMaterials.includes(material)) {
                  setSelectedMaterials(selectedMaterials.filter(m => m !== material));
                } else {
                  setSelectedMaterials([...selectedMaterials, material]);
                }
              }}
            >
              {material}
            </button>
          ))}
        </div>
      </div>

      <div className="style-section">
        <h2 className="section-title">Recommended Tailors</h2>
        {selectedMaterials.length === 0 && (
          <p className="helper-text">Please select materials to see recommended tailors</p>
        )}
        <div className="tailors-grid">
          {tailors.map((tailor, index) => (
            <div key={index} className="tailor-card">
              <h3>{tailor.name}</h3>
              <p><strong>📍 Location:</strong> {tailor.location}</p>
              <p><strong>⭐ Rating:</strong> {tailor.rating}</p>
              <p><strong>✨ Specialties:</strong> {tailor.specialties.join(', ')}</p>
              <p><strong>📞 Contact:</strong> {tailor.contact}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderWardrobe = () => (
    <div className="feature-page">
      <h1 className="page-title">Smart Wardrobe Management</h1>

      <div className="wardrobe-section">
        <h2 className="section-title">Browse by Category</h2>
        <div className="category-tabs">
          {categories.map(category => (
            <button
              key={category}
              className={`category-tab ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
        <div className="suggestions-grid">
          {wardrobeItems.map((item, index) => (
            <div key={index} className="suggestion-card">
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
            </div>
          ))}
        </div>
      </div>

      <div className="wardrobe-section">
        <h2 className="section-title">Filter by Mood & Event</h2>
        <div className="mood-selector">
          {moods.map(mood => (
            <button
              key={mood}
              className={`mood-btn ${selectedMood === mood ? 'active' : ''}`}
              onClick={() => setSelectedMood(mood)}
            >
              {mood.charAt(0).toUpperCase() + mood.slice(1)}
            </button>
          ))}
        </div>
        <div className="suggestions-grid">
          {moodItems.map((item, index) => (
            <div key={index} className="suggestion-card">
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderVirtualTryOn = () => (
    <div className="feature-page">
      <h1 className="page-title">Virtual Try-On Experience</h1>

      <div className="tryon-section">
        <h2 className="section-title">Upload Your Photo or Take a Selfie</h2>
        <div className="upload-options">
          <button onClick={() => fileInputRef.current.click()} className="upload-btn">
            📁 Upload Photo
          </button>
          <button onClick={startCamera} className="upload-btn">
            📷 Take Selfie
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            style={{ display: 'none' }}
          />
        </div>

        {stream && (
          <div className="camera-container">
            <video ref={videoRef} autoPlay playsInline className="video-preview"></video>
            <canvas ref={canvasRef} style={{ display: 'none' }}></canvas>
            <div className="camera-controls">
              <button onClick={capturePhoto} className="capture-btn">Capture</button>
              <button onClick={stopCamera} className="cancel-btn">Cancel</button>
            </div>
          </div>
        )}

        {uploadedImage && (
          <div className="uploaded-image-container">
            <h3 className="section-title">Your Photo</h3>
            <img src={uploadedImage} alt="Uploaded" className="uploaded-image" />
          </div>
        )}

        {tryOnResults.length > 0 && (
          <div className="tryon-results">
            <h2 className="section-title">Suggested Outfits for You</h2>
            <div className="suggestions-grid">
              {tryOnResults.map((result, index) => (
                <div key={index} className="suggestion-card">
                  <img src={result.image} alt={result.name} />
                  <h3>{result.name}</h3>
                  <p className="match-score">Match: {result.match}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  if (!user) {
    return renderLogin();
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-brand">BROCELE</div>
        <div className="nav-links">
          <button onClick={() => setCurrentPage('home')} className={currentPage === 'home' ? 'active' : ''}>
            Home
          </button>
          <button onClick={() => setCurrentPage('about')} className={currentPage === 'about' ? 'active' : ''}>
            About Us
          </button>
          <button onClick={() => setCurrentPage('contact')} className={currentPage === 'contact' ? 'active' : ''}>
            Contact
          </button>
          <div className="dropdown">
            <button className={currentPage.includes('outfit') || currentPage.includes('style') || currentPage.includes('wardrobe') || currentPage.includes('virtual') ? 'active' : ''}>
              Features ▼
            </button>
            <div className="dropdown-content">
              <button onClick={() => setCurrentPage('outfit-suggestions')}>👗 AI Outfit Suggestions</button>
              <button onClick={() => setCurrentPage('style-analysis')}>🎨 Style Analysis</button>
              <button onClick={() => setCurrentPage('wardrobe')}>🛍 Wardrobe Management</button>
              <button onClick={() => setCurrentPage('virtual-tryon')}>📸 Virtual Try-On</button>
            </div>
          </div>
          <button onClick={() => { setUser(null); setCurrentPage('login'); }} className="logout-btn">
            Logout
          </button>
        </div>
      </nav>

      <div className="content">
        {currentPage === 'home' && renderHome()}
        {currentPage === 'about' && renderAbout()}
        {currentPage === 'contact' && renderContact()}
        {currentPage === 'outfit-suggestions' && renderOutfitSuggestions()}
        {currentPage === 'style-analysis' && renderStyleAnalysis()}
        {currentPage === 'wardrobe' && renderWardrobe()}
        {currentPage === 'virtual-tryon' && renderVirtualTryOn()}
      </div>
    </div>
  );
}

export default App;