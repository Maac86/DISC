/**
 * DISC Application - Main Controller
 * Handles navigation, quiz flow, PDF upload, and results display
 */

class DISCApp {
    constructor() {
        this.currentSection = 'home';
        this.currentQuestion = 0;
        this.answers = [];
        this.profile = null;
        this.userName = '';

        this.init();
    }

    init() {
        // Initialize answers array
        this.answers = DISC_QUESTIONS.map(q => ({
            groupId: q.id,
            most: null,
            least: null
        }));

        // Load saved progress
        this.loadProgress();

        // Setup navigation
        this.setupNavigation();

        // Setup download button
        const downloadBtn = document.getElementById('btn-download-tpl');
        if (downloadBtn) {
            downloadBtn.addEventListener('click', () => {
                discPdfGenerator.generateQuestionnaire();
            });
        }

        // Setup report actions
        const printBtn = document.getElementById('btn-print');
        if (printBtn) {
            printBtn.addEventListener('click', () => {
                discReport.printReport();
            });
        }

        const copyWordBtn = document.getElementById('btn-copy-word');
        if (copyWordBtn) {
            copyWordBtn.addEventListener('click', async () => {
                const success = await discReport.copyReportToClipboard();
                if (success) {
                    this.showToast('¡Reporte copiado! Ya puedes pegarlo en Word.', 'info');
                } else {
                    this.showToast('Error al copiar el reporte.', 'error');
                }
            });
        }

        // Setup quiz
        this.setupQuiz();

        // Setup PDF upload
        this.setupPdfUpload();

        // Render initial state
        this.renderCurrentQuestion();
        this.updateProgress();

        // Animate landing on load
        this.animateLanding();
    }

    // ===== NAVIGATION =====

    setupNavigation() {
        document.querySelectorAll('[data-section]').forEach(btn => {
            btn.addEventListener('click', () => {
                this.navigateTo(btn.dataset.section);
            });
        });
    }

    navigateTo(section) {
        // Hide all sections
        document.querySelectorAll('.section').forEach(s => {
            s.classList.remove('active');
        });

        // Remove active from nav
        document.querySelectorAll('.nav-btn').forEach(b => {
            b.classList.remove('active');
        });

        // Show target section
        const target = document.getElementById(`section-${section}`);
        if (target) {
            target.classList.add('active');
        }

        // Activate nav button
        const navBtn = document.querySelector(`.nav-btn[data-section="${section}"]`);
        if (navBtn) navBtn.classList.add('active');

        this.currentSection = section;

        // If going to results, render charts
        if (section === 'results' && this.profile) {
            this.renderResults();
        }
    }

    // ===== QUIZ =====

    setupQuiz() {
        const prevBtn = document.getElementById('btn-prev');
        const nextBtn = document.getElementById('btn-next');
        const finishBtn = document.getElementById('btn-finish');

        if (prevBtn) prevBtn.addEventListener('click', () => this.prevQuestion());
        if (nextBtn) nextBtn.addEventListener('click', () => this.nextQuestion());
        if (finishBtn) finishBtn.addEventListener('click', () => this.finishQuiz());
    }

    renderCurrentQuestion() {
        const question = DISC_QUESTIONS[this.currentQuestion];
        if (!question) return;

        const container = document.getElementById('question-container');
        if (!container) return;

        const answer = this.answers[this.currentQuestion];

        // Update question counter
        const counter = document.getElementById('question-counter');
        if (counter) {
            counter.textContent = `Grupo ${question.id} de 20`;
        }

        const isMostSection = question.type === 'most';
        const sectionTitle = isMostSection ? 'Me considero MÁS:' : 'Me considero MENOS:';
        const instruction = isMostSection ?
            'Selecciona la palabra que <strong>MÁS</strong> te describe:' :
            'Selecciona la palabra que <strong>MENOS</strong> te describe:';

        // Build question HTML
        container.innerHTML = `
            <div class="question-card animate-in">
                <h3 class="section-title-mini ${isMostSection ? 'most' : 'least'}">${sectionTitle}</h3>
                <p class="question-instruction">${instruction}</p>
                <div class="word-grid-cleaver">
                    ${question.words.map((word, idx) => {
            const isSelected = isMostSection ?
                answer.most === word.dimension :
                answer.least === word.dimension;

            return `
                        <div class="word-card-cleaver ${isSelected ? 'active' : ''}"
                             onclick="app.selectWord(${this.currentQuestion}, '${word.dimension}')">
                            <span class="word-number">${idx + 1}</span>
                            <span class="word-text">${word.text}</span>
                            <div class="word-check">${isSelected ? '✓' : ''}</div>
                        </div>`;
        }).join('')}
                </div>
            </div>
        `;

        // Update navigation buttons
        this.updateNavButtons();
        this.updateProgress();
    }

