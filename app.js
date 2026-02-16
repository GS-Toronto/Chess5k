// Chess piece Unicode symbols
const PIECES = {
    'K': '♔', 'Q': '♕', 'R': '♖', 'B': '♗', 'N': '♘', 'P': '♙',
    'k': '♚', 'q': '♛', 'r': '♜', 'b': '♝', 'n': '♞', 'p': '♟'
};

// Game state
let currentPuzzle = null;
let currentBoard = [];
let selectedSquare = null;
let moveHistory = [];
let solvedPuzzles = new Set();
let db = null;

// Initialize IndexedDB
function initDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open('ChessPuzzlesDB', 1);
        
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
            db = request.result;
            resolve(db);
        };
        
        request.onupgradeneeded = (event) => {
            const db = event.target.result;
            if (!db.objectStoreNames.contains('progress')) {
                db.createObjectStore('progress', { keyPath: 'id' });
            }
        };
    });
}

// Load solved puzzles from IndexedDB
async function loadProgress() {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(['progress'], 'readonly');
        const store = transaction.objectStore('progress');
        const request = store.getAll();
        
        request.onsuccess = () => {
            const records = request.result;
            solvedPuzzles = new Set(records.map(r => r.id));
            updateProgressBar();
            resolve();
        };
        request.onerror = () => reject(request.error);
    });
}

// Save puzzle as solved
async function markPuzzleSolved(puzzleId) {
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(['progress'], 'readwrite');
        const store = transaction.objectStore('progress');
        const request = store.put({ 
            id: puzzleId, 
            solvedAt: new Date().toISOString() 
        });
        
        request.onsuccess = () => {
            solvedPuzzles.add(puzzleId);
            updateProgressBar();
            resolve();
        };
        request.onerror = () => reject(request.error);
    });
}

// Update progress bar
function updateProgressBar() {
    const progress = (solvedPuzzles.size / PUZZLES.length) * 100;
    document.getElementById('progressBar').style.width = `${progress}%`;
    document.getElementById('stats').textContent = 
        `${solvedPuzzles.size} of ${PUZZLES.length} puzzles solved`;
}

// Parse FEN string to board array
function fenToBoard(fen) {
    const rows = fen.split(' ')[0].split('/');
    const board = [];
    
    for (let row of rows) {
        const boardRow = [];
        for (let char of row) {
            if (isNaN(char)) {
                boardRow.push(char);
            } else {
                for (let i = 0; i < parseInt(char); i++) {
                    boardRow.push(null);
                }
            }
        }
        board.push(boardRow);
    }
    
    return board;
}

// Get next unsolved puzzle
function getNextPuzzle() {
    const unsolved = PUZZLES.filter(p => !solvedPuzzles.has(p.id));
    if (unsolved.length === 0) {
        showFeedback('🎉 All puzzles completed!', 'You\'ve mastered them all!', 'correct');
        return null;
    }
    return unsolved[Math.floor(Math.random() * unsolved.length)];
}

// Initialize new puzzle
function loadPuzzle(puzzle) {
    currentPuzzle = puzzle;
    currentBoard = fenToBoard(puzzle.fen);
    selectedSquare = null;
    moveHistory = [];
    
    renderBoard();
    
    const toMove = puzzle.toMove === 'w' ? 'White' : 'Black';
    document.getElementById('toMove').textContent = `${toMove} to move`;
    document.getElementById('hint').textContent = puzzle.theme || 'Find the best move';
    showFeedback('Select a piece to move', '');
}

// Render the chessboard
function renderBoard() {
    const board = document.getElementById('chessboard');
    board.innerHTML = '';
    
    // Determine if we should flip the board (black's perspective)
    const flipBoard = currentPuzzle && currentPuzzle.toMove === 'b';
    
    // Create all squares first
    const squares = [];
    
    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const square = document.createElement('div');
            square.className = 'square';
            square.className += (row + col) % 2 === 0 ? ' light' : ' dark';
            square.dataset.row = row;
            square.dataset.col = col;
            
            const piece = currentBoard[row][col];
            if (piece) {
                const pieceSpan = document.createElement('span');
                pieceSpan.textContent = PIECES[piece];
                pieceSpan.className = piece === piece.toUpperCase() ? 'white-piece' : 'black-piece';
                square.appendChild(pieceSpan);
            }
            
            square.addEventListener('click', () => handleSquareClick(row, col));
            squares.push(square);
        }
    }
    
    // If flipping for black's perspective, reverse the order
    if (flipBoard) {
        squares.reverse();
    }
    
    // Add squares to board in correct order
    squares.forEach(square => board.appendChild(square));
}

// Handle square click
function handleSquareClick(row, col) {
    const piece = currentBoard[row][col];
    
    // If a piece is selected, try to move
    if (selectedSquare) {
        const [fromRow, fromCol] = selectedSquare;
        const move = {
            from: toAlgebraic(fromRow, fromCol),
            to: toAlgebraic(row, col)
        };
        
        checkMove(move);
        clearSelection();
    } 
    // Select a piece
    else if (piece) {
        const isWhitePiece = piece === piece.toUpperCase();
        const shouldMoveWhite = currentPuzzle.toMove === 'w';
        
        if (isWhitePiece === shouldMoveWhite) {
            selectedSquare = [row, col];
            highlightSquare(row, col);
        }
    }
}

