// All of the site's content lives here, in both languages.
// Everything is stated from the repositories themselves: nothing is invented.

export const profile = {
  name: { en: 'Mohamed Ayman Awara', ar: 'محمد أيمن عوارة' },
  first: { en: 'Mohamed', ar: 'محمد' },
  role: { en: 'Full-stack engineer', ar: 'مهندس فول ستاك' },
  stackLine: { en: 'React · Node · MongoDB', ar: 'React · Node · MongoDB' },
  email: 'mohamed3wara@gmail.com',
  github: 'https://github.com/Mohamed-A-Awara',
  linkedin: 'https://www.linkedin.com/in/mohamed-ayman-awara-20ba69219',
  avatar: 'avatar.jpg',
  location: { en: 'Sohag, Egypt', ar: 'سوهاج، مصر' },
  languages: { en: 'Arabic & English', ar: 'عربي وإنجليزي' },
};

export const ui = {
  en: {
    nav: { about: 'About', work: 'Work', experience: 'Experience', skills: 'Skills', contact: 'Contact' },
    menu: 'Menu',
    themeLabel: 'Theme',
    langLabel: 'العربية',
    heroLead:
      'I build web systems end to end: React and TypeScript in front, Node and MongoDB behind, and Arabic interfaces that are designed right to left, not translated at the end.',
    ctaWork: 'See the work',
    ctaGithub: 'GitHub',
    facts: ['Full-stack, MERN', 'Team lead at Galaxy', 'Arabic & English'],
    scrollCue: 'Scroll',
    aboutTitle: 'About',
    aboutLede: 'The short version of the CV.',
    aboutP1:
      'I am a full-stack developer working in the MERN stack — React, Node, Express and MongoDB, in JavaScript and TypeScript. I lead a four-person engineering team at Galaxy for Development, where the systems we build run across 25+ schools and more than 400 users.',
    aboutP2:
      'Most of my work sits in the parts that have to be right: permissions the API actually enforces, money that adds up, an append-only ledger instead of an editable number, an Arabic layout that was designed rather than mirrored at the end. I have also taught web development to more than 500 students.',
    factsTitle: 'At a glance',
    factRole: 'Role',
    factRoleValue: 'Full-Stack Developer & Team Lead',
    factWhere: 'Based in',
    factLangs: 'Languages',
    factStack: 'Main stack',
    factStackValue: 'MERN · TypeScript',
    workTitle: 'Selected work',
    workLede:
      'Twelve systems in the main list, then the practice that came before them. Each card links to the code, and to a running demo where one is live.',
    filters: { all: 'All', fullstack: 'Full stack', frontend: 'Frontend', backend: 'Backend', practice: 'Practice' },
    kinds: { fullstack: 'Full stack', frontend: 'Frontend', backend: 'Backend', practice: 'Practice' },
    linkDemo: 'Live demo',
    linkCode: 'Code',
    linkApi: 'API repo',
    privateNote: 'Internal system · code not public',
    practiceTitle: 'Practice & exercises',
    practiceLede:
      'The repositories behind the main list: course exercises, first layouts and rebuilds, kept public as they were written.',
    practiceCount: 'repositories',
    experienceTitle: 'Experience',
    experienceLede: 'Where the work has been done.',
    skillsTitle: 'Skills',
    skillsLede: 'What I reach for, by layer.',
    contactTitle: 'Get in touch',
    contactLede: 'Email is the fastest way. Arabic or English, either is fine.',
    contactLinks: { github: 'GitHub', linkedin: 'LinkedIn', email: 'Email' },
    footerNote: 'Built with React and Framer Motion. No build step, no template.',
    educationTitle: 'Education',
    backToTop: 'Back to top',
  },
  ar: {
    nav: { about: 'نبذة', work: 'الأعمال', experience: 'الخبرة', skills: 'المهارات', contact: 'تواصل' },
    menu: 'القائمة',
    themeLabel: 'الوضع',
    langLabel: 'English',
    heroLead:
      'أبني أنظمة ويب كاملة: React وTypeScript في الواجهة، وNode وMongoDB في الخلف، وواجهات عربية متصممة من اليمين للشمال مش مترجمة في الآخر.',
    ctaWork: 'شوف الأعمال',
    ctaGithub: 'جيت هاب',
    facts: ['فول ستاك · MERN', 'قائد فريق في جالاكسي', 'عربي وإنجليزي'],
    scrollCue: 'انزل',
    aboutTitle: 'نبذة',
    aboutLede: 'السي في في صورة قصيرة.',
    aboutP1:
      'أنا مطور فول ستاك بشتغل على MERN — React وNode وExpress وMongoDB، بجافاسكريبت وTypeScript. بقود فريق هندسة من أربعة مهندسين في جالاكسي للتنمية، والأنظمة اللي بنبنيها شغالة في أكتر من ٢٥ مدرسة وأكتر من ٤٠٠ مستخدم.',
    aboutP2:
      'معظم شغلي في الأجزاء اللي لازم تكون مضبوطة: صلاحيات الـAPI بتتحقق فعلاً، وحسابات مظبوطة، ودفتر حركة مايتعدلش بدل رقم قابل للتغيير، وواجهة عربية متصممة من الأول مش معكوسة في الآخر. وكمان درّست تطوير الويب لأكتر من ٥٠٠ طالب.',
    factsTitle: 'على السريع',
    factRole: 'الدور',
    factRoleValue: 'مطور فول ستاك وقائد فريق',
    factWhere: 'المكان',
    factLangs: 'اللغات',
    factStack: 'التقنيات',
    factStackValue: 'MERN · TypeScript',
    workTitle: 'أعمال مختارة',
    workLede:
      'اتناشر نظام في القائمة الأساسية، وبعدهم التمارين اللي جت قبلهم. كل كارت فيه لينك الكود، ولينك تجربة حية لو فيه نسخة شغالة.',
    filters: { all: 'الكل', fullstack: 'فول ستاك', frontend: 'واجهة', backend: 'باك إند', practice: 'تمارين' },
    kinds: { fullstack: 'فول ستاك', frontend: 'واجهة', backend: 'باك إند', practice: 'تمارين' },
    linkDemo: 'تجربة حية',
    linkCode: 'الكود',
    linkApi: 'مستودع الـAPI',
    privateNote: 'نظام داخلي · الكود مش متاح',
    practiceTitle: 'تمارين وشغل قديم',
    practiceLede: 'المستودعات اللي ورا القائمة الأساسية: تمارين كورسات وأول تخطيطات وإعادة بناء، سايبها زي ما اتكتبت.',
    practiceCount: 'مستودع',
    experienceTitle: 'الخبرة',
    experienceLede: 'أين تم الشغل.',
    skillsTitle: 'المهارات',
    skillsLede: 'اللي برجع له في كل طبقة.',
    contactTitle: 'تواصل',
    contactLede: 'الإيميل أسرع طريقة. عربي أو إنجليزي، الاتنين تمام.',
    contactLinks: { github: 'جيت هاب', linkedin: 'لينكد إن', email: 'الإيميل' },
    footerNote: 'مبني بـReact وFramer Motion. من غير خطوة بناء ومن غير قالب جاهز.',
    educationTitle: 'التعليم',
    backToTop: 'لأعلى الصفحة',
  },
};

