# E-LOOP - Electronic Device Repair & Recycling Platform

A comprehensive web application for electronic device repair, recycling, and refurbishing services. Built with React, Node.js, and MySQL.

## 🚀 Features

### E-USER Mode
- **Shop**: Browse and purchase new/used devices, accessories, and spare parts
- **Sell Device**: List your used devices for sale
- **Repair Services**: Request device repairs with store owner selection
- **Refurbish**: Professional device refurbishing services
- **Recycle**: Environmentally responsible e-waste recycling
- **Find Store**: Locate nearest service centers with real-time search
- **Industrial Services**: Specialized services for businesses

### E-ENTERPRISE Mode
- **Dashboard**: Overview of enterprise operations and statistics
- **Details**: Comprehensive enterprise information and performance metrics
- **Ratings**: Customer feedback and review management
- **About**: Company information and team details

### Key Features
- 🔐 **Authentication System**: Secure user registration and login
- 🛒 **Shopping Cart**: Add items and manage purchases
- 💳 **Payment Integration**: Razorpay payment gateway
- 📍 **Store Locator**: Find nearest service centers with autocomplete search
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile
- 🎨 **Modern UI**: Material-UI components with custom theming
- 📊 **Real-time Updates**: Live statistics and notifications

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Material-UI (MUI)** for UI components
- **React Router** for navigation
- **React Context API** for state management
- **Axios** for API calls

### Backend
- **Node.js** with Express.js
- **MySQL** database
- **JWT** for authentication
- **Razorpay** for payments
- **CORS** enabled for cross-origin requests

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/Joshitab/E-LOOP.git
   cd E-LOOP
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Database Setup**
   - Create a MySQL database
   - Import the schema from `server/schema.sql`
   - Update database credentials in `server/.env`

4. **Environment Configuration**
   Create a `.env` file in the `server` directory:
   ```env
   DB_HOST=localhost
   DB_USER=your_username
   DB_PASSWORD=your_password
   DB_NAME=eloop_db
   JWT_SECRET=your_jwt_secret
   RAZORPAY_KEY_ID=your_razorpay_key
   RAZORPAY_KEY_SECRET=your_razorpay_secret
   ```

5. **Initialize Database**
   ```bash
   npm run init-db
   ```

6. **Start the Application**
   ```bash
   npm run dev
   ```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:4000

## 🎯 Usage

### For Users
1. **Register/Login**: Create an account or sign in
2. **Browse Products**: Explore devices, accessories, and spare parts
3. **Request Services**: Use repair, refurbish, or recycle services
4. **Find Stores**: Locate nearest service centers
5. **Track Orders**: Monitor your service requests and purchases

### For Enterprise Users
1. **Toggle to E-ENTERPRISE Mode**: Use the toggle in the navbar
2. **View Dashboard**: Monitor enterprise operations
3. **Manage Store Owners**: View and manage store owner details
4. **Track Performance**: Monitor ratings and customer feedback

## 📁 Project Structure

```
E-LOOP/
├── src/
│   ├── components/          # Reusable UI components
│   ├── context/            # React Context providers
│   ├── pages/              # Page components
│   ├── App.tsx             # Main application component
│   └── index.tsx           # Application entry point
├── server/
│   ├── index.js            # Express server
│   ├── schema.sql          # Database schema
│   └── .env                # Environment variables
├── public/                 # Static assets
├── package.json            # Dependencies and scripts
└── README.md              # Project documentation
```

## 🔧 Available Scripts

- `npm start` - Start the React development server
- `npm run server` - Start the Node.js backend server
- `npm run dev` - Start both frontend and backend concurrently
- `npm run build` - Build the application for production
- `npm run init-db` - Initialize the database with sample data

## 🌟 Key Features Implemented

### Recent Updates
- ✅ **E-USER/E-ENTERPRISE Toggle**: Switch between user and enterprise modes
- ✅ **Enhanced Cart Navigation**: Automatic redirect to cart after adding items
- ✅ **Real-time Store Search**: Autocomplete search with suggestions
- ✅ **Store Owner Selection**: Choose preferred technicians for repairs
- ✅ **Modern Light Theme**: Improved UI with better contrast
- ✅ **Responsive Design**: Works seamlessly across all devices

### Store Owners
- **Karthikeya**: Expert in smartphone repairs
- **Lokesh**: Specialized in laptop and desktop repairs
- **Rajesh**: General electronics and accessories

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Karthikeya Nandireddy** - Project Lead & Full Stack Developer
- **Joshita Bhaviripudi** - Backend Development
- **Lokesh Kumar** - Frontend Development

## 📞 Contact

- **Email**: joshitabhaviripudi@gmail.com
- **Phone**: +91 6303896121
- **GitHub**: [@Joshitab](https://github.com/Joshitab)

---

**E-LOOP** - Making electronic device management simple, sustainable, and efficient! ♻️ 
