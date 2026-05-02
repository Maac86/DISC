/**
 * DISC Questionnaire Data - New Cleaver Model
 * 20 groups total: 10 "Most" and 10 "Least"
 */

const DISC_DIMENSIONS = {
    'D': {
        name: 'Dominancia',
        fullName: 'Dominancia (Empuje)',
        icon: '🚀',
        color: '#EF4444', // Red
        gradient: 'linear-gradient(135deg, #f87171, #ef4444)',
        description: 'Persona orientada a resultados, directa y decisiva. Acepta desafíos y busca el control.',
        strengths: ['Toma de decisiones', 'Orientación a resultados', 'Iniciativa', 'Valentía'],
        improvements: ['Paciencia', 'Empatía', 'Atención al detalle', 'Escucha activa'],
        communication: 'Directa, al punto, centrada en el "qué".',
        environment: 'Competitivo, dinámico, con autoridad y libertad.',
        workStyle: 'Ejecutor, busca eficiencia y rapidez.'
    },
    'I': {
        name: 'Influencia',
        fullName: 'Influencia (Persuasión)',
        icon: '✨',
        color: '#F59E0B', // Yellow/Gold
        gradient: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
        description: 'Persona entusiasta, optimista y sociable. Le gusta interactuar y persuadir a otros.',
        strengths: ['Comunicación persuasiva', 'Entusiasmo', 'Optimismo', 'Networking'],
        improvements: ['Organización', 'Seguimiento', 'Enfoque en datos', 'Gestión del tiempo'],
        communication: 'Cálida, entusiasta, centrada en el "quién".',
        environment: 'Social, colaborativo, con reconocimiento y variedad.',
        workStyle: 'Relacionador, motiva e inspira a otros.'
    },
    'S': {
        name: 'Estabilidad',
        fullName: 'Estabilidad (Constancia)',
        icon: '🌱',
        color: '#10B981', // Green
        gradient: 'linear-gradient(135deg, #34d399, #10b981)',
        description: 'Persona calmada, paciente y leal. Prefiere la seguridad y los ambientes predecibles.',
        strengths: ['Lealtad', 'Paciencia', 'Trabajo en equipo', 'Escucha'],
        improvements: ['Adaptación al cambio', 'Decisión rápida', 'Multitarea', 'Asertividad'],
        communication: 'Suave, paciente, centrada en el "cómo".',
        environment: 'Seguro, estable, con ritmo constante y apoyo.',
        workStyle: 'Servicial, busca armonía y consistencia.'
    },
    'C': {
        name: 'Cumplimiento',
        fullName: 'Cumplimiento (Conciencia)',
        icon: '⚓',
        color: '#3B82F6', // Blue
        gradient: 'linear-gradient(135deg, #60a5fa, #3b82f6)',
        description: 'Persona analítica, precisa y organizada. Se enfoca en la calidad y las normas.',
        strengths: ['Análisis', 'Precisión', 'Organización', 'Calidad'],
        improvements: ['Delegación', 'Flexibilidad', 'Tolerancia al error', 'Velocidad'],
        communication: 'Formal, factual, centrada en el "por qué".',
        environment: 'Estructurado, preciso, con estándares claros y orden.',
        workStyle: 'Organizador, busca perfección y exactitud.'
    }
};

