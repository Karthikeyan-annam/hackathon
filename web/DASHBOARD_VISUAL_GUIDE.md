# AgriGo Dashboard - Visual & Navigation Guide

## Dashboard Overview

### Main Dashboard Components

```
┌─────────────────────────────────────────────────────────────────┐
│                      DASHBOARD HEADER                           │
│  [Avatar] User Name                              [Logout Button] │
│           Admin/Farmer/Expert/Public                             │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    STATISTICS CARDS (4-Column)                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐        │
│  │   Icon   │  │   Icon   │  │   Icon   │  │   Icon   │        │
│  │  Value   │  │  Value   │  │  Value   │  │  Value   │        │
│  │  Label   │  │  Label   │  │  Label   │  │  Label   │        │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘        │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│            QUICK ACTIONS (Role-Specific Buttons)               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐        │
│  │ 🌤️      │  │ 🌾      │  │ ❓      │  │ 🎓      │        │
│  │ Action 1 │  │ Action 2 │  │ Action 3 │  │ Action 4 │        │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘        │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│  [Overview Tab] [Activity Tab] [Settings Tab]                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  CONTENT AREA (Changes based on active tab)                     │
│                                                                  │
│  Overview:  Quick stats + Recommendations                       │
│  Activity:  Timeline of recent activities                       │
│  Settings:  Profile info + Preferences + Security              │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Navigation Bar Layout

### Unauthenticated Users (Top-Right Corner)
```
┌─────────────────────────────────────┐
│  [Login Button] [Sign Up Button]    │
│  (White border)  (Green background) │
└─────────────────────────────────────┘
```

### Authenticated Users (Top-Right Corner)
```
┌─────────────────────────────────────────────────────┐
│  [Avatar] User Name  [Dashboard]  [Logout]          │
│                                                      │
│  - Avatar shows emoji based on role                 │
│  - Dashboard button links to /dashboard             │
│  - Logout clears session and redirects to login     │
└─────────────────────────────────────────────────────┘
```

---

## Role-Specific Dashboard Content

### Farmer Dashboard
```
STATS:
┌──────────────┬──────────────┬──────────────┬──────────────┐
│ 🌾 Farm Size │ 📍 Location  │ 🌱 Crops     │ ⚠️  Alerts    │
│   5 acres    │   Punjab     │      3       │      2       │
└──────────────┴──────────────┴──────────────┴──────────────┘

QUICK ACTIONS:
┌──────────────┬──────────────┬──────────────┬──────────────┐
│ 🌤️          │ 🌾          │ ❓          │ 📋          │
│Check Weather │ View Crops  │ Ask Expert  │ Farm Tasks   │
└──────────────┴──────────────┴──────────────┴──────────────┘
```

### Expert Dashboard
```
STATS:
┌──────────────┬──────────────┬──────────────┬──────────────┐
│ ✅ Answered  │ 🎓 Special.  │ ⭐ Exp.     │ ⭐ Rating    │
│     45       │ Crop Science │  10 years    │    4.8/5     │
└──────────────┴──────────────┴──────────────┴──────────────┘

QUICK ACTIONS:
┌──────────────┬──────────────┬──────────────┬──────────────┐
│ ✅          │ 📚          │ 👤          │ 📝          │
│Answer Qs     │View Resources│Manage Profile│My Articles  │
└──────────────┴──────────────┴──────────────┴──────────────┘
```

### Admin Dashboard
```
STATS:
┌──────────────┬──────────────┬──────────────┬──────────────┐
│ 👥 Users    │ 🔐 Sessions  │ ✅ Status    │ 📋 Tasks     │
│    1,250     │      45      │   Healthy    │      8       │
└──────────────┴──────────────┴──────────────┴──────────────┘

QUICK ACTIONS:
┌──────────────┬──────────────┬──────────────┬──────────────┐
│ 👥          │ 📊          │ ⚙️          │ 📝          │
│Manage Users  │View Reports  │Settings     │Content Mgmt  │
└──────────────┴──────────────┴──────────────┴──────────────┘
```

### Public User Dashboard
```
STATS:
┌──────────────┬──────────────┬──────────────┬──────────────┐
│ 👤 Profile  │ ❓ Questions │ 💾 Saved     │ 👫 Followers │
│    75%       │      5       │     12       │      3       │
└──────────────┴──────────────┴──────────────┴──────────────┘

