import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

// Serve static files
app.use('/static/*', serveStatic({ root: './' }))

// Main page
app.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>♟️ Chess Revolution - Placement Stratégique</title>
        <link rel="stylesheet" href="/static/styles.css">
    </head>
    <body>
        <div class="container">
            <!-- 🎯 Menu Screen -->
            <div id="menu-screen">
                <div class="logo">
                    <h1>♟️ Chess Revolution</h1>
                    <p>Réinventez les règles, créez votre stratégie</p>
                </div>

                <div class="menu-card">
                    <h2>⚙️ Configuration de la Partie</h2>
                    
                    <div class="menu-section">
                        <label for="time-control">⏱️ Temps par joueur</label>
                        <select id="time-control">
                            <option value="3">3 minutes ⚡</option>
                            <option value="5" selected>5 minutes 🎯</option>
                            <option value="10">10 minutes ♟️</option>
                            <option value="15">15 minutes 🏆</option>
                        </select>
                    </div>

                    <div class="menu-section">
                        <label for="ai-difficulty">🤖 Difficulté IA</label>
                        <select id="ai-difficulty">
                            <option value="easy">Facile 🌱</option>
                            <option value="medium" selected>Moyen 🎲</option>
                            <option value="hard">Difficile 🔥</option>
                        </select>
                    </div>

                    <div class="menu-buttons">
                        <button id="start-pvp" class="btn btn-primary">
                            👥 Joueur vs Joueur
                        </button>
                        <button id="start-ai" class="btn btn-secondary">
                            🤖 Jouer contre IA
                        </button>
                    </div>
                </div>
            </div>

            <!-- 🎮 Game Screen -->
            <div id="game-screen">
                <div class="game-board-container">
                    <!-- Black Player Info -->
                    <div class="player-info" id="black-info">
                        <div class="player-name">
                            <span>♟️</span>
                            <span>Noirs</span>
                        </div>
                        <div class="timer" id="black-timer">5:00</div>
                    </div>

                    <!-- Chess Board -->
                    <div class="board-wrapper">
                        <div id="chess-board"></div>
                    </div>

                    <!-- White Player Info -->
                    <div class="player-info active" id="white-info">
                        <div class="player-name">
                            <span>♙</span>
                            <span>Blancs</span>
                        </div>
                        <div class="timer" id="white-timer">5:00</div>
                    </div>
                </div>

                <!-- Game Sidebar -->
                <div class="game-sidebar">
                    <div class="game-info-card">
                        <div id="game-phase" class="game-phase setup-phase">
                            🎯 Phase de Placement
                        </div>
                        <div id="current-turn" class="current-turn white">
                            Tour des Blancs
                        </div>
                        <div id="pieces-to-place">
                            <!-- Pieces will be dynamically added here -->
                        </div>
                    </div>

                    <div class="game-info-card">
                        <div id="move-history">
                            <h3>📜 Historique</h3>
                            <div class="history-list">
                                <!-- Move history will be added here -->
                            </div>
                        </div>
                    </div>

                    <div class="game-info-card">
                        <div class="game-controls">
                            <button id="back-to-menu" class="btn-small btn-back">
                                ⬅️ Menu
                            </button>
                            <button id="new-game" class="btn-small btn-new">
                                🔄 Nouvelle
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <script src="/static/chess.js"></script>
    </body>
    </html>
  `)
})

export default app