const DISC_QUESTIONS = [
    // --- ME CONSIDERO MÁS (10 Grupos) ---
    {
        id: 1,
        type: 'most',
        words: [
            { text: 'Ejecutor', dimension: 'D' },
            { text: 'Relacionador', dimension: 'I' },
            { text: 'Servicial', dimension: 'S' },
            { text: 'Organizador', dimension: 'C' }
        ]
    },
    {
        id: 2,
        type: 'most',
        words: [
            { text: 'Directo', dimension: 'D' },
            { text: 'Apasionado', dimension: 'I' },
            { text: 'Estable', dimension: 'S' },
            { text: 'Preciso', dimension: 'C' }
        ]
    },
    {
        id: 3,
        type: 'most',
        words: [
            { text: 'Controlador', dimension: 'D' },
            { text: 'Popular', dimension: 'I' },
            { text: 'Aceptado', dimension: 'S' },
            { text: 'Cumplido', dimension: 'C' }
        ]
    },
    {
        id: 4,
        type: 'most',
        words: [
            { text: 'Impulsor', dimension: 'D' },
            { text: 'Magnético', dimension: 'I' },
            { text: 'Estable', dimension: 'S' },
            { text: 'Cuidadoso', dimension: 'C' }
        ]
    },
    {
        id: 5,
        type: 'most',
        words: [
            { text: 'Iniciador', dimension: 'D' },
            { text: 'Persuasivo', dimension: 'I' },
            { text: 'Pasivo', dimension: 'S' },
            { text: 'Analítico', dimension: 'C' }
        ]
    },
    {
        id: 6,
        type: 'most',
        words: [
            { text: 'Competitivo', dimension: 'D' },
            { text: 'Sociable', dimension: 'I' },
            { text: 'Leal', dimension: 'S' },
            { text: 'Exacto', dimension: 'C' }
        ]
    },
    {
        id: 7,
        type: 'most',
        words: [
            { text: 'Arriesgado', dimension: 'D' },
            { text: 'Efusivo', dimension: 'I' },
            { text: 'Finquitador', dimension: 'S' },
            { text: 'Fáctico', dimension: 'C' }
        ]
    },
    {
        id: 8,
        type: 'most',
        words: [
            { text: 'Exigente', dimension: 'D' },
            { text: 'Alegre', dimension: 'I' },
            { text: 'Tranquilo', dimension: 'S' },
            { text: 'Responsable', dimension: 'C' }
        ]
    },
    {
        id: 9,
        type: 'most',
        words: [
            { text: 'Ambicioso', dimension: 'D' },
            { text: 'Político', dimension: 'I' },
            { text: 'Autocontrolado', dimension: 'S' },
            { text: 'Cauteloso', dimension: 'C' }
        ]
    },
    {
        id: 10,
        type: 'most',
        words: [
            { text: 'Pionero', dimension: 'D' },
            { text: 'Entusiasta', dimension: 'I' },
            { text: 'Pausado', dimension: 'S' },
            { text: 'Conservador', dimension: 'C' }
        ]
    },
    // --- ME CONSIDERO MENOS (10 Grupos) ---
    // Cleaver Least Mapping: 1-C, 2-S, 3-I, 4-D (typical variant based on common trait lists)
    {
        id: 11,
        type: 'least',
        words: [
            { text: 'Conservado', dimension: 'C' },
            { text: 'Reflexivo', dimension: 'S' },
            { text: 'Versátil', dimension: 'I' },
            { text: 'Flexible', dimension: 'D' }
        ]
    },
    {
        id: 12,
        type: 'least',
        words: [
            { text: 'Indeciso', dimension: 'C' },
            { text: 'Calculador', dimension: 'S' },
            { text: 'Alerta', dimension: 'I' },
            { text: 'Servicial', dimension: 'D' }
        ]
    },
    {
        id: 13,
        type: 'least',
        words: [
            { text: 'Inseguro', dimension: 'C' },
            { text: 'Lógico', dimension: 'S' },
            { text: 'Demostrativo', dimension: 'I' },
            { text: 'Desinhibido', dimension: 'D' }
        ]
    },
    {
        id: 14,
        type: 'least',
        words: [
            { text: 'Suave', dimension: 'C' },
            { text: 'Suspicaz', dimension: 'S' },
            { text: 'Preciso', dimension: 'I' },
            { text: 'Creativo', dimension: 'D' }
        ]
    },
    {
        id: 15,
        type: 'least',
        words: [
            { text: 'Modesto', dimension: 'C' },
            { text: 'Incisivo', dimension: 'S' },
            { text: 'Flexible', dimension: 'I' },
            { text: 'Intenso', dimension: 'D' }
        ]
    },
    {
        id: 16,
        type: 'least',
        words: [
            { text: 'Calculador', dimension: 'C' },
            { text: 'Racional', dimension: 'S' },
            { text: 'Activo', dimension: 'I' },
            { text: 'Independiente', dimension: 'D' }
        ]
    },
    {
        id: 17,
        type: 'least',
        words: [
            { text: 'Moderado', dimension: 'C' },
            { text: 'Escéptico', dimension: 'S' },
            { text: 'Ignorador', dimension: 'I' },
            { text: 'Apasionado', dimension: 'D' }
        ]
    },
    {
        id: 18,
        type: 'least',
        words: [
            { text: 'Complaciente', dimension: 'C' },
            { text: 'Inexpresivo', dimension: 'S' },
            { text: 'Impaciente', dimension: 'I' },
            { text: 'Confiado', dimension: 'D' }
        ]
    },
    {
        id: 19,
        type: 'least',
        words: [
            { text: 'Pacífico', dimension: 'C' },
            { text: 'Pesimista', dimension: 'S' },
            { text: 'Impulsivo', dimension: 'I' },
            { text: 'Expresivo', dimension: 'D' }
        ]
    },
    {
        id: 20,
        type: 'least',
        words: [
            { text: 'Agradable', dimension: 'C' },
            { text: 'Parco', dimension: 'S' },
            { text: 'Ansioso', dimension: 'I' },
            { text: 'Poético', dimension: 'D' }
        ]
    }
];
