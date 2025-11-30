import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const { t } = useTranslation();
  const { user } = useAuth();

  const quickStats = [
    { label: "Crops Information", value: "10+", icon: "🌾" },
    { label: "Languages Supported", value: "3", icon: "🌍" },
    { label: "Weather Updates", value: "Real-time", icon: "🌤️" },
    { label: "Expert Network", value: "24/7", icon: "👥" }
  ];

  const getRoleSpecificContent = () => {
    if (!user) {
      return {
        title: "Welcome to AgriGo",
        subtitle: "Empowering Farmers with Technology",
        description: "Join our community to access agricultural resources, connect with experts, and get weather-based crop recommendations.",
        primaryAction: { text: "Sign Up Now", link: "/signup" },
        secondaryAction: { text: "Explore Content", link: "/crops" }
      };
    }

    switch (user.role) {
      case 'admin':
        return {
          title: `Welcome back, ${user.name}`,
          subtitle: "Admin Dashboard",
          description: "Manage platform content, oversee user interactions, and ensure data accuracy for the AgriGo community.",
          primaryAction: { text: "Admin Panel", link: "/admin-dashboard" },
          secondaryAction: { text: "View Reports", link: "/admin-dashboard" }
        };
      case 'farmer':
        return {
          title: `Welcome back, ${user.name}`,
          subtitle: "Your Farm Management Hub",
          description: "Access personalized farming resources, track your farm tasks, and connect with agricultural experts.",
          primaryAction: { text: "My Farm Dashboard", link: "/farmer-dashboard" },
          secondaryAction: { text: "Check Weather", link: "/weather" }
        };
      case 'expert':
        return {
          title: `Welcome back, ${user.name}`,
          subtitle: "Agricultural Expert Portal",
          description: "Share your knowledge, answer farmer questions, and contribute to the agricultural community.",
          primaryAction: { text: "Expert Dashboard", link: "/expert-dashboard" },
          secondaryAction: { text: "Answer Questions", link: "/expert-dashboard" }
        };
      default:
        return {
          title: `Welcome back, ${user.name}`,
          subtitle: "Explore Agricultural Knowledge",
          description: "Learn about farming practices, explore crop information, and engage with the agricultural community.",
          primaryAction: { text: "Explore Crops", link: "/crops" },
          secondaryAction: { text: "Get Help", link: "/help" }
        };
    }
  };

  const content = getRoleSpecificContent();

  return (
    <div className="home">
      <div className="hero">
        <h1>{content.title}</h1>
        <p className="subtitle">{content.subtitle}</p>
        <p className="description">{content.description}</p>
        <div className="hero-actions">
          <Link to={content.primaryAction.link} className="cta-button primary">
            {content.primaryAction.text}
          </Link>
          <Link to={content.secondaryAction.link} className="cta-button secondary">
            {content.secondaryAction.text}
          </Link>
        </div>
      </div>

      <div className="stats-section">
        {quickStats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">🌾</div>
          <h3>{t('home.features.cropInfo')}</h3>
          <p>Access detailed information about various crops, growing conditions, and best practices. Learn about soil requirements, water management, and disease prevention.</p>
          <Link to="/crops" className="feature-link">View Crops →</Link>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🌤️</div>
          <h3>{t('home.features.weather')}</h3>
          <p>Get real-time weather updates and forecasts for better farming decisions. Plan your activities based on accurate weather predictions.</p>
          <Link to="/weather" className="feature-link">Check Weather →</Link>
        </div>
        <div className="feature-card">
          <div className="feature-icon">👥</div>
          <h3>{t('home.features.help')}</h3>
          <p>Connect with agricultural experts and get answers to your farming questions. Our community of experts is here to help you succeed.</p>
          <Link to="/help" className="feature-link">Ask Experts →</Link>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🎤</div>
          <h3>{t('home.features.voice')}</h3>
          <p>Use voice commands in your preferred language for easy access to information. Perfect for farmers who prefer speaking over typing.</p>
          <button className="feature-link voice-btn">Try Voice Assistant</button>
        </div>
      </div>

      <div className="info-section">
        <h2>Agriculture Tips & Insights</h2>
        <div className="tips-grid">
          <div className="tip-card">
            <h4>🌱 Sustainable Farming</h4>
            <p>Practice sustainable agriculture to protect the environment and ensure long-term productivity.</p>
          </div>
          <div className="tip-card">
            <h4>💧 Water Conservation</h4>
            <p>Implement efficient irrigation methods to save water and reduce costs.</p>
          </div>
          <div className="tip-card">
            <h4>🛡️ Pest Management</h4>
            <p>Use integrated pest management techniques for effective and eco-friendly pest control.</p>
          </div>
          <div className="tip-card">
            <h4>🌾 Crop Rotation</h4>
            <p>Rotate crops to maintain soil health and prevent disease buildup.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;