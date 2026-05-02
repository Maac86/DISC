/**
 * DISC Charts - Canvas-based chart rendering
 */

class DISCCharts {
    /**
     * Draw a horizontal bar chart for DISC scores
     * @param {string} canvasId - Canvas element ID
     * @param {Object} scores - { D: number, I: number, S: number, C: number }
     * @param {string} title - Chart title
     * @param {boolean} lightMode - Whether to use light theme colors for printing
     */
    drawBarChart(canvasId, scores, title = '', lightMode = false) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const dpr = window.devicePixelRatio || 1;

        // Set canvas size
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);

        const width = rect.width;
        const height = rect.height;

        // Clear
        ctx.clearRect(0, 0, width, height);

        const dimensions = ['D', 'I', 'S', 'C'];
        const colors = {
            D: '#EF4444',
            I: '#F59E0B',
            S: '#10B981',
            C: '#3B82F6'
        };
        const gradientColors = {
            D: ['#EF4444', '#DC2626'],
            I: ['#F59E0B', '#D97706'],
            S: ['#10B981', '#059669'],
            C: ['#3B82F6', '#2563EB']
        };

        const textColor = lightMode ? '#1e293b' : '#F1F5F9';
        const mutedTextColor = lightMode ? '#475569' : '#94A3B8';
        const bgBarColor = lightMode ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.05)';

        const padding = { top: title ? 45 : 20, right: 30, bottom: 20, left: 115 };
        const chartWidth = width - padding.left - padding.right;
        const chartHeight = height - padding.top - padding.bottom;
        const barHeight = Math.min(40, (chartHeight / dimensions.length) - 15);
        const barGap = (chartHeight - barHeight * dimensions.length) / (dimensions.length + 1);

        // Title
        if (title) {
            ctx.fillStyle = textColor;
            ctx.font = '600 16px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(title, width / 2, 28);
        }

        // Draw bars
        dimensions.forEach((dim, i) => {
            const y = padding.top + barGap + i * (barHeight + barGap);
            const value = Math.max(0, Math.min(100, scores[dim] || 0));
            const barWidth = (value / 100) * chartWidth;

            // Label
            ctx.fillStyle = colors[dim];
            ctx.font = '700 15px Inter, sans-serif';
            ctx.textAlign = 'right';
            ctx.fillText(DISC_DIMENSIONS[dim].name, padding.left - 12, y + barHeight / 2 + 5);

            // Background bar
            ctx.fillStyle = bgBarColor;
            this._roundRect(ctx, padding.left, y, chartWidth, barHeight, 8);

            // Colored bar with gradient
            if (barWidth > 0) {
                const grad = ctx.createLinearGradient(padding.left, 0, padding.left + barWidth, 0);
                grad.addColorStop(0, gradientColors[dim][0]);
                grad.addColorStop(1, gradientColors[dim][1]);
                ctx.fillStyle = grad;
                this._roundRect(ctx, padding.left, y, barWidth, barHeight, 8);

                // Glow effect (only in dark mode)
                if (!lightMode) {
                    ctx.shadowColor = colors[dim];
                    ctx.shadowBlur = 12;
                    ctx.fillStyle = 'rgba(0,0,0,0)';
                    this._roundRect(ctx, padding.left, y, barWidth, barHeight, 8);
                    ctx.shadowBlur = 0;
                }
            }

            // Value text
            ctx.fillStyle = textColor;
            ctx.font = '700 14px Inter, sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText(`${value}%`, padding.left + barWidth + 8, y + barHeight / 2 + 5);
        });
    }

    /**
     * Draw a radar/spider chart
     * @param {string} canvasId - Canvas element ID
     * @param {Object} scores - { D: number, I: number, S: number, C: number }
     * @param {string} title - Chart title
     * @param {boolean} lightMode - Whether to use light theme colors
     */
    drawRadarChart(canvasId, scores, title = '', lightMode = false) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);

        const width = rect.width;
        const height = rect.height;
        ctx.clearRect(0, 0, width, height);

        const centerX = width / 2;
        const centerY = height / 2 + (title ? 20 : 5);
        const radius = Math.min(width, height) / 2 - 65;

        const dimensions = ['D', 'I', 'S', 'C'];
        const colors = {
            D: '#EF4444',
            I: '#F59E0B',
            S: '#10B981',
            C: '#3B82F6'
        };
        const angles = dimensions.map((_, i) => (Math.PI * 2 * i / dimensions.length) - Math.PI / 2);

        const textColor = lightMode ? '#1e293b' : '#E2E8F0';
        const mutedTextColor = lightMode ? '#475569' : '#94A3B8';
        const gridColor = lightMode ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)';

        // Title
        if (title) {
            ctx.fillStyle = textColor;
            ctx.font = '600 16px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(title, centerX, 28);
        }

        // Draw grid circles
        const levels = 5;
        for (let l = 1; l <= levels; l++) {
            const r = (radius / levels) * l;
            ctx.beginPath();
            for (let i = 0; i <= dimensions.length; i++) {
                const angle = angles[i % dimensions.length];
                const x = centerX + r * Math.cos(angle);
                const y = centerY + r * Math.sin(angle);
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.strokeStyle = lightMode ? `rgba(0, 0, 0, ${l === levels ? 0.2 : 0.08})` : `rgba(255, 255, 255, ${l === levels ? 0.15 : 0.06})`;
            ctx.lineWidth = 1;
            ctx.stroke();
        }

        // Draw axis lines
        dimensions.forEach((_, i) => {
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(
                centerX + radius * Math.cos(angles[i]),
                centerY + radius * Math.sin(angles[i])
            );
            ctx.strokeStyle = gridColor;
            ctx.lineWidth = 1;
            ctx.stroke();
        });

        // Draw data polygon
        ctx.beginPath();
        dimensions.forEach((dim, i) => {
            const value = (scores[dim] || 0) / 100;
            const x = centerX + radius * value * Math.cos(angles[i]);
            const y = centerY + radius * value * Math.sin(angles[i]);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.closePath();

        const areaColor = lightMode ? 'rgba(139, 92, 246, 0.2)' : 'rgba(139, 92, 246, 0.3)';
        ctx.fillStyle = areaColor;
        ctx.fill();

        ctx.strokeStyle = 'rgba(139, 92, 246, 0.8)';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Draw data points and labels
        dimensions.forEach((dim, i) => {
            const value = (scores[dim] || 0) / 100;
            const x = centerX + radius * value * Math.cos(angles[i]);
            const y = centerY + radius * value * Math.sin(angles[i]);

            // Point
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.fillStyle = colors[dim];
            ctx.fill();
            ctx.strokeStyle = lightMode ? '#fff' : '#1E293B';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Labels
            const labelRadius = radius + 30;
            const lx = centerX + labelRadius * Math.cos(angles[i]);
            const ly = centerY + labelRadius * Math.sin(angles[i]);

            ctx.fillStyle = colors[dim];
            ctx.font = '700 14px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(`${DISC_DIMENSIONS[dim].name}`, lx, ly - 8);

            ctx.fillStyle = mutedTextColor;
            ctx.font = '600 12px Inter, sans-serif';
            ctx.fillText(`${scores[dim]}%`, lx, ly + 10);
        });
    }

    /**
     * Draw an Area/Polygon chart (Cleaver style)
     * @param {string} canvasId - Canvas element ID
     * @param {Object} scores - { D, I, S, C }
     * @param {string} title - Chart title
     * @param {string} themeColor - Main color for this chart
     * @param {boolean} lightMode - Whether to use light theme colors
     */
    drawAreaChart(canvasId, scores, title = '', themeColor = '#8B5CF6', lightMode = false) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);

        const width = rect.width;
        const height = rect.height;
        ctx.clearRect(0, 0, width, height);

        const padding = { top: title ? 50 : 30, right: 40, bottom: 40, left: 40 };
        const chartWidth = width - padding.left - padding.right;
        const chartHeight = height - padding.top - padding.bottom;

        const textColor = lightMode ? '#1e293b' : '#E2E8F0';
        const mutedTextColor = lightMode ? '#475569' : '#64748B';
        const gridColor = lightMode ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.05)';

        // Draw grid
        ctx.strokeStyle = gridColor;
        ctx.lineWidth = 1;
        for (let i = 0; i <= 4; i++) {
            const y = padding.top + (chartHeight / 4) * i;
            ctx.beginPath();
            ctx.moveTo(padding.left, y);
            ctx.lineTo(width - padding.right, y);
            ctx.stroke();

            // Labels for y-axis
            ctx.fillStyle = mutedTextColor;
            ctx.font = '500 10px Inter';
            ctx.textAlign = 'right';
            ctx.fillText(`${100 - i * 25}`, padding.left - 8, y + 4);
        }

        const dimensions = ['D', 'I', 'S', 'C'];
        const points = dimensions.map((dim, i) => {
            const x = padding.left + (chartWidth / (dimensions.length - 1)) * i;
            const value = scores[dim] || 0;
            const y = padding.top + chartHeight - (value / 100) * chartHeight;
            return { x, y, dim, value };
        });

        // Draw area
        ctx.beginPath();
        ctx.moveTo(points[0].x, padding.top + chartHeight);
        points.forEach(p => ctx.lineTo(p.x, p.y));
        ctx.lineTo(points[points.length - 1].x, padding.top + chartHeight);
        ctx.closePath();

        const areaAlpha = lightMode ? '33' : '44';
        const grad = ctx.createLinearGradient(0, padding.top, 0, padding.top + chartHeight);
        grad.addColorStop(0, `${themeColor}${areaAlpha}`);
        grad.addColorStop(1, `${themeColor}05`);
        ctx.fillStyle = grad;
        ctx.fill();

        // Draw line
        ctx.beginPath();
        points.forEach((p, i) => {
            if (i === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
        });
        ctx.strokeStyle = themeColor;
        ctx.lineWidth = 3;
        ctx.stroke();

        // Draw points and labels
        points.forEach(p => {
            // Shadow (only dark mode)
            if (!lightMode) {
                ctx.shadowColor = themeColor;
                ctx.shadowBlur = 10;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
            ctx.fillStyle = themeColor;
            ctx.fill();

            ctx.shadowBlur = 0;
            ctx.strokeStyle = lightMode ? '#fff' : '#fff';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Dim label
            ctx.fillStyle = textColor;
            ctx.font = '700 14px Inter';
            ctx.textAlign = 'center';
            ctx.fillText(p.dim, p.x, padding.top + chartHeight + 25);

            // Value
            ctx.fillStyle = themeColor;
            ctx.font = '600 11px Inter';
            ctx.fillText(`${Math.round(p.value)}`, p.x, p.y - 12);
        });

        if (title) {
            ctx.fillStyle = textColor;
            ctx.font = '600 15px Inter';
            ctx.textAlign = 'center';
            ctx.fillText(title, width / 2, 25);
        }
    }

    /**
     * Draw rounded rectangle helper
     */
    _roundRect(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
        ctx.fill();
    }

    /**
     * Animate chart drawing (Always uses dark mode for web view)
     */
    animateBarChart(canvasId, scores, title, duration = 800) {
        const start = performance.now();
        const animatedScores = { D: 0, I: 0, S: 0, C: 0 };
        const animate = (timestamp) => {
            const elapsed = timestamp - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            ['D', 'I', 'S', 'C'].forEach(dim => { animatedScores[dim] = scores[dim] * eased; });
            this.drawBarChart(canvasId, animatedScores, title, false);
            if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }

    animateAreaChart(canvasId, scores, title, themeColor, duration = 800) {
        const start = performance.now();
        const animatedScores = { D: 0, I: 0, S: 0, C: 0 };
        const animate = (timestamp) => {
            const elapsed = timestamp - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            ['D', 'I', 'S', 'C'].forEach(dim => { animatedScores[dim] = scores[dim] * eased; });
            this.drawAreaChart(canvasId, animatedScores, title, themeColor, false);
            if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }

    animateRadarChart(canvasId, scores, title, duration = 800) {
        const start = performance.now();
        const animatedScores = { D: 0, I: 0, S: 0, C: 0 };
        const animate = (timestamp) => {
            const elapsed = timestamp - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            ['D', 'I', 'S', 'C'].forEach(dim => { animatedScores[dim] = Math.round(scores[dim] * eased); });
            this.drawRadarChart(canvasId, animatedScores, title, false);
            if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }
}

const discCharts = new DISCCharts();
