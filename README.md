# Chess Tactics Trainer PWA

A lightweight Progressive Web App for training chess tactics on Android Go devices (like Caterpillar flip phones). Works completely offline with local progress tracking.

## ✨ Features

- 🎯 5,000 chess puzzles (expandable)
- 📱 Optimized for low-end Android devices
- 💾 Progress saved locally (IndexedDB)
- 🔌 Works completely offline
- 🚀 No app store required
- 📊 Progress tracking
- 💡 Hint system
- ⏭️ Skip puzzles
- 🔄 Reset functionality

## 📦 Files Included

- `index.html` - Main app interface
- `app.js` - Game logic and progress tracking
- `puzzles.js` - Puzzle database (10 samples, expand to 5000)
- `sw.js` - Service worker for offline functionality
- `manifest.json` - PWA manifest
- `icon-192.png` - App icon (192x192)
- `icon-512.png` - App icon (512x512)

## 🚀 How to Deploy

### Option 1: GitHub Pages (Recommended - FREE)

1. Create a GitHub account at github.com
2. Create a new repository (e.g., "chess-tactics-trainer")
3. Upload all files to the repository
4. Go to Settings → Pages
5. Select "Deploy from main branch"
6. Your app will be live at: `https://yourusername.github.io/chess-tactics-trainer/`

### Option 2: Netlify (Also FREE)

1. Sign up at netlify.com
2. Drag and drop all files to Netlify
3. Get instant URL like: `https://your-app.netlify.app`

### Option 3: Any Web Host

Upload all files to any web hosting service (must support HTTPS for PWA features).

## 📱 How Users Install the App

1. Open the URL in Chrome browser on Android
2. Chrome will show "Install app" or "Add to Home Screen" prompt
3. Tap "Install"
4. App icon appears on home screen
5. Opens like a native app (no browser UI)

**No Google Play Store needed!**

## 🧩 Adding Your 5,000 Puzzles

### Puzzle Format

Each puzzle in `puzzles.js` needs:

```javascript
{
    id: 1,                    // Unique number (1-5000)
    fen: 'rnbqkbnr/...',     // Board position in FEN notation
    toMove: 'w',              // 'w' for white, 'b' for black
    solution: [               // Array of correct moves
        { from: 'e2', to: 'e4' },
        { from: 'e7', to: 'e5' },
        // ... more moves
    ],
    theme: 'Fork'             // Optional category/hint
}
```

### FEN Notation Explained

FEN (Forsyth-Edwards Notation) describes chess positions:

- Pieces: `K`=King, `Q`=Queen, `R`=Rook, `B`=Bishop, `N`=Knight, `P`=Pawn
- Uppercase = White pieces, lowercase = black pieces
- Numbers = empty squares
- `/` = new rank (row)

**Example:** `rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR` = starting position

### Square Notation

Squares use algebraic notation (a1-h8):
- Files (columns): a, b, c, d, e, f, g, h (left to right)
- Ranks (rows): 1, 2, 3, 4, 5, 6, 7, 8 (bottom to top from white's view)

**Examples:** e4, d5, a1, h8

### Converting Your Puzzles

If you have puzzles in other formats:

**From PGN files:**
- Use lichess.org/analysis to paste PGN and copy FEN
- Use chess.com analysis board
- Use Chess.js library for batch conversion

**From puzzle books:**
- Set up position on lichess.org/editor
- Copy the FEN string
- Note the moves

**From databases:**
- Chesstempo exports to JSON (similar format)
- Lichess puzzle database available online
- Convert using Python chess libraries

### Example Conversion Script (Python)

```python
import chess
import json

puzzles = []
with open('your_puzzles.pgn') as f:
    # Process each puzzle
    game = chess.pgn.read_game(f)
    board = game.board()
    
    puzzle = {
        'id': 1,
        'fen': board.fen(),
        'toMove': 'w' if board.turn else 'b',
        'solution': [],
        'theme': 'Mate in 2'
    }
    
    # Extract moves
    for move in game.mainline_moves():
        puzzle['solution'].append({
            'from': chess.square_name(move.from_square),
            'to': chess.square_name(move.to_square)
        })
    
    puzzles.append(puzzle)

# Save to JavaScript file
with open('puzzles.js', 'w') as f:
    f.write('const PUZZLES = ')
    json.dump(puzzles, f, indent=2)
    f.write(';')
```

## 🎨 Customization

### Change Colors

Edit CSS variables in `index.html`:

```css
:root {
    --bg-dark: #1a1a2e;      /* Background */
    --accent: #e94560;        /* Accent color */
    --board-light: #f0d9b5;  /* Light squares */
    --board-dark: #b58863;   /* Dark squares */
}
```

### Change App Name

Edit in:
1. `index.html` - `<title>` and `<h1>`
2. `manifest.json` - `name` and `short_name`

## 🔧 Technical Details

### Browser Storage (IndexedDB)

- Stores solved puzzle IDs locally
- No server needed
- Data persists across sessions
- Automatic progress tracking

### Offline Functionality

- Service Worker caches all files
- Works without internet after first load
- Updates automatically when online

### Performance

- Lightweight (~50KB total)
- Fast load times on 2G/3G
- Low memory usage
- Optimized for Android Go

## 🐛 Troubleshooting

**"Add to Home Screen" doesn't appear:**
- Ensure site is served over HTTPS
- Check manifest.json is accessible
- Try Chrome Settings → Add to Home Screen manually

**Progress not saving:**
- Check browser storage isn't disabled
- Ensure IndexedDB is supported (Chrome 80+)
- Check browser console for errors

**Puzzles not loading:**
- Verify puzzles.js format is correct
- Check browser console for syntax errors
- Ensure PUZZLES array is defined

**App looks wrong on device:**
- Check viewport meta tag is present
- Test on actual device, not just emulator
- Verify CSS is loading properly

## 📈 Scaling to 5,000 Puzzles

The current `puzzles.js` has 10 samples. To add 5,000:

1. **File size**: ~500KB for 5,000 puzzles (acceptable)
2. **Performance**: IndexedDB handles thousands of records easily
3. **Loading**: Consider lazy-loading puzzles in chunks if needed
4. **Memory**: Current implementation is memory-efficient

**Optional optimization for 10,000+ puzzles:**
```javascript
// Split into multiple files
import('./puzzles-1-1000.js')
import('./puzzles-1001-2000.js')
// etc.
```

## 🎓 Learning Resources

- [FEN Notation Guide](https://en.wikipedia.org/wiki/Forsyth%E2%80%93Edwards_Notation)
- [Algebraic Notation](https://en.wikipedia.org/wiki/Algebraic_notation_(chess))
- [PWA Documentation](https://web.dev/progressive-web-apps/)
- [IndexedDB Guide](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)

## 📝 Future Enhancements

Possible additions:
- Difficulty levels (beginner/intermediate/advanced)
- Puzzle ratings
- Daily challenges
- Statistics and analytics
- Spaced repetition for failed puzzles
- Timer mode
- Themes (different board styles)

## 📄 License

Free to use and modify for personal and commercial projects.

## 🤝 Support

If you need help:
1. Check browser console for errors (F12)
2. Verify all files are uploaded correctly
3. Test in Chrome browser first
4. Ensure HTTPS is enabled

---

**Made for chess learners everywhere 🎯♟️**
