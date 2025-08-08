# Graphura Dashboard - React Version

This is a React.js conversion of the original HTML dashboard for the Graphura Management System.

## Features

- **Modern React Architecture**: Built with React 18 and functional components
- **Responsive Design**: Fully responsive layout that works on all devices
- **React Router**: Client-side routing for smooth navigation
- **Component-Based**: Modular components for easy maintenance
- **Interactive UI**: Hover effects, animations, and smooth transitions
- **Sidebar Navigation**: Collapsible sidebar with navigation links
- **Header Actions**: Quick access buttons for proposals, custom plans, and work orders
- **Profile Dropdown**: User profile information and actions
- **Dashboard Cards**: Animated stat cards with gradient backgrounds

## Project Structure

```
src/
├── components/
│   ├── Sidebar.js          # Navigation sidebar component
│   ├── Sidebar.css         # Sidebar styles
│   ├── Header.js           # Header with actions and profile
│   └── Header.css          # Header styles
├── pages/
│   ├── Dashboard.js        # Main dashboard page
│   ├── Dashboard.css       # Dashboard specific styles
│   ├── TotalProjects.js    # Total projects page
│   ├── WorkingProjects.js  # Working projects page
│   ├── TeamMembers.js      # Team members page
│   ├── ManagerReport.js    # Manager report page
│   ├── Salary.js          # Salary page
│   ├── Proposals.js       # Proposals page
│   ├── CustomPlan.js      # Custom plan page
│   ├── WorkOrder.js       # Work order page
│   ├── EditProfile.js     # Edit profile page
│   ├── Settings.js        # Settings page
│   └── Logout.js          # Logout page
├── App.js                 # Main app component with routing
├── App.css                # App layout styles
├── index.js               # React entry point
└── index.css              # Global styles
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (not recommended)

## Key Features Implemented

### Dashboard
- **Stat Cards**: 8 animated stat cards showing project metrics
- **Feedback Department**: Additional 4 cards for feedback metrics
- **Responsive Grid**: Auto-adjusting grid layout
- **Hover Effects**: Cards lift on hover with shadow effects

### Navigation
- **Sidebar**: Fixed sidebar with navigation links
- **Active States**: Current page highlighting
- **Mobile Responsive**: Collapsible sidebar on mobile
- **Smooth Transitions**: Animated sidebar toggle

### Header
- **Action Buttons**: Proposals, Custom Plan, Work Order with badges
- **Profile Dropdown**: User information and quick actions
- **Responsive Design**: Adapts to different screen sizes
- **Ripple Effects**: Interactive button animations

### Routing
- **React Router**: Client-side routing for all pages
- **Nested Routes**: Organized route structure
- **Navigation**: Programmatic navigation between pages

## Styling

The application uses CSS modules and follows the original design:
- **Color Scheme**: Blue gradient theme (#193ed2)
- **Typography**: Futura font family
- **Shadows**: Subtle box shadows for depth
- **Gradients**: Beautiful gradient backgrounds for cards
- **Animations**: Smooth transitions and hover effects

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Development Notes

- All components are functional components using React hooks
- CSS is organized by component for better maintainability
- Responsive design follows mobile-first approach
- Original HTML structure and styling has been preserved
- Added React-specific optimizations and best practices

## Future Enhancements

- Add state management (Redux/Context API)
- Implement real data fetching
- Add form validation
- Implement authentication
- Add more interactive features
- Implement dark mode toggle
- Add loading states and error handling 