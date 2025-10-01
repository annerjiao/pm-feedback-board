class PMFeedbackBoard {
    constructor() {
        this.socket = null;
        this.isConnected = false;
        this.currentPostitType = null;
        this.postitCounter = 0;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.showPasswordModal();
    }

    setupEventListeners() {
        // Password modal
        document.getElementById('join-board').addEventListener('click', () => {
            this.handlePasswordSubmit();
        });

        document.getElementById('password-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handlePasswordSubmit();
            }
        });

        // Post-it buttons
        document.getElementById('add-good-postit').addEventListener('click', () => {
            this.showPostitModal('good');
        });

        document.getElementById('add-bad-postit').addEventListener('click', () => {
            this.showPostitModal('bad');
        });

        // Post-it modal
        document.getElementById('save-postit').addEventListener('click', () => {
            this.savePostit();
        });

        document.getElementById('cancel-postit').addEventListener('click', () => {
            this.hidePostitModal();
        });

        document.getElementById('postit-text').addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
                this.savePostit();
            }
        });
    }

    showPasswordModal() {
        document.getElementById('password-modal').classList.remove('hidden');
        document.getElementById('board-container').classList.add('hidden');
        document.getElementById('password-input').focus();
    }

    handlePasswordSubmit() {
        const password = document.getElementById('password-input').value;
        const correctPassword = 'bowtie1234';
        
        if (password === correctPassword) {
            document.getElementById('password-modal').classList.add('hidden');
            document.getElementById('board-container').classList.remove('hidden');
            this.connectToServer();
        } else {
            alert('Incorrect password. Please try again.');
            document.getElementById('password-input').value = '';
            document.getElementById('password-input').focus();
        }
    }

    connectToServer() {
        // Connect to Socket.IO server
        this.socket = io();
        
        this.socket.on('connect', () => {
            this.updateConnectionStatus(true);
            console.log('Connected to board server');
        });
        
        this.socket.on('disconnect', () => {
            this.updateConnectionStatus(false);
            console.log('Disconnected from board server');
        });
        
        this.socket.on('connect_error', (error) => {
            this.updateConnectionStatus(false);
            console.error('Connection error:', error);
        });
        
        // Listen for real-time events
        this.socket.on('postit-added', (postitData) => {
            this.addPostitToBoard(postitData);
        });
        
        this.socket.on('postit-deleted', (postitId) => {
            this.removePostitFromBoard(postitId);
        });
        
        this.socket.on('initial-postits', (postits) => {
            console.log('Received initial post-its:', postits);
            postits.forEach(postit => {
                this.addPostitToBoard(postit);
            });
        });
        
        this.socket.on('user-joined', (userData) => {
            console.log('User joined:', userData);
        });
    }


    updateConnectionStatus(connected) {
        this.isConnected = connected;
        const indicator = document.getElementById('status-indicator');
        const text = document.getElementById('status-text');
        
        if (connected) {
            indicator.classList.add('connected');
            text.textContent = 'Connected';
        } else {
            indicator.classList.remove('connected');
            text.textContent = 'Disconnected';
        }
    }

    showPostitModal(type) {
        this.currentPostitType = type;
        document.getElementById('postit-modal').classList.remove('hidden');
        document.getElementById('postit-text').focus();
        document.getElementById('postit-text').value = '';
    }

    hidePostitModal() {
        document.getElementById('postit-modal').classList.add('hidden');
        this.currentPostitType = null;
    }

    savePostit() {
        const text = document.getElementById('postit-text').value.trim();
        
        if (!text) {
            alert('Please enter some text for your post-it note.');
            return;
        }

        const postitData = {
            id: Date.now() + Math.random(),
            type: this.currentPostitType,
            content: text,
            timestamp: new Date().toLocaleString(),
            color: this.currentPostitType === 'good' ? 'pink' : 'purple'
        };

        // Emit to server
        this.socket.emit('postit-added', postitData);
        
        this.hidePostitModal();
    }

    addPostitToBoard(postitData) {
        const container = postitData.type === 'good' 
            ? document.getElementById('good-postits')
            : document.getElementById('bad-postits');

        const postitElement = document.createElement('div');
        postitElement.className = `postit ${postitData.color}`;
        postitElement.dataset.postitId = postitData.id;
        postitElement.innerHTML = `
            <div class="postit-header">
                <button class="delete-btn" onclick="pmBoard.deletePostit('${postitData.id}')" title="Delete post-it">×</button>
            </div>
            <div class="postit-content">${this.escapeHtml(postitData.content)}</div>
            <div class="postit-timestamp">${postitData.timestamp}</div>
        `;

        container.appendChild(postitElement);

        // Scroll to show the new post-it
        postitElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    deletePostit(postitId) {
        if (confirm('Are you sure you want to delete this post-it?')) {
            // Emit to server
            this.socket.emit('postit-deleted', postitId);
        }
    }

    removePostitFromBoard(postitId) {
        const postitElement = document.querySelector(`[data-postit-id="${postitId}"]`);
        if (postitElement) {
            // Add fade out animation
            postitElement.style.opacity = '0';
            postitElement.style.transform = 'scale(0.8)';
            postitElement.style.transition = 'all 0.3s ease';
            
            setTimeout(() => {
                postitElement.remove();
            }, 300);
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the board when the page loads
let pmBoard;
document.addEventListener('DOMContentLoaded', () => {
    pmBoard = new PMFeedbackBoard();
});

