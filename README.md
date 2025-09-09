# Kitob Buyurtma - Professional Book Ordering System

Professional book ordering website with beautiful animations and Telegram bot integration.

## 🚀 Quick Start

### Install Dependencies
```bash
npm install
```

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

### Alternative Commands
```bash
npm run serve    # Same as npm start
npm run build    # Build project
```

## 📦 Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with auto-reload |
| `npm start` | Start production server |
| `npm run serve` | Alternative to npm start |
| `npm run build` | Build the project |

## 🌐 Server URLs

- **Local**: http://localhost:3000
- **Network**: http://127.0.0.1:3000

## 📁 Project Structure

```
kitob-buyurtma/
├── index.html          # Main HTML file
├── styles.css          # Professional CSS with animations
├── script.js           # JavaScript functionality
├── server.js           # Node.js Express server
├── package.json        # NPM configuration
└── README.md          # This file
```

## 🛠️ Technologies

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **UI Framework**: Bootstrap 5.3
- **Fonts**: Google Fonts (Poppins, Inter)
- **Icons**: Font Awesome 6.4
- **Backend**: Node.js + Express
- **Configuration**: Environment Variables (.env)
- **Integration**: Telegram Bot API

## ⚙️ Environment Configuration

The project uses environment variables for secure configuration:

1. **Copy example file**:
   ```bash
   cp .env.example .env
   ```

2. **Edit .env file**:
   ```env
   TELEGRAM_BOT_URI=your_bot_token_here
   ```

3. **Get bot token from @BotFather**:
   - Go to @BotFather in Telegram
   - Create new bot or use existing
   - Copy token to .env file

## 🎨 Features

- ✨ Professional animations
- 📱 Responsive design  
- 🎭 Glass morphism effects
- 🌈 Gradient backgrounds
- 📝 Floating form labels
- 🚀 Auto-reload in development
- 🔒 Security headers
- 📦 Gzip compression

## 🤖 Telegram Bot Setup

### ⚙️ Environment Configuration (Recommended)

1. **Edit .env file**:
   ```env
   TELEGRAM_BOT_URI=7630474432:AAEdSMA4Vtzqi-XV6QJpL7c9kvuA9-ffuZU
   ```

2. **Start server**:
   ```bash
   npm run dev
   ```

3. **Bot token loads automatically from .env file**

### 👤 Manual Setup (Alternative)

1. Create bot with @BotFather
2. Get bot token and chat ID
3. Update script.js:

```javascript
const TELEGRAM_BOT_TOKEN = 'your_bot_token_here';
const TELEGRAM_CHAT_ID = 'your_chat_id_here';
```

### ✅ Verification

- Website automatically tests bot connection
- Check browser console for logs
- Green notification = bot working
- Click "Test Bot" button for manual test

## 📝 Form Fields

- **Ism Familya** (Name) - Required
- **Kitob Nomi** (Book Title) - Required
- **Muallif** (Author) - Optional
- **Telefon Raqam** (Phone) - Required, Auto-formatted
- **Miqdori** (Quantity) - Required
- **Qachongacha Kerak** (Delivery Time) - Required

## 🎬 Animations

- Hero text slides from different directions
- Form elements scale and fade in
- Hover effects on cards and buttons
- Floating background animations
- Professional loading states

## 🚀 Deployment

For production deployment:

```bash
npm install --production
npm start
```

## 👨‍💻 Developer

**Makhmudjon Narziqulov**  
Professional Book Ordering System  
Version 1.0.0

---

**Happy Coding!** 🚀📚