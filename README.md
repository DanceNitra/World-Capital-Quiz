# World Capital Quiz - Static Version

A stunning, interactive geography quiz that tests your knowledge of world capitals. This is a static HTML/CSS/JavaScript version that can be hosted on GitHub Pages, Netlify, Vercel, or any static hosting service.

## Features

- **Beautiful UI**: Modern gradient design with animated background elements
- **Interactive Gameplay**: Type answers, get hints, skip questions
- **Game Mechanics**:
  - Score tracking with animations
  - Lives system (3 lives)
  - Streak counter with visual feedback
  - Hint system (reveals first half of capital)
  - Skip functionality (with penalty)
- **Visual Effects**:
  - Confetti explosions for correct answers
  - Typing animation for country names
  - Pulse animations for streaks
  - Explosion effects on game over
  - Smooth transitions and feedback

## How to Play

1. **Start**: The game begins automatically when you open the page
2. **Answer**: Type the capital of the displayed country in the input field
3. **Submit**: Press Enter or click "Submit Answer"
4. **Hints**: Click "Get Hint" to reveal part of the capital (uses 1 hint per question)
5. **Skip**: Click "Skip Question" to skip (costs 1 life)
6. **Win**: Try to get the highest score before losing all 3 lives!

## Deployment on GitHub Pages

### Method 1: Simple Deployment
1. Create a new repository on GitHub
2. Upload all files from the `WorldCapitalQuizStatic` folder to the repository
3. Go to repository Settings → Pages
4. Under "Source", select "Deploy from a branch"
5. Select the `main` branch and `/ (root)` folder
6. Click "Save"
7. Your site will be available at `https://[your-username].github.io/[repository-name]/`

### Method 2: Using GitHub Desktop
1. Clone this repository to your computer
2. Copy the `WorldCapitalQuizStatic` folder contents to the repository
3. Commit and push changes
4. Enable GitHub Pages in repository settings as above

## Local Testing

Simply open `index.html` in any modern web browser. No server required!

## File Structure

```
WorldCapitalQuizStatic/
├── index.html          # Main HTML file
├── style.css           # Stunning CSS styles with animations
├── script.js           # Game logic and interactions
├── data.js             # Quiz data (240+ countries)
└── README.md           # This file
```

## Data Source

The quiz data comes from `capitals.csv` with 240+ countries and their capitals. The data has been:
- Filtered to remove entries with missing capitals
- Converted to JavaScript array format
- Embedded for instant loading

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Opera 47+

## Customization

### Changing Colors
Edit `style.css` to modify the color scheme:
- Main gradient: `background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);`
- Accent colors: `#00dbde` (cyan), `#fc00ff` (magenta), `#ff416c` (red)

### Adding More Countries
Edit `data.js` to add more country-capital pairs:
```javascript
{ id: 999, country: "New Country", capital: "New Capital" }
```

### Adjusting Difficulty
In `script.js`, modify the hint calculation:
```javascript
const hintLength = Math.ceil(capital.length / 2); // Current: shows 50%
// Change to: Math.ceil(capital.length / 3) // Shows 33%
```

## Performance

- **Fast Loading**: All data embedded, no external API calls
- **Smooth Animations**: Uses CSS animations and Web Animations API
- **Responsive Design**: Works on desktop and mobile devices
- **No Dependencies**: Pure vanilla JavaScript, no frameworks required

## License

This project is open source and available for personal and educational use.

## Credits

- Design inspired by modern web UI trends
- Country data from public domain sources
- Icons from Font Awesome
- Fonts from Google Fonts

## Support

If you encounter any issues:
1. Check browser console for errors (F12 → Console)
2. Ensure all files are in the same directory
3. Try clearing browser cache
4. Open an issue on GitHub if problems persist

Enjoy testing your geography knowledge! 🌍✨
