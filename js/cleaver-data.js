/**
 * Cleaver Behavioral Database – Complete Professional Edition
 * Based on PsicoSmart / Cleaver Company standards
 *
 * This file contains ALL the behavioral descriptors, adjective maps,
 * state-specific interpretations and scoring tables required
 * to generate a full Cleaver professional report.
 */

const CLEAVER_METADATA = {
    /* ─── 1. Report Meta ─── */
    reportTitle: "Reporte Integral Cleaver",
    disclaimer: "Este informe es una herramienta de evaluación conductual orientada al ámbito laboral. No constituye un diagnóstico clínico ni pretende medir inteligencia o aptitudes, sino el estilo de comportamiento ante problemas, personas, ritmo de trabajo y procedimientos.",

    /* ─── 2. Three Behavioral States ─── */
    states: {
        T: {
            code: "T",
            title: "Comportamiento Diario (T)",
            subtitle: "Conducta Natural",
            description: "Describe cómo actúa el evaluado en su día a día laboral, en condiciones normales de trabajo. Es el estilo de comportamiento que sus compañeros y líderes observan con mayor frecuencia. Sirve como base para tomar decisiones de asignación de roles y tareas."
        },
        M: {
            code: "M",
            title: "Motivación (M)",
            subtitle: "Conducta Motivada",
            description: "Revela cómo se comporta el evaluado cuando está comprometido y motivado con una meta. Indica qué tipo de entorno, reconocimientos y desafíos activan su máximo potencial. Es clave para diseñar estrategias de retención y desarrollo."
        },
        L: {
            code: "L",
            title: "Bajo Presión (L)",
            subtitle: "Conducta Bajo Presión",
            description: "Muestra cómo reacciona el evaluado ante situaciones de alta exigencia, estrés o conflicto. Permite anticipar comportamientos críticos en momentos de crisis y es esencial para evaluar el ajuste a roles de alta responsabilidad."
        }
    },

    /* ─── 3. Dimensions – Full Encyclopedia ─── */
    dimensions: {
        D: {
            code: "D",
            label: "Empuje (D)",
            fullName: "Dominancia / Empuje",
            question: "¿Cómo enfrenta los problemas y desafíos?",
            concept: "Mide la capacidad de liderazgo, el empuje para lograr resultados, la aceptación de retos, la superación de problemas y la iniciativa. Indica cómo la persona se afirma ante las dificultades y la oposición.",
            high: {
                label: "Alto Empuje",
                adjectives: ["Enérgico", "Exigente", "Competitivo", "Audaz", "Directo", "Decidido", "Innovador", "Persistente"],
                description: "La persona responde rápidamente a los desafíos, muestra flexibilidad en sus enfoques y tiende a ser iniciador. Busca autoridad y responsabilidad, y se impulsa a superar obstáculos. Puede percibirse como impaciente o agresivo.",
                T: "Decidido, directo y orientado a resultados. Toma la iniciativa sin esperar instrucciones.",
                M: "Exigente, dominante y enérgico. Busca retos que le permitan demostrar su capacidad.",
                L: "Agresivo, impaciente y autoritario. Puede volverse controlador e imponer su voluntad."
            },
            low: {
                label: "Bajo Empuje",
                adjectives: ["Pacífico", "Modesto", "Cooperativo", "Conservador", "Precavido", "Diplomático"],
                description: "Prefiere entornos seguros y estables. Evita conflictos directos y busca soluciones de consenso. Se apoya en la estructura y la previsibilidad.",
                T: "Moderado, modesto y cooperativo. Prefiere la seguridad y la estabilidad.",
                M: "Cauteloso y conservador. Se motiva mediante la seguridad y la predictibilidad.",
                L: "Indeciso y dependiente. Puede evitar tomar decisiones bajo estrés."
            },
            valueOrg: "Obtiene resultados en situaciones difíciles. Acepta retos sin temor. Lidera con determinación bajo presión.",
            needs: "Libertad para actuar independientemente, oportunidades de progreso y retos constantes.",
            limitations: "Puede abrumar a otros con su intensidad. Tiende a ser impaciente con los detalles y los procesos lentos."
        },
        I: {
            code: "I",
            label: "Influencia (I)",
            fullName: "Influencia / Persuasión",
            question: "¿Cómo se relaciona e influye en los demás?",
            concept: "Evalúa la habilidad para interactuar con la gente, motivarlos y persuadirlos para realizar acciones deseadas. Indica cómo la persona se comunica y construye relaciones.",
            high: {
                label: "Alta Influencia",
                adjectives: ["Entusiasta", "Persuasivo", "Sociable", "Carismático", "Optimista", "Inspirador", "Expresivo", "Popular"],
                description: "Es abierta, amigable y busca la aprobación social. Excelente comunicador que construye relaciones fácilmente. Puede ser percibida como demasiado habladora o poco enfocada en los detalles.",
                T: "Amistoso, sociable y comunicativo. Genera un ambiente positivo y colaborativo.",
                M: "Confiado, influyente y carismático. Busca reconocimiento y aceptación social.",
                L: "Exageradamente optimista e impulsivo. Puede prometer de más y perder enfoque."
            },
            low: {
                label: "Baja Influencia",
                adjectives: ["Lógico", "Objetivo", "Reservado", "Reflexivo", "Escéptico", "Analítico"],
                description: "Se enfoca en hechos y datos más que en las relaciones sociales. Prefiere trabajar en solitario o en grupos pequeños. Puede ser percibida como fría o distante.",
                T: "Racional, lógico y discreto. Prefiere los hechos a los sentimientos.",
                M: "Se motiva por la precisión y la objetividad, no por el reconocimiento social.",
                L: "Se aísla y se vuelve extremadamente crítico. Puede ser sarcástico."
            },
            valueOrg: "Motiva y entusiasma al equipo. Genera alianzas y redes de trabajo. Promueve ideas con entusiasmo.",
            needs: "Reconocimiento público, libertad de expresión y un entorno social activo.",
            limitations: "Puede descuidar los detalles operativos. Tiende a ser demasiado confiado en las personas."
        },
        S: {
            code: "S",
            label: "Constancia (S)",
            fullName: "Constancia / Estabilidad",
            question: "¿Cómo maneja el ritmo de trabajo y los cambios?",
            concept: "Mide la capacidad para realizar trabajos continuos y rutinarios que no requieren cambios frecuentes. Evalúa la paciencia, la perseverancia y la lealtad del individuo.",
            high: {
                label: "Alta Constancia",
                adjectives: ["Paciente", "Leal", "Constante", "Tranquilo", "Predecible", "Confiable", "Comprensivo", "Persistente"],
                description: "Es estable, comprensiva y paciente. Valora la seguridad y los procedimientos establecidos. Trabaja a un ritmo constante y prefiere un ambiente previsible. Puede resistirse al cambio.",
                T: "Estable, paciente y metódico. Completa tareas con consistencia y dedicación.",
                M: "Busca seguridad y estabilidad. Se motiva por un ambiente predecible y armonioso.",
                L: "Resistente al cambio, inflexible y posesivo. Se aferra a lo conocido."
            },
            low: {
                label: "Baja Constancia",
                adjectives: ["Inquieto", "Impaciente", "Versátil", "Dinámico", "Adaptable", "Multitareas"],
                description: "Busca variedad y cambio constante en sus tareas. Es adaptable y multifuncional, pero puede carecer de paciencia para tareas repetitivas.",
                T: "Activo, alerta y demostrativo. Busca variedad en las actividades.",
                M: "Se motiva por la novedad, la variedad y los resultados rápidos.",
                L: "Disperso, ansioso e impaciente. Puede abandonar tareas sin terminarlas."
            },
            valueOrg: "Estabiliza al equipo. Completa proyectos a largo plazo con dedicación. Es un pilar de confianza y lealtad.",
            needs: "Un ambiente estable, tiempo para adaptarse a los cambios y reconocimiento por su lealtad.",
            limitations: "Puede resistirse a cambios necesarios. Tiende a procrastinar ante tareas nuevas o ambiguas."
        },
        C: {
            code: "C",
            label: "Apego a Normas (C)",
            fullName: "Apego a Normas / Cumplimiento",
            question: "¿Cómo aborda los procedimientos y las reglas?",
            concept: "Evalúa la habilidad para realizar tareas de acuerdo a las normas y procedimientos establecidos. Mide la tendencia a evitar riesgos, la atención al detalle y el control de calidad.",
            high: {
                label: "Alto Apego",
                adjectives: ["Meticuloso", "Perfeccionista", "Analítico", "Preciso", "Cauteloso", "Sistemático", "Disciplinado", "Detallista"],
                description: "Es precisa, detallista y analítica. Valora los estándares de calidad y los procedimientos establecidos. Busca la exactitud y evita errores. Puede ser percibida como rígida o excesivamente crítica.",
                T: "Preciso, analítico y disciplinado. Sigue los procedimientos al pie de la letra.",
                M: "Busca la perfección y la exactitud. Se motiva por la calidad y los estándares altos.",
                L: "Excesivamente crítico, rígido y temeroso de cometer errores."
            },
            low: {
                label: "Bajo Apego",
                adjectives: ["Independiente", "Desinhibido", "Aventurero", "Flexible", "Libre", "Arriesgado"],
                description: "Prefiere actuar bajo su propio criterio sin ataduras procedimentales. Es creativo y no teme romper paradigmas, pero puede descuidar los detalles.",
                T: "Independiente, firme y determinado. Actúa según su propio criterio.",
                M: "Se motiva por la libertad y la autonomía. Desafía las reglas cuando lo considera necesario.",
                L: "Desorganizado y descuidado. Puede ignorar procedimientos importantes."
            },
            valueOrg: "Asegura la calidad del trabajo. Define y mantiene altos estándares. Identifica errores antes de que afecten al resultado.",
            needs: "Estándares claros de desempeño, tiempo para analizar y un ambiente organizado.",
            limitations: "Puede ralentizar procesos por exceso de análisis. Tiende a ser demasiado crítico con los demás."
        }
    },

    /* ─── 4. Behavioral Patterns for combination profiles ─── */
    profilePatterns: {
        'DI': {
            title: "Realizador / Inspirador",
            description: "Persona dinámica y persuasiva que combina la orientación a resultados con excelentes habilidades sociales. Lidera con energía y carisma, motiva equipos y afronta retos con entusiasmo.",
            valorOrg: "Impulsa al equipo hacia los resultados inspirando confianza. Excelente en ventas, negociación y liderazgo de proyectos nuevos.",
            bajoPresion: "Puede volverse impulsivo y manipulador. Tiende a prometer de más y a presionar excesivamente al equipo.",
            conclusion: "El evaluado reúne dos de las características más buscadas en perfiles de liderazgo de alto rendimiento: capacidad de influencia y orientación firme a resultados. No solo inspira a su equipo, sino que los mueve hacia metas concretas con determinación. Es el tipo de líder que genera tanto entusiasmo como resultados, lo que lo convierte en un activo estratégico para organizaciones en crecimiento o en procesos de transformación.\n\nEs especialmente efectivo en roles comerciales de alta responsabilidad, liderazgo de equipos de ventas, dirección de proyectos estratégicos o posiciones donde se requiere tanto persuadir como ejecutar. Su estilo natural de liderazgo genera adhesión y compromiso genuino en quienes trabajan con él, y su tolerancia al riesgo le permite avanzar en entornos de alta incertidumbre donde otros dudan.\n\nSu principal área de gestión es el control de compromisos y la atención al detalle. La combinación de entusiasmo y ambición puede llevarlo a sobrestimar los tiempos, subestimar la complejidad o comprometerse con más frentes de los que puede atender simultáneamente. Se recomienda establecer mecanismos de seguimiento estructurados y complementar su equipo con perfiles analíticos y metódicos que anclen la ejecución y aseguren que cada iniciativa concluya con la misma energía con la que comenzó."
        },
        'DS': {
            title: "Arquitecto / Constructor",
            description: "Persona decidida pero estable que busca resultados mientras mantiene relaciones sólidas con su equipo. Combina la firmeza con la paciencia.",
            valorOrg: "Construye proyectos sólidos a largo plazo. Combina la visión estratégica con la ejecución constante.",
            bajoPresion: "Puede volverse terco y resistente a nuevas ideas. Tiende a aferrarse a un plan incluso cuando no funciona.",
            conclusion: "El evaluado tiene la combinación que todo líder de proyectos necesita: orientación a resultados con la paciencia para construir las cosas bien. No busca atajos ni se desespera ante los obstáculos. Avanza con determinación pero sin atropellar al equipo, lo que le permite generar resultados sostenibles y mantener la cohesión del grupo a lo largo del tiempo.\n\nEs particularmente efectivo en proyectos de mediano y largo plazo donde se requiere tanto la visión del objetivo final como la disciplina para ejecutar cada etapa con solidez. Su equipo lo percibe como firme pero justo: saben qué se espera de ellos y confían en su criterio. Roles como gerencia de proyectos, dirección de operaciones o jefatura de área son espacios donde este perfil despliega todo su potencial.\n\nSu área de desarrollo más relevante es la flexibilidad estratégica. Una vez que traza un plan, puede resistirse a modificarlo incluso cuando las circunstancias cambian. Se recomienda incorporar revisiones periódicas de supuestos y fomentar el hábito de cuestionar el plan con la misma energía con la que lo ejecuta, para asegurar que la determinación no se convierta en obstinación."
        },
        'DC': {
            title: "Estratega / Perfeccionista",
            description: "Persona directa y analítica que toma decisiones basadas en datos y busca la excelencia en todo. Planifica meticulosamente antes de actuar.",
            valorOrg: "Garantiza resultados de alta calidad. Identifica problemas antes de que surjan y desarrolla soluciones efectivas.",
            bajoPresion: "Puede volverse excesivamente crítico y controlador. Tiende a paralizar al equipo con exceso de análisis.",
            conclusion: "El evaluado combina dos de las cualidades más demandadas en posiciones de liderazgo técnico: orientación a resultados y rigor analítico. No actúa por impulso; primero analiza, identifica riesgos, diseña la solución más sólida y luego ejecuta con determinación. Esto lo convierte en un tomador de decisiones confiable, especialmente en contextos donde el costo del error es alto.\n\nEn roles estratégicos o de dirección, aporta una visión clara de hacia dónde ir y por qué. Sus planes son detallados, sus argumentos están bien fundamentados y sus estándares de calidad son altos. Gerencia de operaciones, dirección de tecnología, planificación estratégica o roles de consultoría son entornos donde este perfil genera un impacto diferencial.\n\nBajo presión, el riesgo principal es la parálisis por análisis: la búsqueda de la solución perfecta puede retrasar decisiones que el negocio necesita con urgencia. Adicionalmente, su estilo crítico puede percibirse como descalificante por parte del equipo. Se recomienda desarrollar la capacidad de tomar decisiones suficientemente buenas en tiempo limitado, y trabajar en la comunicación del feedback de forma que sea percibida como constructiva y no como cuestionamiento de la competencia."
        },
        'ID': {
            title: "Promotor / Emprendedor",
            description: "Persona carismática y orientada a la acción que motiva a otros hacia objetivos ambiciosos. Excelente comunicador con alto nivel de energía.",
            valorOrg: "Genera entusiasmo y compromiso en el equipo. Abre nuevas oportunidades de negocio y relaciones estratégicas.",
            bajoPresion: "Puede volverse hiperactivo y desorganizado. Pierde atención a los detalles y sobredimensiona las expectativas.",
            conclusion: "El evaluado es un perfil de alto impacto en entornos donde se requiere energía, iniciativa y capacidad de influencia. Combina el carisma con la determinación: no solo inspira a otros, sino que también actúa. Es el tipo de colaborador que lleva una idea de la conversación al mercado, que abre puertas y que contagia su entusiasmo a quienes lo rodean.\n\nEs especialmente valioso en roles comerciales de alto nivel, desarrollo de negocios, liderazgo de equipos de ventas, emprendimiento interno o gestión del cambio organizacional. Su capacidad para generar compromiso y adhesión en torno a una causa lo convierte en un activo estratégico en momentos de transformación o crecimiento acelerado.\n\nSu principal área de gestión es la disciplina operativa. Al moverse rápido y con entusiasmo, puede subestimar la complejidad de los detalles de ejecución o comprometerse con más de lo que puede entregar en el tiempo disponible. Se recomienda asignarle un equipo con perfiles más metódicos que complementen su estilo, y establecer controles de avance frecuentes para que la energía se traduzca en resultados concretos y sostenidos."
        },
        'IS': {
            title: "Consejero / Facilitador",
            description: "Persona cálida y empática que crea ambientes positivos y fomenta la colaboración genuina. Es un puente natural entre las personas.",
            valorOrg: "Construye equipos cohesionados y armoniosos. Es el conector emocional que mantiene alta la moral del equipo.",
            bajoPresion: "Puede volverse excesivamente permisivo y evitar conflictos necesarios. Tiende a agradar a todos a costa de los resultados.",
            conclusion: "El evaluado tiene un perfil de alta inteligencia interpersonal. Su capacidad para escuchar, generar confianza y crear ambientes de colaboración lo convierte en un elemento articulador dentro de cualquier equipo. Las personas se sienten cómodas con él, lo cual facilita el trabajo conjunto y reduce la fricción organizacional.\n\nEs especialmente efectivo en roles de gestión de personas, desarrollo organizacional, formación, atención al cliente estratégica, mediación de conflictos o liderazgo de equipos con alta diversidad. En procesos de cambio, su capacidad para acompañar emocionalmente a las personas y mantener el sentido de pertenencia es un factor crítico de éxito.\n\nSu principal área de desarrollo es la capacidad de tomar decisiones difíciles y sostener conversaciones incómodas. Al priorizar la armonía, puede diferir confrontaciones necesarias o ceder ante posiciones que debería mantener. Se recomienda trabajar en comunicación asertiva y en la distinción entre cuidar las relaciones y evitar los conflictos: un buen líder de personas no evita el conflicto, lo gestiona con empatía."
        },
        'IC': {
            title: "Asesor / Comunicador Técnico",
            description: "Persona creativa y detallista que comunica ideas complejas de manera accesible y entusiasta. Combina la creatividad con el rigor.",
            valorOrg: "Presenta información técnica de forma atractiva. Excelente en capacitación, consultoría y roles de asesoramiento.",
            bajoPresion: "Puede volverse indeciso entre la acción y el análisis. Pierde tiempo buscando la solución perfecta.",
            conclusion: "El evaluado tiene una combinación de habilidades especialmente valiosa en la economía del conocimiento: puede ser riguroso en el análisis y al mismo tiempo comunicar sus hallazgos de forma atractiva y accesible. Esta dualidad lo convierte en un puente efectivo entre lo técnico y lo humano, lo que es altamente demandado en roles de consultoría, capacitación, asesoría estratégica o liderazgo de equipos especializados.\n\nSu valor diferencial está en la credibilidad que genera: no solo es empático y agradable en el trato, sino que sus posiciones están respaldadas por información sólida. Esto le permite influir sin imponer, y alinear a personas con diferentes perspectivas hacia una posición común bien fundamentada.\n\nEl principal reto de gestión es la velocidad de respuesta bajo presión. Cuando la situación demanda una decisión rápida con información incompleta, puede quedar atrapado entre el deseo de ser preciso y el de ser bien recibido. Se recomienda trabajar en la toma de decisiones oportunas, diferenciando los contextos donde la rapidez supera al perfeccionismo, y reforzar la confianza en su propio juicio cuando los datos no son perfectos."
        },
        'SD': {
            title: "Especialista / Técnico Constante",
            description: "Persona confiable y determinada que avanza con constancia hacia sus metas sin perder la calma. Combina la resiliencia con la disciplina.",
            valorOrg: "Ejecuta proyectos complejos con paciencia y determinación. Es el más confiable del equipo para entregas a largo plazo.",
            bajoPresion: "Puede volverse rígido y autocritico. Tiende a sobrecargarse de trabajo antes de pedir ayuda.",
            conclusion: "El evaluado es un ejecutor de alta confiabilidad. Combina la paciencia necesaria para sostener el esfuerzo en el tiempo con la determinación para superar obstáculos sin rendirse. No es el primero en alzar la mano, pero es el último en dejar caer un compromiso. Su equipo y sus líderes pueden contar con él para tareas que requieren persistencia, foco y entrega sostenida.\n\nEste perfil brilla en proyectos de larga duración, implementaciones técnicas complejas, gestión de operaciones continuas o cualquier rol donde la constancia y la calidad de ejecución son más valiosas que la velocidad o la visibilidad. Es un activo silencioso pero imprescindible en cualquier organización que aspire a resultados sostenibles.\n\nSu principal área de gestión es la comunicación de sus necesidades y limitaciones. Tiende a absorber cargas adicionales sin señalarlo, lo que puede generar agotamiento o errores por sobrecarga. Se recomienda crear espacios regulares de retroalimentación donde se sienta seguro para expresar obstáculos o pedir recursos, y reconocer activamente su aporte, ya que este perfil suele pasar desapercibido precisamente por su discreción y eficiencia."
        },
        'SI': {
            title: "Colaborador / Integrador",
            description: "Persona amigable y leal que apoya al equipo con paciencia y crea vínculos significativos. Prioriza la armonía del grupo.",
            valorOrg: "Crea un ambiente de trabajo estable y positivo. Es un excelente mentor y formador por su paciencia y empatía.",
            bajoPresion: "Puede volverse demasiado dependiente de la aprobación del grupo. Evita decisiones difíciles por temor al conflicto.",
            conclusion: "El evaluado es un generador de cohesión organizacional. Su combinación de paciencia y calidez lo convierte en el tipo de colaborador que hace que los equipos funcionen de verdad: reduce la fricción interpersonal, acompaña a quienes tienen dificultades y construye un sentido de pertenencia genuino. Su valor para la cultura organizacional es tan real como difícil de cuantificar, y suele apreciarse plenamente solo cuando no está.\n\nEs especialmente valioso en roles de formación, mentoría, gestión de equipos operativos, coordinación de proyectos colaborativos o cualquier posición donde la calidad de las relaciones de trabajo impacta directamente en la productividad. Su presencia eleva el nivel de confianza entre los miembros del equipo y favorece entornos psicológicamente seguros.\n\nSu principal área de desarrollo es la autonomía decisional. Al valorar tanto la aprobación del grupo, puede postergar o suavizar decisiones que requieren firmeza. Se recomienda trabajar en la distinción entre liderar con empatía y liderar por consenso: las mejores decisiones para el equipo no siempre son las más populares, y este perfil tiene la capacidad de comunicarlas con tacto si desarrolla mayor confianza en su propio criterio."
        },
        'SC': {
            title: "Analista / Controlador de Calidad",
            description: "Persona metódica y dedicada que trabaja con precisión y consistencia excepcionales. Combina la paciencia con la atención extrema al detalle.",
            valorOrg: "Garantiza la calidad y la consistencia del trabajo. Mantiene procesos funcionando sin interrupciones.",
            bajoPresion: "Puede volverse excesivamente cauteloso y lento. Paraliza la acción por miedo a cometer errores.",
            conclusion: "El evaluado representa un perfil de alta confiabilidad operativa. Su combinación de rigor analítico y paciencia lo convierte en un activo valioso para roles donde la precisión, el cumplimiento de estándares y la consistencia son críticos: control de calidad, auditoría, administración de procesos o gestión documental.\n\nEn el día a día, su desempeño es ordenado y predecible. Cumple los compromisos dentro del plazo acordado, mantiene registros impecables y rara vez genera errores por descuido. Los líderes pueden delegar tareas de seguimiento y verificación con plena confianza en su ejecución.\n\nSu principal área de desarrollo es la agilidad decisional. En contextos de alta presión o cambio acelerado, tiende a priorizar el análisis sobre la acción, lo que puede generar demoras. Se recomienda asignarle plazos definidos para cada etapa de análisis y fomentar su participación en proyectos con mayor dinamismo, de forma progresiva y con acompañamiento, para ampliar su zona de confort sin comprometer su fortaleza analítica."
        },
        'CD': {
            title: "Investigador / Director Técnico",
            description: "Persona analítica y decidida que planifica meticulosamente antes de actuar con determinación. Combina la estrategia con la ejecución firme.",
            valorOrg: "Desarrolla sistemas y procesos altamente eficientes. Toma decisiones informadas que minimizan riesgos.",
            bajoPresion: "Puede volverse frío y distante. Tiende a imponer su análisis sin considerar el impacto emocional en el equipo.",
            conclusion: "El evaluado es un perfil de alto valor estratégico. Combina la capacidad analítica con la orientación a resultados: no solo identifica el problema con precisión, sino que actúa con determinación para resolverlo. Es especialmente eficaz en roles de dirección técnica, gerencia de proyectos complejos o posiciones donde la calidad del análisis impacta directamente en la toma de decisiones.\n\nSu estilo de liderazgo es exigente y basado en datos. Establece estándares altos para sí mismo y para su equipo, y no transige ante resultados mediocres. Esto lo convierte en un referente de excelencia dentro de la organización. Sus decisiones son bien fundamentadas y minimizan el riesgo de error.\n\nEl área de desarrollo prioritaria es la gestión del impacto interpersonal. Bajo presión, su estilo directivo puede percibirse como distante o poco empático, lo que puede generar tensión en el equipo. Se recomienda incorporar instancias formales de retroalimentación bidireccional y desarrollar habilidades de comunicación orientadas a personas, para que su liderazgo sea tan efectivo en el plano humano como lo es en el técnico."
        },
        'CI': {
            title: "Evaluador / Diplomático",
            description: "Persona precisa y comunicativa que comparte conocimientos técnicos de forma clara y accesible. Combina el análisis con la empatía.",
            valorOrg: "Comunica estándares y expectativas de forma efectiva. Excelente en roles de auditoría, capacitación y calidad.",
            bajoPresion: "Puede vacilar entre el análisis riguroso y la necesidad de agradar. Pierde asertividad bajo presión.",
            conclusion: "El evaluado tiene una combinación de habilidades poco frecuente y muy cotizada: rigor técnico con capacidad de comunicación efectiva. Puede explicar procesos complejos de forma clara, generar consenso sin imponer, y mantener altos estándares sin generar resistencia. Esto lo hace especialmente valioso en roles de capacitación, auditoría interna, aseguramiento de calidad o consultoría.\n\nEn entornos colaborativos, actúa como un puente entre lo técnico y lo humano. Es capaz de señalar errores o incumplimientos de manera diplomática, lo que facilita la corrección sin dañar las relaciones. Su influencia dentro del equipo se construye sobre la credibilidad técnica y el trato respetuoso.\n\nBajo presión, puede experimentar tensión entre ser preciso y ser aceptado. Si la situación exige una postura firme o impopular, puede demorar la decisión en busca de consenso. El desarrollo recomendado es fortalecer su asertividad: aprender a sostener una posición técnica con seguridad, incluso cuando genera desacuerdo, sin perder su habilidad diplomática natural."
        },
        'CS': {
            title: "Implementador / Guardián de Procesos",
            description: "Persona organizada y paciente que mantiene altos estándares mientras apoya a su equipo. Es el guardián de la calidad y la consistencia.",
            valorOrg: "Mantiene los sistemas operando de forma eficiente y dentro de los estándares. Es clave para la estabilidad operativa.",
            bajoPresion: "Puede volverse rígido y resistente al cambio. Se aísla y se enfoca excesivamente en los procedimientos.",
            conclusion: "El evaluado es uno de los perfiles más confiables para sostener la operación del día a día. Combina el cumplimiento de normas con la paciencia necesaria para guiar a otros sin generar conflicto. Es el tipo de colaborador que mantiene el orden, cuida los procesos y asegura que nada se pierda entre las grietas de una organización en movimiento.\n\nSu aporte más visible es la estabilidad: cuando el entorno se acelera o se desordena, él mantiene el rumbo. Los equipos que trabajan con él valoran su previsibilidad, su disposición a apoyar y su meticulosidad. Es un excelente candidato para roles de coordinación operativa, implementación de sistemas o supervisión de procedimientos.\n\nSu principal reto aparece cuando la organización demanda adaptación rápida o cambios de paradigma. En esas situaciones, puede aferrarse a los procesos establecidos más allá de lo conveniente. Se recomienda involucrarlo en las etapas de diseño de los cambios, no solo en la implementación, para que comprenda el propósito detrás de cada transformación y pueda adoptarla con mayor convicción."
        },
        'DD': {
            title: "Conductor / Líder Absoluto",
            description: "Extremadamente orientada a resultados, competitiva y decidida ante cualquier desafío. Lidera con autoridad y fuerza.",
            valorOrg: "Impulsa al equipo con determinación implacable. Excelente en crisis y situaciones de alta presión.",
            bajoPresion: "Puede volverse autocrático e intransigente. Ignora las necesidades emocionales del equipo.",
            conclusion: "El evaluado tiene un perfil de liderazgo de alto impacto. Está orientado a resultados de forma dominante, acepta desafíos con determinación y actúa con velocidad y autonomía. Sobresale en entornos de alta exigencia donde se requiere decisión rápida, tolerancia al riesgo y capacidad de superar obstáculos sin perder el foco.\n\nEs el tipo de líder que mueve a las organizaciones hacia adelante en momentos críticos. Su presencia genera urgencia y acción. Cuando hay una meta ambiciosa que alcanzar, este perfil no espera: traza el camino y avanza. Es especialmente efectivo en roles de alta dirección, turnaround organizacional o liderazgo de equipos comerciales.\n\nSu mayor riesgo de gestión es el desgaste del equipo. Al operar con una exigencia muy alta y poca tolerancia a la lentitud, puede generar un ambiente de presión sostenida que afecte la moral y la retención del talento. Se recomienda desarrollar habilidades de escucha activa y gestión del clima laboral, incorporando mecanismos regulares de retroalimentación que le permitan calibrar el impacto de su estilo en las personas a su cargo."
        },
        'II': {
            title: "Comunicador / Motivador Nato",
            description: "Muy sociable, entusiasta e influyente. Ilumina cualquier ambiente con su energía y carisma natural.",
            valorOrg: "Es el alma del equipo. Genera conexiones y alianzas que fortalecen la organización.",
            bajoPresion: "Puede volverse superficial y disperso. Tiende a evitar problemas serios refugiándose en el optimismo.",
            conclusion: "El evaluado posee un talento natural para la comunicación y la influencia. Su energía, entusiasmo y capacidad para conectar con las personas son activos organizacionales de primer nivel. Es el tipo de colaborador que eleva el ánimo del equipo, genera adhesión a los proyectos y construye relaciones con rapidez. Su impacto en la cultura organizacional es inmediato y visible.\n\nEs especialmente eficaz en roles comerciales, de relaciones públicas, liderazgo de equipos, facilitación de cambio organizacional o cualquier posición donde la persuasión y la motivación sean competencias centrales. En procesos de transformación o lanzamiento de iniciativas, su capacidad de generar entusiasmo colectivo es un diferenciador estratégico.\n\nSu principal área de gestión es la disciplina ejecutiva. Al orientarse naturalmente hacia las relaciones y las ideas, puede descuidar el seguimiento, la documentación o los detalles operativos. Se recomienda asignarle un equipo o herramientas de soporte que compensen esta área, y establecer hitos de rendición de cuentas claros y periódicos para asegurar que sus compromisos se traduzcan en resultados concretos."
        },
        'SS': {
            title: "Estabilizador / Pilar del Equipo",
            description: "Muy estable, leal y consistente. Brinda seguridad y confianza a quienes la rodean con su presencia constante.",
            valorOrg: "Es la roca del equipo. Proporciona estabilidad emocional y continuidad operativa a la organización.",
            bajoPresion: "Puede volverse pasivo y resistente. Se aferra fuertemente al statu quo y evita toda confrontación.",
            conclusion: "El evaluado representa uno de los perfiles más valiosos para la cohesión y continuidad de un equipo. Su lealtad, constancia y disposición para apoyar a otros generan un ambiente de trabajo seguro y confiable. Es el tipo de colaborador en quien los demás se apoyan en momentos difíciles, y cuya presencia estabiliza al equipo cuando el entorno se vuelve incierto.\n\nAporta consistencia operativa: cumple sus compromisos, se mantiene enfocado, trabaja con paciencia y no genera conflictos innecesarios. Su permanencia en la organización es un factor de continuidad del conocimiento y la cultura. En roles de soporte, atención al cliente, operaciones o coordinación de equipos, su perfil genera confianza a todos los niveles.\n\nSu principal área de desarrollo es la iniciativa ante el cambio. Cuando la organización necesita transformarse, este perfil puede ralentizar la adopción de nuevas formas de trabajar. No por falta de capacidad, sino por la incomodidad natural que le genera la incertidumbre. Se recomienda involucrarle como agente de cambio desde etapas tempranas, reconocer públicamente su adaptabilidad cuando la muestre, y ofrecerle entornos seguros para experimentar lo nuevo."
        },
        'CC': {
            title: "Perfeccionista / Guardián de la Calidad",
            description: "Muy analítica, precisa y organizada. Mantiene los más altos estándares de calidad en todo lo que hace.",
            valorOrg: "Garantiza la excelencia y la ausencia de errores. Es indispensable en el control de calidad y la mejora continua.",
            bajoPresion: "Puede volverse paralizada por el análisis. Tiende a ser excesivamente crítica consigo misma y con los demás.",
            conclusion: "El evaluado es un referente de excelencia técnica dentro de cualquier organización. Su orientación hacia la calidad, la precisión y el cumplimiento de estándares lo convierte en un activo estratégico en roles donde el error tiene costos significativos: finanzas, ingeniería, sistemas, jurídico, control de calidad o auditoría.\n\nTrabaja con un nivel de detalle que pocos igualan. Antes de emitir un juicio o tomar una decisión, recaba información suficiente, verifica los datos y evalúa las implicaciones. Esto genera entregables de alta calidad y reduce el riesgo operacional. Dentro del equipo, actúa como un filtro de calidad natural que eleva los estándares colectivos.\n\nSu principal desafío es la velocidad decisional bajo presión. Cuando los plazos son cortos o la información es incompleta, puede experimentar bloqueo o generar demoras en busca de la solución perfecta. Se recomienda trabajar con él en la definición de umbrales de calidad aceptables para cada tipo de decisión, diferenciando cuándo se justifica el análisis exhaustivo y cuándo la agilidad es más valiosa que la perfección."
        }
    }
};