export const marquee = [
  'React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Next.js', 'Tailwind',
  'JWT', 'Socket.IO', 'Zod', 'Vitest', 'Docker', 'GitHub Actions', 'Vite',
];

export const projects = [
  {
    id: 'sms',
    kind: 'fullstack',
    year: '2026',
    private: true,
    name: { en: 'School management system', ar: 'نظام إدارة مدرسة' },
    tagline: {
      en: "A student's whole journey in one system, with a three-track Virtual Lab inside it.",
      ar: 'رحلة الطالب كاملة في نظام واحد، وجواه معمل افتراضي بتلات مسارات.',
    },
    desc: {
      en: 'A prototype that covers the school end to end: application and entrance exams, student affairs, class and capstone placement, staff affairs, quality affairs, and training and follow-up for parents and students, in Arabic and English. Inside it sits a Virtual Lab with three tracks: Python, electronics and telecom on a breadboard, and a Packet Tracer style network simulator with an IOS-style CLI, DHCP and a simulation mode.',
      ar: 'نموذج أولي بيغطي المدرسة من أولها لآخرها: التقديم وامتحانات القبول، وشؤون الطلاب، وتوزيع الفصول والكابستون، وشؤون العاملين، وشؤون الجودة، والتدريب والمتابعة لأولياء الأمور والطلاب، بعربي وإنجليزي. وجواه معمل افتراضي بتلات مسارات: بايثون، وإلكترونيات واتصالات على بورد، ومحاكي شبكات على طريقة Packet Tracer فيه CLI بشكل IOS وDHCP ووضع محاكاة.',
    },
    highlights: {
      en: ['Bilingual RTL', 'Three-track Virtual Lab', 'Internal prototype'],
      ar: ['عربي وإنجليزي RTL', 'معمل افتراضي بتلات مسارات', 'نموذج داخلي'],
    },
    features: {
      en: [
        'Application and entrance exams through to student affairs and class placement.',
        'Staff affairs, quality affairs, and training and follow-up for parents and students.',
        'Virtual Lab: Python, electronics and telecom, and a network simulator with an IOS-style CLI, DHCP and a simulation mode.',
        'Arabic and English with a real right-to-left layout.',
      ],
      ar: [
        'التقديم وامتحانات القبول لحد شؤون الطلاب وتوزيع الفصول.',
        'شؤون العاملين والجودة والتدريب والمتابعة لأولياء الأمور والطلاب.',
        'معمل افتراضي: بايثون، وإلكترونيات واتصالات، ومحاكي شبكات بـCLI على شكل IOS وDHCP ووضع محاكاة.',
        'عربي وإنجليزي بتخطيط RTL حقيقي.',
      ],
    },
    stack: [],
    links: [],
  },
  {
    id: 'capstone',
    kind: 'fullstack',
    year: '2026',
    private: true,
    name: { en: 'Capstone system', ar: 'نظام الكابستون' },
    tagline: {
      en: "A capstone programme from proposal to delivery, wired into the company's follow-up system.",
      ar: 'برنامج كابستون من المقترح للتسليم، متوصل بنظام المتابعة في الشركة.',
    },
    desc: {
      en: 'An API and a dashboard for running capstone work: roles, projects and proposals, support requests and journal entries, with a push integration into the Follow Up system for people, trainings, tasks and attendance. Deliveries leave through an outbox, and an admin page lists every failed delivery with its reason.',
      ar: 'API ولوحة تحكم لإدارة شغل الكابستون: أدوار ومشاريع ومقترحات، وطلبات دعم ودفاتر يوميات، مع تكامل دفع بيانات لنظام المتابعة يشمل الأشخاص والتدريبات والمهام والحضور. التسليمات بتخرج من outbox، وصفحة أدمن بتعرض كل تسليم فشل وسببه.',
    },
    highlights: {
      en: ['API + dashboard', 'Delivery outbox', 'Internal system'],
      ar: ['API ولوحة تحكم', 'outbox للتسليم', 'نظام داخلي'],
    },
    features: {
      en: [
        'Roles, projects and proposals, with support requests and journal entries.',
        'Pushes people, trainings, tasks and attendance into the follow-up system.',
        'A delivery outbox, and an admin page that shows failed deliveries and their reasons.',
      ],
      ar: [
        'أدوار ومشاريع ومقترحات، مع طلبات دعم ودفاتر يوميات.',
        'بيدفع الأشخاص والتدريبات والمهام والحضور لنظام المتابعة.',
        'outbox للتسليم، وصفحة أدمن بتعرض التسليمات الفاشلة وأسبابها.',
      ],
    },
    stack: [],
    links: [],
  },
  {
    id: 'lms',
    kind: 'fullstack',
    year: '2026',
    name: { en: 'Northlight', ar: 'نورثلايت' },
    tagline: {
      en: 'A learning platform with courses, quizzes, assignments and offline payments.',
      ar: 'منصة تعليمية بكورسات واختبارات وواجبات ودفع بدون فيزا.',
    },
    desc: {
      en: 'Two repositories: a React and TypeScript front end, and an Express and MongoDB API behind it. Students enrol, work through lessons, sit timed quizzes and upload assignments; instructors write the courses, mark the work and get paid through a reference-code flow that works in Egypt.',
      ar: 'مستودعين: واجهة بـReact وTypeScript، وAPI بـExpress وMongoDB وراها. الطالب يشترك ويخلص الدروس ويحل اختبارات مؤقتة ويرفع واجبات، والمدرس يكتب الكورسات ويصحح ويستلم فلوسه بكود مرجعي بيشتغل في مصر.',
    },
    highlights: {
      en: ['123 API tests in CI', '3 roles', 'Arabic + English RTL'],
      ar: ['١٢٣ اختبار في الـCI', '٣ أدوار', 'عربي وإنجليزي RTL'],
    },
    features: {
      en: [
        'Timed quizzes graded on the server; correct answers never leave it before submission.',
        'Assignments with file upload, grading and feedback.',
        'Offline purchase: the student gets a reference code, an admin confirms it, the course unlocks.',
        'Live notifications over Socket.IO, automatic email, and PDF certificates with a public verification code.',
      ],
      ar: [
        'اختبارات مؤقتة بتتصحح على السيرفر، والإجابات الصحيحة مابتخرجش منه قبل التسليم.',
        'واجبات برفع ملفات وتصحيح وتعليقات.',
        'شراء بدون أونلاين: الطالب بياخد كود مرجعي، الأدمن يأكده، والكورس يتفتح.',
        'إشعارات لحظية بـSocket.IO، وإيميلات تلقائية، وشهادات PDF بكود تحقق عام.',
      ],
    },
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Node', 'Express', 'MongoDB', 'JWT', 'Socket.IO', 'Vitest'],
    links: [
      { label: 'demo', url: 'https://mohamed-a-awara.github.io/lms-web/' },
      { label: 'code', url: 'https://github.com/Mohamed-A-Awara/lms-web' },
      { label: 'api', url: 'https://github.com/Mohamed-A-Awara/lms-api' },
    ],
  },
  {
    id: 'inventory',
    kind: 'fullstack',
    year: '2026',
    name: { en: 'Makhzan', ar: 'مخزن' },
    tagline: {
      en: 'Stock, warehouses and the people side of a store, in one system.',
      ar: 'المخزون والمخازن وجانب الأفراد في نظام واحد.',
    },
    desc: {
      en: 'Products, warehouses and an append-only movement ledger, plus purchase orders, transfers, stock counts, custody, expenses and HR. Six roles and ten named permissions, enforced in the API rather than hidden in the interface.',
      ar: 'منتجات ومخازن ودفتر حركة مايتعدلش، مع أوامر شراء وتحويلات وجرد وعهد ومصروفات وموارد بشرية. ستة أدوار وعشر صلاحيات مسمّاة، الـAPI بيتحقق منها مش الواجهة بس.',
    },
    highlights: {
      en: ['6 roles, 10 abilities', 'Append-only ledger', 'Arabic + English RTL'],
      ar: ['٦ أدوار و١٠ صلاحيات', 'دفتر حركة مايتعدلش', 'عربي وإنجليزي RTL'],
    },
    features: {
      en: [
        'Append-only ledger: there is no route to edit or delete a movement.',
        'Purchase orders move draft → ordered → received, and receiving is what puts stock in.',
        'Closing a stock count writes one adjustment per difference, so the ledger explains every change.',
        'Attendance, leave, custody and expenses, with profit and margin reports on top.',
      ],
      ar: [
        'دفتر حركة مايتعدلش: مفيش أي route لتعديل أو حذف حركة.',
        'أوامر الشراء من مسودة لطلب لاستلام، والاستلام هو اللي بيدخل المخزون.',
        'إغلاق الجرد بيكتب تسوية لكل فرق، فالدفتر يفسّر كل تغيير.',
        'حضور وإجازات وعهد ومصروفات، وفوقهم تقارير أرباح وهامش.',
      ],
    },
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Node', 'Express', 'MongoDB', 'Mongoose', 'Zod', 'JWT'],
    links: [
      { label: 'demo', url: 'https://mohamed-a-awara.github.io/inventory-web/' },
      { label: 'code', url: 'https://github.com/Mohamed-A-Awara/inventory-web' },
      { label: 'api', url: 'https://github.com/Mohamed-A-Awara/inventory-api' },
    ],
  },
  {
    id: 'blog',
    kind: 'fullstack',
    year: '2024',
    name: { en: 'Blog platform', ar: 'منصة مدونة' },
    tagline: {
      en: 'Accounts, posts and image uploads, with a typed React client.',
      ar: 'حسابات ومقالات ورفع صور، مع واجهة React.',
    },
    desc: {
      en: 'React with Redux Toolkit and MUI on the front, and an Express and MongoDB API with JWT auth, Joi validation and a layered structure behind it. Writers create, edit and delete their posts and manage their profile and password.',
      ar: 'React مع Redux Toolkit وMUI في الواجهة، وAPI بـExpress وMongoDB مع JWT وJoi وتقسيم طبقات. الكاتب ينشئ ويعدل ويحذف مقالاته ويدير ملفه وكلمة السر.',
    },
    highlights: {
      en: ['JWT auth', 'Redux Toolkit', 'Image uploads'],
      ar: ['مصادقة JWT', 'Redux Toolkit', 'رفع صور'],
    },
    features: {
      en: [
        'Sign-up and sign-in with JWT, and a password change screen.',
        'Create, update and delete posts, with a "my posts" view.',
        'Image upload on the server, request validation on every endpoint.',
      ],
      ar: [
        'تسجيل ودخول بـJWT، وشاشة تغيير كلمة السر.',
        'إنشاء وتعديل وحذف المقالات، وشاشة "مقالاتي".',
        'رفع صور على السيرفر، وتحقق من كل طلب.',
      ],
    },
    stack: ['React', 'Redux Toolkit', 'MUI', 'Express', 'MongoDB', 'JWT', 'Joi', 'Multer'],
    links: [
      { label: 'demo', url: 'https://blog-application-pink.vercel.app' },
      { label: 'code', url: 'https://github.com/Mohamed-A-Awara/Blog-Application' },
      { label: 'api', url: 'https://github.com/Mohamed-A-Awara/Blog-Application-Api' },
    ],
  },
  {
    id: 'museum',
    kind: 'frontend',
    year: '2024',
    name: { en: 'Sohag National Museum', ar: 'متحف سوهاج القومي' },
    tagline: {
      en: 'A bilingual museum site, hall by hall.',
      ar: 'موقع ثنائي اللغة للمتحف، قاعة قاعة.',
    },
    desc: {
      en: 'React with a hand-written translation layer: every string in Arabic and English, switched at runtime with the direction following it. Six hall pages plus the home page, styled by hand with no UI library.',
      ar: 'React مع طبقة ترجمة مكتوبة بالإيد: كل نص بالعربي والإنجليزي، بيتغير وقت التشغيل والاتجاه معاه. ست صفحات قاعات زيادة على الرئيسية، بتنسيق مكتوب من الصفر من غير مكتبة واجهات.',
    },
    highlights: {
      en: ['6 halls', '2 languages', 'No UI library'],
      ar: ['٦ قاعات', 'لغتين', 'بدون مكتبة واجهات'],
    },
    features: {
      en: [
        'Six halls and a home page, each with its own content.',
        'Arabic and English dictionaries, direction switched with the language.',
        'Scroll-to-top between pages, custom CSS throughout.',
      ],
      ar: [
        'ست قاعات وصفحة رئيسية، كل واحدة بمحتواها.',
        'قواميس عربي وإنجليزي، والاتجاه بيتقلب مع اللغة.',
        'رجوع لأعلى الصفحة بين الصفحات، وتنسيق مكتوب بالكامل.',
      ],
    },
    stack: ['React', 'React Router', 'i18next', 'Swiper', 'CSS'],
    links: [
      { label: 'code', url: 'https://github.com/Mohamed-A-Awara/sohag_national_museum' },
      { label: 'api', url: 'https://github.com/Mohamed-A-Awara/Sohag-National-Museum-Api' },
    ],
  },
  {
    id: 'taqat',
    kind: 'frontend',
    year: '2025',
    name: { en: 'Taqat', ar: 'طاقات' },
    tagline: {
      en: 'A workspace for objectives, sub-branches, tasks and deadlines.',
      ar: 'مساحة عمل للأهداف والفروع والمهام والمواعيد.',
    },
    desc: {
      en: 'React and Vite front end for a task tree: main objectives, sub-main branches, the tasks under them and their deadlines, behind a login with protected routes. The API is a separate Express and MongoDB repository.',
      ar: 'واجهة React وVite لشجرة مهام: أهداف رئيسية وفروع فرعية ومهام ومواعيد، ورا تسجيل دخول بمسارات محمية. الـAPI مستودع منفصل بـExpress وMongoDB.',
    },
    highlights: {
      en: ['4-level task tree', 'Protected routes', 'Vite + Tailwind'],
      ar: ['شجرة مهام بـ٤ مستويات', 'مسارات محمية', 'Vite وTailwind'],
    },
    features: {
      en: [
        'Four levels: main → sub-main → tasks → deadlines.',
        'Login with protected routes on the client.',
        'Tailwind layout, Framer Motion transitions, toast and dialog feedback.',
      ],
      ar: [
        'أربع مستويات: رئيسي ← فرعي ← مهام ← مواعيد.',
        'تسجيل دخول بمسارات محمية في الواجهة.',
        'تخطيط Tailwind وانتقالات Framer Motion وتنبيهات ونوافذ تأكيد.',
      ],
    },
    stack: ['React', 'Vite', 'Tailwind', 'Framer Motion', 'React Router', 'Express', 'MongoDB'],
    links: [
      { label: 'demo', url: 'https://taqat-website-3wara.vercel.app' },
      { label: 'code', url: 'https://github.com/Mohamed-A-Awara/Taqat-website' },
      { label: 'api', url: 'https://github.com/Mohamed-A-Awara/taqat-api-3wara' },
    ],
  },
  {
    id: 'laptops',
    kind: 'frontend',
    year: '2024',
    name: { en: 'Laptop store', ar: 'متجر لابتوبات' },
    tagline: {
      en: 'A storefront: browse, compare, add to cart.',
      ar: 'واجهة متجر: تصفح وقارن وضيف للسلة.',
    },
    desc: {
      en: 'A React single-page store over a local catalogue of laptops and accessories, with product pages, a cart, a favourites list and toast feedback on every action.',
      ar: 'متجر React من صفحة واحدة على كتالوج محلي للابتوبات والإكسسوارات، بصفحات منتجات وسلة ومفضلة وتنبيهات على كل إجراء.',
    },
    highlights: {
      en: ['Cart + favourites', 'Catalogue', 'Toast feedback'],
      ar: ['سلة ومفضلة', 'كتالوج', 'تنبيهات'],
    },
    features: {
      en: [
        'Catalogue with spec tables and image galleries.',
        'Cart with totals, and a favourites page.',
        'Login and register screens, responsive layout.',
      ],
      ar: [
        'كتالوج بجداول مواصفات ومعارض صور.',
        'سلة بإجمالي، وصفحة مفضلة.',
        'شاشات دخول وتسجيل، وتخطيط متجاوب.',
      ],
    },
    stack: ['React', 'React Router', 'MUI', 'Swiper', 'CSS'],
    links: [
      { label: 'demo', url: 'https://ecommerce-laptop.vercel.app' },
      { label: 'code', url: 'https://github.com/Mohamed-A-Awara/ecommerce-laptop' },
    ],
  },
  {
    id: 'fcai',
    kind: 'frontend',
    year: '2023',
    name: { en: 'FCAI Genius', ar: 'FCAI Genius' },
    tagline: {
      en: 'A committee site with an audio exercise and a sign-up flow.',
      ar: 'موقع لجنة طلابية بتمرين صوتي وتسجيل.',
    },
    desc: {
      en: 'React app for the faculty students committee: a landing page, an audio-driven counting exercise built on Redux state, and a registration flow.',
      ar: 'تطبيق React للجنة الطلاب بالكلية: صفحة رئيسية، وتمرين عدّ بالصوت مبني على حالة Redux، وتسجيل.',
    },
    highlights: {
      en: ['Audio exercise', 'Redux state', 'Registration'],
      ar: ['تمرين صوتي', 'حالة Redux', 'تسجيل'],
    },
    features: {
      en: [
        'Landing page with the committee branding and sections.',
        'Audio counting exercise with Redux-managed state.',
        'Registration screen with validation.',
      ],
      ar: [
        'صفحة رئيسية بهوية اللجنة وأقسامها.',
        'تمرين عدّ بالصوت وحالته في Redux.',
        'شاشة تسجيل بتحقق من المدخلات.',
      ],
    },
    stack: ['React', 'Redux Toolkit', 'MUI', 'React Router'],
    links: [
      { label: 'demo', url: 'https://fcai-genius.vercel.app' },
      { label: 'code', url: 'https://github.com/Mohamed-A-Awara/FCAI-Genius' },
    ],
  },
  {
    id: 'order-api',
    kind: 'backend',
    year: '2025',
    name: { en: 'Orders API', ar: 'API للطلبات' },
    tagline: {
      en: 'Products, categories and orders, with mail on every order.',
      ar: 'منتجات وأقسام وطلبات، وإيميل مع كل طلب.',
    },
    desc: {
      en: 'Express and MongoDB API for a small shop: users, categories, products and orders, with JWT auth, Joi validation, image upload for products and an email that goes out when an order is placed.',
      ar: 'API بـExpress وMongoDB لمتجر صغير: مستخدمين وأقسام ومنتجات وطلبات، مع JWT وJoi ورفع صور للمنتجات وإيميل بيتبعت مع كل طلب.',
    },
    highlights: {
      en: ['Order email', 'JWT + Joi', 'GitHub Actions'],
      ar: ['إيميل للطلب', 'JWT وJoi', 'GitHub Actions'],
    },
    features: {
      en: [
        'Products, categories and orders with relations between them.',
        'JWT auth middleware and Joi validation on the payloads.',
        'Order email through Nodemailer, product images through Multer.',
      ],
      ar: [
        'منتجات وأقسام وطلبات بعلاقات بينها.',
        'ميدلوير JWT وتحقق Joi على البيانات.',
        'إيميل الطلب بـNodemailer وصور المنتجات بـMulter.',
      ],
    },
    stack: ['Node', 'Express', 'MongoDB', 'JWT', 'Joi', 'Nodemailer', 'GitHub Actions'],
    links: [{ label: 'code', url: 'https://github.com/Mohamed-A-Awara/Order-Api-SEF' }],
  },
  {
    id: 'products-api',
    kind: 'backend',
    year: '2025',
    name: { en: 'Products store API', ar: 'API لمتجر' },
    tagline: {
      en: 'Content and commerce in one API.',
      ar: 'محتوى وتجارة في API واحد.',
    },
    desc: {
      en: 'Express API that carries a whole store: the home sections, about, services and static pages, then categories, products and orders, with slugs, image upload, validation and mail on order.',
      ar: 'API بـExpress بيحمّل متجر كامل: أقسام الرئيسية ومن نحن والخدمات والصفحات الثابتة، وبعدها الأقسام والمنتجات والطلبات، مع slugs ورفع صور وتحقق وإيميل على الطلب.',
    },
    highlights: {
      en: ['Content + catalogue', 'Slugs', 'Mail on order'],
      ar: ['محتوى وكتالوج', 'Slugs', 'إيميل للطلب'],
    },
    features: {
      en: [
        'Content endpoints: home, about, services, static pages.',
        'Catalogue and order endpoints with slug generation.',
        'Mail and validation middleware on the write routes.',
      ],
      ar: [
        'نقاط محتوى: الرئيسية ومن نحن والخدمات والصفحات الثابتة.',
        'نقاط الكتالوج والطلبات مع توليد slugs.',
        'ميدلوير إيميل وتحقق على مسارات الكتابة.',
      ],
    },
    stack: ['Node', 'Express', 'MongoDB', 'JWT', 'Joi', 'Nodemailer'],
    links: [{ label: 'code', url: 'https://github.com/Mohamed-A-Awara/Products-Store-API' }],
  },
  {
    id: 'mobile-api',
    kind: 'backend',
    year: '2024',
    name: { en: 'Mobile store API', ar: 'API لمتجر موبايلات' },
    tagline: {
      en: 'A store API with token auth and image uploads.',
      ar: 'API لمتجر بمصادقة توكن ورفع صور.',
    },
    desc: {
      en: 'Express and MongoDB API for a phone shop: accounts, users and store items with image uploads, JWT tokens in a service layer, and validation on every request.',
      ar: 'API بـExpress وMongoDB لمحل موبايلات: حسابات ومستخدمين وقطع بصور، وتوكنات JWT في طبقة خدمات، وتحقق على كل طلب.',
    },
    highlights: {
      en: ['Token auth', 'Image uploads', 'Validation'],
      ar: ['مصادقة توكن', 'رفع صور', 'تحقق'],
    },
    features: {
      en: [
        'Auth service and middleware around JWT.',
        'Store items with uploaded images.',
        'Request validation and centralised async error handling.',
      ],
      ar: [
        'خدمة مصادقة وميدلوير حول JWT.',
        'قطع المتجر بصور مرفوعة.',
        'تحقق من الطلبات ومعالجة أخطاء موحدة.',
      ],
    },
    stack: ['Node', 'Express', 'MongoDB', 'JWT', 'Joi', 'Multer'],
    links: [{ label: 'code', url: 'https://github.com/Mohamed-A-Awara/MobileStore-Api' }],
  },
];

