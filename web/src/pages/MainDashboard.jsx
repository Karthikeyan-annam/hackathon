import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const MainDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('overview');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getDashboardStats = () => {
    switch (user?.role) {
      case 'farmer':
        return [
          { label: 'Farm Size', value: user.farmSize || '5 acres', icon: '🌾' },
          { label: 'Location', value: user.location || 'Punjab', icon: '📍' },
          { label: 'Active Crops', value: '3', icon: '🌱' },
          { label: 'Alerts', value: '2', icon: '⚠️' }
        ];
      case 'expert':
        return [
          { label: 'Questions Answered', value: '45', icon: '✅' },
          { label: 'Specialization', value: user.specialization || 'Crop Science', icon: '🎓' },
          { label: 'Experience', value: user.experience || '10 years', icon: '⭐' },
          { label: 'Rating', value: '4.8/5', icon: '⭐' }
        ];
      case 'admin':
        return [
          { label: 'Total Users', value: '1,250', icon: '👥' },
          { label: 'Active Sessions', value: '45', icon: '🔐' },
          { label: 'System Status', value: 'Healthy', icon: '✅' },
          { label: 'Pending Tasks', value: '8', icon: '📋' }
        ];
      default:
        return [
          { label: 'Profile Completeness', value: '75%', icon: '👤' },
          { label: 'Questions Asked', value: '5', icon: '❓' },
          { label: 'Resources Saved', value: '12', icon: '💾' },
          { label: 'Followers', value: '3', icon: '👫' }
        ];
    }
  };

  const getQuickActions = () => {
    switch (user?.role) {
      case 'farmer':
        return [
          { label: 'Check Weather', icon: '🌤️', action: () => navigate('/weather') },
          { label: 'View Crops', icon: '🌾', action: () => navigate('/crops') },
          { label: 'Ask Expert', icon: '❓', action: () => navigate('/help') },
          { label: 'Farm Tasks', icon: '📋', action: () => navigate('/farmer-dashboard') }
        ];
      case 'expert':
        return [
          { label: 'Answer Questions', icon: '✅', action: () => navigate('/expert-dashboard') },
          { label: 'View Resources', icon: '📚', action: () => navigate('/crops') },
          { label: 'Manage Profile', icon: '👤', action: () => navigate('/expert-dashboard') },
          { label: 'My Articles', icon: '📝', action: () => navigate('/expert-dashboard') }
        ];
      case 'admin':
        return [
          { label: 'Manage Users', icon: '👥', action: () => navigate('/admin-dashboard') },
          { label: 'View Reports', icon: '📊', action: () => navigate('/admin-dashboard') },
          { label: 'System Settings', icon: '⚙️', action: () => navigate('/admin-dashboard') },
          { label: 'Content Management', icon: '📝', action: () => navigate('/admin-dashboard') }
        ];
      default:
        return [
          { label: 'Explore Crops', icon: '🌾', action: () => navigate('/crops') },
          { label: 'Ask Questions', icon: '❓', action: () => navigate('/help') },
          { label: 'Weather Info', icon: '🌤️', action: () => navigate('/weather') },
          { label: 'Browse Resources', icon: '📚', action: () => navigate('/crops') }
        ];
    }
  };

  const recentActivities = [
    { type: 'question', title: 'Asked about wheat farming', time: '2 hours ago', icon: '❓' },
    { type: 'resource', title: 'Saved "Soil Health Guide"', time: '1 day ago', icon: '💾' },
    { type: 'achievement', title: 'Completed profile', time: '3 days ago', icon: '🏆' }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="user-info">
          <span className="user-avatar">{user?.avatar}</span>
          <div>
            <h2>Welcome back, {user?.name}!</h2>
            <p className="user-role">{user?.role.charAt(0).toUpperCase() + user?.role.slice(1)}</p>
          </div>
        </div>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>

      {/* Stats Section */}
      <div className="stats-grid">
        {getDashboardStats().map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="quick-actions-section">
        <h3>Quick Actions</h3>
        <div className="quick-actions-grid">
          {getQuickActions().map((action, index) => (
            <button
              key={index}
              className="action-card"
              onClick={action.action}
            >
              <div className="action-icon">{action.icon}</div>
              <div className="action-label">{action.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="dashboard-tabs">
        <button
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button
          className={`tab-btn ${activeTab === 'activity' ? 'active' : ''}`}
          onClick={() => setActiveTab('activity')}
        >
          Recent Activity
        </button>
        <button
          className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          Settings
        </button>
      </div>

      {/* Tab Content */}
      <div className="dashboard-content">
        {activeTab === 'overview' && (
          <div className="overview-section">
            <h3>Dashboard Overview</h3>
            <div className="overview-grid">
              <div className="overview-card">
                <h4>📊 Quick Stats</h4>
                <p>Your account is in good standing with all systems operational.</p>
                <ul>
                  <li>Profile: {user?.role === 'farmer' ? '85% Complete' : '90% Complete'}</li>
                  <li>Last Login: Today</li>
                  <li>Account Status: Active</li>
                </ul>
              </div>
              <div className="overview-card">
                <h4>🎯 Recommendations</h4>
                <p>Personalized recommendations based on your activity:</p>
                <ul>
                  <li>Check weather forecast for your area</li>
                  <li>Complete your profile to get better recommendations</li>
                  <li>Connect with more agricultural experts</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="activity-section">
            <h3>Recent Activity</h3>
            <div className="activity-list">
              {recentActivities.map((activity, index) => (
                <div key={index} className="activity-item">
                  <span className="activity-icon">{activity.icon}</span>
                  <div className="activity-details">
                    <p className="activity-title">{activity.title}</p>
                    <p className="activity-time">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="settings-section">
            <h3>Account Settings</h3>
            <div className="settings-form">
              <div className="settings-group">
                <h4>Profile Information</h4>
                <div className="setting-item">
                  <label>Name</label>
                  <input type="text" value={user?.name} disabled />
                </div>
                <div className="setting-item">
                  <label>Email</label>
                  <input type="email" value={user?.email} disabled />
                </div>
                <div className="setting-item">
                  <label>Role</label>
                  <input type="text" value={user?.role} disabled />
                </div>
              </div>

              <div className="settings-group">
                <h4>Preferences</h4>
                <div className="setting-checkbox">
                  <input type="checkbox" id="notifications" defaultChecked />
                  <label htmlFor="notifications">Enable Email Notifications</label>
                </div>
                <div className="setting-checkbox">
                  <input type="checkbox" id="newsletter" defaultChecked />
                  <label htmlFor="newsletter">Subscribe to Newsletter</label>
                </div>
                <div className="setting-checkbox">
                  <input type="checkbox" id="sharing" />
                  <label htmlFor="sharing">Allow Profile Sharing</label>
                </div>
              </div>

              <div className="settings-group">
                <h4>Security</h4>
                <button className="settings-btn">Change Password</button>
                <button className="settings-btn danger">Deactivate Account</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MainDashboard;
