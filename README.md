# 🛹 Bus Rush - Endless Skateboard Runner Game

A thrilling endless runner game where you skateboard through traffic, dodge buses, collect coins, and perform epic stunts!

## 🎮 Game Features

### Core Gameplay
- **Endless Runner Mechanics** - Infinite gameplay with increasing difficulty
- **3 Lane System** - Switch between left, middle, and right lanes
- **Jump Mechanic** - Jump over obstacles and perform tricks
- **Skateboard Character** - Animated skateboarder with smooth movements

### Obstacles & Collectibles
- **Buses** - Dodge incoming buses in different lanes
- **Coins** - Collect gold coins for extra points (+5 points each)
- **Power-ups** - Special items that give you advantages
- **Score System** - Earn points by distance traveled and dodging obstacles

### Progressive Difficulty
- Game speed increases with distance
- More obstacles appear as you progress
- Requires quick reflexes and strategic lane changes

### Monetization
- **Google AdSense Integration** - Ads displayed every 2 games
- Responsive ad units for all screen sizes
- Non-intrusive ad placement (only on game over)

## 🎯 Controls

### Desktop
- **SPACE** - Jump
- **LEFT ARROW** - Move to left lane
- **RIGHT ARROW** - Move to right lane

### Mobile
- **TAP** - Jump
- **SWIPE LEFT** - Move to left lane
- **SWIPE RIGHT** - Move to right lane

## 📱 Responsive Design

- Works on all screen sizes (mobile, tablet, desktop)
- Touch-optimized for mobile devices
- Prevents accidental scrolling during gameplay
- Responsive UI elements

## 🚀 Installation

1. Upload all files to your web server:
   - `index.html`
   - `game.js`
   - `ads.txt`

2. Make sure `ads.txt` is in the root directory of your domain

3. Open in browser and play!

## 📝 Files Structure

```
BusRush/
├── index.html      # Main game HTML
├── game.js         # Game logic and mechanics
├── ads.txt         # AdSense verification
└── README.md       # This file
```

## 🎨 Game Mechanics

### Scoring
- **Distance**: +0.5 points per meter traveled
- **Dodge Bus**: +10 points per bus avoided
- **Collect Coin**: +5 points per coin

### Difficulty Curve
- Speed increases every 100 meters
- More obstacles spawn at higher speeds
- Requires faster reaction time

### Ad Frequency
- Ads shown every 2 games
- Responsive ad container (300px - 728px)
- Option to continue without waiting

## 🔧 Customization

You can easily customize:
- **Player color** - Change `player.color` in game.js
- **Game speed** - Adjust `gameSpeed` initial value
- **Obstacle spawn rate** - Modify `Math.random()` values
- **Ad frequency** - Change `gamesPlayed % 2` condition

## 🌐 Deploy to Web

### Option 1: Your Domain
Upload to: https://game.arskreedashala.com/busrush/

### Option 2: GitHub Pages
1. Create a repository
2. Upload files
3. Enable GitHub Pages

### Option 3: Netlify/Vercel
Drag and drop the folder to deploy instantly

## 📊 AdSense Setup

1. Add domain in AdSense account
2. Upload `ads.txt` to root directory
3. Wait 24-48 hours for approval
4. Ads will automatically display

### Ad Slot Info
- **Publisher ID**: ca-pub-5333095933532737
- **Ad Slot**: 9416992494
- **Ad Format**: Responsive Display

## ✅ Browser Compatibility

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers (iOS/Android)

## 🎯 Performance

- Smooth 60 FPS gameplay
- Optimized canvas rendering
- Minimal memory usage
- Fast loading time

## 🐛 Troubleshooting

**Ads not showing?**
- Make sure domain is approved in AdSense
- Check `ads.txt` is in root directory
- Test on live domain (not localhost)
- Wait 24-48 hours for new domains

**Game lag?**
- Close other browser tabs
- Update your browser
- Check GPU acceleration is enabled

**Touch controls not working?**
- Make sure `user-scalable=no` is in viewport meta tag
- Test on actual mobile device (not simulator)

## 📄 License

Free to use and modify for personal/commercial projects.

## 🎉 Credits

Created with HTML5 Canvas, vanilla JavaScript, and passion for gaming!

---

**Enjoy the game! 🛹🚌**
