export interface SlideImage {
  src: string;
  alt: string;
  caption: string;
  /** Optional Tailwind object-position / transform classes to frame the subject cleanly */
  frameClass?: string;
}

export interface SlideVideo {
  src: string;
  title: string;
  caption: string;
  durationLabel?: string;
  poster?: string;
  aspectClass?: string;
}

export interface MasterplanPin {
  id: string;
  label: string;
  summary: string;
  targetSlide: number; // 0-indexed slide index
  x: number; // percentage from left (0-100)
  y: number; // percentage from top (0-100)
  accent: string;
}

export type SlideLayout =
  | 'hero'
  | 'asymmetric-wide'
  | 'balanced-split'
  | 'portrait-editorial'
  | 'trio-showcase'
  | 'aerial-kinetic'
  | 'interactive-focus'
  | 'science-mosaic'
  | 'serenity-pair'
  | 'masterplan'
  | 'nature-triptych'
  | 'conclusion';

export interface SlideData {
  id: number;
  numberLabel: string;
  chapter: string;
  title: string;
  subtitle?: string;
  points: string[];
  layout: SlideLayout;
  accent: 'emerald' | 'ochre' | 'teal';
  images: SlideImage[];
  note?: string;
  quote?: string;
}

export const MEDIA = {
  heroCourtyard: {
    src: '/assets/aistudio/IMG_4146_49fd1760.webp',
    alt: 'منظور شامل للحديقة العلمية وحديقة الأطفال بين المباني والمساحات الخضراء',
    caption: 'منظور عام للحديقة وتكامل الفراغات الحركية والخضراء',
    frameClass: 'object-center',
  },
  scienceGarden: {
    src: '/assets/aistudio/IMG_4132_400e32fa.webp',
    alt: 'المنطقة العلمية التفاعلية تضم مجسمات بصرية ومائية ونظاماً شمسياً وجدول ماء مظللاً بالأشجار',
    caption: 'المنطقة العلمية — تجارب الضوء والماء والطاقة وسط الظلال الطبيعية',
    frameClass: 'object-center',
  },
  magnifyingKids: {
    src: '/assets/aistudio/IMG_4148_789da065.jpeg',
    alt: 'أطفال يجرون تجارب استكشافية بالعدسات المكبرة وسط أحواض الزراعة',
    caption: 'التعلم العملي بالملاحظة والتجربة المباشرة مع الطبيعة',
    frameClass: 'object-left-top scale-[1.22] origin-top-left',
  },
  natureBoard: {
    src: '/assets/aistudio/IMG_4149_23bafb9f.jpeg',
    alt: 'مجموعة مدرسية من الأطفال تستكشف لوحة علمية وسط النباتات الخضراء',
    caption: 'مجموعات تعليمية تتفاعل مع اللوحات الاستكشافية في الهواء الطلق',
    frameClass: 'object-top',
  },
  mazePanel: {
    src: '/assets/aistudio/IMG_4151_8d4880d5.jpeg',
    alt: 'طفل يحل لغز المتاهة التفاعلي ضمن لوحة ألعاب ذهنية خارجية',
    caption: 'لوحات التفكير وحل المشكلات لتنمية التركيز والفضول',
    frameClass: 'object-left-top scale-[1.22] origin-top-left',
  },
  balanceBlocks: {
    src: '/assets/aistudio/IMG_4150_020e50d3.jpeg',
    alt: 'أطفال يلعبون على جذوع التوازن والحلقات الملونة ومكعبات البناء على العشب',
    caption: 'ألعاب التوازن والبناء الحركي والذهني وسط المسطح الأخضر',
    frameClass: 'object-left-top scale-[1.22] origin-top-left',
  },
  outdoorLibrary: {
    src: '/assets/aistudio/IMG_4152_08e2ff92.jpeg',
    alt: 'مكتبة خارجية متدرجة من الخشب يقرأ فيها الطلاب تحت ظلال الأشجار',
    caption: 'مدرج القراءة المفتوح الذي يجمع بين الكتب والهواء الطلق',
    frameClass: 'object-left-top scale-[1.24] origin-top-left',
  },
  circularPergola: {
    src: '/assets/aistudio/IMG_4138_a46f3412.webp',
    alt: 'جلسة عائلية دائرية مظللة ببرجولة بيضاء أنيقة بجانب جدول ماء وحديقة',
    caption: 'البرجولة الدائرية المظللة — مساحة مريحة للعائلات والمرافقين',
    frameClass: 'object-center',
  },
  snailPlayground: {
    src: '/assets/aistudio/IMG_4139_a9784d92.webp',
    alt: 'منظور علوي لمنطقة الألعاب الحركية والزحاليق المنحنية والمسارات الملونة',
    caption: 'منطقة الألعاب الحركية بتصميم انسيابي يجمع التسلق والزحاليق',
    frameClass: 'object-center',
  },
  girlBicycle: {
    src: '/assets/aistudio/IMG_4143_ee8d49d4.webp',
    alt: 'طفلة مبتسمة تقود دراجتها بأمان على مسار حجري منحني محاط بالأزهار والأشجار',
    caption: 'مسارات آمنة ومشجرة تتيح الحركة الانسيابية والتنقل الممتع',
    frameClass: 'object-[50%_28%]',
  },
  joyfulTunnel: {
    src: '/assets/aistudio/IMG_4144_d9793d69.webp',
    alt: 'طفلان يضحكان ويلعبان معاً حول نفق لعب ملون على أرضية مطاطية آمنة',
    caption: 'لحظات من البهجة والتفاعل الاجتماعي في قلب منطقة اللعب',
    frameClass: 'object-[50%_28%]',
  },
  facePainting: {
    src: '/assets/aistudio/IMG_4141_139632f9.webp',
    alt: 'ورشة رسم على الوجوه وأنشطة إبداعية للأطفال تحت ظل شجرة كبيرة في الحديقة',
    caption: 'أنشطة فنية وتفاعلية تعزز الإبداع تحت الظلال الطبيعية',
    frameClass: 'object-[50%_30%]',
  },
  drawingCircle: {
    src: '/assets/aistudio/IMG_4140_0da505d2.webp',
    alt: 'لقطة علوية لأطفال يرسمون ويتعلمون مع معلمة حول طاولة خشبية منحنية',
    caption: 'حلقة الإبداع والرسم الجماعي بتصميم عضوي يشجع التعاون',
    frameClass: 'object-center',
  },
  masterplanAerial: {
    src: '/assets/aistudio/IMG_4131_c542ac00.webp',
    alt: 'مخطط علوي شامل للحديقة يوضح المسارات الانسيابية وترابط مناطق اللعب والخضرة',
    caption: 'المخطط العام للمسارات المترابطة والانسيابية بين مختلف الأنشطة',
    frameClass: 'object-center',
  },
} satisfies Record<string, SlideImage>;

