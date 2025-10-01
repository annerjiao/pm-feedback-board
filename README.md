# PM Feedback Board

A simple collaborative whiteboard for PM feedback sessions. Users can add pink post-its to the "Good PM" side and purple post-its to the "Bad PM" side.

## Features

- 🔐 Password protection (password: `feedback123`)
- 🎨 Two-sided board: Good PM vs Bad PM
- 📝 Pink post-its for positive feedback
- 💜 Purple post-its for constructive feedback
- ⚡ Real-time collaboration using WebSockets
- 📱 Responsive design for mobile and desktop
- 🚫 No edit/delete functionality (as requested)

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

3. Open your browser and go to:
   ```
   http://localhost:3000
   ```

4. Enter the password: `feedback123`

5. Start adding post-its!

## How to Use

1. **Access the board**: Enter the password `feedback123`
2. **Add positive feedback**: Click the pink "Add Pink Post-it" button under "Good PM"
3. **Add constructive feedback**: Click the purple "Add Purple Post-it" button under "Bad PM"
4. **Type your feedback**: Enter your text and press Enter or click Save
5. **Real-time updates**: All users viewing the board will see new post-its appear instantly

## Technical Details

- **Frontend**: Vanilla HTML, CSS, and JavaScript
- **Backend**: Node.js with Express
- **Real-time**: Socket.IO for WebSocket communication
- **Styling**: Modern CSS with gradients and animations
- **Password**: Simple client-side password protection

## Development

To run in development mode with auto-restart:
```bash
npm run dev
```

## Customization

- **Password**: Change the password in `script.js` (line 66) and `server.js`
- **Colors**: Modify the CSS gradients in `styles.css`
- **Port**: Change the PORT variable in `server.js`

## Browser Support

Works in all modern browsers that support:
- ES6+ JavaScript
- CSS Grid
- WebSockets (via Socket.IO)

Enjoy your PM feedback sessions! 🎉
