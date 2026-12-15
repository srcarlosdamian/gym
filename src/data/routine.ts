export type DayId =
  | 'lunes'
  | 'martes'
  | 'miercoles'
  | 'jueves'
  | 'viernes'
  | 'sabado'
  | 'domingo';

export type SundayScenario = 'match' | 'rain';

export interface Exercise {
  id: string;
  order: number;
  name: string;
  setsReps: string;
  setsCount: number;
  restLabel: string;
  restSeconds: number;
  execution: string;
  tempoTag?: string;
  image?: string;
  youtubeId?: string;
}

export interface DayRoutine {
  id: DayId;
  dayIndex: number; // 0 = Lunes .. 6 = Domingo
  shortName: string;
  name: string;
  focus: string;
  duration: string;
  rpe: string;
  scheduleTime: string;
  intensityLevel: 'low' | 'moderate' | 'high' | 'rest' | 'match';
  objective: string;
  diagram?: {
    src: string;
    caption: string;
    poses: string[];
  };
  exercises: Exercise[];
  specialChecklist?: {
    title: string;
    items: { id: string; label: string; detail: string }[];
  };
}

export const DESK_MICRO_BLOCK = {
  title: 'Micro-bloque diario de escritorio',
  schedule: 'Lunes a Viernes · 5–7 min a media tarde',
  objective:
    'Contrarrestar la anteriorización de cabeza, cifosis dorsal y acortamiento del psoas tras horas frente al monitor.',
  diagram: {
    src: 'diagrams/desk_posture.jpg',
    caption: 'Secuencia postural de escritorio: activación escapular en prono + estiramiento de psoas',
    poses: [
      'Retracciones escapulares Y/W boca abajo (2 s pausa)',
      'Estiramiento de psoas en zancada con retroversión pélvica',
    ],
  },
  exercises: [
    {
      id: 'desk-1',
      youtubeId: 'QdGTI4Lshg4',
      image: 'exercises/ex_desk_1.jpg',
      order: 1,
      name: 'Retracciones escapulares y elevaciones en Y/W boca abajo',
      setsReps: '2 × 10 reps',
      setsCount: 2,
      restLabel: '30 s',
      restSeconds: 30,
      tempoTag: 'Pausa 2 s arriba',
      execution:
        'Pausa de 2 s arriba apretando omóplatos sin encoger hombros hacia las orejas.',
    },
    {
      id: 'desk-2',
      youtubeId: 'F55tzqJggAY',
      image: 'exercises/ex_desk_2.jpg',
      order: 2,
      name: 'Estiramiento de psoas en zancada de rodillas (con retroversión pélvica)',
      setsReps: '2 × 30 s por lado',
      setsCount: 2,
      restLabel: '30 s',
      restSeconds: 30,
      tempoTag: '30 s / lado',
      execution:
        'Mete ligeramente la pelvis (retroversión) y aprieta el glúteo de la pierna trasera para contrarrestar las horas sentado.',
    },
  ] as Exercise[],
};

