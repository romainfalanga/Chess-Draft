// ♟️ CHESS REVOLUTION - La poésie du placement stratégique
// Génération Z style avec des dégradés de ouf

class ChessGame {
  constructor() {
    this.board = this.createEmptyBoard();
    this.currentPlayer = 'white';
    this.gamePhase = 'setup'; // setup | playing | ended
    this.selectedSquare = null;
    this.selectedPiece = null;
    this.whitePiecesToPlace = this.getInitialPieces();
    this.blackPiecesToPlace = this.getInitialPieces();
    this.moveHistory = [];
    this.isAIMode = false;
    this.aiDifficulty = 'medium';
    
    // Timer settings
    this.timeControl = 5 * 60; // Default 5 minutes in seconds
    this.whiteTime = this.timeControl;
    this.blackTime = this.timeControl;
    this.timerInterval = null;
    this.gameStartTime = null;
    
    this.initializeBoard();
  }

  createEmptyBoard() {
    const board = [];
    for (let i = 0; i < 8; i++) {
      board[i] = [];
      for (let j = 0; j < 8; j++) {
        board[i][j] = null;
      }
    }
    return board;
  }

  getInitialPieces() {
    return {
      king: 1,
      queen: 1,
      rook: 2,
      bishop: 2,
      knight: 2
    };
  }

  initializeBoard() {
    // Place pawns in their initial positions
    for (let i = 0; i < 8; i++) {
      this.board[1][i] = { type: 'pawn', color: 'white' };
      this.board[6][i] = { type: 'pawn', color: 'black' };
    }
  }

  startGame(mode = 'pvp', timeControl = 5, difficulty = 'medium') {
    this.isAIMode = (mode === 'ai');
    this.aiDifficulty = difficulty;
    this.timeControl = timeControl * 60;
    this.whiteTime = this.timeControl;
    this.blackTime = this.timeControl;
    this.gamePhase = 'setup';
    this.currentPlayer = 'white';
    this.board = this.createEmptyBoard();
    this.initializeBoard();
    this.whitePiecesToPlace = this.getInitialPieces();
    this.blackPiecesToPlace = this.getInitialPieces();
    this.moveHistory = [];
    this.selectedSquare = null;
    this.selectedPiece = null;
    this.startTimer();
  }

  startTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
    
