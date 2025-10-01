const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Serve static files
app.use(express.static(path.join(__dirname)));

// Store post-its in memory (in production, use a database)
let postits = [];

// Socket.io connection handling
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);
    
    // Send existing post-its to new user
    socket.emit('initial-postits', postits);
    
    // Handle new post-it
    socket.on('postit-added', (postitData) => {
        console.log('New post-it received:', postitData);
        
        // Add unique ID and timestamp
        const postit = {
            ...postitData,
            id: postitData.id || Date.now() + Math.random(),
            timestamp: postitData.timestamp || new Date().toLocaleString()
        };
        
        // Store the post-it
        postits.push(postit);
        
        // Broadcast to all connected clients
        io.emit('postit-added', postit);
    });
    
    // Handle post-it deletion
    socket.on('postit-deleted', (postitId) => {
        console.log('Post-it deletion requested:', postitId);
        
        // Find and remove the post-it
        const index = postits.findIndex(p => p.id == postitId);
        if (index !== -1) {
            postits.splice(index, 1);
            console.log('Post-it deleted:', postitId);
            
            // Broadcast deletion to all connected clients
            io.emit('postit-deleted', postitId);
        } else {
            console.log('Post-it not found for deletion:', postitId);
        }
    });
    
    // Handle user joining
    socket.on('user-joined', (userData) => {
        console.log('User joined:', userData);
        socket.broadcast.emit('user-joined', userData);
    });
    
    // Handle disconnection
    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ 
        status: 'ok', 
        postitsCount: postits.length,
        connectedUsers: io.engine.clientsCount 
    });
});

// Start server
server.listen(PORT, () => {
    console.log(`PM Feedback Board server running on port ${PORT}`);
    console.log(`Environment: ${NODE_ENV}`);
    console.log(`Password: bowtie1234`);
    if (NODE_ENV === 'production') {
        console.log('Server is ready for production use!');
    }
});