export const WEEKLY_ROUTINE: DayRoutine[] = [
  {
    id: 'lunes',
    dayIndex: 0,
    shortName: 'LUN',
    name: 'Lunes',
    focus: 'Recuperación Activa + Postura Profunda',
    duration: '25–30 min',
    rpe: 'RPE 4–5',
    scheduleTime: '21:10 hrs · Post-fútbol',
    intensityLevel: 'low',
    objective:
      'Descomprimir columna lumbar tras el partido dominical, abrir caderas y activar trapecio medio/inferior.',
    diagram: {
      src: 'diagrams/monday_recovery.jpg',
      caption: 'Diagrama técnico: Descompresión lumbar, rotación 90/90 y activación de serrato',
      poses: [
        "World's Greatest Stretch",
        'Rotaciones de cadera 90/90',
        'Puente inverso con empuje escapular',
      ],
    },
    exercises: [
      {
        id: 'lun-1',
      youtubeId: 'N-q2uGfOflc',
      image: 'exercises/ex_lun_1.jpg',
        order: 1,
        name: "World's Greatest Stretch (Zancada con rotación torácica)",
        setsReps: '2 × 5 por lado',
        setsCount: 2,
        restLabel: '45 s',
        restSeconds: 45,
        execution:
          'Mano apoyada en el suelo, gira el pecho hacia la pierna adelantada mirando tu mano arriba.',
      },
      {
        id: 'lun-2',
      youtubeId: 'f_7qIPxw6nE',
      image: 'exercises/ex_lun_2.jpg',
        order: 2,
        name: 'Rotaciones de cadera 90/90 + Círculos en cuadrupedia',
        setsReps: '2 × 6 por lado',
        setsCount: 2,
        restLabel: '45 s',
        restSeconds: 45,
        execution:
          'Mantén la espalda neutra; mueve solo la articulación de la cadera sin balancear la pelvis.',
      },
      {
        id: 'lun-3',
      youtubeId: 'ud3qjfjHaCE',
      image: 'exercises/ex_lun_3.jpg',
        order: 3,
        name: 'Dislocaciones y jalones al pecho boca abajo con palo',
        setsReps: '3 × 12',
        setsCount: 3,
        restLabel: '60 s',
        restSeconds: 60,
        execution:
          'Usa un palo de escoba; mantén costillas pegadas al suelo y baja los hombros lejos de las orejas.',
      },
      {
        id: 'lun-4',
      youtubeId: 'dPfToVNQehs',
      image: 'exercises/ex_lun_4.jpg',
        order: 4,
        name: 'Puente inverso (cangrejo) con empuje escapular',
        setsReps: '3 × 25 s',
        setsCount: 3,
        restLabel: '60 s',
        restSeconds: 60,
        execution:
          'Empuja el suelo con las manos para activar el serrato anterior y abrir el pecho.',
      },
      {
        id: 'lun-5',
      youtubeId: 'Jq9zlRyR45c',
      image: 'exercises/ex_lun_5.jpg',
        order: 5,
        name: 'Plancha sobre antebrazos con retroversión pélvica',
        setsReps: '3 × 30 s',
        setsCount: 3,
        restLabel: '60 s',
        restSeconds: 60,
        execution:
          'Aprieta glúteos y mete ligeramente la pelvis para evitar que la zona lumbar se arquee.',
      },
    ],
  },
  {
    id: 'martes',
    dayIndex: 1,
    shortName: 'MAR',
    name: 'Martes',
    focus: 'Tren Inferior: Fuerza, Potencia Sin Impacto y Core',
    duration: '45–50 min',
    rpe: 'RPE 8',
    scheduleTime: '21:10 hrs · En casa (2.º piso)',
    intensityLevel: 'high',
    objective:
      'Fortalecer piernas y cadena posterior con transferencia directa a arrancadas y cambios de dirección en cancha, sin saltos ni ruido.',
    diagram: {
      src: 'diagrams/tuesday_lower.jpg',
      caption: 'Vectores CAT y estático-dinámicos: excéntrico controlado + concéntrico explosivo',
      poses: [
        'Sentadilla Goblet Estático-Dinámica',
        'Peso Muerto Rumano Unilateral',
        'Curl Femoral Deslizante (4 s)',
      ],
    },
    exercises: [
      {
        id: 'mar-1',
      youtubeId: '6mf0oa2GGUc',
      image: 'exercises/ex_mar_1.jpg',
        order: 1,
        name: 'Sentadilla Goblet Estático-Dinámica (mancuerna al pecho)',
        setsReps: '4 × 6–8',
        setsCount: 4,
        restLabel: '2–3 min',
        restSeconds: 150,
        tempoTag: '3s baja · 2s pausa · Explosivo',
        execution:
          'Baja controlado en 3 s, haz pausa isométrica de 2 s abajo y sube explosivo sin despegar talones.',
      },
      {
        id: 'mar-2',
      youtubeId: '4I6txKzGkzk',
      image: 'exercises/ex_mar_2.jpg',
        order: 2,
        name: 'Peso Muerto Rumano Unilateral (con mancuerna)',
        setsReps: '3 × 8 por pierna',
        setsCount: 3,
        restLabel: '2 min',
        restSeconds: 120,
        tempoTag: 'CAT · Empuje rápido',
        execution:
          'Cadera cuadrada (no abras el pie trasero), espalda neutra y empuje rápido de cadera al subir.',
      },
      {
        id: 'mar-3',
      youtubeId: 'amR7ZbZDqck',
      image: 'exercises/ex_mar_3.jpg',
        order: 3,
        name: 'Desplantes Laterales Explosivos (mancuerna moderada)',
        setsReps: '3 × 8 por lado',
        setsCount: 3,
        restLabel: '90 s',
        restSeconds: 90,
        tempoTag: 'Cambio de dirección',
        execution:
          'Baja profundo hacia un lado cargando el glúteo y empújate de vuelta al centro en un solo movimiento rápido.',
      },
      {
        id: 'mar-4',
      youtubeId: 'e17hjjvQLQQ',
      image: 'exercises/ex_mar_4.jpg',
        order: 4,
        name: 'Curl Femoral Deslizante en Suelo (toalla o deslizadores)',
        setsReps: '3 × 8–10',
        setsCount: 3,
        restLabel: '90 s',
        restSeconds: 90,
        tempoTag: '4 s excéntrico lento',
        execution:
          'Cadera elevada en puente; desliza talones hacia afuera en 4 s (excéntrico lento) y recoge. Silencioso y protege isquios.',
      },
      {
        id: 'mar-5',
      youtubeId: 'P88g9w0Z5-I',
      image: 'exercises/ex_mar_5.jpg',
        order: 5,
        name: 'Leñadores Diagonales de Rodillas (Half-Kneeling Chop)',
        setsReps: '3 × 10 por lado',
        setsCount: 3,
        restLabel: '60 s',
        restSeconds: 60,
        tempoTag: 'Core anti-rotación',
        execution:
          'Con una mancuerna tomada por los extremos, traza una diagonal sin rotar ni doblar la zona lumbar.',
      },
    ],
  },
  {
    id: 'miercoles',
    dayIndex: 2,
    shortName: 'MIE',
    name: 'Miércoles',
    focus: 'Tren Superior: Calistenia, Pesas y Postura',
    duration: '45–50 min',
    rpe: 'RPE 8',
    scheduleTime: '21:10 hrs · Barras bajas y mancuernas',
    intensityLevel: 'high',
    objective:
      'Tracción horizontal y vertical en barras bajas para corregir cifosis dorsal, combinada con empuje controlado.',
    diagram: {
      src: 'diagrams/wednesday_upper.jpg',
      caption: 'Tracción escapular en barras bajas, empuje profundo y deltoide posterior',
      poses: [
        'Dominadas Australianas',
        'Flexiones Profundas + Perro Boca Abajo',
        'Pájaros Deltoide Posterior',
      ],
    },
    exercises: [
      {
        id: 'mie-1',
      youtubeId: 'hXTc1mDnZCw',
      image: 'exercises/ex_mie_1.jpg',
        order: 1,
        name: 'Dominadas Australianas / Remo Invertido en Barras Bajas',
        setsReps: '4 × 8–12',
        setsCount: 4,
        restLabel: '2 min',
        restSeconds: 120,
        tempoTag: 'Pausa 1 s arriba',
        execution:
          'Cuerpo rígido como tabla, lleva el pecho hacia la barra juntando escápulas al final y pausa 1 s.',
      },
      {
        id: 'mie-2',
      youtubeId: '-QFX2gDASQk',
      image: 'exercises/ex_mie_2.jpg',
        order: 2,
        name: 'Dominadas Asistidas en Barras Bajas (piernas flexionadas / L-sit)',
        setsReps: '3 × 5–8',
        setsCount: 3,
        restLabel: '2 min',
        restSeconds: 120,
        tempoTag: 'Depresión escapular',
        execution:
          'Inicia cada repetición bajando los hombros (depresión escapular) antes de flexionar los codos.',
      },
      {
        id: 'mie-3',
      youtubeId: '2gtyBvA3Uxg',
      image: 'exercises/ex_mie_3.jpg',
        order: 3,
        name: 'Flexiones Profundas en Barras Bajas + Perro Boca Abajo',
        setsReps: '4 × 8–10',
        setsCount: 4,
        restLabel: '90 s',
        restSeconds: 90,
        tempoTag: 'Rango completo',
        execution:
          'Aprovecha el rango extra de las barras; al subir, empuja la cadera atrás abriendo la columna torácica.',
      },
      {
        id: 'mie-4',
      youtubeId: 'N_AWzSotxOQ',
      image: 'exercises/ex_mie_4.jpg',
        order: 4,
        name: 'Pájaros para Deltoides Posterior con Pecho Apoyado',
        setsReps: '3 × 12–15',
        setsCount: 3,
        restLabel: '60–90 s',
        restSeconds: 75,
        tempoTag: 'Sin impulso',
        execution:
          'Apoya el pecho en el respaldo de una silla firme o inclínate a 45°; abre brazos con mancuernas ligeras sin impulso.',
      },
      {
        id: 'mie-5',
      youtubeId: 'rMN4RsM4jmc',
      image: 'exercises/ex_mie_5.jpg',
        order: 5,
        name: 'Halos de Rodillas + Curl Martillo con Mancuernas (Superserie)',
        setsReps: '3 × 8 halos + 10 curls',
        setsCount: 3,
        restLabel: '90 s',
        restSeconds: 90,
        tempoTag: 'Superserie',
        execution:
          'Rodea la cabeza con una mancuerna manteniendo costillas abajo; pasa directo a curl martillo controlado.',
      },
    ],
  },
  {
    id: 'jueves',
    dayIndex: 3,
    shortName: 'JUE',
    name: 'Jueves',
    focus: 'Descanso Total y Recuperación Neuromuscular',
    duration: 'Día libre',
    rpe: 'Recuperación',
    scheduleTime: 'Sin sesión de fuerza',
    intensityLevel: 'rest',
    objective:
      'Permitir la supercompensación del sistema nervioso central tras las dos sesiones de alta intensidad (RPE 8).',
    exercises: [],
    specialChecklist: {
      title: 'Objetivos del día de recuperación',
      items: [
        {
          id: 'jue-steps',
          label: '8,000–9,000 pasos diarios',
          detail: 'Mantén flujo sanguíneo suave sin fatiga articular.',
        },
        {
          id: 'jue-sharpie',
          label: 'Paseo con Sharpie',
          detail: 'Caminata relajada al aire libre para descarga mental y movilidad.',
        },
        {
          id: 'jue-desk',
          label: 'Micro-bloque de escritorio (5–7 min)',
          detail: 'Mantén la frecuencia postural diaria sin añadir fatiga.',
        },
      ],
    },
  },
  {
    id: 'viernes',
    dayIndex: 4,
    shortName: 'VIE',
    name: 'Viernes',
    focus: 'Full Body Atlético: Potencia Sin Impacto + Estabilidad',
    duration: '45 min',
    rpe: 'RPE 7–8',
    scheduleTime: '21:10 hrs · Margen 48h pre-partido',
    intensityLevel: 'moderate',
    objective:
      'Integrar tren superior e inferior con movimientos atléticos silenciosos y alta velocidad concéntrica, dejando 48 horas antes del partido.',
    diagram: {
      src: 'diagrams/friday_athletic.jpg',
      caption: 'Potencia unilateral sin salto, anti-rotación en plancha y control escapular en L-Sit',
      poses: [
        'Desplante Atrás + Rodilla Explosiva',
        'Renegade Row',
        'L-Sit en Barras Paralelas Bajas',
      ],
    },
    exercises: [
      {
        id: 'vie-1',
      youtubeId: 'E5wJkfl1np8',
      image: 'exercises/ex_vie_1.jpg',
        order: 1,
        name: 'Desplante Atrás a Elevación Explosiva de Rodilla (mancuernas)',
        setsReps: '3 × 8 por pierna',
        setsCount: 3,
        restLabel: '2 min',
        restSeconds: 120,
        tempoTag: 'Concéntrico máximo',
        execution:
          'Baja controlado y sube con máxima velocidad llevando la rodilla trasera arriba (sin saltar).',
      },
      {
        id: 'vie-2',
      youtubeId: 'NTl_ALR8Tlc',
      image: 'exercises/ex_vie_2.jpg',
        order: 2,
        name: 'Flexión en Suelo con Remo Unilateral (Renegade Row)',
        setsReps: '3 × 6 por brazo',
        setsCount: 3,
        restLabel: '90 s',
        restSeconds: 90,
        tempoTag: 'Pelvis fija',
        execution:
          'Pies separados al ancho de hombros; rema la mancuerna hacia la cadera evitando que la pelvis gire.',
      },
      {
        id: 'vie-3',
      youtubeId: 'E5wJkfl1np8',
      image: 'exercises/ex_vie_3.jpg',
        order: 3,
        name: 'Marcha Atlética con Carga Frontal y Rotación Controlada',
        setsReps: '3 × 10 pasos',
        setsCount: 3,
        restLabel: '90 s',
        restSeconds: 90,
        tempoTag: 'Disociación torácica',
        execution:
          'Sostén una mancuerna pesada frente al pecho; da pasos firmes girando solo la caja torácica sobre la pierna adelantada.',
      },
      {
        id: 'vie-4',
      youtubeId: 'SSObIetKzoE',
      image: 'exercises/ex_vie_4.jpg',
        order: 4,
        name: 'L-Sit / Elevaciones de Piernas en Barras Paralelas Bajas',
        setsReps: '3 × 15–20 s (o 8 reps)',
        setsCount: 3,
        restLabel: '90 s',
        restSeconds: 90,
        tempoTag: 'Empuje escapular',
        execution:
          'Empuja fuerte las barras hacia abajo para alejar hombros de las orejas; activa abdomen sin balancearte.',
      },
      {
        id: 'vie-5',
      youtubeId: 'iNbH7_edNI8',
      image: 'exercises/ex_vie_5.jpg',
        order: 5,
        name: 'Nadadores en Prono + Plancha Lateral (Superserie)',
        setsReps: '3 × 10 nadadores + 25 s/lado',
        setsCount: 3,
        restLabel: '60 s',
        restSeconds: 60,
        tempoTag: 'Superserie cierre',
        execution:
          'Cierra la semana reforzando extensores torácicos y estabilidad lateral de cadera/lumbar.',
      },
    ],
  },
  {
    id: 'sabado',
    dayIndex: 5,
    shortName: 'SAB',
    name: 'Sábado',
    focus: 'Movilidad Articular y Descarga Pre-Partido',
    duration: '20 min',
    rpe: 'RPE 3',
    scheduleTime: 'Descanso total de fuerza en piernas',
    intensityLevel: 'low',
    objective:
      'Lubricar caderas, activar glúteo medio y liberar flexores de cadera sin generar fatiga muscular para llegar explosivo al domingo.',
    diagram: {
      src: 'diagrams/saturday_mobility.jpg',
      caption: 'Circuito de descarga pre-partido (2 rondas fluidas, cero fatiga)',
      poses: [
        'Sentadilla Cosaca Lateral',
        'Almejas Elevadas (Glúteo Medio)',
        'Estiramiento de Psoas',
      ],
    },
    exercises: [
      {
        id: 'sab-1',
      youtubeId: 'N-q2uGfOflc',
      image: 'exercises/ex_lun_1.jpg',
        order: 1,
        name: "World's Greatest Stretch",
        setsReps: '2 × 4 por lado',
        setsCount: 2,
        restLabel: '30 s',
        restSeconds: 30,
        execution: 'Transición fluida y respiración nasal profunda en cada rotación.',
      },
      {
        id: 'sab-2',
      youtubeId: 'JaCbmoDqUc4',
      image: 'exercises/ex_sab_2.jpg',
        order: 2,
        name: 'Sentadilla Cosaca Lateral (sin peso)',
        setsReps: '2 × 5 por lado',
        setsCount: 2,
        restLabel: '30 s',
        restSeconds: 30,
        execution: 'Mantén el talón apoyado y abre aductores con control suave.',
      },
      {
        id: 'sab-3',
      youtubeId: 'aQVApsdOLSI',
      image: 'exercises/ex_sab_3.jpg',
        order: 3,
        name: 'Almejas Elevadas para Glúteo Medio',
        setsReps: '2 × 10 por lado',
        setsCount: 2,
        restLabel: '30 s',
        restSeconds: 30,
        execution: 'Activa el glúteo medio para proteger rodillas en los cambios de ritmo del domingo.',
      },
      {
        id: 'sab-4',
      youtubeId: 'F55tzqJggAY',
      image: 'exercises/ex_desk_2.jpg',
        order: 4,
        name: 'Estiramiento de Psoas en Zancada',
        setsReps: '2 × 30 s por lado',
        setsCount: 2,
        restLabel: '30 s',
        restSeconds: 30,
        execution: 'Sin fatiga muscular; libera la extensión de cadera para el sprint.',
      },
    ],
  },
  {
    id: 'domingo',
    dayIndex: 6,
    shortName: 'DOM',
    name: 'Domingo',
    focus: 'Partido de Fútbol',
    duration: '10,000–16,000 pasos',
    rpe: 'Alta demanda',
    scheduleTime: 'Día de partido',
    intensityLevel: 'match',
    objective:
      'Máxima transferencia de fuerza, RFD y estabilidad unilateral en cancha con protocolo nutricional y de hidratación.',
    exercises: [],
    specialChecklist: {
      title: 'Protocolo de Partido (Sí hubo fútbol)',
      items: [
        {
          id: 'dom-sharpie',
          label: 'Paseo habitual con Sharpie',
          detail: 'Mantén tu rutina de caminata habitual.',
        },
        {
          id: 'dom-coffee',
          label: 'Desayuno pre-partido: Café + Miel + Pan tostado',
          detail: 'Pan tostado con crema de cacahuate/mermelada y café con miel.',
        },
        {
          id: 'dom-electrolytes',
          label: '2 botellas de electrolitos',
          detail: 'Hidratación completa antes, durante y después del partido.',
        },
        {
          id: 'dom-match',
          label: 'Partido en cancha de concreto',
          detail: 'Anota sensaciones de isquios, lumbar y energía al terminar.',
        },
      ],
    },
  },
];