    this.gameStartTime = Date.now();
    this.timerInterval = setInterval(() => {
      if (this.gamePhase === 'ended') {
        clearInterval(this.timerInterval);
        return;
      }

      if (this.currentPlayer === 'white') {
        this.whiteTime--;
        if (this.whiteTime <= 0) {
          this.endGame('black', 'timeout');
        }
      } else {
        this.blackTime--;
        if (this.blackTime <= 0) {
          this.endGame('white', 'timeout');
        }
      }
      
      this.updateTimerDisplay();
    }, 1000);
  }

  updateTimerDisplay() {
    const formatTime = (seconds) => {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const whiteTimer = document.getElementById('white-timer');
    const blackTimer = document.getElementById('black-timer');
    
    if (whiteTimer) {
      whiteTimer.textContent = formatTime(this.whiteTime);
      whiteTimer.classList.toggle('time-warning', this.whiteTime < 30);
      whiteTimer.classList.toggle('time-critical', this.whiteTime < 10);
    }
    if (blackTimer) {
      blackTimer.textContent = formatTime(this.blackTime);
      blackTimer.classList.toggle('time-warning', this.blackTime < 30);
      blackTimer.classList.toggle('time-critical', this.blackTime < 10);
    }
  }

  placePiece(row, col, pieceType) {
    if (this.gamePhase !== 'setup') return false;

    const targetRow = this.currentPlayer === 'white' ? 0 : 7;
    if (row !== targetRow) return false;
    if (this.board[row][col] !== null) return false;

    const piecesAvailable = this.currentPlayer === 'white' 
      ? this.whitePiecesToPlace 
      : this.blackPiecesToPlace;

    if (piecesAvailable[pieceType] <= 0) return false;

    this.board[row][col] = { type: pieceType, color: this.currentPlayer };
    piecesAvailable[pieceType]--;

    // Check if all pieces are placed
    const allPiecesPlaced = Object.values(piecesAvailable).every(count => count === 0);
    
    if (allPiecesPlaced) {
      if (this.currentPlayer === 'white') {
        this.currentPlayer = 'black';
        // If AI mode and black just finished, start playing phase
        if (this.isAIMode) {
          this.gamePhase = 'playing';
          this.currentPlayer = 'white';
        }
      } else {
        // Both players finished placement
        this.gamePhase = 'playing';
        this.currentPlayer = 'white';
      }
    } else {
      // Switch player
      this.currentPlayer = this.currentPlayer === 'white' ? 'black' : 'white';
      
      // If AI mode and it's black's turn to place, auto-place
      if (this.isAIMode && this.currentPlayer === 'black') {
        setTimeout(() => this.aiPlacePieces(), 500);
      }
    }

    return true;
  }

  aiPlacePieces() {
    // Simple AI: place pieces in a random valid configuration
    const pieces = ['rook', 'knight', 'bishop', 'queen', 'king', 'bishop', 'knight', 'rook'];
    
    if (this.aiDifficulty === 'easy') {
      // Shuffle for easy mode
      for (let i = pieces.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
      }
    } else if (this.aiDifficulty === 'hard') {
      // Classical setup for hard mode
      pieces = ['rook', 'knight', 'bishop', 'queen', 'king', 'bishop', 'knight', 'rook'];
    } else {
      // Medium: slight randomization
      if (Math.random() > 0.5) {
        pieces = ['rook', 'knight', 'bishop', 'king', 'queen', 'bishop', 'knight', 'rook'];
      }
    }

    let col = 0;
    const placeNext = () => {
      if (col >= 8) {
        this.gamePhase = 'playing';
        this.currentPlayer = 'white';
        this.renderBoard();
        return;
      }

      const pieceType = pieces[col];
      this.board[7][col] = { type: pieceType, color: 'black' };
      this.blackPiecesToPlace[pieceType]--;
      col++;
      
      this.renderBoard();
      setTimeout(placeNext, 300);
    };

    placeNext();
  }

  movePiece(fromRow, fromCol, toRow, toCol) {
    if (this.gamePhase !== 'playing') return false;

    const piece = this.board[fromRow][fromCol];
    if (!piece || piece.color !== this.currentPlayer) return false;

    if (!this.isValidMove(fromRow, fromCol, toRow, toCol)) return false;

    // Capture piece if present
    const capturedPiece = this.board[toRow][toCol];
    
    // Make the move
    this.board[toRow][toCol] = piece;
    this.board[fromRow][fromCol] = null;

    // Pawn promotion
    if (piece.type === 'pawn') {
      if ((piece.color === 'white' && toRow === 7) || (piece.color === 'black' && toRow === 0)) {
        this.board[toRow][toCol] = { type: 'queen', color: piece.color };
      }
    }

    // Record move
    this.moveHistory.push({
      from: { row: fromRow, col: fromCol },
      to: { row: toRow, col: toCol },
      piece: piece.type,
      captured: capturedPiece ? capturedPiece.type : null,
      player: this.currentPlayer
    });

    // Check for checkmate or check
    const opponent = this.currentPlayer === 'white' ? 'black' : 'white';
    if (this.isKingCaptured(opponent)) {
      this.endGame(this.currentPlayer, 'checkmate');
      return true;
    }

    // Switch player
    this.currentPlayer = opponent;

    // AI move
    if (this.isAIMode && this.currentPlayer === 'black' && this.gamePhase === 'playing') {
      setTimeout(() => this.makeAIMove(), 500);
    }

    return true;
  }

  isValidMove(fromRow, fromCol, toRow, toCol) {
    const piece = this.board[fromRow][fromCol];
    if (!piece) return false;

    // Can't capture own pieces
    const targetPiece = this.board[toRow][toCol];
    if (targetPiece && targetPiece.color === piece.color) return false;

    // Can't move to same square
    if (fromRow === toRow && fromCol === toCol) return false;

    switch (piece.type) {
      case 'pawn':
        return this.isValidPawnMove(fromRow, fromCol, toRow, toCol, piece.color);
      case 'rook':
        return this.isValidRookMove(fromRow, fromCol, toRow, toCol);
      case 'knight':
        return this.isValidKnightMove(fromRow, fromCol, toRow, toCol);
      case 'bishop':
        return this.isValidBishopMove(fromRow, fromCol, toRow, toCol);
      case 'queen':
        return this.isValidQueenMove(fromRow, fromCol, toRow, toCol);
      case 'king':
        return this.isValidKingMove(fromRow, fromCol, toRow, toCol);
      default:
        return false;
    }
  }

  isValidPawnMove(fromRow, fromCol, toRow, toCol, color) {
    const direction = color === 'white' ? 1 : -1;
    const startRow = color === 'white' ? 1 : 6;
    const rowDiff = toRow - fromRow;
    const colDiff = Math.abs(toCol - fromCol);

    // Move forward one square
    if (colDiff === 0 && rowDiff === direction && !this.board[toRow][toCol]) {
      return true;
    }

    // Move forward two squares from start
    if (colDiff === 0 && fromRow === startRow && rowDiff === 2 * direction) {
      const middleRow = fromRow + direction;
      if (!this.board[middleRow][fromCol] && !this.board[toRow][toCol]) {
        return true;
      }
    }

    // Capture diagonally
    if (colDiff === 1 && rowDiff === direction && this.board[toRow][toCol]) {
      return true;
    }

    return false;
  }

  isValidRookMove(fromRow, fromCol, toRow, toCol) {
    if (fromRow !== toRow && fromCol !== toCol) return false;
    return this.isPathClear(fromRow, fromCol, toRow, toCol);
  }

  isValidKnightMove(fromRow, fromCol, toRow, toCol) {
    const rowDiff = Math.abs(toRow - fromRow);
    const colDiff = Math.abs(toCol - fromCol);
    return (rowDiff === 2 && colDiff === 1) || (rowDiff === 1 && colDiff === 2);
  }

  isValidBishopMove(fromRow, fromCol, toRow, toCol) {
    if (Math.abs(toRow - fromRow) !== Math.abs(toCol - fromCol)) return false;
    return this.isPathClear(fromRow, fromCol, toRow, toCol);
  }

  isValidQueenMove(fromRow, fromCol, toRow, toCol) {
    return this.isValidRookMove(fromRow, fromCol, toRow, toCol) || 
           this.isValidBishopMove(fromRow, fromCol, toRow, toCol);
  }

  isValidKingMove(fromRow, fromCol, toRow, toCol) {
    const rowDiff = Math.abs(toRow - fromRow);
    const colDiff = Math.abs(toCol - fromCol);
    return rowDiff <= 1 && colDiff <= 1;
  }

  isPathClear(fromRow, fromCol, toRow, toCol) {
    const rowStep = toRow === fromRow ? 0 : (toRow > fromRow ? 1 : -1);
    const colStep = toCol === fromCol ? 0 : (toCol > fromCol ? 1 : -1);
    
    let currentRow = fromRow + rowStep;
    let currentCol = fromCol + colStep;

    while (currentRow !== toRow || currentCol !== toCol) {
      if (this.board[currentRow][currentCol] !== null) {
        return false;
      }
      currentRow += rowStep;
      currentCol += colStep;
    }

    return true;
  }

  isKingCaptured(color) {
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const piece = this.board[row][col];
        if (piece && piece.type === 'king' && piece.color === color) {
          return false;
        }
      }
    }
    return true;
  }

  makeAIMove() {
    if (this.gamePhase !== 'playing' || this.currentPlayer !== 'black') return;

    const moves = this.getAllValidMoves('black');
    if (moves.length === 0) {
      this.endGame('white', 'no-moves');
      return;
    }

    let selectedMove;
    
    if (this.aiDifficulty === 'easy') {
      // Random move
      selectedMove = moves[Math.floor(Math.random() * moves.length)];
    } else if (this.aiDifficulty === 'hard') {
      // Prioritize captures and center control
      const captureMoves = moves.filter(m => this.board[m.toRow][m.toCol] !== null);
      if (captureMoves.length > 0) {
        selectedMove = captureMoves[Math.floor(Math.random() * captureMoves.length)];
      } else {
        const centerMoves = moves.filter(m => 
          m.toRow >= 3 && m.toRow <= 4 && m.toCol >= 3 && m.toCol <= 4
        );
        selectedMove = centerMoves.length > 0 
          ? centerMoves[Math.floor(Math.random() * centerMoves.length)]
          : moves[Math.floor(Math.random() * moves.length)];
      }
    } else {
      // Medium: slight preference for captures
      const captureMoves = moves.filter(m => this.board[m.toRow][m.toCol] !== null);
      if (captureMoves.length > 0 && Math.random() > 0.3) {
        selectedMove = captureMoves[Math.floor(Math.random() * captureMoves.length)];
      } else {
        selectedMove = moves[Math.floor(Math.random() * moves.length)];
      }
    }

    this.movePiece(selectedMove.fromRow, selectedMove.fromCol, selectedMove.toRow, selectedMove.toCol);
    this.renderBoard();
  }

  getAllValidMoves(color) {
    const moves = [];
    
    for (let fromRow = 0; fromRow < 8; fromRow++) {
      for (let fromCol = 0; fromCol < 8; fromCol++) {
        const piece = this.board[fromRow][fromCol];
        if (!piece || piece.color !== color) continue;

        for (let toRow = 0; toRow < 8; toRow++) {
          for (let toCol = 0; toCol < 8; toCol++) {
            if (this.isValidMove(fromRow, fromCol, toRow, toCol)) {
              moves.push({ fromRow, fromCol, toRow, toCol });
            }
          }
        }
      }
    }

    return moves;
  }

  endGame(winner, reason) {
    this.gamePhase = 'ended';
    clearInterval(this.timerInterval);
    
    let message = '';
    if (reason === 'checkmate') {
      message = `Échec et mat ! ${winner === 'white' ? 'Blancs' : 'Noirs'} gagnent !`;
    } else if (reason === 'timeout') {
      message = `Temps écoulé ! ${winner === 'white' ? 'Blancs' : 'Noirs'} gagnent !`;
    } else if (reason === 'no-moves') {
      message = `Aucun coup possible ! ${winner === 'white' ? 'Blancs' : 'Noirs'} gagnent !`;
    }

    setTimeout(() => {
      alert(message);
    }, 100);
  }

  renderBoard() {
    const boardElement = document.getElementById('chess-board');
    if (!boardElement) return;

    boardElement.innerHTML = '';

    for (let row = 7; row >= 0; row--) {
      for (let col = 0; col < 8; col++) {
        const square = document.createElement('div');
        square.className = 'square';
        square.className += (row + col) % 2 === 0 ? ' light' : ' dark';
        square.dataset.row = row;
        square.dataset.col = col;

        // Highlight valid placement squares during setup
        if (this.gamePhase === 'setup' && this.selectedPiece) {
          const targetRow = this.currentPlayer === 'white' ? 0 : 7;
          if (row === targetRow && !this.board[row][col]) {
            square.classList.add('valid-placement');
          }
        }

        // Highlight selected square
        if (this.selectedSquare && this.selectedSquare.row === row && this.selectedSquare.col === col) {
          square.classList.add('selected');
        }

        const piece = this.board[row][col];
        if (piece) {
          const pieceElement = document.createElement('div');
          pieceElement.className = `piece ${piece.color}`;
          pieceElement.textContent = this.getPieceSymbol(piece.type, piece.color);
          pieceElement.draggable = true;
          square.appendChild(pieceElement);
        }

        square.addEventListener('click', (e) => this.handleSquareClick(row, col, e));
        boardElement.appendChild(square);
      }
    }

    this.updateGameInfo();
    this.updateMoveHistory();
  }

  getPieceSymbol(type, color) {
    const symbols = {
      white: {
        king: '♔',
        queen: '♕',
        rook: '♖',
        bishop: '♗',
        knight: '♘',
        pawn: '♙'
      },
      black: {
        king: '♚',
        queen: '♛',
        rook: '♜',
        bishop: '♝',
        knight: '♞',
        pawn: '♟'
      }
    };
    return symbols[color][type];
  }

  handleSquareClick(row, col, event) {
    if (this.gamePhase === 'setup') {
      if (this.selectedPiece) {
        if (this.placePiece(row, col, this.selectedPiece)) {
          this.selectedPiece = null;
          this.renderBoard();
        }
      }
    } else if (this.gamePhase === 'playing') {
      if (this.isAIMode && this.currentPlayer === 'black') return;

      const piece = this.board[row][col];
      
      if (this.selectedSquare) {
        // Try to move
        if (this.movePiece(this.selectedSquare.row, this.selectedSquare.col, row, col)) {
          this.selectedSquare = null;
          this.renderBoard();
        } else if (piece && piece.color === this.currentPlayer) {
          // Select different piece
          this.selectedSquare = { row, col };
          this.renderBoard();
        } else {
          this.selectedSquare = null;
          this.renderBoard();
        }
      } else if (piece && piece.color === this.currentPlayer) {
        // Select piece
        this.selectedSquare = { row, col };
        this.renderBoard();
      }
    }
  }

  updateGameInfo() {
    const phaseElement = document.getElementById('game-phase');
    const turnElement = document.getElementById('current-turn');
    const piecesElement = document.getElementById('pieces-to-place');

    if (phaseElement) {
      if (this.gamePhase === 'setup') {
        phaseElement.textContent = '🎯 Phase de Placement';
        phaseElement.className = 'game-phase setup-phase';
      } else if (this.gamePhase === 'playing') {
        phaseElement.textContent = '♟️ Partie en Cours';
        phaseElement.className = 'game-phase playing-phase';
      } else {
        phaseElement.textContent = '🏁 Partie Terminée';
        phaseElement.className = 'game-phase ended-phase';
      }
    }

    if (turnElement) {
      const playerName = this.currentPlayer === 'white' ? 'Blancs' : 'Noirs';
      turnElement.textContent = `Tour des ${playerName}`;
      turnElement.className = `current-turn ${this.currentPlayer}`;
    }

    // Update player info active state
    const whiteInfo = document.getElementById('white-info');
    const blackInfo = document.getElementById('black-info');
    if (whiteInfo && blackInfo) {
      if (this.currentPlayer === 'white') {
        whiteInfo.classList.add('active');
        blackInfo.classList.remove('active');
      } else {
        blackInfo.classList.add('active');
        whiteInfo.classList.remove('active');
      }
    }

    if (piecesElement && this.gamePhase === 'setup') {
      const pieces = this.currentPlayer === 'white' ? this.whitePiecesToPlace : this.blackPiecesToPlace;
      piecesElement.innerHTML = '<h3>Pièces à placer:</h3>';
      
      Object.entries(pieces).forEach(([type, count]) => {
        if (count > 0) {
          const btn = document.createElement('button');
          btn.className = `piece-button ${this.selectedPiece === type ? 'selected' : ''}`;
          btn.textContent = `${this.getPieceSymbol(type, this.currentPlayer)} × ${count}`;
          btn.onclick = () => {
            this.selectedPiece = type;
            this.renderBoard();
          };
          piecesElement.appendChild(btn);
        }
      });
    } else if (piecesElement) {
      piecesElement.innerHTML = '';
    }
  }

  updateMoveHistory() {
    const historyElement = document.getElementById('move-history');
    if (!historyElement) return;

    historyElement.innerHTML = '<h3>📜 Historique</h3>';
    
    const historyList = document.createElement('div');
    historyList.className = 'history-list';
    
    this.moveHistory.forEach((move, index) => {
      const moveElement = document.createElement('div');
      moveElement.className = 'history-move';
      
      const notation = this.getMoveNotation(move);
      moveElement.textContent = `${index + 1}. ${notation}`;
      
      historyList.appendChild(moveElement);
    });
    
    historyElement.appendChild(historyList);
    historyList.scrollTop = historyList.scrollHeight;
  }

  getMoveNotation(move) {
    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const pieceSymbol = this.getPieceSymbol(move.piece, move.player);
    const from = `${files[move.from.col]}${move.from.row + 1}`;
    const to = `${files[move.to.col]}${move.to.row + 1}`;
    const capture = move.captured ? 'x' : '-';
    return `${pieceSymbol}${from}${capture}${to}`;
  }
}