export const VIDEOS = {
  /** Wide 16:9 tour of the Children's Scientific Garden with kids playing, science pavilion & shaded seating */
  gardenOverviewTour: {
    src: '/assets/aistudio/video_2026-12-19_23-21-37_9ec884c1.mp4',
    title: 'جولة حية في الحديقة العلمية وحديقة الأطفال',
    caption: 'لقطة بانورامية حية تبرز تكامل الألعاب والمنطقة العلمية والمدرجات المظللة مع صوت الطبيعة وبهجة الأطفال',
    durationLabel: '0:15',
  },
  /** Vertical 9:16 walkthrough: swings -> solar system science zone -> circular reading amphitheater */
  verticalWalkthrough: {
    src: '/assets/aistudio/video1_14fd088a.mp4',
    title: 'رحلة بين مناطق اللعب والعلم والقراءة',
    caption: 'جولة متتابعة من الأراجيح إلى محطة المجموعة الشمسية ومدرج القراءة المفتوح تحت الظلال',
    durationLabel: '0:15',
  },
  /** Full 16:9 narrated Arabic urban design analysis video */
  urbanDesignAnalysis: {
    src: '/assets/aistudio/__________________________1__647d28ee.mp4',
    title: 'التصميم الحضري في الواقع',
    caption: 'شرح صوتي وبصري متكامل لمفاهيم السلامة والمسارات والعزل النباتي والمتنزه الطولي في المشروع',
    durationLabel: '6:21',
  },
} satisfies Record<string, SlideVideo>;

export const MASTERPLAN_PINS: MasterplanPin[] = [
  {
    id: 'nature-north',
    label: 'العناصر الطبيعية والظلال',
    summary: 'مسطحات خضراء ونباتات آمنة تحيط بالأنشطة وتوفر الظلال.',
    targetSlide: 10,
    x: 49,
    y: 16,
    accent: '#1F6F54',
  },
  {
    id: 'mental-zone',
    label: 'الألعاب الذهنية والتفاعلية',
    summary: 'فراغات دائرية مخصصة للتفكير وحل المشكلات والتعلم التفاعلي.',
    targetSlide: 6,
    x: 56,
    y: 28,
    accent: '#1E7F8C',
  },
  {
    id: 'kinetic-zone',
    label: 'منطقة الألعاب الحركية',
    summary: 'المركز الرئيسي للزحاليق، التسلق، والتوازن بأرضيات آمنة.',
    targetSlide: 5,
    x: 50,
    y: 47,
    accent: '#D9941E',
  },
  {
    id: 'science-zone',
    label: 'المنطقة العلمية',
    summary: 'محطات للتجارب المبسطة وملاحظة الظواهر الطبيعية عن قرب.',
    targetSlide: 7,
    x: 55,
    y: 66,
    accent: '#1E7F8C',
  },
  {
    id: 'reading-zone',
    label: 'منطقة القراءة والجلوس',
    summary: 'جلسات مظللة وهادئة للأطفال والعائلات على امتداد المسار.',
    targetSlide: 8,
    x: 48,
    y: 81,
    accent: '#1F6F54',
  },
];