export const SUNDAY_RAIN_VARIANT = {
  focus: 'Descanso Muscular en Casa (Sin fútbol por lluvia)',
  duration: '8,000–9,000+ pasos',
  rpe: 'Descanso extra',
  objective:
    'Mantener el paseo habitual con Sharpie sin sesión extra; descanso muscular completo omitiendo carga extra de carbohidratos simples y electrolitos.',
  specialChecklist: {
    title: 'Protocolo Día de Lluvia (Sin fútbol)',
    items: [
      {
        id: 'dom-rain-sharpie',
        label: 'Paseo habitual con Sharpie (8,000–9,000+ pasos)',
        detail: 'Mantén tu actividad diaria habitual.',
      },
      {
        id: 'dom-rain-rest',
        label: 'Descanso muscular completo en casa',
        detail: 'Sin sesión extra; toda la carga atlética se traslada al lunes (Escenario B).',
      },
      {
        id: 'dom-rain-nutrition',
        label: 'Omitir carga extra de carbohidratos simples y electrolitos',
        detail: 'Alimentación normal sin el protocolo extra de partido.',
      },
    ],
  },
};

export const MONDAY_SCENARIO_B: Omit<DayRoutine, 'id' | 'dayIndex' | 'shortName' | 'name'> = {
  focus: 'Escenario B: Potencia Unilateral + Postura Alta (Sin partido)',
  duration: '45 min',
  rpe: 'RPE 8',
  scheduleTime: '21:10 hrs · Día muy activo',
  intensityLevel: 'high',
  objective:
    'Trasladar la carga atlética omitida el domingo por lluvia al lunes con potencia unilateral sin impacto, postura alta y finisher silencioso.',
  diagram: {
    src: 'diagrams/monday_rain_active.jpg',
    caption: 'Escenario B (Lluvia): Búlgara estático-dinámica, Cosaca con carga y Finisher silencioso',
    poses: [
      'Sentadilla Búlgara Estático-Dinámica',
      'Sentadilla Cosaca con Mancuerna',
      'Mountain Climbers en Barras Bajas',
    ],
  },
  exercises: [
    {
      id: 'lunb-1',
      youtubeId: '4Qnfw1FqWxQ',
      image: 'exercises/ex_lunb_1.jpg',
      order: 1,
      name: 'Sentadilla Búlgara Estático-Dinámica (pie trasero en sillón/silla)',
      setsReps: '4 × 6–8 por pierna',
      setsCount: 4,
      restLabel: '2 min',
      restSeconds: 120,
      tempoTag: '3s baja · 1s pausa · Explosivo',
      execution:
        'Con mancuernas, pie trasero apoyado en sillón o silla. Baja controlado en 3 s, pausa 1 s abajo y sube explosivo.',
    },
    {
      id: 'lunb-2',
      youtubeId: 'JaCbmoDqUc4',
      image: 'exercises/ex_lunb_2.jpg',
      order: 2,
      name: 'Sentadilla Cosaca con Mancuerna al Pecho',
      setsReps: '3 × 8 por lado',
      setsCount: 3,
      restLabel: '90 s',
      restSeconds: 90,
      tempoTag: 'Movilidad con carga',
      execution:
        'Sostén la mancuerna al pecho, baja profundo hacia un lado manteniendo el talón apoyado y empuja fuerte al centro.',
    },
    {
      id: 'lunb-3',
      youtubeId: 'VUl8R0kn6v4',
      image: 'exercises/ex_lunb_3.jpg',
      order: 3,
      name: 'Puente de Glúteo Unilateral',
      setsReps: '3 × 10 por pierna',
      setsCount: 3,
      restLabel: '60 s',
      restSeconds: 60,
      tempoTag: 'Pausa 2 s arriba',
      execution:
        'Sube la cadera empujando con el talón y haz pausa de 2 s arriba apretando glúteo sin arquear la lumbar.',
    },
    {
      id: 'lunb-4',
      youtubeId: 'ud3qjfjHaCE',
      image: 'exercises/ex_lunb_4.jpg',
      order: 4,
      name: 'Bloque Postural Extra (Y/W + Jalones con palo boca abajo)',
      setsReps: '3 × 12 Y/W + 3 × 12 jalones',
      setsCount: 3,
      restLabel: '60 s',
      restSeconds: 60,
      tempoTag: 'Postura alta',
      execution:
        'Combina 12 retracciones en Y/W boca abajo con 12 jalones al pecho con palo manteniendo costillas pegadas al suelo.',
    },
    {
      id: 'lunb-5',
      youtubeId: 'rte-AzwLcUw',
      image: 'exercises/ex_lunb_5.jpg',
      order: 5,
      name: 'Finisher Atlético Silencioso: Mountain Climbers en Barras Bajas',
      setsReps: '4 rondas × 20 s / 40 s',
      setsCount: 4,
      restLabel: '40 s',
      restSeconds: 40,
      tempoTag: 'Piques sin ruido',
      execution:
        '20 s de Mountain Climbers controlados en barras bajas por 40 s de descanso; simula piques intermitentes sin ruido en el piso.',
    },
  ],
};

