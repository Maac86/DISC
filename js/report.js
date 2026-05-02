/**
 * DISC Report Generator – Complete Professional Cleaver Edition
 * Renders the full 7-section Cleaver report with triple graphs,
 * behavioral tables, value for organization, and pressure analysis.
 */

class DISCReport {
    constructor() {
        this.reportContainer = null;
    }

    /**
     * Generate the full Cleaver report HTML
     */
    generateReportHTML(profile, name = '', date = '') {
        const interp = discScoring.getInterpretation(profile);
        const testDate = date || new Date().toLocaleDateString('es-ES', {
            year: 'numeric', month: 'long', day: 'numeric'
        });
        const p = profile.profiles;
        const meta = interp.cleaverInfo;
        const pattern = interp.pattern;

        return `
        <div class="report-container cleaver-pro" id="printable-report">

            <!-- ═══════ HEADER ═══════ -->
            <div class="rpt-header">
                <div>
                    <div class="rpt-brand">◆ ${meta.reportTitle}</div>
                    <p class="rpt-disclaimer">${meta.disclaimer}</p>
                </div>
                <div class="rpt-meta">
                    ${name ? `<p class="rpt-name">${name}</p>` : '<p class="rpt-name">Evaluado</p>'}
                    <p class="rpt-date">${testDate}</p>
                </div>
            </div>

            <!-- ═══════ 1. CONCEPTOS CLAVE ═══════ -->
            <div class="rpt-section">
                <h3 class="rpt-title">1. Factores Evaluados</h3>
                <div class="concepts-row">
                    ${['D', 'I', 'S', 'C'].map(dim => {
            const d = meta.dimensions[dim];
            return `
                    <div class="concept-card">
                        <div class="concept-head" style="color:${DISC_DIMENSIONS[dim].color}">${d.label}</div>
                        <p class="concept-question">${d.question}</p>
                        <p class="concept-text">${d.concept}</p>
                    </div>`;
        }).join('')}
                </div>
            </div>

            <!-- ═══════ 2. DESCRIPCIÓN DEL PERFIL ═══════ -->
            <div class="rpt-section">
                <h3 class="rpt-title">2. Descripción General del Perfil</h3>
                <div class="profile-badge">
                    <div class="profile-badge__type">
                        <span style="color:${interp.dominant.color}">${interp.dominant.icon} ${interp.dominant.name}</span>
                        <span class="profile-badge__sep"> + </span>
                        <span style="color:${interp.secondary.color}">${interp.secondary.icon} ${interp.secondary.name}</span>
                        <span class="profile-badge__label"> — ${pattern.title}</span>
                    </div>
                    <p>${pattern.description}</p>
                </div>
            </div>

            <!-- ═══════ 3. TABLA DE PUNTUACIONES ═══════ -->
            <div class="rpt-section">
                <h3 class="rpt-title">3. Tabla de Resultados por Dimensión</h3>
                <div class="score-table">
                    <div class="score-table__head">
                        <div>Dimensión</div>
                        <div>M (Adaptado)</div>
                        <div>L (Natural)</div>
                        <div>T (Total)</div>
                        <div>Nivel</div>
                    </div>
                    ${['D', 'I', 'S', 'C'].map(dim => {
            const info = DISC_DIMENSIONS[dim];
            const lvl = profile.intensityLevels[dim] || 'medio';
            const lvlLabel = { muy_alto: 'Muy Alto', alto: 'Alto', medio: 'Medio', bajo: 'Bajo', muy_bajo: 'Muy Bajo' }[lvl] || 'Medio';
            return `
                    <div class="score-table__row">
                        <div class="score-table__dim" style="color:${info.color}">${info.icon} ${meta.dimensions[dim].fullName}</div>
                        <div><span class="score-pill">${p.adapted[dim]}%</span></div>
                        <div><span class="score-pill">${p.natural[dim]}%</span></div>
                        <div><span class="score-pill score-pill--accent">${p.total[dim]}%</span></div>
                        <div><span class="score-level score-level--${lvl.replace('_', '-')}">${lvlLabel}</span></div>
                    </div>`;
        }).join('')}
                </div>
            </div>

            <!-- ═══════ 4. ANÁLISIS VISUAL DE PERFIL ═══════ -->
            <div class="rpt-section">
                <h3 class="rpt-title">4. Análisis Visual de Perfil</h3>
                <div class="visual-analysis-row">
                    <div class="visual-box">
                        <canvas id="report-vis-natural" width="380" height="250"></canvas>
                        <p class="chart-label">Perfil Natural</p>
                    </div>
                    <div class="visual-box">
                        <canvas id="report-vis-radar" width="380" height="250"></canvas>
                        <p class="chart-label">Perfil Visual</p>
                    </div>
                </div>
            </div>

            <!-- ═══════ 5. GRÁFICAS (T, M, L) ═══════ -->
            <div class="rpt-section">
                <h3 class="rpt-title">5. Gráficas de Comportamiento</h3>
                <div class="charts-row">
                    <div class="chart-box">
                        <canvas id="report-chart-t" width="250" height="200"></canvas>
                        <p class="chart-label">T – Comportamiento Diario</p>
                    </div>
                    <div class="chart-box">
                        <canvas id="report-chart-m" width="250" height="200"></canvas>
                        <p class="chart-label">M – Motivación</p>
                    </div>
                    <div class="chart-box">
                        <canvas id="report-chart-l" width="250" height="200"></canvas>
                        <p class="chart-label">L – Bajo Presión</p>
                    </div>
                </div>
            </div>

            <!-- ═══════ 6. ANÁLISIS POR ESTADO ═══════ -->
            <div class="rpt-section">
                <h3 class="rpt-title">6. Análisis de Comportamiento por Situación</h3>
                ${['T', 'M', 'L'].map(stateKey => {
            const state = interp.stateSummaries[stateKey];
            return `
                <div class="state-card">
                    <div class="state-card__head">
                        <span class="state-card__code">${stateKey}</span>
                        <span class="state-card__title">${state.title}</span>
                    </div>
                    <p class="state-card__desc">${state.description}</p>
                    <div class="state-card__dims">
                        ${state.dimensionDetails.map(dd => `
                        <div class="dim-row">
                            <div class="dim-row__label" style="color:${DISC_DIMENSIONS[dd.dim].color}">${dd.label}</div>
                            <div class="dim-row__bar-bg">
                                <div class="dim-row__bar" style="width:${dd.score}%; background:${DISC_DIMENSIONS[dd.dim].gradient || DISC_DIMENSIONS[dd.dim].color}"></div>
                            </div>
                            <div class="dim-row__score">${dd.score}%</div>
                            <div class="dim-row__text">${dd.description}</div>
                        </div>`).join('')}
                    </div>
                </div>`;
        }).join('')}
            </div>

            <!-- ═══════ 7. VALOR PARA LA ORGANIZACIÓN ═══════ -->
            <div class="rpt-section">
                <h3 class="rpt-title">7. Valor para la Organización</h3>
                <div class="value-grid">
                    <div class="value-card value-card--green">
                        <h4>💡 Fortalezas Clave</h4>
                        <ul>${interp.strengths.map(s => `<li>${s}</li>`).join('')}</ul>
                    </div>
                    <div class="value-card value-card--blue">
                        <h4>🎯 Valor del Perfil ${pattern.title}</h4>
                        <p>${pattern.valorOrg}</p>
                    </div>
                    <div class="value-card value-card--amber">
                        <h4>⚡ Motivaciones y Necesidades</h4>
                        <ul>
                            ${['D', 'I', 'S', 'C'].filter(dim => p.total[dim] > 50).map(dim =>
            `<li><strong>${meta.dimensions[dim].label}:</strong> ${meta.dimensions[dim].needs}</li>`
        ).join('') || `<li>${interp.idealEnvironment}</li>`}
                        </ul>
                    </div>
                    <div class="value-card value-card--purple">
                        <h4>💬 Estilo de Comunicación</h4>
                        <p>${interp.communicationStyle}</p>
                    </div>
                </div>
            </div>

            <!-- ═══════ 8. COMPORTAMIENTO BAJO PRESIÓN Y LIMITACIONES ═══════ -->
            <div class="rpt-section">
                <h3 class="rpt-title">8. Comportamiento Bajo Presión y Áreas de Desarrollo</h3>
                <div class="pressure-grid">
                    <div class="pressure-card">
                        <h4>🔴 Bajo Presión</h4>
                        <p>${pattern.bajoPresion}</p>
                    </div>
                    <div class="pressure-card">
                        <h4>⚠️ Limitaciones Potenciales</h4>
                        <ul>
                            ${['D', 'I', 'S', 'C'].filter(dim => p.total[dim] > 50).map(dim =>
            `<li><strong>${meta.dimensions[dim].code}:</strong> ${meta.dimensions[dim].limitations}</li>`
        ).join('') || interp.improvements.map(i => `<li>${i}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="pressure-card">
                        <h4>🌱 Áreas de Mejora</h4>
                        <ul>${interp.improvements.map(i => `<li>${i}</li>`).join('')}</ul>
                    </div>
                </div>
            </div>

            <!-- ═══════ 9. CONCLUSIÓN FINAL ═══════ -->
            <div class="rpt-section">
                <h3 class="rpt-title">9. Conclusión Final</h3>
                <div class="conclusion-box">
                    ${pattern.conclusion.split('\n\n').map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('')}
                </div>
            </div>

            <!-- ═══════ FOOTER ═══════ -->
            <div class="rpt-footer">
                <p>${meta.reportTitle} • Generado el ${testDate}</p>
                <p class="rpt-footer__note">${meta.disclaimer}</p>
            </div>
        </div>`;
    }

    /**
     * Display report in the results section and render charts
     */
    displayReport(profile, name = '', date = '') {
        const reportContainer = document.getElementById('report-content');
        if (reportContainer) {
            reportContainer.innerHTML = this.generateReportHTML(profile, name, date);
            setTimeout(() => {
                const p = profile.profiles;
                // Main visual charts
                discCharts.drawBarChart('report-vis-natural', p.natural, '');
                discCharts.drawRadarChart('report-vis-radar', p.total, '');

                // Triple behavior charts
                discCharts.drawAreaChart('report-chart-t', p.total, '', '#EF4444');
                discCharts.drawAreaChart('report-chart-m', p.adapted, '', '#8B5CF6');
                discCharts.drawAreaChart('report-chart-l', p.natural, '', '#3B82F6');
            }, 100);
        }
    }

    /**
     * Print – captures canvas to images and opens print window
     */
    printReport() {
        const report = document.getElementById('printable-report');
        if (!report) return;

        const p = discScoring.lastProfile.profiles; // Need reference to last scores
        const ids = ['report-vis-natural', 'report-vis-radar', 'report-chart-t', 'report-chart-m', 'report-chart-l'];

        // Temporarily redraw in Light Mode for high-contrast capture
        discCharts.drawBarChart('report-vis-natural', p.natural, '', true);
        discCharts.drawRadarChart('report-vis-radar', p.total, '', true);
        discCharts.drawAreaChart('report-chart-t', p.total, '', '#EF4444', true);
        discCharts.drawAreaChart('report-chart-m', p.adapted, '', '#8B5CF6', true);
        discCharts.drawAreaChart('report-chart-l', p.natural, '', '#3B82F6', true);

        const imgs = ids.map(id => {
            const c = document.getElementById(id);
            return c ? c.toDataURL('image/png') : '';
        });

        // Restore Dark Mode for web view
        discCharts.drawBarChart('report-vis-natural', p.natural, '', false);
        discCharts.drawRadarChart('report-vis-radar', p.total, '', false);
        discCharts.drawAreaChart('report-chart-t', p.total, '', '#EF4444', false);
        discCharts.drawAreaChart('report-chart-m', p.adapted, '', '#8B5CF6', false);
        discCharts.drawAreaChart('report-chart-l', p.natural, '', '#3B82F6', false);

        const reportClone = report.cloneNode(true);
        const visBoxes = reportClone.querySelectorAll('.visual-box');
        const visLabels = ['Perfil Natural', 'Perfil Visual'];
        visBoxes.forEach((box, i) => {
            if (imgs[i]) {
                box.innerHTML = `<img src="${imgs[i]}" style="width:100%;border-radius:12px;box-shadow:0 4px 20px rgba(0,0,0,0.1)">
                                 <p style="text-align:center;font-size:11px;margin-top:8px;color:#64748B;font-weight:700;text-transform:uppercase">${visLabels[i]}</p>`;
            }
        });

        const behaviorBoxes = reportClone.querySelectorAll('.chart-box');
        const behaviorLabels = ['T – Diario', 'M – Motivado', 'L – Presión'];
        behaviorBoxes.forEach((box, i) => {
            const imgIdx = i + 2; // offset by early visual charts
            if (imgs[imgIdx]) {
                box.innerHTML = `<img src="${imgs[imgIdx]}" style="width:100%;border:1px solid #ddd;border-radius:8px">
                                 <p style="text-align:center;font-size:11px;margin-top:6px;color:#666;font-weight:700">${behaviorLabels[i]}</p>`;
            }
        });

        const w = window.open('', '_blank');
        w.document.write(`<!DOCTYPE html><html><head>
            <title>Reporte Cleaver</title>
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
            <style>${this._printCSS()}</style>
        </head><body><div class="report-container cleaver-pro">${reportClone.innerHTML}</div></body></html>`);
        w.document.close();
        setTimeout(() => w.print(), 900);
    }

    /**
     * Copy the report to clipboard in HTML format for Word compatibility
     */
    async copyReportToClipboard() {
        const report = document.getElementById('printable-report');
        if (!report) return;

        const profile = discScoring.lastProfile;
        const interp = discScoring.getInterpretation(profile);
        const name = document.querySelector('.rpt-name')?.innerText || 'Evaluado';
        const date = document.querySelector('.rpt-date')?.innerText || '';

        // 1. Capture charts at high resolution
        const p = profile.profiles;
        const ids = ['report-vis-natural', 'report-vis-radar', 'report-chart-t', 'report-chart-m', 'report-chart-l'];

        discCharts.drawBarChart('report-vis-natural', p.natural, '', true);
        discCharts.drawRadarChart('report-vis-radar', p.total, '', true);
        discCharts.drawAreaChart('report-chart-t', p.total, '', '#EF4444', true);
        discCharts.drawAreaChart('report-chart-m', p.adapted, '', '#8B5CF6', true);
        discCharts.drawAreaChart('report-chart-l', p.natural, '', '#3B82F6', true);

        const imgs = ids.map(id => {
            const c = document.getElementById(id);
            return c ? c.toDataURL('image/png') : '';
        });

        // Restore Dark Mode
        discCharts.drawBarChart('report-vis-natural', p.natural, '', false);
        discCharts.drawRadarChart('report-vis-radar', p.total, '', false);
        discCharts.drawAreaChart('report-chart-t', p.total, '', '#EF4444', false);
        discCharts.drawAreaChart('report-chart-m', p.adapted, '', '#8B5CF6', false);
        discCharts.drawAreaChart('report-chart-l', p.natural, '', '#3B82F6', false);

        // 2. Generate specialized Word-compatible HTML using tables
        const wordHTML = this._generateWordFidelityHTML(interp, profile, name, date, imgs);

        const fullHTML = `
            <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
            <head>
                <meta charset="utf-8">
                <style>${this._wordCSS()}</style>
            </head>
            <body style="padding:40px; font-family:'Segoe UI', Segoe, Tahoma, Arial, sans-serif; font-size:11pt;">
                ${wordHTML}
            </body>
            </html>
        `;

        try {
            const type = 'text/html';
            const blob = new Blob([fullHTML], { type });
            const data = [new ClipboardItem({ [type]: blob })];
            await navigator.clipboard.write(data);
            return true;
        } catch (err) {
            console.error('Clipboard error:', err);
            return false;
        }
    }

    /**
     * Master method to generate HTML using TABLES for absolute fidelity in MS Word
     */
    _generateWordFidelityHTML(interp, profile, name, date, imgs) {
        const meta = interp.cleaverInfo;
        const pattern = interp.pattern;
        const p = profile.profiles;
        const dimensions = ['D', 'I', 'S', 'C'];

        const s = {
            table: 'width:100%; border-collapse:collapse; margin-bottom:20px;',
            header: 'border-bottom:3px solid #4F46E5; margin-bottom:20px;',
            title: 'font-size:16px; font-weight:bold; text-transform:uppercase; color:#1e293b; background:#f1f5f9; padding:10px 14px; border-left:8px solid #4F46E5; margin-top:25px; margin-bottom:18px;',
            card: 'background:#f8fafc; border:1px solid #e2e8f0; padding:12px; border-radius:8px;',
            badge: 'background:#f1f5f9; border:1px solid #e2e8f0; padding:18px; border-radius:12px; margin-bottom:20px;',
            th: 'background:#1e293b; color:#ffffff; padding:10px; font-size:12px; font-weight:bold; text-align:center;',
            td: 'padding:10px; border-bottom:1px solid #f1f5f9; font-size:12px; text-align:center;',
            pill: 'background:#f1f5f9; padding:3px 8px; border-radius:10px; font-weight:bold;',
            barBg: 'background:#f1f5f9; height:10px; border-radius:5px; position:relative;',
            barValue: 'height:100%; border-radius:5px;'
        };

        return `
            <!-- HEADER -->
            <table style="${s.table} ${s.header}">
                <tr>
                    <td>
                        <div style="font-size:18pt; font-weight:900; color:#4F46E5; margin-bottom:5px;">◆ ${meta.reportTitle}</div>
                        <div style="font-size:8pt; color:#94A3B8; line-height:1.2;">${meta.disclaimer}</div>
                    </td>
                    <td style="text-align:right; vertical-align:top;">
                        <div style="font-size:14pt; font-weight:bold; color:#111827;">${name}</div>
                        <div style="font-size:10pt; color:#64748B;">${date}</div>
                    </td>
                </tr>
            </table>

            <!-- 1. CONCEPTOS -->
            <div style="${s.title}">1. Factores Evaluados</div>
            <table style="${s.table}">
                <tr>
                    ${dimensions.map(dim => {
            const d = meta.dimensions[dim];
            return `<td style="width:25%; vertical-align:top; padding:0 5px;">
                            <div style="${s.card}">
                                <div style="font-weight:bold; color:${DISC_DIMENSIONS[dim].color}; margin-bottom:5px; text-transform:uppercase;">${d.label}</div>
                                <div style="font-size:9pt; font-style:italic; color:#64748B; margin-bottom:5px;">${d.question}</div>
                                <div style="font-size:9pt; color:#475569;">${d.concept}</div>
                            </div>
                        </td>`;
        }).join('')}
                </tr>
            </table>

            <!-- 2. DESCRIPCION -->
            <div style="${s.title}">2. Descripción General del Perfil</div>
            <div style="${s.badge}">
                <div style="font-size:14pt; font-weight:bold; margin-bottom:10px;">
                    <span style="color:${interp.dominant.color}">${interp.dominant.icon} ${interp.dominant.name}</span>
                    <span style="color:#94A3B8;"> + </span>
                    <span style="color:${interp.secondary.color}">${interp.secondary.icon} ${interp.secondary.name}</span>
                    <span style="color:#64748B;"> — ${pattern.title}</span>
                </div>
                <p style="font-size:11pt; color:#475569; line-height:1.5;">${pattern.description}</p>
            </div>

            <!-- 3. TABLA -->
            <div style="${s.title}">3. Tabla de Resultados por Dimensión</div>
            <table style="${s.table} border:1px solid #e2e8f0;">
                <tr style="${s.th}">
                    <td style="text-align:left; padding-left:15px;">Dimensión</td>
                    <td>M (Adaptado)</td>
                    <td>L (Natural)</td>
                    <td>T (Total)</td>
                    <td>Nivel</td>
                </tr>
                ${dimensions.map(dim => {
            const info = DISC_DIMENSIONS[dim];
            const lvl = profile.intensityLevels[dim] || 'medio';
            return `<tr>
                        <td style="${s.td} text-align:left; padding-left:15px; font-weight:bold; color:${info.color}">${info.icon} ${meta.dimensions[dim].fullName}</td>
                        <td style="${s.td}"><span style="${s.pill}">${p.adapted[dim]}%</span></td>
                        <td style="${s.td}"><span style="${s.pill}">${p.natural[dim]}%</span></td>
                        <td style="${s.td}"><span style="${s.pill} background:#eef2ff; color:#4F46E5;">${p.total[dim]}%</span></td>
                        <td style="${s.td}">${lvl.toUpperCase().replace('_', ' ')}</td>
                    </tr>`;
        }).join('')}
            </table>

            <!-- 4. VISUAL -->
            <div style="${s.title}">4. Análisis Visual de Perfil</div>
            <table style="${s.table}">
                <tr>
                    <td style="width:50%; text-align:center; padding:10px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px;">
                        <img src="${imgs[0]}" width="320" style="margin-bottom:10px;">
                        <div style="font-weight:bold; font-size:9pt; color:#64748B;">PERFIL NATURAL</div>
                    </td>
                    <td style="width:50%; text-align:center; padding:10px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px;">
                        <img src="${imgs[1]}" width="320" style="margin-bottom:10px;">
                        <div style="font-weight:bold; font-size:9pt; color:#64748B;">PERFIL VISUAL</div>
                    </td>
                </tr>
            </table>

            <!-- 5. CHARTS -->
            <div style="${s.title}">5. Gráficas de Comportamiento</div>
            <table style="${s.table}">
                <tr>
                    ${[2, 3, 4].map((idx, i) => `
                    <td style="width:33%; text-align:center; padding:10px; background:#ffffff; border:1px solid #e2e8f0; border-radius:10px;">
                        <img src="${imgs[idx]}" width="220" style="margin-bottom:10px;">
                        <div style="font-weight:bold; font-size:8pt; color:#475569;">${['T - DIARIO', 'M - MOTIVACIÓN', 'L - PRESIÓN'][i]}</div>
                    </td>`).join('')}
                </tr>
            </table>

            <!-- 6. ESTADOS -->
            <div style="${s.title}">6. Análisis por Situación</div>
            ${['T', 'M', 'L'].map(key => {
            const state = interp.stateSummaries[key];
            return `<table style="${s.table} border:1px solid #e2e8f0; border-radius:10px; overflow:hidden;">
                    <tr style="background:#f1f5f9;">
                        <td style="padding:10px; border-bottom:1px solid #e2e8f0;">
                            <span style="background:#4F46E5; color:white; padding:2px 8px; border-radius:4px; font-weight:bold;">${key}</span>
                            <span style="font-weight:bold; margin-left:10px;">${state.title}</span>
                        </td>
                    </tr>
                    <tr><td style="padding:10px; font-style:italic; font-size:9pt; color:#64748B;">${state.description}</td></tr>
                    ${state.dimensionDetails.map(dd => `
                    <tr>
                        <td style="padding:10px;">
                            <table style="width:100%;">
                                <tr>
                                    <td style="width:120px; font-weight:bold; font-size:9pt; color:${DISC_DIMENSIONS[dd.dim].color}">${dd.label}</td>
                                    <td style="padding:0 15px;">
                                        <div style="background:#f1f5f9; height:12px; border-radius:6px; width:100%;">
                                            <div style="background:${DISC_DIMENSIONS[dd.dim].color}; height:100%; width:${dd.score}%; border-radius:6px;"></div>
                                        </div>
                                    </td>
                                    <td style="width:40px; font-weight:bold; text-align:right;">${dd.score}%</td>
                                    <td style="padding-left:15px; font-size:9pt; color:#475569;">${dd.description}</td>
                                </tr>
                            </table>
                        </td>
                    </tr>`).join('')}
                </table>`;
        }).join('')}

            <br clear="all" style="page-break-before:always">

            <!-- 7. VALORES -->
            <div style="${s.title}">7. Valor para la Organización</div>
            <table style="${s.table}">
                <tr>
                    <td style="width:50%; vertical-align:top; border:1px solid #bbf7d0; background:#f0fdf4; border-radius:12px; padding:18px;">
                        <div style="font-weight:bold; color:#16a34a; margin-bottom:12px; font-size:13px;">💡 Fortalezas Clave</div>
                        <ul style="margin:0; padding-left:20px; font-size:11pt;">${interp.strengths.map(st => `<li>${st}</li>`).join('')}</ul>
                    </td>
                    <td style="width:50%; vertical-align:top; border:1px solid #bfdbfe; background:#eff6ff; border-radius:12px; padding:18px;">
                        <div style="font-weight:bold; color:#2563eb; margin-bottom:12px; font-size:13px;">🎯 Valor del Perfil</div>
                        <p style="font-size:11pt; margin:0; line-height:1.5;">${pattern.valorOrg}</p>
                    </td>
                </tr>
                <tr><td colspan="2" style="height:20px;"></td></tr>
                <tr>
                    <td style="width:50%; vertical-align:top; border:1px solid #fde68a; background:#fffbeb; border-radius:12px; padding:18px;">
                        <div style="font-weight:bold; color:#d97706; margin-bottom:12px; font-size:13px;">⚡ Motivaciones</div>
                        <ul style="margin:0; padding-left:20px; font-size:11pt;">
                            ${dimensions.filter(dim => p.total[dim] > 50).map(dim =>
            `<li><strong>${meta.dimensions[dim].label}:</strong> ${meta.dimensions[dim].needs}</li>`
        ).join('')}
                        </ul>
                    </td>
                    <td style="width:50%; vertical-align:top; border:1px solid #ddd6fe; background:#f5f3ff; border-radius:12px; padding:18px;">
                        <div style="font-weight:bold; color:#7c3aed; margin-bottom:12px; font-size:13px;">💬 Estilo de Comunicación</div>
                        <p style="font-size:11pt; margin:0; line-height:1.5;">${interp.communicationStyle}</p>
                    </td>
                </tr>
            </table>

            <!-- 8. LIMITACIONES -->
            <div style="${s.title}">8. Comportamiento Bajo Presión y Áreas de Desarrollo</div>
            <table style="${s.table}">
                <tr>
                    <td style="width:33%; vertical-align:top; border:1px solid #e2e8f0; border-radius:12px; padding:15px; background:#fafafa;">
                        <div style="font-weight:bold; color:#dc2626; margin-bottom:8px; font-size:12px;">🔴 Bajo Presión</div>
                        <p style="font-size:10pt; color:#475569; line-height:1.4;">${pattern.bajoPresion}</p>
                    </td>
                    <td style="width:33%; vertical-align:top; border:1px solid #e2e8f0; border-radius:12px; padding:15px; background:#fafafa;">
                        <div style="font-weight:bold; color:#d97706; margin-bottom:8px; font-size:12px;">⚠️ Limitaciones</div>
                        <ul style="margin:0; padding-left:18px; font-size:10pt; color:#475569;">
                            ${dimensions.filter(dim => p.total[dim] > 50).map(dim =>
            `<li><strong>${meta.dimensions[dim].code}:</strong> ${meta.dimensions[dim].limitations}</li>`
        ).join('') || interp.improvements.map(i => `<li>${i}</li>`).join('')}
                        </ul>
                    </td>
                    <td style="width:33%; vertical-align:top; border:1px solid #e2e8f0; border-radius:12px; padding:15px; background:#fafafa;">
                        <div style="font-weight:bold; color:#10b981; margin-bottom:8px; font-size:12px;">🌱 Áreas de Mejora</div>
                        <ul style="margin:0; padding-left:18px; font-size:10pt; color:#475569;">
                            ${interp.improvements.map(i => `<li>${i}</li>`).join('')}
                        </ul>
                    </td>
                </tr>
            </table>

            <!-- 9. CONCLUSION -->
            <div style="${s.title}">9. Conclusión Final</div>
            <div style="background:#f1f5f9; border-left:10px solid #4F46E5; padding:20px; border-radius:12px; margin-bottom:25px;">
                ${pattern.conclusion.split('\n\n').map(p => `<p style="font-size:12pt; color:#1e293b; line-height:1.6; font-weight:500; margin-bottom:12px;">${p.replace(/\n/g, '<br>')}</p>`).join('')}
            </div>

            <!-- FOOTER -->
            <div style="text-align:center; border-top:2px solid #e2e8f0; padding-top:20px; font-size:10pt; color:#94A3B8; margin-top:30px;">
                ${meta.reportTitle} • Generado el ${date}
            </div>
        `;
    }

    /**
     * Specialized CSS for Microsoft Word compatibility
     */
    _wordCSS() {
        return `
            ${this._printCSS().replace(/@media print\{.*\}/g, '')}
            /* Word Fixes: Use Flex fallbacks or width percentages as Word ignores modern grid */
            .concepts-row, .visual-analysis-row, .charts-row, .value-grid, .pressure-grid { 
                display: block !important; width: 100% !important; 
            }
            .concept-card, .visual-box, .chart-box, .value-card, .pressure-card {
                display: inline-block !important; vertical-align: top !important; 
                margin-bottom: 20px !important; margin-right: 1.5% !important;
            }
            .concept-card { width: 23% !important; }
            .visual-box { width: 48% !important; }
            .chart-box { width: 31% !important; }
            .value-card { width: 48% !important; }
            .pressure-card { width: 31% !important; }

            .score-table__head, .score-table__row { display: flex !important; width: 100% !important; border-bottom: 1px solid #e2e8f0 !important; }
            .score-table__head div, .score-table__row div { flex: 1 !important; text-align: center !important; }
            .score-table__dim { flex: 2 !important; text-align: left !important; }

            .dim-row { display: flex !important; align-items: center !important; margin-bottom: 8px !important; }
            .dim-row__label { width: 120px !important; }
            .dim-row__bar-bg { flex: 1 !important; margin: 0 10px !important; background: #f1f5f9 !important; height: 12px !important; }
            .dim-row__score { width: 40px !important; text-align: right !important; }
            
            body { font-family: Segoe UI, Roboto, Helvetica, Arial, sans-serif; }
            h3.rpt-title { color: #4F46E5 !important; border-left: 6px solid #4F46E5 !important; }
        `;
    }

    /**
     * All CSS for the print / PDF version
     */
    _printCSS() {
        return `
        *{margin:0;padding:0;box-sizing:border-box}
        body{font-family:'Inter',sans-serif;background:#fff;color:#1e293b;padding:30px 40px;line-height:1.45;font-size:12px}
        .report-container{max-width:960px;margin:0 auto}

        /* Header */
        .rpt-header{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #4F46E5;padding-bottom:14px;margin-bottom:28px}
        .rpt-brand{font-size:22px;font-weight:900;color:#4F46E5;margin-bottom:4px}
        .rpt-disclaimer{font-size:9px;color:#94A3B8;max-width:520px;line-height:1.3}
        .rpt-meta{text-align:right}
        .rpt-name{font-size:17px;font-weight:700;color:#111827}
        .rpt-date{font-size:12px;color:#64748B}

        /* Section titles */
        .rpt-section{margin-bottom:28px}
        .rpt-title{font-size:13px;font-weight:900;text-transform:uppercase;letter-spacing:.6px;color:#1e293b;border-left:5px solid #4F46E5;padding-left:10px;margin-bottom:14px}

        /* 1. Concepts */
        .concepts-row{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
        .concept-card{background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px}
        .concept-head{font-size:11px;font-weight:800;text-transform:uppercase;margin-bottom:3px}
        .concept-question{font-size:10px;font-style:italic;color:#64748B;margin-bottom:4px}
        .concept-text{font-size:10px;color:#475569;line-height:1.35}

        /* 2. Profile Badge */
        .profile-badge{background:linear-gradient(135deg,#f8fafc,#eef2ff);border:1px solid #e2e8f0;border-radius:12px;padding:16px 20px}
        .profile-badge__type{font-size:16px;font-weight:800;margin-bottom:8px}
        .profile-badge__sep{color:#94A3B8;margin:0 6px}
        .profile-badge__label{font-size:13px;color:#64748B;font-weight:600}
        .profile-badge p{font-size:12px;color:#475569;line-height:1.5}

        /* 3. Score Table */
        .score-table{border:1px solid #e2e8f0;border-radius:10px;overflow:hidden}
        .score-table__head{display:grid;grid-template-columns:1.8fr 1fr 1fr 1fr .8fr;background:#1e293b;color:#fff;font-size:10px;font-weight:700;text-align:center}
        .score-table__head div{padding:8px 10px}
        .score-table__row{display:grid;grid-template-columns:1.8fr 1fr 1fr 1fr .8fr;border-bottom:1px solid #f1f5f9;font-size:11px;text-align:center;align-items:center}
        .score-table__row:last-child{border-bottom:none}
        .score-table__row div{padding:8px 10px}
        .score-table__dim{text-align:left!important;font-weight:700}
        .score-pill{background:#f1f5f9;padding:3px 10px;border-radius:12px;font-weight:600;font-size:11px}
        .score-pill--accent{background:#eef2ff;color:#4F46E5;font-weight:800}
        .score-level{padding:3px 8px;border-radius:6px;font-size:9px;font-weight:700;text-transform:uppercase}
        .score-level--muy-alto{background:#dcfce7;color:#16a34a}
        .score-level--alto{background:#dbeafe;color:#2563eb}
        .score-level--medio{background:#fef9c3;color:#a16207}
        .score-level--bajo{background:#fed7aa;color:#c2410c}
        .score-level--muy-bajo{background:#fecaca;color:#dc2626}

        /* 4. Visual Analysis */
        .visual-analysis-row{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:10px}
        .visual-box{background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:15px;text-align:center}

        /* 5. Charts */
        .charts-row{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
        .chart-box{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:12px;text-align:center}
        .chart-label{margin-top:8px;font-size:10px;font-weight:800;color:#64748B;text-transform:uppercase;letter-spacing:.4px}

        /* 5. State Cards */
        .state-card{border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;margin-bottom:16px}
        .state-card__head{background:#f1f5f9;padding:10px 14px;display:flex;align-items:center;gap:10px;border-bottom:1px solid #e2e8f0}
        .state-card__code{background:#4F46E5;color:#fff;font-size:11px;font-weight:900;padding:3px 8px;border-radius:6px}
        .state-card__title{font-size:12px;font-weight:800;color:#1e293b}
        .state-card__desc{padding:10px 14px;font-size:10px;color:#64748B;font-style:italic;border-bottom:1px dashed #e2e8f0}
        .state-card__dims{padding:10px 14px}
        .dim-row{display:grid;grid-template-columns:130px 1fr 42px 2fr;gap:8px;align-items:center;margin-bottom:6px}
        .dim-row__label{font-size:10px;font-weight:700}
        .dim-row__bar-bg{height:8px;background:#f1f5f9;border-radius:4px;overflow:hidden}
        .dim-row__bar{height:100%;border-radius:4px}
        .dim-row__score{font-size:10px;font-weight:700;text-align:right}
        .dim-row__text{font-size:10px;color:#475569}

        /* 6. Value Grid */
        .value-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
        .value-card{border-radius:10px;padding:14px;border:1px solid #e2e8f0}
        .value-card h4{font-size:12px;font-weight:800;margin-bottom:8px}
        .value-card ul{padding-left:16px;font-size:11px}
        .value-card li{margin-bottom:4px}
        .value-card p{font-size:11px;color:#475569}
        .value-card--green{background:#f0fdf4;border-color:#bbf7d0}
        .value-card--green h4{color:#16a34a}
        .value-card--blue{background:#eff6ff;border-color:#bfdbfe}
        .value-card--blue h4{color:#2563eb}
        .value-card--amber{background:#fffbeb;border-color:#fde68a}
        .value-card--amber h4{color:#d97706}
        .value-card--purple{background:#f5f3ff;border-color:#ddd6fe}
        .value-card--purple h4{color:#7c3aed}

        /* 7. Pressure Grid */
        .pressure-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px}
        .pressure-card{border:1px solid #e2e8f0;border-radius:10px;padding:14px}
        .pressure-card h4{font-size:12px;font-weight:800;margin-bottom:8px}
        .pressure-card p{font-size:11px;color:#475569}
        .pressure-card ul{padding-left:16px;font-size:11px}
        .pressure-card li{margin-bottom:4px}

        /* 8. Conclusion Box */
        .conclusion-box{background:linear-gradient(135deg,#f8fafc,#f1f5f9);border-left:6px solid #4F46E5;border-radius:12px;padding:20px 24px;box-shadow:inset 0 2px 4px rgba(0,0,0,0.02)}
        .conclusion-box p{font-size:13px;color:#1e293b;line-height:1.6;font-weight:500}

        /* Footer */
        .rpt-footer{margin-top:30px;padding-top:14px;border-top:1px solid #e2e8f0;text-align:center;color:#94A3B8;font-size:10px}
        .rpt-footer__note{font-size:8px;margin-top:4px;font-style:italic;max-width:600px;margin-left:auto;margin-right:auto}

        @media print{
            body{padding:.4cm}
            *{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important;-webkit-user-select:text!important;user-select:text!important}
            .score-table__head{background:#1e293b!important;color:#fff!important}
            .state-card__head{background:#f1f5f9!important}
            .state-card__code{background:#4F46E5!important;color:#fff!important}
            .rpt-section{page-break-inside:avoid}
        }`;
    }
}

const discReport = new DISCReport();
