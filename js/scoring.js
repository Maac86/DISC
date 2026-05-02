/**
 * DISC Scoring Engine
 * Calculates DISC profiles from questionnaire answers
 */

class DISCScoring {
    constructor() {
        this.dimensions = ['D', 'I', 'S', 'C'];
        this.lastProfile = null;
    }

    /**
     * Calculate scores from user answers
     * @param {Array} answers - Array of { groupId, most: dimension, least: dimension }
     * @returns {Object} Complete DISC profile
     */
    calculate(answers) {
        const profile = this._performCalculation(answers);
        this.lastProfile = profile;
        return profile;
    }

    _performCalculation(answers) {
        const mostCounts = { D: 0, I: 0, S: 0, C: 0 };
        const leastCounts = { D: 0, I: 0, S: 0, C: 0 };

        answers.forEach(answer => {
            if (answer.most) mostCounts[answer.most]++;
            if (answer.least) leastCounts[answer.least]++;
        });

        // 1. Adapted Profile (M - "Más") - How the person acts to fit in
        const totalMost = Object.values(mostCounts).reduce((a, b) => a + b, 0) || 1;
        const adaptedProfile = {};
        this.dimensions.forEach(dim => {
            adaptedProfile[dim] = Math.round((mostCounts[dim] / totalMost) * 100);
        });

        // 2. Natural Profile (L - "Menos") - How the person acts under pressure/normally
        const totalLeast = Object.values(leastCounts).reduce((a, b) => a + b, 0) || 1;
        const naturalProfile = {};
        this.dimensions.forEach(dim => {
            naturalProfile[dim] = Math.round((leastCounts[dim] / totalLeast) * 100);
        });

        // 3. Difference Profile (T - "Total") - The true behavioral tendency
        const diffScores = {};
        this.dimensions.forEach(dim => {
            diffScores[dim] = mostCounts[dim] - leastCounts[dim];
        });

        const maxPossible = 10;
        const totalProfile = {};
        this.dimensions.forEach(dim => {
            totalProfile[dim] = Math.round(((diffScores[dim] + maxPossible) / (2 * maxPossible)) * 100);
        });

        // Identify key dimensions from the Total profile
        const sortedTotal = this.dimensions
            .map(dim => ({ dim, score: totalProfile[dim] }))
            .sort((a, b) => b.score - a.score);

        const dominant = sortedTotal[0].dim;
        const secondary = sortedTotal[1].dim;

        // Intensity levels for the Total profile
        const intensityLevels = {};
        this.dimensions.forEach(dim => {
            const score = totalProfile[dim];
            if (score >= 75) intensityLevels[dim] = 'muy_alto';
            else if (score >= 55) intensityLevels[dim] = 'alto';
            else if (score >= 45) intensityLevels[dim] = 'medio';
            else if (score >= 25) intensityLevels[dim] = 'bajo';
            else intensityLevels[dim] = 'muy_bajo';
        });

        return {
            mostCounts,
            leastCounts,
            diffScores,
            profiles: {
                adapted: adaptedProfile,   // M
                natural: naturalProfile,   // L
                total: totalProfile        // T
            },
            naturalProfile: totalProfile, // For backward compatibility with some UI components
            dominant,
            secondary,
            profileType: `${dominant}${secondary}`,
            intensityLevels,
            totalAnswered: answers.length,
            model: 'Cleaver-20-Triple'
        };
    }

    /**
     * Calculate scores from raw D, I, S, C values (for PDF import)
     * @param {Object} rawScores - { D: number, I: number, S: number, C: number }
     * @returns {Object} Processed profile
     */
    calculateFromRaw(rawScores) {
        // Mocking triple profile for legacy/imported data if not all info exists
        const total = Object.values(rawScores).reduce((a, b) => a + b, 0) || 1;
        const profile = {};
        this.dimensions.forEach(dim => {
            profile[dim] = Math.round((rawScores[dim] / total) * 100);
        });

        const sorted = this.dimensions
            .map(dim => ({ dim, score: profile[dim] }))
            .sort((a, b) => b.score - a.score);

        const dominant = sorted[0].dim;
        const secondary = sorted[1].dim;

        return {
            mostCounts: rawScores,
            leastCounts: { D: 0, I: 0, S: 0, C: 0 },
            diffScores: rawScores,
            profiles: {
                adapted: profile,
                natural: profile,
                total: profile
            },
            naturalProfile: profile,
            dominant,
            secondary,
            profileType: `${dominant}${secondary}`,
            intensityLevels: {},
            totalAnswered: 20
        };
    }

    /**
     * Get profile interpretation text
     * @param {Object} profile - Calculated profile
     * @returns {Object} Interpretation details
     */
    getInterpretation(profile) {
        const p = profile.profiles;
        const dom = DISC_DIMENSIONS[profile.dominant];
        const sec = DISC_DIMENSIONS[profile.secondary];
        const meta = CLEAVER_METADATA;
        const pattern = meta.profilePatterns[profile.profileType] || meta.profilePatterns['DI'];

        // Generate state-specific summaries from CLEAVER_METADATA
        const stateKeys = ['T', 'M', 'L'];
        const stateProfiles = { T: p.total, M: p.adapted, L: p.natural };

        const stateSummaries = {};
        stateKeys.forEach(stateKey => {
            const stateData = meta.states[stateKey];
            const profileData = stateProfiles[stateKey];

            const dimensionDetails = this.dimensions.map(dim => {
                const score = profileData[dim];
                const dimMeta = meta.dimensions[dim];
                const isHigh = score > 50;
                return {
                    dim,
                    score,
                    level: isHigh ? 'alto' : 'bajo',
                    label: dimMeta.label,
                    description: isHigh ? dimMeta.high[stateKey] : dimMeta.low[stateKey],
                    adjectives: isHigh ? dimMeta.high.adjectives.slice(0, 3) : dimMeta.low.adjectives.slice(0, 3)
                };
            });

            stateSummaries[stateKey] = {
                code: stateKey,
                title: stateData.title,
                subtitle: stateData.subtitle,
                description: stateData.description,
                dimensionDetails
            };
        });

        return {
            dominant: dom,
            secondary: sec,
            pattern,
            profileDescription: pattern.description,
            strengths: [...dom.strengths.slice(0, 3), ...sec.strengths.slice(0, 2)],
            improvements: [...dom.improvements.slice(0, 2), ...sec.improvements.slice(0, 2)],
            communicationStyle: dom.communication,
            idealEnvironment: dom.environment,
            workStyle: dom.workStyle,
            stateSummaries,
            cleaverInfo: meta
        };
    }
}

const discScoring = new DISCScoring();