export const PRESENTATION_CREDITS = {
  students: ['نور محمد صالح الترهوني', 'رغد عبدالمطلب أبوغالية'],
  supervisor: 'أ. حسن قدورة',
};

export const SLIDES: SlideData[] = [
  {
    id: 1,
    numberLabel: '01',
    chapter: 'الغلاف',
    title: 'الحديقة العلمية وحديقة الأطفال',
    subtitle: 'مساحة متكاملة تجمع بين اللعب، التعلم، والاستكشاف.',
    points: [],
    layout: 'hero',
    accent: 'emerald',
    images: [MEDIA.heroCourtyard],
  },
  {
    id: 2,
    numberLabel: '02',
    chapter: 'فكرة المشروع',
    title: 'فكرة المشروع',
    subtitle: 'بيئة تعليمية مفتوحة تجعل من الاكتشاف مغامرة يومية مبهجة.',
    points: [
      'دمج الترفيه بالتعلم.',
      'توفير بيئة محفزة للخيال والاكتشاف.',
      'تحويل اللعب إلى تجربة تعليمية ممتعة.',
    ],
    layout: 'asymmetric-wide',
    accent: 'emerald',
    images: [MEDIA.scienceGarden, MEDIA.joyfulTunnel],
  },
  {
    id: 3,
    numberLabel: '03',
    chapter: 'أهمية المشروع',
    title: 'أهمية المشروع',
    subtitle: 'ركيزة تنموية تعزز توازن النمو العقلي والحركي والاجتماعي للطفل.',
    points: [
      'تنمية القدرات العقلية والحركية.',
      'تعزيز التفاعل الاجتماعي.',
      'تشجيع حب المعرفة والاستكشاف.',
    ],
    layout: 'balanced-split',
    accent: 'ochre',
    images: [MEDIA.balanceBlocks, MEDIA.facePainting],
  },
  {
    id: 4,
    numberLabel: '04',
    chapter: 'أهداف المشروع',
    title: 'أهداف المشروع',
    subtitle: 'تصميم يوازن بين الأمان والمرح والإبداع والتجربة العلمية.',
    points: [
      'توفير بيئة آمنة وممتعة.',
      'تنمية الإبداع والابتكار.',
      'تشجيع التعلم من خلال التجربة.',
      'تحقيق التوازن بين اللعب والأنشطة العلمية.',
    ],
    layout: 'portrait-editorial',
    accent: 'emerald',
    images: [MEDIA.drawingCircle, MEDIA.magnifyingKids],
  },
  {
    id: 5,
    numberLabel: '05',
    chapter: 'الفئة المستهدفة',
    title: 'الفئة المستهدفة',
    subtitle: 'فراغات مرنة تحتضن الجميع من الأطفال إلى العائلات والمدارس.',
    points: [
      'الأطفال بمختلف الفئات العمرية.',
      'العائلات والمرافقون.',
      'المجموعات المدرسية والأنشطة التعليمية.',
    ],
    layout: 'trio-showcase',
    accent: 'teal',
    images: [MEDIA.joyfulTunnel, MEDIA.circularPergola, MEDIA.natureBoard],
  },
  {
    id: 6,
    numberLabel: '06',
    chapter: 'المناطق الوظيفية',
    title: 'منطقة الألعاب الحركية',
    subtitle: 'فضاء حيوي آمن يطلق طاقة الأطفال وينمي التوازن والرشاقة.',
    points: [
      'الزحاليق والأراجيح.',
      'ألعاب التسلق والتوازن.',
      'تنمية المهارات الحركية.',
      'تعزيز النشاط البدني والمرح.',
    ],
    layout: 'aerial-kinetic',
    accent: 'ochre',
    images: [MEDIA.snailPlayground, MEDIA.balanceBlocks],
  },
  {
    id: 7,
    numberLabel: '07',
    chapter: 'المناطق الوظيفية',
    title: 'منطقة الألعاب الذهنية والتفاعلية',
    subtitle: 'ألعاب وأنشطة جماعية تشعل الفضول وتنمي مهارات التفكير والتركيز.',
    points: [
      'ألعاب تنمية التفكير والتركيز.',
      'أنشطة حل المشكلات.',
      'تجارب تفاعلية تحفز الفضول.',
      'التعلم من خلال اللعب.',
    ],
    layout: 'interactive-focus',
    accent: 'teal',
    images: [MEDIA.mazePanel, MEDIA.drawingCircle],
  },
  {
    id: 8,
    numberLabel: '08',
    chapter: 'المناطق الوظيفية',
    title: 'المنطقة العلمية',
    subtitle: 'مختبر طبيعي مفتوح لتبسيط العلوم واستكشاف الظواهر الكونية والبيئية.',
    points: [
      'تجارب علمية مبسطة.',
      'اكتشاف الظواهر الطبيعية.',
      'التعرف على العلوم بطريقة ممتعة.',
      'تنمية مهارات الملاحظة والتجربة.',
    ],
    layout: 'science-mosaic',
    accent: 'teal',
    images: [MEDIA.scienceGarden, MEDIA.magnifyingKids, MEDIA.natureBoard],
  },
  {
    id: 9,
    numberLabel: '09',
    chapter: 'المناطق الوظيفية',
    title: 'منطقة القراءة والجلوس',
    subtitle: 'واحة مظللة وهادئة تمنح الأطفال والعائلات فرصة للتأمل والقراءة وسط الطبيعة.',
    points: [
      'توفير بيئة هادئة للقراءة.',
      'جلسات مريحة للأطفال والعائلات.',
      'تعزيز التعلم والاسترخاء.',
      'تحقيق التواصل مع الطبيعة.',
    ],
    layout: 'serenity-pair',
    accent: 'emerald',
    images: [MEDIA.circularPergola, MEDIA.outdoorLibrary],
  },
  {
    id: 10,
    numberLabel: '10',
    chapter: 'المخطط والمسارات',
    title: 'المسارات والحركة',
    subtitle: 'شبكة انسيابية تربط مناطق الأنشطة وتوجه الزوار بسلاسة وأمان داخل الحديقة.',
    points: [
      'مسارات مترابطة بين الأنشطة.',
      'سهولة الحركة والتنقل.',
      'توجيه الزوار داخل الحديقة.',
      'تحقيق الانسيابية في التصميم.',
    ],
    layout: 'masterplan',
    accent: 'ochre',
    images: [MEDIA.masterplanAerial, MEDIA.girlBicycle],
    note: 'انقر على النقاط الموضحة فوق المخطط للانتقال مباشرة إلى كل منطقة.',
  },
  {
    id: 11,
    numberLabel: '11',
    chapter: 'البيئة والاستدامة',
    title: 'العناصر الطبيعية والبيئية',
    subtitle: 'توظيف النباتات الآمنة والظلال الطبيعية لبناء بيئة صحية ومستدامة.',
    points: [
      'توفير الظلال الطبيعية.',
      'استخدام نباتات مناسبة وآمنة.',
      'دمج المساحات الخضراء مع الألعاب.',
      'تحقيق بيئة صحية ومستدامة.',
    ],
    layout: 'nature-triptych',
    accent: 'emerald',
    images: [MEDIA.facePainting, MEDIA.scienceGarden, MEDIA.girlBicycle],
  },
  {
    id: 12,
    numberLabel: '12',
    chapter: 'الخاتمة',
    title: 'الخاتمة',
    quote:
      'الحديقة العلمية للأطفال هي بيئة متكاملة تجمع بين اللعب والمعرفة، وتمنح الطفل فرصة للتعلم والاكتشاف والإبداع من خلال تجربة ممتعة في أحضان الطبيعة.',
    points: [
      'تصميم يحفز الخيال والفضول.',
      'دمج الحركة بالطبيعة.',
      'تنوع الفراغات والأنشطة.',
      'توفير بيئة تفاعلية وممتعة.',
    ],
    layout: 'conclusion',
    accent: 'emerald',
    images: [MEDIA.heroCourtyard, MEDIA.scienceGarden, MEDIA.circularPergola, MEDIA.snailPlayground],
  },
];

export const HEADER_CHAPTER_LINKS = [
  { label: 'المشروع', slideIndex: 1 },
  { label: 'المناطق', slideIndex: 5 },
  { label: 'المسارات', slideIndex: 9 },
  { label: 'الخاتمة', slideIndex: 11 },
];