// The practice: earlier repositories, kept as they were written.
export const practice = [
  {
    id: 'apex-arena',
    name: 'Apex Arena',
    year: '2026',
    note: { en: 'Sports hub landing page.', ar: 'صفحة رئيسية لموقع رياضات.' },
    stack: ['HTML', 'CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/sports-app',
  },
  {
    id: 'digitalpro',
    name: 'DigitalPro',
    year: '2026',
    note: { en: 'Digital marketing landing page in Tailwind.', ar: 'صفحة تسويق رقمي بـTailwind.' },
    stack: ['HTML', 'Tailwind'],
    repo: 'https://github.com/Mohamed-A-Awara/tailwind-project',
  },
  {
    id: 'react-portfolio',
    name: 'React portfolio',
    year: '2025',
    note: { en: 'A portfolio template, rebuilt in React.', ar: 'قالب بورتفوليو معاد بناؤه بـReact.' },
    stack: ['React', 'CSS'],
    demo: 'https://react-application-3wara.vercel.app',
    repo: 'https://github.com/Mohamed-A-Awara/react-application',
  },
  {
    id: 'maltimart',
    name: 'Maltimart store',
    year: '2025',
    note: { en: 'React store with Redux Toolkit, built from a course.', ar: 'متجر React بـRedux Toolkit من كورس.' },
    stack: ['React', 'Redux Toolkit', 'Bootstrap'],
    repo: 'https://github.com/Mohamed-A-Awara/Shopping-ECommerce',
  },
  {
    id: 'project-one',
    name: 'Project One',
    year: '2024',
    note: { en: 'Professional design exercise, welcome page.', ar: 'تمرين تصميم احترافي، صفحة ترحيب.' },
    stack: ['HTML', 'CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/ProjedctOne-SEF',
  },
  {
    id: 'task-html-css',
    name: 'Flag in CSS',
    year: '2024',
    note: { en: 'Drawing the Egyptian flag with CSS.', ar: 'رسم علم مصر بالـCSS.' },
    stack: ['CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/TaskHtmlCss',
  },
  {
    id: 'wood-design',
    name: 'Wood Design',
    year: '2024',
    note: { en: 'Landing page for a wood design studio.', ar: 'صفحة هبوط لاستوديو تصميم خشب.' },
    stack: ['JavaScript', 'CSS'],
    demo: 'https://wood-design-page-3wara.vercel.app',
    repo: 'https://github.com/Mohamed-A-Awara/Wood-Design-Page',
  },
  {
    id: 'beauty-clinic',
    name: 'Beauty Clinic',
    year: '2024',
    note: { en: 'Clinic sign-up page.', ar: 'صفحة تسجيل لعيادة.' },
    stack: ['JavaScript', 'CSS'],
    demo: 'https://beauty-clinic-two.vercel.app',
    repo: 'https://github.com/Mohamed-A-Awara/Registeration-Design',
  },
  {
    id: 'solar',
    name: 'Solar landing page',
    year: '2024',
    note: { en: 'Solar panel installers landing page.', ar: 'صفحة هبوط لتركيب ألواح شمسية.' },
    stack: ['HTML', 'CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/Solar-LandingPage',
  },
  {
    id: 'native-gallery',
    name: 'Native Gallery',
    year: '2024',
    note: { en: 'Gallery in pure HTML, CSS and JS.', ar: 'معرض بـHTML وCSS وJS فقط.' },
    stack: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://native-gallery.vercel.app',
    repo: 'https://github.com/Mohamed-A-Awara/Native-Gallery',
  },
  {
    id: 'webmaster-4',
    name: 'Modular HTML/CSS',
    year: '2024',
    note: { en: 'Training task on modular HTML and CSS.', ar: 'تمرين على تقسيم HTML وCSS.' },
    stack: ['HTML', 'CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/WebMaster-taskFour',
  },
  {
    id: 'old-portfolio-24',
    name: 'Portfolio 2024',
    year: '2024',
    note: { en: 'The portfolio before this one.', ar: 'البورتفوليو اللي قبل ده.' },
    stack: ['JavaScript', 'CSS'],
    demo: 'https://portofilo-3wara.vercel.app',
    repo: 'https://github.com/Mohamed-A-Awara/portofilo-3wara',
  },
  {
    id: 'todo',
    name: 'Todo list',
    year: '2024',
    note: { en: 'A to-do list with add, done and delete.', ar: 'قائمة مهام بالإضافة والإنجاز والحذف.' },
    stack: ['JavaScript'],
    demo: 'https://todo-list-six-sigma-34.vercel.app',
    repo: 'https://github.com/Mohamed-A-Awara/todo_list',
  },
  {
    id: 'register-form',
    name: 'Register form',
    year: '2024',
    note: { en: 'Registration form styling.', ar: 'تنسيق فورم تسجيل.' },
    stack: ['CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/RegisterForm',
  },
  {
    id: 'egy-agrifresh',
    name: 'EGY AGRIFRESH',
    year: '2024',
    note: { en: 'Arabic landing page for an agriculture brand.', ar: 'صفحة عربية لعلامة زراعية.' },
    stack: ['HTML', 'CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/EGY-AGRIFRESH',
  },
  {
    id: 'weather-2',
    name: 'Weather, second pass',
    year: '2023',
    note: { en: 'The weather app again, cleaner state handling.', ar: 'تطبيق الطقس تاني بمعالجة حالة أنضف.' },
    stack: ['React'],
    repo: 'https://github.com/Mohamed-A-Awara/Weather-State',
  },
  {
    id: 'mongo-basics',
    name: 'MongoDB basics',
    year: '2023',
    note: { en: 'Scripts from learning MongoDB.', ar: 'سكربتات من تعلم MongoDB.' },
    stack: ['Node', 'MongoDB'],
    repo: 'https://github.com/Mohamed-A-Awara/Mongondb_Basics',
  },
  {
    id: 'compumarket',
    name: 'CompuMarket',
    year: '2023',
    note: { en: 'Computer store front page, services section.', ar: 'صفحة متجر كمبيوتر وقسم خدمات.' },
    stack: ['HTML', 'CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/CompuMarket',
  },
  {
    id: 'computer-store',
    name: 'Computer Store',
    year: '2023',
    note: { en: 'Computer store landing page.', ar: 'صفحة هبوط لمتجر كمبيوتر.' },
    stack: ['HTML', 'CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/Computer-Store_Website',
  },
  {
    id: 'weather-1',
    name: 'Weather state',
    year: '2023',
    note: { en: 'First weather app while learning React state.', ar: 'أول تطبيق طقس أثناء تعلم حالة React.' },
    stack: ['React'],
    repo: 'https://github.com/Mohamed-A-Awara/Weather_State',
  },
  {
    id: 'command-project',
    name: 'Lecture layout',
    year: '2023',
    note: { en: 'Course exercise on page layout.', ar: 'تمرين كورس على تخطيط الصفحة.' },
    stack: ['HTML', 'CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/Command-Project',
  },
  {
    id: 'old-portfolio-23',
    name: 'Portfolio 2023',
    year: '2023',
    note: { en: 'The first portfolio that went live.', ar: 'أول بورتفوليو اتنشر.' },
    stack: ['JavaScript', 'CSS'],
    demo: 'https://mohamed3wara-portofilo.vercel.app',
    repo: 'https://github.com/Mohamed-A-Awara/Mohamed3waraPortofilo',
  },
  {
    id: 'ecom-js',
    name: 'E-commerce JS',
    year: '2023',
    note: { en: 'Store layout with JavaScript interactions.', ar: 'تخطيط متجر بتفاعلات JavaScript.' },
    stack: ['JavaScript', 'CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/E-Commerce-JS',
  },
  {
    id: 'js-project',
    name: 'Store practice',
    year: '2023',
    note: { en: 'Store layout practice.', ar: 'تمرين على تخطيط متجر.' },
    stack: ['CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/JS-project',
  },
  {
    id: 'ecom-2',
    name: 'E-commerce II',
    year: '2023',
    note: { en: 'Second pass at the store layout.', ar: 'محاولة تانية لتخطيط المتجر.' },
    stack: ['CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/E-Commerce2',
  },
  {
    id: 'ecom-1',
    name: 'E-commerce I',
    year: '2023',
    note: { en: 'The first store layout.', ar: 'أول تخطيط متجر.' },
    stack: ['CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/E-Commerce',
  },
  {
    id: 'home-design',
    name: 'Home Design',
    year: '2023',
    note: { en: 'Interior design landing page.', ar: 'صفحة هبوط لتصميم داخلي.' },
    stack: ['CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/Home-Design',
  },
  {
    id: 'products-responsive',
    name: 'Products, responsive',
    year: '2023',
    note: { en: 'The product grid rebuilt responsive.', ar: 'شبكة منتجات متجاوبة.' },
    stack: ['CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/Products-Project-Responsive',
  },
  {
    id: 'products-project',
    name: 'Products grid',
    year: '2023',
    note: { en: 'Product grid practice.', ar: 'تمرين على شبكة منتجات.' },
    stack: ['CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/Products-Project',
  },
  {
    id: 'ma3refa-project',
    name: 'Ma3refa camps',
    year: '2023',
    note: { en: 'Team site with the camps they run.', ar: 'موقع فريق بالمخيمات اللي بينظموها.' },
    stack: ['HTML', 'CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/Ma3refa-Project-Webite',
  },
  {
    id: 'mega-store',
    name: 'Mega Store',
    year: '2023',
    note: { en: 'Store front page.', ar: 'صفحة رئيسية لمتجر.' },
    stack: ['CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/Mega-Store',
  },
  {
    id: 'flowers',
    name: 'Flower shop',
    year: '2023',
    note: { en: 'Flower shop landing page.', ar: 'صفحة هبوط لمحل ورد.' },
    stack: ['CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/Flowers-Website',
  },
  {
    id: 'animation-project',
    name: 'Animation exercises',
    year: '2023',
    note: { en: 'CSS animation practice.', ar: 'تمارين أنيميشن بالـCSS.' },
    stack: ['CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/Animation-Project',
  },
  {
    id: 'ma3refa-team',
    name: 'Ma3refa Team',
    year: '2023',
    note: { en: 'Landing page for a student team.', ar: 'صفحة هبوط لفريق طلابي.' },
    stack: ['HTML', 'CSS'],
    repo: 'https://github.com/Mohamed-A-Awara/Ma3refa-Team',
  },
];

export const experience = [
  {
    when: { en: 'Sep 2025 — Present', ar: 'سبتمبر ٢٠٢٥ — الآن' },
    role: { en: 'Full-Stack Developer & Team Lead', ar: 'مطور فول ستاك وقائد فريق' },
    org: { en: 'Galaxy for Development', ar: 'جالاكسي للتنمية' },
    desc: {
      en: 'MERN systems for schools: admissions, finance and student records. Leading the four-person engineering team since September 2026.',
      ar: 'أنظمة MERN للمدارس: القبول والحسابات وسجلات الطلاب. بقود فريق الهندسة (أربعة مهندسين) من سبتمبر ٢٠٢٦.',
    },
  },
  {
    when: { en: 'Oct 2024 — Present', ar: 'أكتوبر ٢٠٢٤ — الآن' },
    role: { en: 'Web development instructor', ar: 'مدرّس تطوير ويب' },
    org: { en: 'SEF-Future Academy · part time', ar: 'SEF-Future Academy · دوام جزئي' },
    desc: {
      en: 'Teaching front-end and full-stack web development; more than 500 students taught so far.',
      ar: 'تدريس تطوير الويب للواجهة والفول ستاك؛ أكتر من ٥٠٠ طالب لحد الآن.',
    },
  },
  {
    when: { en: 'Ongoing', ar: 'مستمر' },
    role: { en: 'Freelance full-stack development', ar: 'تطوير فول ستاك مستقل' },
    org: { en: 'Independent', ar: 'مستقل' },
    desc: {
      en: 'Small MERN builds and API work for clients, from the data model to the deployed interface.',
      ar: 'مشاريع MERN صغيرة وشغل APIs لعملاء، من نموذج البيانات للواجهة المنشورة.',
    },
  },
];

export const earlier = [
  { name: 'Leverage Software Solutions', when: '2022 — 2024' },
  { name: 'NASS Academy', when: '2024 — 2025' },
];

export const education = {
  school: { en: 'Sohag University', ar: 'جامعة سوهاج' },
  when: { en: '2020 — 2024', ar: '٢٠٢٠ — ٢٠٢٤' },
};

export const skills = [
  {
    label: { en: 'Frontend', ar: 'الواجهة' },
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'Tailwind CSS', 'Vite', 'HTML & CSS'],
  },
  {
    label: { en: 'Backend', ar: 'الخلفية' },
    items: ['Node.js', 'Express', 'REST APIs', 'JWT & refresh tokens', 'Zod / Joi', 'Socket.IO', 'Nodemailer'],
  },
  {
    label: { en: 'Data & tests', ar: 'البيانات والاختبارات' },
    items: ['MongoDB', 'Mongoose', 'Schema design', 'Vitest & Supertest', 'In-memory MongoDB'],
  },
  {
    label: { en: 'Tooling', ar: 'الأدوات' },
    items: ['Git & GitHub', 'GitHub Actions', 'Docker', 'ESLint', 'Postman'],
  },
];