QUICK ACTIONS:
┌──────────────┬──────────────┬──────────────┬──────────────┐
│ 🌾          │ ❓          │ 🌤️         │ 📚          │
│Explore Crops │Ask Questions │Weather Info │Resources    │
└──────────────┴──────────────┴──────────────┴──────────────┘
```

---

## Tab Views

### Overview Tab
```
┌──────────────────────────────────────┐
│ Dashboard Overview                   │
├──────────────────────────────────────┤
│                                      │
│  ┌───────────────────────────────┐  │
│  │ 📊 Quick Stats                │  │
│  │ • Profile: 85% Complete       │  │
│  │ • Last Login: Today            │  │
│  │ • Account Status: Active      │  │
│  └───────────────────────────────┘  │
│                                      │
│  ┌───────────────────────────────┐  │
│  │ 🎯 Recommendations            │  │
│  │ • Check weather forecast       │  │
│  │ • Complete profile             │  │
│  │ • Connect with experts         │  │
│  └───────────────────────────────┘  │
│                                      │
└──────────────────────────────────────┘
```

### Activity Tab
```
┌──────────────────────────────────────┐
│ Recent Activity                      │
├──────────────────────────────────────┤
│                                      │
│  ❓ Asked about wheat farming        │
│  2 hours ago                         │
│  ─────────────────────────────────  │
│                                      │
│  💾 Saved "Soil Health Guide"        │
│  1 day ago                           │
│  ─────────────────────────────────  │
│                                      │
│  🏆 Completed profile               │
│  3 days ago                          │
│                                      │
└──────────────────────────────────────┘
```

### Settings Tab
```
┌──────────────────────────────────────┐
│ Account Settings                     │
├──────────────────────────────────────┤
│                                      │
│ 👤 PROFILE INFORMATION               │
│  Name:  [John Doe]                   │
│  Email: [user@example.com]           │
│  Role:  [Farmer]                     │
│                                      │
│ 🔔 PREFERENCES                       │
│  ☑ Enable Email Notifications        │
│  ☑ Subscribe to Newsletter            │
│  ☐ Allow Profile Sharing              │
│                                      │
│ 🔒 SECURITY                          │
│  [Change Password]                   │
│  [Deactivate Account]                │
│                                      │
└──────────────────────────────────────┘
```

---

## User Journey Flow

### New User Flow
```
Landing Page
    ↓
[See Login Button in Navigation]
    ↓
Click Login Button
    ↓
Login Page (with demo credentials)
    ↓
Enter Credentials & Submit
    ↓
Authenticated ✓
    ↓
Redirected to Home Page
    ↓
[Dashboard Link Now Visible in Nav]
    ↓
Click Dashboard
    ↓
MainDashboard Page (Role-Specific Content)
    ↓
Use Quick Actions or Tabs to Navigate
    ↓
View Stats, Activity, and Settings
```

### Existing User Flow
```
Landing Page
    ↓
[Session Restored from LocalStorage]
    ↓
User Info Shows in Navigation
    ↓
Can Directly Access Dashboard Link
    ↓
Or Continue to Home → Click Dashboard
    ↓
Full Dashboard Experience
```

---

## Color Scheme Reference

### Primary Colors
- **Primary Green**: #2d5016 (Main branding color)
- **Secondary Green**: #4a7c2a (Hover states)
- **Accent Green**: #8bc34a (Highlights)

### UI Colors
- **White**: Used for cards and backgrounds
- **Light Gray**: #f8f9fa (Subtle backgrounds)
- **Medium Gray**: #666 (Secondary text)
- **Dark Gray**: #333 (Primary text)

### States
- **Hover**: Secondary color
- **Active**: Primary color
- **Success**: Green (#4CAF50)
- **Error**: Red (#dc3545)
- **Warning**: Yellow (#ffeb3b)

---

## Interactive Elements

### Buttons
- **Login Button**: Semi-transparent white with white border
- **Sign Up Button**: Solid primary color background
- **Dashboard Link**: Green background, white text
- **Logout Button**: Red on hover, with smooth transition
- **Quick Action Cards**: Green background on hover with lift effect
- **Tab Buttons**: Active state has gradient background

### Cards
- All cards have:
  - White background
  - Rounded corners (12px)
  - Subtle shadow on default
  - Stronger shadow on hover
  - Smooth transitions (0.3s)

### Inputs (Settings)
- **Text Inputs**: Gray border, green on focus
- **Checkboxes**: Green accent color
- **Disabled Inputs**: Light gray background

---

## Responsive Behavior

### Desktop (> 768px)
- Full dashboard header with user info on left, logout on right
- 4-column stats grid
- 4-column quick actions grid
- Full tabbed interface

### Mobile (< 768px)
- Stacked dashboard header
- 2-column stats grid
- 2-column quick actions grid
- Full functionality maintained

---

## Accessibility Features

- Proper heading hierarchy (h1, h2, h3, h4)
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliant
- Focus indicators on interactive elements
- Semantic HTML structure