// Initialize game when page loads
let game;

document.addEventListener('DOMContentLoaded', () => {
  game = new ChessGame();
  game.renderBoard();
  
  // Menu handlers
  document.getElementById('start-pvp')?.addEventListener('click', () => {
    const timeControl = parseInt(document.getElementById('time-control').value);
    game.startGame('pvp', timeControl);
    game.renderBoard();
    document.getElementById('menu-screen').style.display = 'none';
    document.getElementById('game-screen').style.display = 'flex';
  });

  document.getElementById('start-ai')?.addEventListener('click', () => {
    const timeControl = parseInt(document.getElementById('time-control').value);
    const difficulty = document.getElementById('ai-difficulty').value;
    game.startGame('ai', timeControl, difficulty);
    game.renderBoard();
    document.getElementById('menu-screen').style.display = 'none';
    document.getElementById('game-screen').style.display = 'flex';
  });

  document.getElementById('back-to-menu')?.addEventListener('click', () => {
    if (confirm('Quitter la partie en cours ?')) {
      if (game.timerInterval) {
        clearInterval(game.timerInterval);
      }
      document.getElementById('menu-screen').style.display = 'flex';
      document.getElementById('game-screen').style.display = 'none';
    }
  });

  document.getElementById('new-game')?.addEventListener('click', () => {
    if (confirm('Nouvelle partie ?')) {
      if (game.timerInterval) {
        clearInterval(game.timerInterval);
      }
      document.getElementById('menu-screen').style.display = 'flex';
      document.getElementById('game-screen').style.display = 'none';
    }
  });
});
