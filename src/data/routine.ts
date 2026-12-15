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
  steps?: string[];
  avoid?: string[];
  muscles?: string[];
  benefit?: string;
  tempoTag?: string;
  image?: string;
  images?: string[];
  youtubeId?: string;
  youtubeStart?: number;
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
      youtubeStart: 8,
      avoid: [
        "Encoger los hombros hacia las orejas (trapecio superior).",
        "Despegar las costillas o arquear la zona lumbar al subir brazos."
      ],
      steps: [
        "Acuéstate boca abajo con frente apoyada y costillas pegadas al suelo.",
        "Sube brazos en forma de Y (pulgares arriba) o W (codos doblados a 90°).",
        "Aprieta omóplatos atrás y abajo por 2 s sin encoger hombros hacia las orejas.",
        "Baja lento con control y repite 10 veces."
      ],
      youtubeId: 'QdGTI4Lshg4',
      image: 'exercises/ex_desk_1.jpg',
      images: ['exercises/ex_desk_1.jpg', 'exercises/ex_desk_1_b.jpg'],
      order: 1,
      name: 'Retracciones escapulares y elevaciones en Y/W boca abajo',
      setsReps: '2 × 10 reps',
      setsCount: 2,
      restLabel: '30 s',
      restSeconds: 30,
      tempoTag: 'Pausa 2 s arriba',
            muscles: ["Trapecio medio e inferior","Romboides","Deltoides posterior"],
      benefit: "Corrige los hombros adelantados por el monitor, abre la postura torácica y quita tensión del cuello.",