export const PROGRAMMING_LOGIC = [
  {
    title: 'Estructura semanal (4 sesiones + partido)',
    tag: 'Frecuencia ×2',
    body: 'Dividir el entrenamiento en bloques de tren superior e inferior o sesiones ondulantes con una frecuencia de 2 estímulos por grupo muscular a la semana optimiza la hipertrofia y la fuerza sin saturar el sistema nervioso.',
  },
  {
    title: 'Potencia atlética sin impacto (2.º piso)',
    tag: 'CAT + Estático-Dinámico',
    body: 'Para desarrollar velocidad de aplicación de fuerza (RFD) útil en el fútbol sin hacer ruido ni comprometer la zona lumbar con saltos pliométricos: frena lento la fase excéntrica (2–3 s), pausa isométrica corta en máxima tensión y sube lo más rápido posible con cargas ligeras a moderadas (30–60 %) sin despegar los pies.',
  },
  {
    title: 'Prioridad postural diaria',
    tag: 'Alta frecuencia · Baja fatiga',
    body: 'Corregir la anteriorización de cabeza y la cifosis dorsal requiere frecuencia alta y baja fatiga. Incluye activación escapular y apertura de cadera al inicio de cada sesión y como pausa activa en tus días de escritorio.',
  },
  {
    title: 'Protección de pierna pre-fútbol',
    tag: 'Tapering 48h',
    body: 'El sábado es descanso total de fuerza en tren inferior y el lunes es recuperación activa para llegar fresco a los partidos del domingo y recuperar los 10,000–16,000 pasos de la jornada.',
  },
];

export const PROGRESSION_RULES = [
  {
    step: '01',
    title: 'Control del esfuerzo (RIR 2)',
    body: 'Termina cada serie sintiendo que podrías hacer 2 repeticiones más con buena técnica. No llegues al fallo muscular absoluto en ejercicios compuestos para proteger tu zona lumbar y evitar fatiga residual antes del fútbol.',
  },
  {
    step: '02',
    title: 'Cuándo subir dificultad (Doble Progresión)',
    body: 'Cuando completes el límite superior de repeticiones en todas las series de un ejercicio (ej. 4×12 en remos invertidos o 4×8 en sentadilla goblet) manteniendo la pausa y la velocidad explosiva, aumenta ligeramente la mancuerna, eleva los pies en las barras bajas o añade 1 s más de pausa isométrica.',
  },
];
