export type Lang = 'ca' | 'es' | 'en';

export const LANGS: { code: Lang; label: string; flag: string }[] = [
  { code: 'ca', label: 'Català', flag: 'CAT' },
  { code: 'es', label: 'Español', flag: 'ES' },
  { code: 'en', label: 'English', flag: 'EN' },
];

export interface NavLink {
  label: string;
  href: string;
}

export interface Schedule {
  days: string;
  morning: string;
  afternoon: string;
}

export interface Highlight {
  title: string;
  description: string;
  icon: string;
}

export interface Service {
  name: string;
  description: string;
  icon: string;
}

export interface InteriorPhoto {
  label: string;
  src: string | null;
}

export interface Translation {
  nav: {
    askAppointment: string;
    links: NavLink[];
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
    knowUs: string;
    scroll: string;
    addressInfo: string;
  };
  highlights: Highlight[];
  clinic: {
    eyebrow: string;
    title: string;
    lead: string;
    body: string;
    body2: string;
    features: string[];
    comingTitle: string;
    comingDesc: string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Service[];
  };
  cta: {
    title: string;
    body: string;
    callNow: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    address: string;
    phone: string;
    callNow: string;
    hoursLabel: string;
    morning: string;
    afternoon: string;
    instagram: string;
  };
  instagramSection: {
    title: string;
    cta: string;
  };
  footer: {
    description: string;
    navTitle: string;
    contactTitle: string;
    rights: string;
    location: string;
    instagram: string;
  };
  notFound: {
    eyebrow: string;
    title: string;
    subtitle: string;
    backHome: string;
  };
  interiorPhotos: InteriorPhoto[];
}