execution:
        'Pausa de 2 s arriba apretando omóplatos sin encoger hombros hacia las orejas.',
    },
    {
      id: 'desk-2',
      youtubeStart: 8,
      avoid: [
        "Arquear la espalda baja en lugar de extender la cadera.",
        "Dejar el glúteo trasero relajado."
      ],
      steps: [
        "Colócate en media rodilla (pie delantero a 90°, rodilla trasera en cojín/tapete).",
        "Aprieta el glúteo de la pierna trasera y mete la pelvis hacia adentro (retroversión).",
        "Avanza la cadera 3–5 cm sin arquear la espalda baja hasta sentir el estiramiento al frente.",
        "Mantén 30 s respirando lento y cambia de lado."
      ],
      youtubeId: 'F55tzqJggAY',
      image: 'exercises/ex_desk_2.jpg',
      images: ['exercises/ex_desk_2_a.jpg', 'exercises/ex_desk_2.jpg'],
      order: 2,
      name: 'Estiramiento de psoas en zancada de rodillas (con retroversión pélvica)',
      setsReps: '2 × 30 s por lado',
      setsCount: 2,
      restLabel: '30 s',
      restSeconds: 30,
      tempoTag: '30 s / lado',
            muscles: ["Psoas ilíaco","Flexores de cadera","Glúteo mayor"],
      benefit: "Libera la tensión lumbar acumulada por estar sentado y devuelve extensión de cadera para correr más fluido.",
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
      youtubeStart: 10,
      avoid: [
        "Girar solo el brazo hacia atrás sin rotar la caja torácica.",
        "Dejar caer la rodilla trasera o despegar el talón delantero."
      ],
      steps: [
        "Desde plancha alta, lleva un pie por fuera de tu mano del mismo lado.",
        "Aprieta el glúteo de la pierna trasera (rodilla extendida) y baja la cadera.",
        "Apoya la mano contraria en el suelo y gira el pecho abriendo el otro brazo al techo.",
        "Sigue tu mano con la mirada, exhala 1 s arriba, baja y alterna."
      ],
      youtubeId: 'N-q2uGfOflc',
      image: 'exercises/ex_lun_1.jpg',
      images: ['exercises/ex_lun_1_a.jpg?v=3', 'exercises/ex_lun_1.jpg'],
        order: 1,
        name: "World's Greatest Stretch (Zancada con rotación torácica)",
        setsReps: '2 × 5 por lado',
        setsCount: 2,
        restLabel: '45 s',
        restSeconds: 45,
                muscles: ["Cadera (psoas y aductores)","Columna torácica","Glúteos"],
        benefit: "Desbloquea caderas rígidas tras el partido del domingo y mejora la rotación del tronco sin forzar la lumbar.",
execution:
          'Mano apoyada en el suelo, gira el pecho hacia la pierna adelantada mirando tu mano arriba.',
      },
      {
        id: 'lun-2',
      images: ["exercises/ex_lun_2.jpg","exercises/ex_lun_2_b.jpg?v=2"],
      youtubeStart: 8,
      avoid: [
        "Redondear o encorvar la espalda baja al rotar.",
        "Levantar los talones del suelo o ir demasiado rápido."
      ],
      steps: [
        "Siéntate en el suelo con ambas rodillas dobladas a 90° (una al frente, otra al lado).",
        "Mantén el torso erguido (usa manos atrás solo si necesitas apoyo ligero).",
        "Rota ambas rodillas hacia el lado contrario sin despegar los talones del suelo.",
        "Completa 6 por lado y pasa a círculos lentos de cadera en cuadrupedia."
      ],
      youtubeId: 'f_7qIPxw6nE',
      image: 'exercises/ex_lun_2.jpg',
        order: 2,
        name: 'Rotaciones de cadera 90/90 + Círculos en cuadrupedia',
        setsReps: '2 × 6 por lado',
        setsCount: 2,
        restLabel: '45 s',
        restSeconds: 45,
                muscles: ["Rotadores internos/externos de cadera","Cápsula articular","Core"],
        benefit: "Lubrica la articulación de la cadera después de los cambios de dirección en cancha y previene molestias inguinales.",
execution:
          'Mantén la espalda neutra; mueve solo la articulación de la cadera sin balancear la pelvis.',
      },
      {
        id: 'lun-3',
      youtubeStart: 10,
      avoid: [
        "Subir los hombros hacia las orejas al jalar el palo.",
        "Levantar el pecho demasiado arqueando la lumbar."
      ],
      steps: [
        "Acuéstate boca abajo sujetando un palo de escoba más ancho que tus hombros.",
        "Pega costillas y abdomen al suelo; despega el pecho apenas 2 cm.",
        "Jala el palo hacia la parte alta del pecho bajando los hombros lejos de las orejas.",
        "Aprieta escápulas 1 s atrás, extiende brazos al frente y repite."
      ],
      youtubeId: 'ud3qjfjHaCE',
      image: 'exercises/ex_lun_3.jpg',
      images: ['exercises/ex_lun_3_a.jpg?v=3', 'exercises/ex_lun_3.jpg'],
        order: 3,
        name: 'Dislocaciones y jalones al pecho boca abajo con palo',
        setsReps: '3 × 12',
        setsCount: 3,
        restLabel: '60 s',
        restSeconds: 60,
                muscles: ["Dorsal ancho","Trapecio inferior","Manguito rotador"],
        benefit: "Descomprime la espalda alta y fortalece la tracción postural para mantener el pecho abierto todo el día.",
execution:
          'Usa un palo de escoba; mantén costillas pegadas al suelo y baja los hombros lejos de las orejas.',
      },
      {
        id: 'lun-4',
      images: ["exercises/ex_lun_4_a.jpg","exercises/ex_lun_4.jpg"],
      youtubeStart: 5,
      avoid: [
        "Hundir el cuello entre los hombros.",
        "Dejar caer la cadera o aguantar la respiración."
      ],
      steps: [
        "Sentado con manos atrás (dedos hacia afuera o atrás) y pies apoyados.",
        "Eleva la cadera en puente inverso y sostén 20 s empujando el suelo para alejar hombros de orejas y abrir el pecho.",
        "Sin bajar la cadera, deja una mano firme y alcanza arriba y atrás con el brazo contrario (Crab Reach) siguiendo la mano con la mirada.",
        "Regresa controlado y alterna 4 veces por lado."
      ],
      youtubeId: 'OtVzaYSqyRs',
      image: 'exercises/ex_lun_4.jpg',
      order: 4,
      name: 'Puente inverso + Crab Reach',
      setsReps: '3 × (20 s + 4/lado)',
      setsCount: 3,
      restLabel: '60 s',
      restSeconds: 60,
      tempoTag: 'Depresión escapular',
            muscles: ["Pectoral mayor","Hombros","Extensores torácicos","Glúteos"],
      benefit: "Revierte el encorvamiento del escritorio abriendo pecho y hombros mientras activa la cadena posterior.",
execution: 'Empuja el suelo alejando hombros de orejas en puente inverso (20 s) y alterna 4 Crab Reach por lado abriendo pecho.',
      },
      {
        id: 'lun-5',
        youtubeStart: 12,
        avoid: [
          'Arquear o despegar la zona lumbar del suelo al bajar la pierna.',
          'Hacer el movimiento rápido con impulso o aguantar la respiración.',
        ],
        steps: [
          'Acuéstate boca arriba con brazos apuntando al techo y rodillas dobladas a 90° sobre las caderas.',
          'Exhala largo para bajar las costillas y presiona firmemente la zona lumbar contra el suelo (sin dejar hueco).',
          'Extiende lento (en 3 s) el brazo derecho hacia atrás y la pierna izquierda hacia adelante sin que la espalda baja se despegue del piso.',
          'Regresa al centro inhalando y alterna el lado contrario (8 reps por lado).',
        ],
        youtubeId: 'lqnuY3wiBzA',
        image: 'exercises/ex_lun_5.jpg?v=2',
        images: ['exercises/ex_lun_5_b.jpg?v=2', 'exercises/ex_lun_5.jpg?v=2'],
        order: 5,
        name: 'Dead Bug (Bicho Muerto) controlado',
        setsReps: '3 × 8 por lado',
        setsCount: 3,
        restLabel: '60 s',
        restSeconds: 60,
        tempoTag: 'Anti-extensión · Espalda apoyada',
        muscles: ['Transverso abdominal', 'Oblicuos', 'Core profundo', 'Estabilidad lumbar'],
        benefit:
          'Fortalece el abdomen profundo manteniendo la espalda baja 100% protegida contra el suelo, sin compresión lumbar.',
        execution:
          'Presiona la zona lumbar contra el piso y extiende brazo y pierna contrarios lento en 3 s sin arquear la espalda.',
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
        youtubeStart: 10,
        avoid: [
          'Arquear la espalda baja al bajar o subir.',
          'Dejar que la rodilla delantera se meta hacia adentro (valgo) o despegar el talón delantero.',
        ],
        steps: [
          'Colócate en posición de paso largo (un pie adelante firme y el otro atrás apoyado en metatarso) con brazos relajados a los lados (sin peso o con mancuernas ligeras).',
          'Inclina ligeramente el torso hacia adelante (10–15°) manteniendo la espalda neutra y baja controlado en 3 s hasta que la rodilla trasera casi roce el suelo.',
          'Frena abajo y haz una pausa isométrica de 2 s sin rebotar ni perder tensión en el abdomen.',
          'Empuja fuerte el suelo con el talón delantero y sube lo más explosivo posible sin despegar el pie (Aceleración Compensatoria).',
        ],
        youtubeId: 'Ca9P1Te6vvA',
        image: 'exercises/ex_mar_1.jpg?v=2',
        images: ['exercises/ex_mar_1_b.jpg?v=3', 'exercises/ex_mar_1.jpg?v=2'],
        order: 1,
        name: 'Sentadilla Split Unilateral Estático-Dinámica',
        setsReps: '4 × 6–8 por pierna (3 × 6–8 si Lunes fue B)',
        setsCount: 4,
        restLabel: '2–3 min',
        restSeconds: 150,
        tempoTag: '3s baja · 2s pausa · ⚡ Explosivo',
        muscles: ['Cuádriceps', 'Glúteos', 'Estabilidad de cadera y tobillo'],
        benefit:
          'Permite aplicar máxima fuerza explosiva unilateral con la pelvis bloqueada, eliminando la flexión y palanca lumbar de la sentadilla bilateral.',
        execution:
          'Baja en 3 s con torso ligeramente inclinado (10–15°), haz pausa de 2 s abajo y empuja explosivo con el talón delantero.',
      },
      {
        id: 'mar-2',
      youtubeStart: 12,
      avoid: [
        "Abrir la cadera o girar el pie trasero hacia afuera.",
        "Redondear la espalda baja o bajar más de lo que permite tu isquio."
      ],
      steps: [
        "Sostén una mancuerna en la mano contraria a la pierna de apoyo (o dos mancuernas).",
        "Con rodilla de apoyo semiflexionada, lleva la cadera atrás mientras la pierna libre sube recta.",
        "Mantén la cadera cuadrada (no gires ni abras el pie trasero) y espalda neutra.",
        "Sube rápido empujando la cadera hacia adelante y apretando el glúteo."
      ],
      youtubeId: '4I6txKzGkzk',
      image: 'exercises/ex_mar_2.jpg',
      images: ['exercises/ex_mar_2_b.jpg', 'exercises/ex_mar_2.jpg'],
        order: 2,
        name: 'Peso Muerto Rumano Unilateral (con mancuerna)',
        setsReps: '3 × 8 por pierna',
        setsCount: 3,
        restLabel: '2 min',
        restSeconds: 120,
        tempoTag: 'CAT · Empuje rápido',
                muscles: ["Isquiotibiales","Glúteo mayor y medio","Pie y tobillo"],
        benefit: "Protege los isquios contra desgarros al frenar o patear y mejora tu equilibrio al apoyar una sola pierna.",
execution:
          'Cadera cuadrada (no abras el pie trasero), espalda neutra y empuje rápido de cadera al subir.',
      },
      {
        id: 'mar-3',
      youtubeStart: 10,
      avoid: [
        "Dejar que la rodilla pase muy adelante sin cargar el glúteo atrás.",
        "Despegar el borde externo del pie de apoyo."
      ],
      steps: [
        "Sujeta una mancuerna moderada al pecho; pies juntos al centro.",
        "Da un paso lateral amplio cargando el peso en el glúteo de la pierna que recibe.",
        "Mantén la pierna contraria estirada y el pecho alto.",
        "Empújate con fuerza en un solo movimiento rápido de vuelta al centro."
      ],
      youtubeId: 'amR7ZbZDqck',
      image: 'exercises/ex_mar_3.jpg',
      images: ['exercises/ex_mar_3.jpg', 'exercises/ex_mar_3_b.jpg'],
        order: 3,
        name: 'Desplantes Laterales Explosivos (mancuerna moderada)',
        setsReps: '3 × 8 por lado',
        setsCount: 3,
        restLabel: '90 s',
        restSeconds: 90,
        tempoTag: 'Cambio de dirección',
                muscles: ["Glúteo medio","Aductores","Cuádriceps"],
        benefit: "Te da empuje lateral explosivo para cambiar de ritmo y dirección en cancha con rodillas estables.",
execution:
          'Baja profundo hacia un lado cargando el glúteo y empújate de vuelta al centro en un solo movimiento rápido.',
      },
      {
        id: 'mar-4',
      youtubeStart: 8,
      avoid: [
        "Dejar caer la cadera al suelo mientras estiras las piernas.",
        "Bajar rápido sin respetar los 4 s excéntricos."
      ],
      steps: [
        "Acuéstate boca arriba con talones sobre deslizadores o una toalla en piso liso.",
        "Eleva la cadera en puente (glúteos activos, costillas abajo).",
        "Desliza los talones hacia afuera lentamente contando 4 s hasta casi estirar piernas.",
        "Baja la cadera o recoge talones fuerte hacia tus glúteos para repetir."
      ],
      youtubeId: 'e17hjjvQLQQ',
      image: 'exercises/ex_mar_4.jpg',
      images: ['exercises/ex_mar_4.jpg', 'exercises/ex_mar_4_b.jpg'],
        order: 4,
        name: 'Curl Femoral Deslizante en Suelo (toalla o deslizadores)',
        setsReps: '3 × 8–10',
        setsCount: 3,
        restLabel: '90 s',
        restSeconds: 90,
        tempoTag: '4 s excéntrico lento',
                muscles: ["Isquiotibiales (excéntrico)","Glúteos","Pantorrillas"],
        benefit: "Fortalece el frenado de los isquios en 4 s — la mejor vacuna contra tirones en sprints de fútbol.",
execution:
          'Cadera elevada en puente; desliza talones hacia afuera en 4 s (excéntrico lento) y recoge. Silencioso y protege isquios.',
      },
      {
        id: 'mar-5',
      youtubeStart: 8,
      avoid: [
        "Rotar la zona lumbar o mover la cadera de lado.",
        "Usar solo los brazos sin controlar el freno con el abdomen."
      ],
      steps: [
        "En media rodilla, toma una mancuerna por ambos extremos con brazos casi estirados.",
        "Aprieta glúteo de la pierna trasera y fija costillas y zona lumbar.",
        "Traza una diagonal desde la cadera baja hacia arriba por encima del hombro opuesto.",
        "Frena el giro arriba usando el abdomen (sin doblar la lumbar) y regresa controlado."
      ],
      youtubeId: 'P88g9w0Z5-I',
      image: 'exercises/ex_mar_5.jpg',
      images: ['exercises/ex_mar_5.jpg', 'exercises/ex_mar_5_b.jpg'],
        order: 5,
        name: 'Leñadores Diagonales de Rodillas (Half-Kneeling Chop)',
        setsReps: '3 × 10 por lado',
        setsCount: 3,
        restLabel: '60 s',
        restSeconds: 60,
        tempoTag: 'Core anti-rotación',
                muscles: ["Oblicuos","Core anti-rotación","Hombros","Glúteo estabilizador"],
        benefit: "Mejora la estabilidad del tronco al disputar balones, chocar hombro con hombro o girar a máxima velocidad.",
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
      youtubeStart: 12,
      avoid: [
        "Dejar caer la cadera o impulsar con las piernas.",
        "Subir sin juntar escápulas o cortar el rango sin estirar brazos."
      ],
      steps: [
        "Colócate debajo de las barras bajas con agarre firme al ancho de hombros.",
        "Aprieta glúteos y abdomen para mantener el cuerpo recto como una tabla.",
        "Jala el pecho hacia la barra juntando escápulas al final y pausa 1 s arriba.",
        "Baja en 2 s hasta estirar brazos por completo."
      ],
      youtubeId: 'hXTc1mDnZCw',
      image: 'exercises/ex_mie_1.jpg',
      images: ['exercises/ex_mie_1.jpg', 'exercises/ex_mie_1_b.jpg'],
        order: 1,
        name: 'Dominadas Australianas / Remo Invertido en Barras Bajas',
        setsReps: '4 × 8–12',
        setsCount: 4,
        restLabel: '2 min',
        restSeconds: 120,
        tempoTag: 'Pausa 1 s arriba',
                muscles: ["Dorsal ancho","Romboides","Trapecio medio","Bíceps"],
        benefit: "Construye una espalda ancha y fuerte que jala tus hombros hacia atrás de forma natural y mejora tu postura.",
execution:
          'Cuerpo rígido como tabla, lleva el pecho hacia la barra juntando escápulas al final y pausa 1 s.',
      },
      {
        id: 'mie-2',
      youtubeStart: 8,
      avoid: [
        "Iniciar el tirón con los hombros pegados a las orejas.",
        "Balancear las piernas para ganar impulso."
      ],
      steps: [
        "Cuelga de las barras bajas con rodillas flexionadas o piernas en L para regular peso.",
        "Inicia cada rep bajando los hombros lejos de las orejas (depresión escapular).",
        "Sube el pecho hacia las barras con los codos apuntando hacia abajo/atrás.",
        "Baja controlado sin soltar la tensión de los hombros."
      ],
      youtubeId: '-QFX2gDASQk',
      image: 'exercises/ex_mie_2.jpg',
      images: ['exercises/ex_mie_2.jpg', 'exercises/ex_mie_2_b.jpg?v=3'],
        order: 2,
        name: 'Dominadas Asistidas en Barras Bajas (piernas flexionadas / L-sit)',
        setsReps: '3 × 5–8',
        setsCount: 3,
        restLabel: '2 min',
        restSeconds: 120,
        tempoTag: 'Depresión escapular',
                muscles: ["Dorsal ancho","Redondo mayor","Trapecio inferior","Bíceps y antebrazo"],
        benefit: "Aumenta fuerza de tracción vertical y control escapular sin sobrecargar el cuello.",
execution:
          'Inicia cada repetición bajando los hombros (depresión escapular) antes de flexionar los codos.',
      },
      {
        id: 'mie-3',
      images: ["exercises/ex_mie_3_a.jpg","exercises/ex_mie_3.jpg"],
      youtubeStart: 170,
      avoid: [
        "Abrir los codos a 90° (en T) y colapsar la cadera al bajar.",
        "Omitir el empuje hacia atrás en Perro Boca Abajo."
      ],
      steps: [
        "Manos en barras bajas en plancha firme; codos a 45° del torso.",
        "Baja profundo aprovechando el espacio entre barras hasta estirar el pecho.",
        "Empuja fuerte arriba y, al extender codos, lleva la cadera atrás y arriba (Perro Boca Abajo).",
        "Empuja el pecho hacia tus muslos 1 s para abrir la columna torácica y vuelve a plancha."
      ],
      youtubeId: '2gtyBvA3Uxg',
      image: 'exercises/ex_mie_3.jpg',
        order: 3,
        name: 'Flexiones Profundas en Barras Bajas + Perro Boca Abajo',
        setsReps: '4 × 8–10',
        setsCount: 4,
        restLabel: '90 s',
        restSeconds: 90,
        tempoTag: 'Rango completo',
                muscles: ["Pectoral","Tríceps","Deltoides anterior","Serrato y columna torácica"],
        benefit: "Mayor rango de movimiento para pecho y tríceps mientras abre tu espalda alta en cada repetición.",
execution:
          'Aprovecha el rango extra de las barras; al subir, empuja la cadera atrás abriendo la columna torácica.',
      },
      {
        id: 'mie-4',
      youtubeStart: 20,
      avoid: [
        "Usar mancuernas muy pesadas y balancear el torso.",
        "Encoger el cuello o subir los brazos hacia atrás con trapecio."
      ],
      steps: [
        "Apoya el pecho en el respaldo inclinado de una silla firme o inclínate a 45° con espalda recta.",
        "Sostén mancuernas ligeras con codos ligeramente doblados y palmas enfrentadas.",
        "Abre los brazos hacia los lados hasta la altura de los hombros sin usar impulso.",
        "Controla la bajada en 2 s sintiendo el trabajo en la parte posterior del hombro."
      ],
      youtubeId: '4F8OKABngTQ',
      image: 'exercises/ex_mie_4.jpg',
      images: ['exercises/ex_mie_4_b.jpg', 'exercises/ex_mie_4.jpg'],
        order: 4,
        name: 'Pájaros para Deltoides Posterior con Pecho Apoyado',
        setsReps: '3 × 12–15',
        setsCount: 3,
        restLabel: '60–90 s',
        restSeconds: 75,
        tempoTag: 'Sin impulso',
                muscles: ["Deltoides posterior","Trapecio medio","Manguito rotador"],
        benefit: "Equilibra el hombro frente a las horas de escritorio y te da hombros más redondos, sanos y estables.",
execution:
          'Apoya el pecho en el respaldo de una silla firme o inclínate a 45°; abre brazos con mancuernas ligeras sin impulso.',
      },
      {
        id: 'mie-5',
      images: ["exercises/ex_mie_5.jpg","exercises/ex_mie_5_b.jpg"],
      youtubeStart: 6,
      avoid: [
        "Arquear la espalda baja cuando la mancuerna pasa por detrás.",
        "Mover los codos hacia adelante en el curl martillo."
      ],
      steps: [
        "De rodillas con glúteos apretados y costillas abajo, toma una mancuerna por los extremos.",
        "Rodea tu cabeza en círculo haciendo 1 s de pausa atrás con escápulas abajo y atrás (manguito rotador).",
        "Completa 8 halos alternando sentido y pasa directo a 10 curls martillo con palmas neutras.",
        "No balancees el torso en el curl; descansa 90 s al terminar ambos."
      ],
      youtubeId: 'rMN4RsM4jmc',
      image: 'exercises/ex_mie_5.jpg',
      order: 5,
      name: 'Halos de Rodillas + Curl Martillo con Mancuernas (Superserie)',
      setsReps: '3 × 8 halos + 10 curls',
      setsCount: 3,
      restLabel: '90 s',
      restSeconds: 90,
      tempoTag: 'Superserie · Manguito',
            muscles: ["Manguito rotador","Hombros","Core","Bíceps y braquiorradial"],
      benefit: "Lubrica y protege tus hombros en 360° mientras suma fuerza y volumen funcional en brazos.",
execution: 'Rodea la cabeza con pausa de 1 s atrás bajando escápulas; pasa directo a curl martillo controlado.',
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
      youtubeStart: 6,
      avoid: [
        "Dejar que la rodilla delantera se vaya hacia adentro al girar.",
        "Girar desde la pelvis en lugar de rotar la caja torácica."
      ],
      steps: [
        "Sostén una mancuerna pegada al pecho con ambos brazos y pies al ancho de cadera.",
        "Da un paso atrás bajando controlado a desplante (rodilla trasera cerca del suelo).",
        "Manteniendo la pelvis fija al frente, rota el torso con control hacia la pierna adelantada.",
        "Regresa el torso al centro, empuja firme con el talón delantero para volver arriba y alterna."
      ],
      youtubeId: 'LrIE5onzj68',
      image: 'exercises/ex_vie_1.jpg',
      images: ['exercises/ex_vie_1_b.jpg?v=3', 'exercises/ex_vie_1.jpg'],
      order: 1,
      name: 'Desplante Atrás con Rotación Controlada (mancuerna al pecho)',
      setsReps: '3 × 8 por pierna',
      setsCount: 3,
      restLabel: '2 min',
      restSeconds: 120,
      tempoTag: 'Anti-rotación',
            muscles: ["Cuádriceps","Glúteos","Oblicuos","Estabilidad de tobillo"],
      benefit: "Integra fuerza de pierna con control rotacional para girar y acelerar en cancha sin perder equilibrio.",
execution: 'Baja a desplante atrás con mancuerna al pecho, gira el torso controlado hacia la pierna adelantada sin desviar la rodilla ni la pelvis.',
      },
      {
        id: 'vie-2',
      youtubeStart: 10,
      avoid: [
        "Girar la pelvis o abrir la cadera al remar la mancuerna.",
        "Juntar demasiado los pies perdiendo base de apoyo."
      ],
      steps: [
        "En plancha alta sobre dos mancuernas, separa los pies más ancho que tus hombros.",
        "Haz 1 flexión controlada bajando el pecho entre las manos.",
        "Al subir, bloquea el abdomen y rema una mancuerna hacia tu cadera sin girar la pelvis.",
        "Apoya firme y rema con el otro brazo."
      ],
      youtubeId: 'NTl_ALR8Tlc',
      image: 'exercises/ex_vie_2.jpg',
      images: ['exercises/ex_vie_2_b.jpg?v=3', 'exercises/ex_vie_2.jpg'],
        order: 2,
        name: 'Flexión en Suelo con Remo Unilateral (Renegade Row)',
        setsReps: '3 × 6 por brazo',
        setsCount: 3,
        restLabel: '90 s',
        restSeconds: 90,
        tempoTag: 'Pelvis fija',
                muscles: ["Pectoral","Dorsal","Core anti-rotación","Tríceps"],
        benefit: "Trabaja empuje, tracción y abdomen al mismo tiempo, blindando tu centro ante cargas asimétricas.",
execution:
          'Pies separados al ancho de hombros; rema la mancuerna hacia la cadera evitando que la pelvis gire.',
      },
      {
        id: 'vie-3',
      youtubeStart: 8,
      avoid: [
        "Rotar las caderas junto con el torso al dar el paso.",
        "Caminar rápido sin estabilizar cada rotación."
      ],
      steps: [
        "Sostén una mancuerna pesada pegada al pecho con ambos brazos.",
        "Da un paso firme al frente manteniendo la cadera nivelada.",
        "Gira únicamente la caja torácica hacia el lado de la pierna adelantada (pelvis fija al frente).",
        "Vuelve al centro, da el siguiente paso y gira al otro lado (10 pasos totales)."
      ],
      youtubeId: 'E5wJkfl1np8',
      image: 'exercises/ex_vie_3.jpg',
      images: ['exercises/ex_vie_3.jpg', 'exercises/ex_vie_3_b.jpg'],
        order: 3,
        name: 'Marcha Atlética con Carga Frontal y Rotación Controlada',
        setsReps: '3 × 10 pasos',
        setsCount: 3,
        restLabel: '90 s',
        restSeconds: 90,
        tempoTag: 'Disociación torácica',
                muscles: ["Core profundo","Flexores de cadera","Columna torácica","Glúteo de apoyo"],
        benefit: "Transfiere directamente la coordinación pierna-tronco de la carrera sin generar impacto ni ruido.",
execution:
          'Sostén una mancuerna pesada frente al pecho; da pasos firmes girando solo la caja torácica sobre la pierna adelantada.',
      },
      {
        id: 'vie-4',
      youtubeStart: 12,
      avoid: [
        "Hundir los hombros hacia las orejas (sin empujar las barras).",
        "Balancear el cuerpo para subir las piernas."
      ],
      steps: [
        "Sujeta las barras paralelas bajas y apoya todo tu peso en los brazos.",
        "Empuja fuerte las barras hacia abajo para alejar los hombros de las orejas.",
        "Sube piernas estiradas (o rodillas al pecho) activando abdomen sin balancearte.",
        "Sostén 15–20 s respirando corto (o completa 8 elevaciones lentas)."
      ],
      youtubeId: 'SSObIetKzoE',
      image: 'exercises/ex_vie_4.jpg',
      images: ['exercises/ex_vie_4_b.jpg', 'exercises/ex_vie_4.jpg'],
        order: 4,
        name: 'L-Sit / Elevaciones de Piernas en Barras Paralelas Bajas',
        setsReps: '3 × 15–20 s (o 8 reps)',
        setsCount: 3,
        restLabel: '90 s',
        restSeconds: 90,
        tempoTag: 'Empuje escapular',
                muscles: ["Abdomen inferior","Flexores de cadera","Depresores escapulares","Tríceps"],
        benefit: "Desarrolla un core de calistenia sólido y fortalece la depresión de hombros para descomprimir el cuello.",
execution:
          'Empuja fuerte las barras hacia abajo para alejar hombros de las orejas; activa abdomen sin balancearte.',
      },
      {
        id: 'vie-5',
      images: ["exercises/ex_vie_5_a.jpg","exercises/ex_vie_5.jpg"],
      youtubeStart: 10,
      avoid: [
        "Dejar caer la cadera hacia el suelo en la plancha lateral.",
        "Arquear el cuello mirando al frente en los nadadores."
      ],
      steps: [
        "Boca abajo, despega pecho y muslos 2 cm y haz 10 brazadas lentas de nadador atrás y adelante.",
        "Gira directo a plancha lateral sobre un antebrazo con pies juntos y cadera alineada.",
        "Sostén 25 s por lado empujando la cadera hacia el techo sin dejarla caer.",
        "Descansa 60 s y repite 3 rondas."
      ],
      youtubeId: 'iNbH7_edNI8',
      image: 'exercises/ex_vie_5.jpg',
        order: 5,
        name: 'Nadadores en Prono + Plancha Lateral (Superserie)',
        setsReps: '3 × 10 nadadores + 25 s/lado',
        setsCount: 3,
        restLabel: '60 s',
        restSeconds: 60,
        tempoTag: 'Superserie cierre',
                muscles: ["Extensores torácicos","Glúteo medio","Oblicuos","Cuadrado lumbar"],
        benefit: "Cierra la semana reforzando toda tu faja lumbar y espalda alta para llegar protegido al partido.",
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
      youtubeStart: 10,
      avoid: [
        "Hacerlo con prisa o rebote.",
        "Dejar caer la rodilla trasera."
      ],
      steps: [
        "Desde plancha alta, lleva un pie por fuera de tu mano del mismo lado.",
        "Aprieta el glúteo trasero y gira el pecho abriendo el brazo al techo.",
        "Exhala 1 s arriba buscando fluidez sin forzar rango y alterna."
      ],
      youtubeId: 'N-q2uGfOflc',
      image: 'exercises/ex_sab_1.jpg',
      images: ['exercises/ex_lun_1_a.jpg?v=3', 'exercises/ex_sab_1.jpg'],
      order: 1,
      name: "World's Greatest Stretch",
      setsReps: '2 × 4 por lado',
      setsCount: 2,
      restLabel: '30 s',
      restSeconds: 30,
      tempoTag: 'Cadera y torácica',
            muscles: ["Cadera","Columna torácica","Isquiotibiales","Glúteos"],
      benefit: "Despierta las articulaciones clave antes del domingo para sentirte ágil y suelto desde el minuto 1.",
execution: 'Transición fluida y respiración nasal profunda en cada rotación.',
      },
      {
        id: 'sab-2',
      youtubeStart: 10,
      avoid: [
        "Despegar el talón del pie de apoyo.",
        "Forzar profundidad si hay tirón."
      ],
      steps: [
        "Abre piernas muy anchas sin peso.",
        "Desplaza cadera atrás bajando controlado hacia un lado con talón 100% apoyado.",
        "Mantén la pierna contraria estirada con punta arriba y vuelve al centro sin fatiga."
      ],
      youtubeId: 'JaCbmoDqUc4',
      image: 'exercises/ex_sab_2.jpg',
      images: ['exercises/ex_sab_2_b.jpg', 'exercises/ex_sab_2.jpg'],
      order: 2,
      name: 'Sentadilla Cosaca Lateral (sin peso)',
      setsReps: '2 × 5 por lado',
      setsCount: 2,
      restLabel: '30 s',
      restSeconds: 30,
      tempoTag: 'Aductores y tobillo',
            muscles: ["Aductores","Tobillo","Cadera"],
      benefit: "Gana movilidad lateral en ingle y tobillo sin fatigar las piernas antes del partido.",
execution: 'Mantén el talón apoyado y abre aductores con control suave.',
      },
      {
        id: 'sab-3',
      youtubeStart: 8,
      avoid: [
        "Girar la pelvis hacia atrás al abrir la rodilla.",
        "Hundir el hombro de apoyo."
      ],
      steps: [
        "De lado sobre antebrazo, rodillas dobladas a 90° y pies juntos.",
        "Eleva la cadera en plancha lateral corta mientras abres la rodilla superior.",
        "Pausa 1 s arriba apretando glúteo lateral y baja lento."
      ],
      youtubeId: 'aQVApsdOLSI',
      image: 'exercises/ex_sab_3.jpg',
      images: ['exercises/ex_sab_3_b.jpg', 'exercises/ex_sab_3.jpg'],
      order: 3,
      name: 'Almejas Elevadas para Glúteo Medio',
      setsReps: '2 × 10 por lado',
      setsCount: 2,
      restLabel: '30 s',
      restSeconds: 30,
      tempoTag: 'Estabilidad rodilla',
            muscles: ["Glúteo medio","Estabilizadores de rodilla","Oblicuos"],
      benefit: "Activa el glúteo lateral para proteger tus rodillas en giros y frenados sobre cancha de concreto.",
execution: 'Activa el glúteo medio para proteger rodillas en los cambios de ritmo del domingo.',
      },
      {
        id: 'sab-4',
      youtubeStart: 8,
      avoid: [
        "Arquear la espalda baja para ganar rango.",
        "Dejar el glúteo trasero relajado."
      ],
      steps: [
        "En media rodilla sobre tapete, aprieta el glúteo trasero y mete pelvis (retroversión).",
        "Avanza cadera 3–5 cm manteniendo torso vertical.",
        "Respira lento 30 s por lado sin generar fatiga muscular."
      ],
      youtubeId: 'F55tzqJggAY',
      image: 'exercises/ex_sab_4.jpg',
      images: ['exercises/ex_desk_2_a.jpg', 'exercises/ex_sab_4.jpg'],
      order: 4,
      name: 'Estiramiento de Psoas en Zancada',
      setsReps: '2 × 30 s por lado',
      setsCount: 2,
      restLabel: '30 s',
      restSeconds: 30,
      tempoTag: 'Descompresión lumbar',
            muscles: ["Psoas ilíaco","Recto femoral","Glúteo mayor"],
      benefit: "Suelta la cadera anterior para correr con zancada amplia y sin tirantez en la espalda baja.",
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
      youtubeStart: 12,
      avoid: [
        "Dejar que la rodilla delantera se meta hacia adentro (valgo).",
        "Apoyar demasiado peso en el pie trasero o rebotar abajo."
      ],
      steps: [
        "Coloca el empeine trasero sobre un sillón o silla firme; pie delantero 2–3 pasos al frente.",
        "Inclina el torso 10–15° hacia adelante sosteniendo mancuernas a los lados.",
        "Baja controlado en 3 s hasta que la rodilla trasera casi roce el suelo.",
        "Haz pausa de 1 s abajo y empuja el suelo explosivo con el talón delantero."
      ],
      youtubeId: '4Qnfw1FqWxQ',
      image: 'exercises/ex_lunb_1.jpg',
      images: ['exercises/ex_lunb_1.jpg', 'exercises/ex_lunb_1_b.jpg'],
      order: 1,
      name: 'Sentadilla Búlgara Estático-Dinámica (pie trasero en sillón/silla)',
      setsReps: '4 × 6–8 por pierna',
      setsCount: 4,
      restLabel: '2 min',
      restSeconds: 120,
      tempoTag: '3s baja · 1s pausa · Explosivo',
            muscles: ["Cuádriceps","Glúteo mayor y medio","Estabilizadores de tobillo"],
      benefit: "Desarrolla potencia explosiva a una pierna para arrancadas y frenados en fútbol, sin impacto en el 2.º piso.",
execution:
        'Con mancuernas, pie trasero apoyado en sillón o silla. Baja controlado en 3 s, pausa 1 s abajo y sube explosivo.',
    },
    {
      id: 'lunb-2',
      youtubeStart: 10,
      avoid: [
        "Despegar el talón de la pierna flexionada.",
        "Colapsar el pecho hacia el suelo o doblar la rodilla estirada."
      ],
      steps: [
        "Abre piernas bien anchas con puntas ligeramente hacia afuera; mancuerna pegada al pecho.",
        "Desplaza la cadera atrás y baja hacia un lado manteniendo ese talón 100% apoyado.",
        "Deja la otra pierna completamente estirada con la punta del pie hacia arriba.",
        "Empuja fuerte desde el talón para volver al centro y cambia de lado."
      ],
      youtubeId: 'JaCbmoDqUc4',
      image: 'exercises/ex_lunb_2.jpg',
      images: ['exercises/ex_lunb_2_b.jpg', 'exercises/ex_lunb_2.jpg'],
      order: 2,
      name: 'Sentadilla Cosaca con Mancuerna al Pecho',
      setsReps: '3 × 8 por lado',
      setsCount: 3,
      restLabel: '90 s',
      restSeconds: 90,
      tempoTag: 'Movilidad con carga',
            muscles: ["Aductores","Glúteos","Cuádriceps","Movilidad de tobillo"],
      benefit: "Blinda la ingle y los aductores contra tirones en recortes laterales y amplía tu rango de sentadilla.",
execution:
        'Sostén la mancuerna al pecho, baja profundo hacia un lado manteniendo el talón apoyado y empuja fuerte al centro.',
    },
    {
      id: 'lunb-3',
      youtubeStart: 10,
      avoid: [
        "Hiperextender la espalda baja arriba (costillas abiertas).",
        "Empujar con la punta del pie en lugar del talón."
      ],
      steps: [
        "Acuéstate boca arriba con una rodilla doblada (talón cerca del glúteo) y la otra pierna estirada arriba.",
        "Empuja el suelo solo con el talón apoyado sin usar la espalda baja.",
        "Sube la cadera hasta alinear rodilla, cadera y hombro; pausa 2 s apretando el glúteo.",
        "Baja lento sin tocar del todo el suelo y completa 10 reps por pierna."
      ],
      youtubeId: 'VUl8R0kn6v4',
      image: 'exercises/ex_lunb_3.jpg',
      images: ['exercises/ex_lunb_3_a.jpg', 'exercises/ex_lunb_3.jpg'],
      order: 3,
      name: 'Puente de Glúteo Unilateral',
      setsReps: '3 × 10 por pierna',
      setsCount: 3,
      restLabel: '60 s',
      restSeconds: 60,
      tempoTag: 'Pausa 2 s arriba',
            muscles: ["Glúteo mayor","Isquiotibiales","Estabilidad pélvica"],
      benefit: "Aumenta la potencia de empuje de cadera en cada zancada y descarga el trabajo excesivo de la espalda baja.",
execution:
        'Sube la cadera empujando con el talón y haz pausa de 2 s arriba apretando glúteo sin arquear la lumbar.',
    },
    {
      id: 'lunb-4',
      images: ["exercises/ex_desk_1.jpg","exercises/ex_lun_3.jpg"],
      youtubeStart: 10,
      avoid: [
        "Encoger hombros hacia las orejas en las Y/W.",
        "Hacer las repeticiones con impulso sin pausar 2 s."
      ],
      steps: [
        "Boca abajo, haz 12 retracciones en Y/W con pausa de 2 s arriba sin encoger hombros.",
        "Sin descansar, toma el palo de escoba y haz 12 jalones al pecho boca abajo.",
        "Mantén la frente cerca del suelo y costillas pegadas en todo momento.",
        "Descansa 60 s y repite 3 rondas."
      ],
      youtubeId: 'ud3qjfjHaCE',
      image: 'exercises/ex_lunb_4.jpg?v=2',
      order: 4,
      name: 'Bloque Postural Extra (Y/W + Jalones con palo boca abajo)',
      setsReps: '3 × 12 Y/W + 3 × 12 jalones',
      setsCount: 3,
      restLabel: '60 s',
      restSeconds: 60,
      tempoTag: 'Postura alta',
            muscles: ["Trapecio medio/inferior","Romboides","Extensores dorsales"],
      benefit: "Refuerza la musculatura que sostiene una postura erguida y previene dolor cervical por trabajo en computadora.",
execution:
        'Combina 12 retracciones en Y/W boca abajo con 12 jalones al pecho con palo manteniendo costillas pegadas al suelo.',
    },
    {
      id: 'lunb-5',
      youtubeStart: 8,
      avoid: [
        "Subir la cadera como tienda de campaña o golpear fuerte el piso.",
        "Hundir los hombros sobre las muñecas."
      ],
      steps: [
        "Coloca las manos firmes sobre las barras paralelas bajas en posición de plancha.",
        "Alinea hombros sobre muñecas y activa el abdomen para que la cadera no suba.",
        "Lleva una rodilla al pecho y alterna rápido pero controlado (sin golpear el piso).",
        "Trabaja 20 s continuos y descansa 40 s (4 rondas en total)."
      ],
      youtubeId: 'rte-AzwLcUw',
      image: 'exercises/ex_lunb_5.jpg',
      images: ['exercises/ex_lunb_5.jpg', 'exercises/ex_lunb_5_b.jpg'],
      order: 5,
      name: 'Finisher Atlético Silencioso: Mountain Climbers en Barras Bajas',
      setsReps: '4 rondas × 20 s / 40 s',
      setsCount: 4,
      restLabel: '40 s',
      restSeconds: 40,
      tempoTag: 'Piques sin ruido',
            muscles: ["Core completo","Flexores de cadera","Serrato y hombros"],
      benefit: "Simula piques intermitentes de fútbol elevando pulsaciones y resistencia abdominal totalmente en silencio.",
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