    selectWord(questionIndex, dimension) {
        const question = DISC_QUESTIONS[questionIndex];
        const answer = this.answers[questionIndex];
        const type = question.type; // 'most' or 'least'

        if (type === 'most') {
            answer.most = answer.most === dimension ? null : dimension;
        } else {
            answer.least = answer.least === dimension ? null : dimension;
        }

        // Re-render
        this.renderCurrentQuestion();
        this.saveProgress();
    }

    nextQuestion() {
        const question = DISC_QUESTIONS[this.currentQuestion];
        const answer = this.answers[this.currentQuestion];

        const isAnswered = question.type === 'most' ? answer.most : answer.least;

        if (!isAnswered) {
            this.showToast('Selecciona una opción antes de continuar', 'warning');
            return;
        }

        if (this.currentQuestion < DISC_QUESTIONS.length - 1) {
            this.currentQuestion++;
            this.renderCurrentQuestion();
        }
    }

    prevQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.renderCurrentQuestion();
        }
    }

    updateNavButtons() {
        const prevBtn = document.getElementById('btn-prev');
        const nextBtn = document.getElementById('btn-next');
        const finishBtn = document.getElementById('btn-finish');

        if (prevBtn) prevBtn.disabled = this.currentQuestion === 0;

        if (nextBtn && finishBtn) {
            if (this.currentQuestion === DISC_QUESTIONS.length - 1) {
                nextBtn.style.display = 'none';
                finishBtn.style.display = 'flex';
            } else {
                nextBtn.style.display = 'flex';
                finishBtn.style.display = 'none';
            }
        }
    }

    updateProgress() {
        const answered = this.answers.filter((a, i) => {
            const q = DISC_QUESTIONS[i];
            return q.type === 'most' ? a.most : a.least;
        }).length;
        const total = DISC_QUESTIONS.length;
        const percent = Math.round((answered / total) * 100);

        const bar = document.getElementById('progress-bar');
        const text = document.getElementById('progress-text');

        if (bar) bar.style.width = `${percent}%`;
        if (text) text.textContent = `${answered}/${total} completados`;
    }

    finishQuiz() {
        // Check all questions are answered
        const unanswered = this.answers.filter((a, i) => {
            const q = DISC_QUESTIONS[i];
            return q.type === 'most' ? !a.most : !a.least;
        });

        if (unanswered.length > 0) {
            this.showToast(`Faltan ${unanswered.length} grupos por responder`, 'warning');
            // Navigate to first unanswered
            const firstUnanswered = this.answers.findIndex((a, i) => {
                const q = DISC_QUESTIONS[i];
                return q.type === 'most' ? !a.most : !a.least;
            });
            this.currentQuestion = firstUnanswered;
            this.renderCurrentQuestion();
            return;
        }

        // Get user name
        const nameInput = document.getElementById('user-name');
        this.userName = nameInput ? nameInput.value.trim() : '';

        // Calculate results
        this.profile = discScoring.calculate(this.answers);

        // Save results
        this.saveResults();

        // Navigate to results
        this.navigateTo('results');
    }

    // ===== RESULTS =====

    renderResults() {
        if (!this.profile) return;

        // Draw charts with animation
        setTimeout(() => {
            discCharts.animateBarChart('chart-bars', this.profile.naturalProfile, 'Perfil Natural');
            discCharts.animateRadarChart('chart-radar', this.profile.naturalProfile, 'Perfil Visual');
        }, 300);

        // Generate report
        discReport.displayReport(this.profile, this.userName, this.testDate);

        // Update summary cards
        this.renderSummaryCards();

        // Show print button
        const printBtn = document.getElementById('btn-print');
        if (printBtn) {
            printBtn.onclick = () => discReport.printReport();
        }

        // Show restart button
        const restartBtn = document.getElementById('btn-restart');
        if (restartBtn) {
            restartBtn.onclick = () => this.restartQuiz();
        }
    }

    renderSummaryCards() {
        const container = document.getElementById('summary-cards');
        if (!container || !this.profile) return;

        const dims = ['D', 'I', 'S', 'C'];
        container.innerHTML = dims.map(dim => {
            const info = DISC_DIMENSIONS[dim];
            const score = this.profile.naturalProfile[dim];
            const isDominant = dim === this.profile.dominant;

            return `
            <div class="summary-card ${isDominant ? 'dominant' : ''}" style="--dim-color: ${info.color}; --dim-gradient: ${info.gradient}">
                <div class="summary-icon">${info.icon}</div>
                <div class="summary-name">${info.name}</div>
                <div class="summary-score" style="color: ${info.color}">${score}%</div>
                ${isDominant ? '<div class="summary-badge">★ Dominante</div>' : ''}
            </div>`;
        }).join('');
    }

    // ===== PDF UPLOAD =====

    setupPdfUpload() {
        const dropZone = document.getElementById('drop-zone');
        const fileInput = document.getElementById('pdf-input');

        if (!dropZone || !fileInput) return;

        // Click to upload
        dropZone.addEventListener('click', () => fileInput.click());

        // Drag & drop
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('drag-over');
        });

        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('drag-over');
        });

        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('drag-over');
            const file = e.dataTransfer.files[0];
            if (file && file.type === 'application/pdf') {
                this.handlePdfUpload(file);
            } else {
                this.showToast('Por favor sube un archivo PDF', 'error');
            }
        });

        // File input change
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) this.handlePdfUpload(file);
        });
    }

    async handlePdfUpload(file) {
        const statusEl = document.getElementById('pdf-status');
        const contentEl = document.getElementById('pdf-content');

        try {
            if (statusEl) {
                statusEl.innerHTML = `
                    <div class="pdf-loading">
                        <div class="spinner"></div>
                        <span>Leyendo PDF: ${file.name}...</span>
                    </div>`;
            }

            const result = await discPdfReader.readFile(file);

            if (statusEl) {
                statusEl.innerHTML = `
                    <div class="pdf-success">
                        <span class="status-icon">✅</span>
                        <span>PDF leído correctamente (${result.numPages} página${result.numPages > 1 ? 's' : ''})</span>
                    </div>`;
            }

            // Show extracted text
            if (contentEl) {
                contentEl.innerHTML = `
                    <div class="pdf-text-preview">
                        <h4>📄 Contenido extraído</h4>
                        <pre class="pdf-text">${this.escapeHtml(result.text)}</pre>
                    </div>`;
            }

            if (result.scores) {
                // Sync name if found in PDF
                if (result.userName) {
                    this.userName = result.userName;
                    const nameInput = document.getElementById('user-name');
                    if (nameInput) nameInput.value = this.userName;
                }

                // If it's already a full profile (interactive form), use it directly.
                // Otherwise, calculate from raw extracted scores.
                if (result.scores.naturalProfile) {
                    this.profile = result.scores;
                } else {
                    this.profile = discScoring.calculateFromRaw(result.scores);
                }

                if (contentEl) {
                    contentEl.innerHTML += `
                        <div class="pdf-scores-found">
                            <h4>🎯 Puntajes DISC encontrados</h4>
                            <div class="pdf-scores-grid">
                                ${['D', 'I', 'S', 'C'].map(dim => {
                        const score = result.scores.naturalProfile ? result.scores.naturalProfile[dim] : result.scores[dim];
                        return `
                                    <div class="pdf-score-item" style="border-color: ${DISC_DIMENSIONS[dim].color}">
                                        <span class="pdf-score-icon">${DISC_DIMENSIONS[dim].icon}</span>
                                        <span class="pdf-score-label">${DISC_DIMENSIONS[dim].name}</span>
                                        <span class="pdf-score-value" style="color: ${DISC_DIMENSIONS[dim].color}">${score}%</span>
                                    </div>`;
                    }).join('')}
                            </div>
                            ${result.scores.confidence === 'low' ? '<p class="pdf-warning">⚠️ Los puntajes fueron extraídos automáticamente. Verifica que sean correctos.</p>' : ''}
                            <button class="btn btn-primary" onclick="app.navigateTo('results')">
                                📊 Ver Resultados e Informe
                            </button>
                        </div>`;
                }

                // Also provide manual input option
                this.renderManualInput(contentEl, result.scores);
            } else {
                // No scores found - show manual input
                if (contentEl) {
                    contentEl.innerHTML += `
                        <div class="pdf-no-scores">
                            <p>⚠️ No se detectaron puntajes DISC automáticamente en el PDF.</p>
                            <p>Puedes ingresar los puntajes manualmente:</p>
                        </div>`;
                }
                this.renderManualInput(contentEl);
            }

        } catch (error) {
            console.error('Error reading PDF:', error);
            if (statusEl) {
                statusEl.innerHTML = `
                    <div class="pdf-error">
                        <span class="status-icon">❌</span>
                        <span>Error al leer el PDF: ${error.message}</span>
                    </div>`;
            }
        }
    }

    renderManualInput(container, prefillScores = null) {
        if (!container) return;

        container.innerHTML += `
            <div class="manual-input-section">
                <h4>✏️ Ingresar puntajes manualmente</h4>
                <div class="manual-input-grid">
                    ${['D', 'I', 'S', 'C'].map(dim => {
            const info = DISC_DIMENSIONS[dim];
            const value = prefillScores ? prefillScores[dim] : '';
            return `
                        <div class="manual-input-item">
                            <label style="color: ${info.color}">
                                ${info.icon} ${info.name}
                            </label>
                            <input type="number" id="manual-${dim}" 
                                   min="0" max="100" value="${value}"
                                   placeholder="0-100"
                                   class="manual-input">
                        </div>`;
        }).join('')}
                </div>
                <button class="btn btn-primary" onclick="app.applyManualScores()">
                    📊 Ver Resultados
                </button>
            </div>`;
    }

    applyManualScores() {
        const scores = {};
        let valid = true;

        ['D', 'I', 'S', 'C'].forEach(dim => {
            const input = document.getElementById(`manual-${dim}`);
            const val = parseInt(input?.value);
            if (isNaN(val) || val < 0 || val > 100) {
                valid = false;
            } else {
                scores[dim] = val;
            }
        });

        if (!valid) {
            this.showToast('Ingresa valores válidos entre 0 y 100 para cada dimensión', 'warning');
            return;
        }

        this.profile = discScoring.calculateFromRaw(scores);
        this.saveResults();
        this.navigateTo('results');
    }

    // ===== PERSISTENCE =====

    saveProgress() {
        try {
            localStorage.setItem('disc_answers', JSON.stringify(this.answers));
            localStorage.setItem('disc_question', this.currentQuestion.toString());
        } catch (e) { /* localStorage not available */ }
    }

    loadProgress() {
        try {
            const saved = localStorage.getItem('disc_answers');
            const question = localStorage.getItem('disc_question');
            if (saved) {
                const parsed = JSON.parse(saved);
                // Accept only 20-question format (new Cleaver model)
                if (Array.isArray(parsed) && parsed.length === DISC_QUESTIONS.length) {
                    this.answers = parsed;
                } else {
                    // Clear stale data from old model
                    localStorage.removeItem('disc_answers');
                    localStorage.removeItem('disc_question');
                }
            }
            if (question) {
                const q = parseInt(question) || 0;
                this.currentQuestion = Math.min(q, DISC_QUESTIONS.length - 1);
            }
        } catch (e) { /* localStorage not available */ }
    }

    saveResults() {
        try {
            if (this.profile) {
                localStorage.setItem('disc_profile', JSON.stringify(this.profile));
                localStorage.setItem('disc_username', this.userName);
            }
        } catch (e) { /* localStorage not available */ }
    }

    restartQuiz() {
        this.answers = DISC_QUESTIONS.map(q => ({
            groupId: q.id,
            most: null,
            least: null
        }));
        this.currentQuestion = 0;
        this.profile = null;
        this.userName = '';

        try {
            localStorage.removeItem('disc_answers');
            localStorage.removeItem('disc_question');
            localStorage.removeItem('disc_profile');
            localStorage.removeItem('disc_username');
        } catch (e) { }

        this.navigateTo('quiz');
        this.renderCurrentQuestion();
    }

    // ===== UTILITIES =====

    showToast(message, type = 'info') {
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <span class="toast-icon">${type === 'warning' ? '⚠️' : type === 'error' ? '❌' : 'ℹ️'}</span>
            <span>${message}</span>
        `;
        document.body.appendChild(toast);

        requestAnimationFrame(() => toast.classList.add('show'));

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    animateLanding() {
        const elements = document.querySelectorAll('.animate-on-load');
        elements.forEach((el, i) => {
            el.style.animationDelay = `${i * 0.1}s`;
            el.classList.add('animated');
        });
    }
}

// Initialize app when DOM is ready
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new DISCApp();
});