export const translations: Record<Lang, Translation> = {
  ca: {
    nav: {
      askAppointment: 'Demanar cita',
      links: [
        { label: 'Inici', href: '#inicio' },
        { label: 'La clínica', href: '#clinica' },
        { label: 'Serveis', href: '#servicios' },
        { label: 'Contacte', href: '#contacto' },
      ],
    },
    hero: {
      eyebrow: 'Clínica Veterinària · Sant Gervasi – Putxet',
      title: 'Cuidem de la teva mascota com si fos de la família.',
      subtitle:
        'Atenció veterinària propera i professional a Sant Gervasi – Putxet, Barcelona.',
      cta: 'Demanar cita',
      knowUs: 'Coneix-nos',
      scroll: 'Scroll',
      addressInfo: 'Barcelona',
    },
    highlights: [
      {
        title: 'Atenció propera',
        description: 'Un tracte proper i personalitzat per a cada mascota.',
        icon: 'HeartHandshake',
      },
      {
        title: 'Professionals',
        description:
          'Atenció veterinària enfocada al benestar i la salut dels nostres pacients.',
        icon: 'Stethoscope',
      },
      {
        title: 'Sant Gervasi – Putxet',
        description: 'Som al C/Ballester 61, 08023 Barcelona.',
        icon: 'MapPin',
      },
    ],
    clinic: {
      eyebrow: 'La Clínica',
      title: 'La nostra clínica',
      lead: 'Un espai pensat per cuidar d\'ells.',
      body: 'A Centre Veterinari Ballester creiem que cada mascota mereix un tracte individual i proper. El nostre enfocament combina rigor professional amb la calidesa que només donem a qui forma part de la nostra família. Ubicats al cor de Sant Gervasi – Putxet, treballem cada dia perquè la teva mascota rebi la millor atenció en un entorn tranquil i acollidor.',
      body2:
        'Actualment estem preparant el nostre espai per poder mostrar-lo amb orgull. Aviat afegirem fotografies reals de les nostres instal·lacions: recepció, consultes, quiròfan, hospitalització i equipament.',
      features: [
        'Tracte personalitzat per a cada mascota',
        'Equipament veterinari modern',
        'Ubicació cèntrica a Sant Gervasi – Putxet',
      ],
      comingTitle: 'Properament: el nostre espai',
      comingDesc:
        'Les fotografies reals de l\'interior de la clínica s\'afegiran en aquesta secció. Estructura preparada per rebre imatges de recepció, consultes, quiròfan, hospitalització, equipament i equip veterinari.',
    },
    services: {
      eyebrow: 'Serveis',
      title: 'Tot el que la teva mascota necessita',
      subtitle: 'Atenció veterinària completa, amb un enfocament proper i professional.',
      items: [
        {
          name: 'Medicina preventiva',
          description:
            'Revisions periòdiques, vacunació i desparasitació per mantenir la teva mascota sana.',
          icon: 'ShieldCheck',
        },
        {
          name: 'Cirurgia',
          description:
            'Intervencions quirúrgiques amb equipament modern i protocols de seguretat rigorosos.',
          icon: 'Scissors',
        },
        {
          name: 'Diagnòstic per imatge',
          description: 'Radiologia i ecografia per a un diagnòstic precís i ràpid.',
          icon: 'ScanLine',
        },
        {
          name: 'Anàlisis clínics',
          description:
            'Proves de laboratori per detectar i seguir de prop qualsevol problema de salut.',
          icon: 'TestTube',
        },
        {
          name: 'Hospitalització',
          description:
            'Cures i vigilància durant la recuperació de la teva mascota en un entorn tranquil.',
          icon: 'HeartPulse',
        },
        {
          name: 'Estètica i perruqueria',
          description:
            'Serveis de bany, perruqueria i cura del pelatge per a gossos i gats.',
          icon: 'Sparkles',
        },
        {
          name: 'Dieta i nutrició',
          description:
            'Assessorament sobre alimentació adaptat a l\'edat, raça i necessitats de la teva mascota.',
          icon: 'Apple',
        },
        {
          name: 'Consultes generals',
          description:
            'Atenció veterinària per a qualsevol dubte o necessitat de la teva mascota.',
          icon: 'PawPrint',
        },
      ],
    },
    cta: {
      title: 'Necessites una cita per a la teva mascota?',
      body: 'Som aquí per ajudar-te. Contacta amb Centre Veterinari Ballester i t\'atendrem encantats.',
      callNow: 'Trucar al',
    },
    contact: {
      eyebrow: 'Contacte',
      title: 'Visita\'ns',
      address: 'Adreça',
      phone: 'Telèfon',
      callNow: 'Trucar ara',
      hoursLabel: 'Horari provisional',
      morning: 'Matí',
      afternoon: 'Tarda',
      instagram: 'Instagram',
    },
    instagramSection: {
      title: 'Segueix-nos a Instagram',
      cta: 'Veure Instagram',
    },
    footer: {
      description:
        'Clínica veterinària a Sant Gervasi – Putxet, Barcelona. Atenció propera i professional per a la teva mascota.',
      navTitle: 'Navegació',
      contactTitle: 'Contacte',
      rights: 'Tots els drets reservats.',
      location: 'Sant Gervasi – Putxet · Barcelona',
      instagram: 'Instagram',
    },
    notFound: {
      eyebrow: 'Pàgina no trobada',
      title: 'Ups! Aquesta pàgina s\'ha escapat.',
      subtitle: 'La pàgina que busques no existeix o s\'ha mogut. Tornem a casa junts.',
      backHome: 'Tornar a l\'inici',
    },
    interiorPhotos: [
      { label: 'Recepció', src: null },
      { label: 'Consultes', src: null },
      { label: 'Quiròfan', src: null },
      { label: 'Hospitalització', src: null },
      { label: 'Equipament', src: null },
      { label: 'Equip veterinari', src: null },
    ],
  },

  es: {
    nav: {
      askAppointment: 'Pedir cita',
      links: [
        { label: 'Inicio', href: '#inicio' },
        { label: 'La clínica', href: '#clinica' },
        { label: 'Servicios', href: '#servicios' },
        { label: 'Contacto', href: '#contacto' },
      ],
    },
    hero: {
      eyebrow: 'Clínica Veterinaria · Sant Gervasi – Putxet',
      title: 'Cuidamos de tu mascota como si fuera de la familia.',
      subtitle:
        'Atención veterinaria cercana y profesional en Sant Gervasi – Putxet, Barcelona.',
      cta: 'Pedir cita',
      knowUs: 'Conócenos',
      scroll: 'Scroll',
      addressInfo: 'Barcelona',
    },
    highlights: [
      {
        title: 'Atención cercana',
        description: 'Un trato próximo y personalizado para cada mascota.',
        icon: 'HeartHandshake',
      },
      {
        title: 'Profesionales',
        description:
          'Atención veterinaria enfocada al bienestar y la salud de nuestros pacientes.',
        icon: 'Stethoscope',
      },
      {
        title: 'Sant Gervasi – Putxet',
        description: 'Estamos en C/Ballester 61, 08023 Barcelona.',
        icon: 'MapPin',
      },
    ],
    clinic: {
      eyebrow: 'La Clínica',
      title: 'Nuestra clínica',
      lead: 'Un espacio pensado para cuidar de ellos.',
      body: 'En Centre Veterinari Ballester creemos que cada mascota merece un trato individual y cercano. Nuestro enfoque combina rigor profesional con la calidez que solo damos a quienes forman parte de nuestra familia. Ubicados en el corazón de Sant Gervasi – Putxet, trabajamos cada día para que tu mascota reciba la mejor atención en un entorno tranquilo y acogedor.',
      body2:
        'Actualmente estamos preparando nuestro espacio para poder mostrarlo con orgullo. Pronto añadiremos fotografías reales de nuestras instalaciones: recepción, consultas, quirófano, hospitalización y equipamiento.',
      features: [
        'Trato personalizado para cada mascota',
        'Equipamiento veterinario moderno',
        'Ubicación céntrica en Sant Gervasi – Putxet',
      ],
      comingTitle: 'Próximamente: nuestro espacio',
      comingDesc:
        'Las fotografías reales del interior de la clínica se añadirán en esta sección. Estructura preparada para recibir imágenes de recepción, consultas, quirófano, hospitalización, equipamiento y equipo veterinario.',
    },
    services: {
      eyebrow: 'Servicios',
      title: 'Todo lo que tu mascota necesita',
      subtitle: 'Atención veterinaria completa, con un enfoque cercano y profesional.',
      items: [
        {
          name: 'Medicina preventiva',
          description:
            'Revisiones periódicas, vacunación y desparasitación para mantener a tu mascota sana.',
          icon: 'ShieldCheck',
        },
        {
          name: 'Cirugía',
          description:
            'Intervenciones quirúrgicas con equipamiento moderno y protocolos de seguridad rigurosos.',
          icon: 'Scissors',
        },
        {
          name: 'Diagnóstico por imagen',
          description: 'Radiología y ecografía para un diagnóstico preciso y rápido.',
          icon: 'ScanLine',
        },
        {
          name: 'Análisis clínicos',
          description:
            'Pruebas de laboratorio para detectar y seguir de cerca cualquier problema de salud.',
          icon: 'TestTube',
        },
        {
          name: 'Hospitalización',
          description:
            'Cuidados y vigilancia durante la recuperación de tu mascota en un entorno tranquilo.',
          icon: 'HeartPulse',
        },
        {
          name: 'Estética y peluquería',
          description:
            'Servicios de bañado, peluquería y cuidado del pelaje para perros y gatos.',
          icon: 'Sparkles',
        },
        {
          name: 'Dieta y nutrición',
          description:
            'Asesoramiento sobre alimentación adaptado a la edad, raza y necesidades de tu mascota.',
          icon: 'Apple',
        },
        {
          name: 'Consultas generales',
          description:
            'Atención veterinaria para cualquier duda o necesidad de tu mascota.',
          icon: 'PawPrint',
        },
      ],
    },
    cta: {
      title: '¿Necesitas una cita para tu mascota?',
      body: 'Estamos aquí para ayudarte. Contacta con Centre Veterinari Ballester y te atenderemos encantados.',
      callNow: 'Llamar al',
    },
    contact: {
      eyebrow: 'Contacto',
      title: 'Visítanos',
      address: 'Dirección',
      phone: 'Teléfono',
      callNow: 'Llamar ahora',
      hoursLabel: 'Horario provisional',
      morning: 'Mañana',
      afternoon: 'Tarde',
      instagram: 'Instagram',
    },
    instagramSection: {
      title: 'Síguenos en Instagram',
      cta: 'Ver Instagram',
    },
    footer: {
      description:
        'Clínica veterinaria en Sant Gervasi – Putxet, Barcelona. Atención cercana y profesional para tu mascota.',
      navTitle: 'Navegación',
      contactTitle: 'Contacto',
      rights: 'Todos los derechos reservados.',
      location: 'Sant Gervasi – Putxet · Barcelona',
      instagram: 'Instagram',
    },
    notFound: {
      eyebrow: 'Página no encontrada',
      title: '¡Ups! Esta página se ha escapado.',
      subtitle: 'La página que buscas no existe o se ha movido. Volvamos a casa juntos.',
      backHome: 'Volver al inicio',
    },
    interiorPhotos: [
      { label: 'Recepción', src: null },
      { label: 'Consultas', src: null },
      { label: 'Quirófano', src: null },
      { label: 'Hospitalización', src: null },
      { label: 'Equipamiento', src: null },
      { label: 'Equipo veterinario', src: null },
    ],
  },

  en: {
    nav: {
      askAppointment: 'Book appointment',
      links: [
        { label: 'Home', href: '#inicio' },
        { label: 'The clinic', href: '#clinica' },
        { label: 'Services', href: '#servicios' },
        { label: 'Contact', href: '#contacto' },
      ],
    },
    hero: {
      eyebrow: 'Veterinary Clinic · Sant Gervasi – Putxet',
      title: 'We care for your pet as if they were family.',
      subtitle:
        'Friendly, professional veterinary care in Sant Gervasi – Putxet, Barcelona.',
      cta: 'Book appointment',
      knowUs: 'Meet us',
      scroll: 'Scroll',
      addressInfo: 'Barcelona',
    },
    highlights: [
      {
        title: 'Personal care',
        description: 'A close, personalized approach for every pet.',
        icon: 'HeartHandshake',
      },
      {
        title: 'Professionals',
        description:
          'Veterinary care focused on the well-being and health of our patients.',
        icon: 'Stethoscope',
      },
      {
        title: 'Sant Gervasi – Putxet',
        description: 'We are at C/Ballester 61, 08023 Barcelona.',
        icon: 'MapPin',
      },
    ],
    clinic: {
      eyebrow: 'The Clinic',
      title: 'Our clinic',
      lead: 'A space designed to care for them.',
      body: 'At Centre Veterinari Ballester we believe every pet deserves individual, personal care. Our approach combines professional rigor with the warmth we only give to those who are part of our family. Located in the heart of Sant Gervasi – Putxet, we work every day so your pet receives the best care in a calm and welcoming environment.',
      body2:
        'We are currently preparing our space to show it with pride. Soon we will add real photographs of our facilities: reception, consultations, operating room, hospitalization and equipment.',
      features: [
        'Personalized care for every pet',
        'Modern veterinary equipment',
        'Central location in Sant Gervasi – Putxet',
      ],
      comingTitle: 'Coming soon: our space',
      comingDesc:
        'Real interior photos of the clinic will be added in this section. Structure ready to receive images of reception, consultations, operating room, hospitalization, equipment and veterinary team.',
    },
    services: {
      eyebrow: 'Services',
      title: 'Everything your pet needs',
      subtitle: 'Complete veterinary care, with a friendly and professional approach.',
      items: [
        {
          name: 'Preventive medicine',
          description:
            'Regular check-ups, vaccination and deworming to keep your pet healthy.',
          icon: 'ShieldCheck',
        },
        {
          name: 'Surgery',
          description:
            'Surgical procedures with modern equipment and rigorous safety protocols.',
          icon: 'Scissors',
        },
        {
          name: 'Imaging diagnostics',
          description: 'Radiology and ultrasound for accurate and fast diagnosis.',
          icon: 'ScanLine',
        },
        {
          name: 'Clinical analysis',
          description:
            'Laboratory tests to detect and monitor any health problem.',
          icon: 'TestTube',
        },
        {
          name: 'Hospitalization',
          description:
            'Care and monitoring during your pet\'s recovery in a calm environment.',
          icon: 'HeartPulse',
        },
        {
          name: 'Grooming & aesthetics',
          description:
            'Bathing, grooming and coat care services for dogs and cats.',
          icon: 'Sparkles',
        },
        {
          name: 'Diet & nutrition',
          description:
            'Nutritional advice tailored to your pet\'s age, breed and needs.',
          icon: 'Apple',
        },
        {
          name: 'General consultations',
          description:
            'Veterinary care for any question or need of your pet.',
          icon: 'PawPrint',
        },
      ],
    },
    cta: {
      title: 'Do you need an appointment for your pet?',
      body: 'We are here to help. Contact Centre Veterinari Ballester and we will be happy to assist you.',
      callNow: 'Call',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Visit us',
      address: 'Address',
      phone: 'Phone',
      callNow: 'Call now',
      hoursLabel: 'Provisional hours',
      morning: 'Morning',
      afternoon: 'Afternoon',
      instagram: 'Instagram',
    },
    instagramSection: {
      title: 'Follow us on Instagram',
      cta: 'View Instagram',
    },
    footer: {
      description:
        'Veterinary clinic in Sant Gervasi – Putxet, Barcelona. Friendly and professional care for your pet.',
      navTitle: 'Navigation',
      contactTitle: 'Contact',
      rights: 'All rights reserved.',
      location: 'Sant Gervasi – Putxet · Barcelona',
      instagram: 'Instagram',
    },
    notFound: {
      eyebrow: 'Page not found',
      title: 'Oops! This page ran off.',
      subtitle: 'The page you are looking for doesn\'t exist or has moved. Let\'s go back home together.',
      backHome: 'Back to home',
    },
    interiorPhotos: [
      { label: 'Reception', src: null },
      { label: 'Consultations', src: null },
      { label: 'Operating room', src: null },
      { label: 'Hospitalization', src: null },
      { label: 'Equipment', src: null },
      { label: 'Veterinary team', src: null },
    ],
  },
};
