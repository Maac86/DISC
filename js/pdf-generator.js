/**
 * PDF Generator - New Cleaver Model Grid Layout
 * Matches the reference image with 5 columns x 2 rows per section
 */

class DISCPdfGenerator {
    constructor() {
        this.colors = {
            purple: [139, 92, 246],      // UI Accent
            darkBlue: [15, 60, 115],      // Reference Image Header Blue
            slate: [51, 65, 85],         // Text
            lightSlate: [100, 116, 139], // Subtext
            border: [226, 232, 240],     // Lines
            bg: [248, 250, 252],         // Section Background
            white: [255, 255, 255],      // Paper
            accentLight: [245, 243, 255] // Shade
        };
        // Layout settings
        this.pageHeight = 297;
        this.pageWidth = 210;
        this.margin = 15; // Slightly tighter margins for 5 columns
    }

    async generateQuestionnaire() {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF('p', 'mm', 'a4');

        let y = this.margin;

        // 1. Draw Professional Header (Common for both)
        y = this.drawPremiumHeader(doc, y);

        // 2. Draw "Me considero más" Section
        const mostGroups = DISC_QUESTIONS.filter(q => q.type === 'most');
        y = this.drawSectionHeader(doc, "Me considero más:", y);
        y = this.drawGridSection(doc, mostGroups, y);

        y += 15; // Gap between sections

        // 3. Draw "Me considero menos" Section
        const leastGroups = DISC_QUESTIONS.filter(q => q.type === 'least');
        y = this.drawSectionHeader(doc, "Me considero menos:", y);
        y = this.drawGridSection(doc, leastGroups, y);

        this.drawPremiumFooter(doc, 1, 1);

        doc.save("Cuestionario_DISC.pdf");
    }

    drawPremiumHeader(doc, y) {
        doc.setFillColor(...this.colors.purple);
        doc.rect(0, 0, this.pageWidth, 2, 'F');

        doc.setFontSize(22);
        doc.setTextColor(...this.colors.purple);
        doc.setFont("helvetica", "bold");
        doc.text("Evaluación DISC (Modelo Cleaver)", this.margin, y + 10);

        doc.setFontSize(9);
        doc.setTextColor(...this.colors.lightSlate);
        doc.setFont("helvetica", "normal");
        doc.text("Favor de llenar todos los campos y marcar una opción por grupo.", this.margin, y + 16);

        // User Info Box
        y += 22;
        doc.setFillColor(...this.colors.accentLight);
        doc.roundedRect(this.margin, y, this.pageWidth - (this.margin * 2), 10, 1, 1, 'F');

        doc.setFontSize(8);
        doc.setTextColor(...this.colors.slate);
        doc.setFont("helvetica", "bold");
        doc.text("NOMBRE:", this.margin + 4, y + 6.5);
        doc.text("FECHA:", this.margin + 120, y + 6.5);

        // Interactive Fields
        const { TextField } = window.jspdf.AcroForm;
        const nameField = new TextField();
        nameField.fieldName = "user_name";
        nameField.Rect = [this.margin + 18, y + 2.5, 90, 5];
        doc.addField(nameField);

        const dateField = new TextField();
        dateField.fieldName = "test_date";
        dateField.Rect = [this.margin + 132, y + 2.5, 55, 5];
        doc.addField(dateField);

        return y + 18;
    }

    drawSectionHeader(doc, title, y) {
        doc.setFillColor(...this.colors.darkBlue);
        doc.rect(this.margin, y, this.pageWidth - (this.margin * 2), 8, 'F');

        doc.setTextColor(...this.colors.white);
        doc.setFontSize(10);
        doc.setFont("helvetica", "bold");
        doc.text(title.toUpperCase(), this.pageWidth / 2, y + 5.5, { align: 'center' });

        return y + 10;
    }

    drawGridSection(doc, groups, y) {
        const startX = this.margin;
        const colCount = 5;
        const colWidth = (this.pageWidth - (this.margin * 2)) / colCount;
        const rowHeight = 35; // Total height for 4 words + group header

        groups.forEach((group, index) => {
            const col = index % colCount;
            const row = Math.floor(index / colCount);
            const x = startX + (col * colWidth);
            const currentY = y + (row * rowHeight);

            this.drawCleaverGroup(doc, group, x, currentY, colWidth - 5);
        });

        return y + (Math.ceil(groups.length / colCount) * rowHeight);
    }

    drawCleaverGroup(doc, group, x, y, width) {
        const { CheckBox } = window.jspdf.AcroForm;

        group.words.forEach((word, i) => {
            const rowY = y + (i * 7);

            // Checkbox
            const cb = new CheckBox();
            const typeKey = group.type === 'most' ? 'm' : 'l';
            cb.fieldName = `g${group.id}_${typeKey}_${word.dimension}_${word.text}`;
            cb.Rect = [x, rowY, 4, 4];
            cb.value = "Off";
            cb.appearanceState = "Off";
            doc.addField(cb);

            // Circle background for checkbox (aesthetic match)
            doc.setDrawColor(...this.colors.lightSlate);
            doc.setLineWidth(0.2);
            doc.circle(x + 2, rowY + 2, 2, 'S');

            // Word number and text
            doc.setFontSize(7.5);
            doc.setTextColor(...this.colors.lightSlate);
            doc.setFont("helvetica", "normal");
            doc.text(`${i + 1}`, x + 6, rowY + 3.2);

            doc.setTextColor(...this.colors.slate);
            doc.setFontSize(8);
            doc.text(word.text, x + 10, rowY + 3.2);
        });

        // Horizontal line separator (as in image)
        if (group.id % 5 === 0 || group.id === 10 || group.id === 20) {
            // Skip line at end of sections
        } else {
            // Optional: add subtle vertical dividers if needed
        }
    }

    drawPremiumFooter(doc, current, total) {
        const y = this.pageHeight - 10;
        doc.setFontSize(7);
        doc.setTextColor(...this.colors.lightSlate);
        doc.text("Formulario de Evaluación de Talento Humano - Modelo Cleaver DISC", this.margin, y);
        doc.text(`Página ${current} de ${total}`, this.pageWidth - this.margin, y, { align: 'right' });
    }
}

const discPdfGenerator = new DISCPdfGenerator();
