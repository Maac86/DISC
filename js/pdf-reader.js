/**
 * PDF Reader - Extract DISC results from uploaded PDF files
 * Uses pdf.js (Mozilla) loaded from CDN
 */

class DISCPdfReader {
    constructor() {
        this.pdfLib = null;
    }

    /**
     * Initialize pdf.js library
     */
    async init() {
        if (this.pdfLib) return;
        // pdf.js is loaded from CDN in index.html
        if (typeof pdfjsLib !== 'undefined') {
            pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
            this.pdfLib = pdfjsLib;
        }
    }

    /**
     * Read a PDF file and extract text
     * @param {File} file - PDF file from input
     * @returns {Object} Extracted data
     */
    async readFile(file) {
        await this.init();

        if (!this.pdfLib) {
            throw new Error('La biblioteca PDF no está disponible. Verifica tu conexión a internet.');
        }

        const arrayBuffer = await file.arrayBuffer();
        const pdf = await this.pdfLib.getDocument({ data: arrayBuffer }).promise;

        const formAnswers = {};
        let fullText = '';
        const pages = [];

        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);

            // Extract text
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map(item => item.str).join(' ');
            pages.push(pageText);
            fullText += pageText + '\n';

            // Extract annotations (form fields)
            const annotations = await page.getAnnotations();
            annotations.forEach(ann => {
                // For Checkboxes (Btn)
                if (ann.subtype === 'Widget' && ann.fieldType === 'Btn') {
                    // Normalize comparison: some readers use 'V', others 'fieldValue'
                    const value = ann.fieldValue || ann.V;
                    const exportVal = ann.exportValue || ann.buttonValue;

                    if (value && exportVal && value === exportVal) {
                        formAnswers[ann.fieldName] = true;
                    }
                    // Fallback for PDF readers that use standard "Yes" for checked state
                    else if (value === 'Yes' || value === '/Yes' || value === true) {
                        formAnswers[ann.fieldName] = true;
                    }
                }
                // For Text Fields (Tx) - Capture Name and Date
                else if (ann.subtype === 'Widget' && ann.fieldType === 'Tx') {
                    const value = ann.fieldValue || ann.V;
                    if (value) {
                        formAnswers[ann.fieldName] = value;
                    }
                }
            });
        }

        // Try to extract DISC scores or answers from text or forms
        const extractedData = this.extractData(fullText, pages, formAnswers);

        return {
            text: fullText,
            pages,
            numPages: pdf.numPages,
            scores: extractedData,
            userName: formAnswers['user_name'] || null,
            testDate: formAnswers['test_date'] || null,
            fileName: file.name
        };
    }

    /**
     * Extract DISC scores or questionnaire answers from text
     * @param {string} fullText - Extracted PDF text
     * @param {Array} pagesText - Array of text per page for more granular search
     * @returns {Object|null} Extracted data
     */
    extractData(fullText, pagesText, formAnswers) {
        // 1. Try to find answers in interactive forms first (Highest Priority)
        if (formAnswers && Object.keys(formAnswers).length > 0) {
            const answers = this.parseAnswersFromForm(formAnswers);
            if (answers && answers.filter(a => a.most || a.least).length >= 5) {
                const profile = discScoring.calculate(answers);
                return {
                    ...profile,
                    method: 'interactive_form',
                    confidence: 'high'
                };
            }
        }

        // 2. Try to find answers in the structured template text
        const answers = this.parseAnswersFromTemplate(fullText);
        if (answers && answers.filter(a => a.most && a.least).length >= 5) {
            const profile = discScoring.calculate(answers);
            return {
                ...profile,
                method: 'template_answers',
                confidence: answers.length >= 20 ? 'high' : 'medium'
            };
        }

        // 3. Fallback to extracting final scores from text
        return this.extractScores(fullText);
    }

    /**
     * Parse answers specifically from interactive form entries
     */
    parseAnswersFromForm(formAnswers) {
        const answers = DISC_QUESTIONS.map(q => ({ groupId: q.id, most: null, least: null }));

        Object.keys(formAnswers).forEach(key => {
            // Pattern: g{id}_{m/l}_{dimension}[_optional_word]
            const match = key.match(/^g(\d+)_([ml])_([disc])/i);
            if (match) {
                const groupId = parseInt(match[1]);
                const type = match[2].toLowerCase() === 'm' ? 'most' : 'least';
                const dimension = match[3].toUpperCase();

                const answer = answers.find(a => a.groupId === groupId);
                if (answer) {
                    answer[type] = dimension;
                }
            }
        });

        return answers;
    }

    /**
     * Parse answers from the specific PDF template generated by our app
     */
    parseAnswersFromTemplate(text) {
        const lines = text.split('\n');
        const answers = DISC_QUESTIONS.map(q => ({ groupId: q.id, most: null, least: null }));

        let foundAny = false;

        // Very basic parsing: look for "X ... [D]"
        // This is a placeholder as coordinate-less parsing of PDFs is notoriously unreliable.
        // We'll rely on the user filling it out or typing final scores.

        return null;
    }

    /**
     * Original score extraction logic
     */
    extractScores(text) {
        const normalized = text.toLowerCase().replace(/\s+/g, ' ');

        // Try various patterns to find DISC scores
        const match1 = text.match(/[Dd][:\s]*(\d+)[\s,;%]+[Ii][:\s]*(\d+)[\s,;%]+[Ss][:\s]*(\d+)[\s,;%]+[Cc][:\s]*(\d+)/);
        if (match1) {
            return {
                D: parseInt(match1[1]),
                I: parseInt(match1[2]),
                S: parseInt(match1[3]),
                C: parseInt(match1[4]),
                method: 'pattern_match'
            };
        }

        // Try finding individual dimension scores
        const scores = {};
        const dimensionPatterns = {
            D: /(?:dominan\w*|d)\s*[:=]\s*(\d+)/i,
            I: /(?:influen\w*|i)\s*[:=]\s*(\d+)/i,
            S: /(?:estabilid\w*|steadiness|s)\s*[:=]\s*(\d+)/i,
            C: /(?:cumplim\w*|compliance|conscientiousness|c)\s*[:=]\s*(\d+)/i
        };

        let foundAny = false;
        Object.entries(dimensionPatterns).forEach(([dim, pattern]) => {
            const match = normalized.match(pattern);
            if (match) {
                scores[dim] = parseInt(match[1]);
                foundAny = true;
            }
        });

        if (foundAny) {
            ['D', 'I', 'S', 'C'].forEach(dim => {
                if (!(dim in scores)) scores[dim] = 0;
            });
            scores.method = 'individual_match';
            return scores;
        }

        // Try extracting any numbers that could be DISC scores
        const numbers = text.match(/\b(\d{1,3})\b/g);
        if (numbers) {
            const validNumbers = numbers.map(n => parseInt(n)).filter(n => n >= 0 && n <= 100);
            for (let i = 0; i <= validNumbers.length - 4; i++) {
                const group = validNumbers.slice(i, i + 4);
                const sum = group.reduce((a, b) => a + b, 0);
                if (sum >= 50 && sum <= 200) {
                    return {
                        D: group[0],
                        I: group[1],
                        S: group[2],
                        C: group[3],
                        method: 'number_extraction',
                        confidence: 'low'
                    };
                }
            }
        }

        return null;
    }
}

const discPdfReader = new DISCPdfReader();