// Convert row/col to algebraic notation (e.g., e4)
function toAlgebraic(row, col) {
    const files = 'abcdefgh';
    return files[col] + (8 - row);
}

// Highlight selected square
function highlightSquare(row, col) {
    document.querySelectorAll('.square').forEach(sq => sq.classList.remove('selected'));
    const square = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
    if (square) square.classList.add('selected');
}

// Clear selection
function clearSelection() {
    selectedSquare = null;
    document.querySelectorAll('.square').forEach(sq => {
        sq.classList.remove('selected', 'valid-move');
    });
}

// Check if move is correct
function checkMove(move) {
    const solution = currentPuzzle.solution[moveHistory.length];
    
    if (!solution) {
        showFeedback('No more moves!', 'Puzzle already solved', 'correct');
        return;
    }
    
    // Check if move matches solution
    if (move.from === solution.from && move.to === solution.to) {
        // Correct move!
        executeMove(move);
        moveHistory.push(move);
        
        if (moveHistory.length === currentPuzzle.solution.length) {
            // Puzzle solved!
            markPuzzleSolved(currentPuzzle.id);
            showFeedback('✓ Correct!', 'Puzzle solved! Loading next...', 'correct');
            setTimeout(() => {
                const nextPuzzle = getNextPuzzle();
                if (nextPuzzle) loadPuzzle(nextPuzzle);
            }, 2000);
        } else {
            showFeedback('✓ Good move!', `${currentPuzzle.solution.length - moveHistory.length} moves remaining`, 'correct');
            // Make opponent's response
            setTimeout(() => {
                const opponentMove = currentPuzzle.solution[moveHistory.length];
                if (opponentMove) {
                    executeMove(opponentMove);
                    moveHistory.push(opponentMove);
                    renderBoard();
                }
            }, 500);
        }
    } else {
        // Wrong move
        showFeedback('✗ Not quite', 'Try again or use a hint', 'incorrect');
        // Reset to start of puzzle
        setTimeout(() => {
            currentBoard = fenToBoard(currentPuzzle.fen);
            moveHistory = [];
            renderBoard();
        }, 1500);
    }
}

// Execute a move on the board
function executeMove(move) {
    const fromPos = algebraicToRowCol(move.from);
    const toPos = algebraicToRowCol(move.to);
    
    currentBoard[toPos.row][toPos.col] = currentBoard[fromPos.row][fromPos.col];
    currentBoard[fromPos.row][fromPos.col] = null;
    
    renderBoard();
}

// Convert algebraic notation to row/col
function algebraicToRowCol(pos) {
    const files = 'abcdefgh';
    return {
        row: 8 - parseInt(pos[1]),
        col: files.indexOf(pos[0])
    };
}

// Show feedback message
function showFeedback(main, detail, type = '') {
    const feedback = document.getElementById('feedback');
    feedback.className = 'feedback ' + type;
    feedback.innerHTML = `
        <div class="feedback-text">${main}</div>
        ${detail ? `<div class="feedback-detail">${detail}</div>` : ''}
    `;
}

// Button handlers
document.getElementById('hintBtn').addEventListener('click', () => {
    if (!currentPuzzle) return;
    
    const nextMove = currentPuzzle.solution[moveHistory.length];
    if (nextMove) {
        const from = algebraicToRowCol(nextMove.from);
        const to = algebraicToRowCol(nextMove.to);
        
        // Highlight the squares
        highlightSquare(from.row, from.col);
        const toSquare = document.querySelector(`[data-row="${to.row}"][data-col="${to.col}"]`);
        if (toSquare) toSquare.classList.add('valid-move');
        
        showFeedback('💡 Hint', `Move from ${nextMove.from} to ${nextMove.to}`);
    }
});

document.getElementById('skipBtn').addEventListener('click', () => {
    const nextPuzzle = getNextPuzzle();
    if (nextPuzzle) {
        loadPuzzle(nextPuzzle);
        showFeedback('Skipped', 'Loading new puzzle...');
    }
});

document.getElementById('retryBtn').addEventListener('click', () => {
    if (currentPuzzle) {
        currentBoard = fenToBoard(currentPuzzle.fen);
        moveHistory = [];
        renderBoard();
        clearSelection();
        showFeedback('Reset', 'Try again!');
    }
});

// Initialize app
async function init() {
    try {
        await initDB();
        await loadProgress();
        
        const firstPuzzle = getNextPuzzle();
        if (firstPuzzle) {
            loadPuzzle(firstPuzzle);
        }
    } catch (error) {
        console.error('Initialization error:', error);
        showFeedback('Error loading app', 'Please refresh the page', 'incorrect');
    }
}

// Start the app
init();
