# Donation Platform - FEDF-PS04

A comprehensive React-based platform for managing donations during emergencies and natural disasters.

## Features

### 🔐 Multi-Role Authentication
- **Admin**: Platform oversight and donation drive management
- **Donor**: Item donation and tracking
- **Recipient**: Request items and provide feedback
- **Logistics Coordinator**: Delivery and inventory management

### 📊 Admin Dashboard
- Platform statistics and analytics
- Create and manage donation drives
- Emergency response coordination
- User management and transparency tools

### 🎁 Donor Dashboard
- Donate items with detailed information
- Track donation status and history
- Participate in emergency drives
- View donation statistics

### 🙏 Recipient Dashboard
- Request necessary items with urgency levels
- Track delivery status
- Provide feedback and ratings
- Family size and special needs consideration

### 🚚 Logistics Dashboard
- Manage delivery routes and schedules
- Real-time inventory tracking
- Driver and vehicle coordination
- Priority-based delivery management

## Installation

1. Navigate to the project directory:
   ```bash
   cd donation-platform
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. **Login**: Select your user type (Admin/Donor/Recipient/Logistics) and enter credentials
2. **Navigate**: Use the role-specific dashboard to access relevant features
3. **Donate/Request**: Add items for donation or request needed items
4. **Track**: Monitor the status of donations and deliveries
5. **Manage**: Coordinate logistics and manage inventory (Logistics role)

## User Roles

### Admin
- Oversee platform operations
- Create emergency donation drives
- Monitor platform statistics
- Ensure transparency and accountability

### Donor
- List items for donation with detailed descriptions
- Track donation pickup and delivery status
- Participate in targeted emergency drives
- View personal donation history and impact

### Recipient
- Request essential items with urgency indicators
- Specify family size and special requirements
- Track delivery status and estimated arrival
- Provide feedback and ratings for received donations

### Logistics Coordinator
- Plan optimal delivery routes
- Manage vehicle and driver assignments
- Track real-time inventory levels
- Coordinate emergency response logistics

## Key Input Fields

### Donation Form (Donor)
- Item name, category, quantity, condition
- Pickup address and contact information
- Preferred pickup time
- Emergency drive participation

### Request Form (Recipient)
- Item details and urgency level
- Delivery address and family information
- Special needs and requirements
- Preferred delivery schedule

### Drive Creation (Admin)
- Drive title, description, target amount
- Emergency type and affected location
- Start and end dates
- Resource allocation

### Route Planning (Logistics)
- Driver assignment and vehicle type
- Delivery points and capacity limits
- Time estimates and priority routing
- Real-time status updates

## Technology Stack
- **Frontend**: React 18
- **Routing**: React Router DOM
- **State Management**: React Context API
- **Styling**: Inline CSS with responsive design
- **Build Tool**: Create React App

## Emergency Response Features
- Rapid deployment for natural disasters
- Priority-based item distribution
- Real-time coordination between all user types
- Transparent tracking and accountability
- Community-driven donation matching