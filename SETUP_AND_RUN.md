# BitChat - Complete Setup and Running Guide

This comprehensive guide will help you set up and run the BitChat application with detailed step-by-step instructions, including specific packages being installed and clear instructions for running the application.

## 📋 Prerequisites

Before starting, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (v8 or higher) - Comes with Node.js
- **MongoDB** - Choose one option:
  - **Option A**: MongoDB Atlas (Cloud) - [Sign up here](https://www.mongodb.com/atlas)
  - **Option B**: Local MongoDB installation - [Download here](https://www.mongodb.com/try/download/community)
- **VS Code** - [Download here](https://code.visualstudio.com/)
- **Git** - [Download here](https://git-scm.com/)

## 🚀 Step-by-Step Setup Guide

### Step 1: Clone and Navigate to Repository
```bash
git clone <your-repo-url>
cd bitchat-main
```

### Step 2: Environment Setup
1. Copy the environment example file:
   ```bash
   copy .env.example .env
   ```

2. Edit the `.env` file with your configuration:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/bitchat
   JWT_SECRET=your_super_secret_jwt_key_here
   JWT_EXPIRE=2d
   NODE_ENV=development
   ```

### Step 3: Install Backend Dependencies
```bash
npm install
```

This will install the following backend packages:
- **Express** (^4.18.2) - Web framework
- **Mongoose** (^6.6.5) - MongoDB object modeling
- **bcryptjs** (^2.4.3) - Password hashing
- **jsonwebtoken** (^8.5.1) - JWT authentication
- **dotenv** (^16.0.3) - Environment variable management
- **socket.io** (^4.5.3) - Real-time communication
- **cors** (^2.8.5) - Cross-origin resource sharing

Development dependencies:
- **nodemon** (^2.0.20) - Auto-restart server on changes
- **concurrently** (^9.2.0) - Run multiple commands concurrently

### Step 4: Install Frontend Dependencies
```bash
cd client
npm install
cd ..
```

This will install the following frontend packages:
- **React** (^18.2.0) - UI library
- **React DOM** (^18.2.0) - React rendering for web
- **React Router DOM** (^6.4.2) - Routing
- **Chakra UI** (^2.3.6) - Component library
- **Emotion** (^11.10.4) - Styled components
- **Framer Motion** (^7.6.1) - Animations
- **Socket.io Client** (^4.5.3) - Real-time communication client
- **Lottie React** (^2.3.1) - Animation rendering

### Step 5: MongoDB Setup

#### Option A: Local MongoDB Setup
1. Install MongoDB Community Server
2. Start MongoDB Service:
   - Windows: MongoDB should start automatically as a service
   - Manual start: `mongod --dbpath "C:\data\db"`
3. Ensure your `.env` file has:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/bitchat
   ```

#### Option B: MongoDB Atlas (Cloud) Setup
1. Create an account on [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster (free tier available)
3. Create a database user:
   - Go to Database Access
   - Add a new database user with username/password
4. Whitelist your IP address:
   - Go to Network Access
   - Add your IP Address (use 0.0.0.0/0 for development)
5. Get your connection string:
   - Go to Clusters → Connect → Connect your application
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Update your `.env` file:
   ```env
   MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/bitchat?retryWrites=true&w=majority
   ```

### Step 6: Start the Application

Open **two separate terminals** in VS Code:

#### Terminal 1 (Backend):
```bash
# Navigate to project root (if not already there)
cd bitchat-main

# Start backend with auto-reload
npm run server
```

Expected output:
```
[nodemon] starting `node server.js`
MongoDB connected!!
Server started on PORT 5000
```

#### Terminal 2 (Frontend):
```bash
# Navigate to project root (if not already there)
cd bitchat-main

# Start React development server
npm run client
```

Expected output:
```
Compiled successfully!
Local:            http://localhost:3000
```

### Step 7: Access the Application
1. **Frontend**: Open [http://localhost:3000](http://localhost:3000) in your browser
2. **Backend API**: [http://localhost:5000](http://localhost:5000)

## 🔍 Troubleshooting

### Common Issues and Solutions

#### 1. MongoDB Connection Error
**Error**: `MongoDB connection error: connect ECONNREFUSED`

**Solutions**:
- Ensure MongoDB is running (local installation)
- Check MONGO_URI in `.env` file
- For Atlas: Verify connection string and network access
- For local: Start MongoDB service

#### 2. Port Already in Use
**Error**: `EADDRINUSE: address already in use :::5000`

**Solutions**:
```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F

# Or change port in .env file
PORT=5001
```

#### 3. Frontend Not Loading
**Error**: React app not starting

**Solutions**:
- Ensure you're in the correct directory
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and reinstall:
  ```bash
  cd client
  rmdir /s node_modules
  npm install
  ```

#### 4. CORS Issues
**Error**: Cross-origin request blocked

**Solution**: The proxy is configured in `client/package.json`. Ensure it points to your backend:
```json
"proxy": "http://localhost:5000"
```

#### 5. JWT Secret Error
**Error**: JWT secret not defined

**Solution**: Ensure `.env` file has:
```env
JWT_SECRET=your_secret_key_minimum_32_characters_long
```

## 📝 Available Scripts

### Backend Scripts
- `npm start` - Start server (production)
- `npm run server` - Start server with nodemon (development)
- `npm run client` - Start frontend development server
- `npm run dev` - Start both frontend and backend concurrently

### Frontend Scripts (run from `/client` directory)
- `npm start` - Start React development server
- `npm run build` - Build for production
- `npm test` - Run tests

## 🌐 API Endpoints

### User Routes (`/api/user`)
- `POST /api/user/register` - Register new user
- `POST /api/user/login` - User login
- `GET /api/user` - Search users

### Chat Routes (`/api/chat`)
- `POST /api/chat` - Create/access chat
- `GET /api/chat` - Get user chats
- `POST /api/chat/group` - Create group chat
- `PUT /api/chat/rename` - Rename group
- `PUT /api/chat/groupadd` - Add user to group
- `PUT /api/chat/groupremove` - Remove user from group

### Message Routes (`/api/message`)
- `POST /api/message` - Send message
- `GET /api/message/:chatId` - Get messages for chat

## 🔒 Security Notes

1. **Never commit `.env` file** - It's already in `.gitignore`
2. **Use strong JWT secrets** in production
3. **Whitelist specific IPs** in MongoDB Atlas for production
4. **Use HTTPS** in production
5. **Validate all inputs** on both client and server

## 🎯 Development Tips

1. **Hot Reload**: Both frontend and backend support hot reload
2. **Debugging**: Use VS Code debugger for Node.js
3. **Database GUI**: Use MongoDB Compass for database visualization
4. **API Testing**: Use Postman or Thunder Client extension
5. **Logging**: Check console for both frontend and backend logs

## 📞 Support

If you encounter issues:
1. Check this troubleshooting guide
2. Verify all prerequisites are installed
3. Ensure MongoDB is accessible
4. Check console logs for specific error messages

---

**Happy Coding! 🚀**