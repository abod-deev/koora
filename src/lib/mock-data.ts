export const breakingNews = [
  "رسمياً: ريال مدريد يعلن التجديد لنجم الفريق لمدة 4 مواسم قادمة",
  "مانشستر سيتي يواجه عقوبات محتملة بعد التحقيقات الأخيرة للرابطة",
  "محمد صلاح يحطم رقماً قياسياً جديداً في تاريخ الدوري الإنجليزي الممتاز",
  "الكشف عن تفاصيل العرض الخيالي المقدم من الدوري السعودي لضم كيفين دي بروين",
];

export const featuredNews = [
  {
    id: 1,
    title: 'نهائي دوري أبطال أوروبا: قمة الإثارة والتشويق المنتظرة الليلة',
    image: 'https://images.unsplash.com/photo-1518605368461-1ee711612df2?q=80&w=2000&auto=format&fit=crop',
    category: 'دوري أبطال أوروبا',
    time: 'منذ ساعتين',
  },
  {
    id: 2,
    title: 'بعد مباراة دراماتيكية.. برشلونة يحسم الكلاسيكو لصالحه بثلاثية',
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=2000&auto=format&fit=crop',
    category: 'الدوري الإسباني',
    time: 'منذ 5 ساعات',
  },
  {
    id: 3,
    title: 'تغييرات جذرية في قوانين التحكيم وكأس العالم للأندية الموسم المقبل',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=2000&auto=format&fit=crop',
    category: 'أخبار عالمية',
    time: 'منذ يوم',
  },
];

export const matches = [
  { id: 1, team1: 'مان سيتي', team1Logo: '🦅', score: '2 : 1', team2: 'ليفربول', team2Logo: '🐦', time: 'مباشر', status: '85\'', league: 'الدوري الإنجليزي' },
  { id: 2, team1: 'ريال مدريد', team1Logo: '👑', score: null, team2: 'برشلونة', team2Logo: '🛡️', time: '22:00', status: 'اليوم', league: 'الدوري الإسباني' },
  { id: 3, team1: 'بايرن ميونخ', team1Logo: '🔴', score: null, team2: 'دورتموند', team2Logo: '🟡', time: '19:30', status: 'اليوم', league: 'الدوري الألماني' },
  { id: 4, team1: 'أرسنال', team1Logo: '⚔️', score: '3 : 0', team2: 'تشيلسي', team2Logo: '🦁', time: 'انتهت', status: 'أمس', league: 'الدوري الإنجليزي' },
  { id: 5, team1: 'الهلال', team1Logo: '🌙', score: null, team2: 'النصر', team2Logo: '☀️', time: '21:00', status: 'غداً', league: 'الدوري السعودي' },
];

export const latestNews = [
  {
    id: 10,
    title: 'أنشيلوتي يؤكد جاهزية فريقه للمواجهة المصيرية في الكلاسيكو',
    brief: 'أكد المدير الفني لنادي ريال مدريد أن فريقه مستعد بدنياً ونفسياً لخوض المباراة القادمة، مشيراً إلى أهمية الفوز للصدارة.',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=800&auto=format&fit=crop',
    category: 'ريال مدريد',
    time: 'منذ 3 ساعات',
  },
  {
    id: 11,
    title: 'إصابة مقلقة تبعد نجم ليفربول عن الملاعب لعدة أسابيع',
    brief: 'تلقى نادي ليفربول ضربة موجعة بعد تأكد غياب نجمه الأساسي بسبب الإصابة التي تعرض لها في مباراة الأمس بصراع الدوري.',
    image: 'https://images.unsplash.com/photo-1434648957308-5e6a859697e8?q=80&w=800&auto=format&fit=crop',
    category: 'الدوري الإنجليزي',
    time: 'منذ 5 ساعات',
  },
  {
    id: 12,
    title: 'القرعة تضع الكبار في مواجهات نارية بدور الـ16',
    brief: 'أسفرت قرعة دوري أبطال أوروبا عن مواجهات حاسمة وتاريخية بين أقطاب الكرة الأوروبية في تحدٍ جديد من نوعه.',
    image: 'https://images.unsplash.com/photo-1551280857-2b9eb0adddfc?q=80&w=800&auto=format&fit=crop',
    category: 'دوري الأبطال',
    time: 'منذ 7 ساعات',
  },
  {
    id: 13,
    title: 'تحليل شامل لأداء المنتخبات العربية في التصفيات الآسيوية',
    brief: 'نظرة تحليلية عميقة لنجاحات وإخفاقات المنتخبات العربية في الآونة الأخيرة والفرص المتاحة للتأهل.',
    image: 'https://images.unsplash.com/photo-1510566337590-2fc1f21100ab?q=80&w=800&auto=format&fit=crop',
    category: 'كرة عربية',
    time: 'منذ 10 ساعات',
  },
];

export const allNews = [
  ...latestNews.map(n => ({
    ...n,
    author: 'أحمد محمود',
    date: '2023-10-25',
    views: Math.floor(Math.random() * 5000) + 1000,
    content: `
      <p>هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى، حيث يمكنك أن تولد مثل هذا النص أو العديد من النصوص الأخرى إضافة إلى زيادة عدد الحروف التى يولدها التطبيق.</p>
      <p>إذا كنت تحتاج إلى عدد أكبر من الفقرات يتيح لك المولد زيادة عدد الفقرات كما تريد، النص لن يبدو مقسما ولا يحوي أخطاء لغوية، مولد النص العربى مفيد لمصممي المواقع على وجه الخصوص، حيث يحتاج العميل فى كثير من الأحيان أن يطلع على صورة حقيقية لتصميم الموقع.</p>
      <h2>تفاصيل إضافية</h2>
      <p>ومن هنا تجب الإشارة إلى أن مولد النص العربى لا يقتصر فقط على تقديم نصوص عشوائية بل يقدم للمستخدمين تجربة واقعية تحاكي المحتوى الفعلي للموقع مما يعطي المصمم صورة كاملة عن التصميم النهائي.</p>
    `
  })),
  {
    id: 14,
    title: 'مبابي يحسم قراره النهائي بشأن مستقبله مع باريس سان جيرمان',
    brief: 'كشفت تقارير صحفية فرنسية عن القرار النهائي للنجم كيليان مبابي بشأن مستقبله مع باريس سان جيرمان، في ظل اهتمام ريال مدريد بضمه.',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800&auto=format&fit=crop',
    category: 'انتقالات',
    time: 'منذ يومين',
    author: 'سعيد علي',
    date: '2023-10-24',
    views: 12500,
    content: `
      <p>هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى، حيث يمكنك أن تولد مثل هذا النص أو العديد من النصوص الأخرى إضافة إلى زيادة عدد الحروف التى يولدها التطبيق.</p>
      <p>إذا كنت تحتاج إلى عدد أكبر من الفقرات يتيح لك المولد زيادة عدد الفقرات كما تريد، النص لن يبدو مقسما ولا يحوي أخطاء لغوية، مولد النص العربى مفيد لمصممي المواقع على وجه الخصوص، حيث يحتاج العميل فى كثير من الأحيان أن يطلع على صورة حقيقية لتصميم الموقع.</p>
    `
  },
  {
    id: 15,
    title: 'تاريخ مواجهات الكلاسيكو: أرقام وإحصائيات لا تُنسى',
    brief: 'نستعرض معكم تاريخ المواجهات المباشرة بين الغريمين التقليديين ريال مدريد وبرشلونة في مختلف المسابقات، قبل الكلاسيكو المرتقب.',
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=800&auto=format&fit=crop',
    category: 'تقارير',
    time: 'منذ 3 أيام',
    author: 'كريم حسن',
    date: '2023-10-23',
    views: 8900,
    content: `
      <p>هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى، حيث يمكنك أن تولد مثل هذا النص أو العديد من النصوص الأخرى إضافة إلى زيادة عدد الحروف التى يولدها التطبيق.</p>
      <p>إذا كنت تحتاج إلى عدد أكبر من الفقرات يتيح لك المولد زيادة عدد الفقرات كما تريد، النص لن يبدو مقسما ولا يحوي أخطاء لغوية، مولد النص العربى مفيد لمصممي المواقع على وجه الخصوص، حيث يحتاج العميل فى كثير من الأحيان أن يطلع على صورة حقيقية لتصميم الموقع.</p>
    `
  },
  {
    id: 16,
    title: 'أفضل 5 لاعبين في الجولة الأخيرة من الدوري الإنجليزي',
    brief: 'تعرف على التشكيلة المثالية وأفضل اللاعبين الذين تألقوا في مباريات الجولة الأخيرة من الدوري الإنجليزي الممتاز.',
    image: 'https://images.unsplash.com/photo-1518605368461-1ee711612df2?q=80&w=800&auto=format&fit=crop',
    category: 'الدوري الإنجليزي',
    time: 'منذ أسبوع',
    author: 'طارق زياد',
    date: '2023-10-18',
    views: 4500,
    content: `
      <p>هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى، حيث يمكنك أن تولد مثل هذا النص أو العديد من النصوص الأخرى إضافة إلى زيادة عدد الحروف التى يولدها التطبيق.</p>
      <p>إذا كنت تحتاج إلى عدد أكبر من الفقرات يتيح لك المولد زيادة عدد الفقرات كما تريد، النص لن يبدو مقسما ولا يحوي أخطاء لغوية، مولد النص العربى مفيد لمصممي المواقع على وجه الخصوص، حيث يحتاج العميل فى كثير من الأحيان أن يطلع على صورة حقيقية لتصميم الموقع.</p>
    `
  }
];

export const trendingNews = [
  { id: 1, title: 'الكشف عن تفاصيل العقد الجديد لأسطورة الأرجنتين ليونيل ميسي' },
  { id: 2, title: 'صدمة للجماهير.. استبعاد نجم فرنسا من القائمة النهائية للمنتخب' },
  { id: 3, title: 'الدوري الإنجليزي: صراع الصدارة يشتعل بين 3 أندية كبرى' },
  { id: 4, title: 'هل يرحل مبابي عن باريس سان جيرمان؟ مصادر تؤكد اقتراب الحسم' },
  { id: 5, title: 'أفضل 10 أهداف في الدور الأول من دوري الروابط الأوروبية' },
];

export const matchesInfo = [
  { id: 1, team1: 'مانشستر سيتي', team1Logo: '🦅', score1: 2, team2: 'ليفربول', team2Logo: '🐦', score2: 1, time: '85', status: 'live', league: 'الدوري الإنجليزي', date: '2023-11-20' },
  { id: 2, team1: 'ريال مدريد', team1Logo: '👑', score1: null, team2: 'برشلونة', team2Logo: '🛡️', score2: null, time: '22:00', status: 'upcoming', league: 'الدوري الإسباني', date: '2023-11-20' },
  { id: 3, team1: 'بايرن ميونخ', team1Logo: '🔴', score1: null, team2: 'دورتموند', team2Logo: '🟡', score2: null, time: '19:30', status: 'upcoming', league: 'الدوري الألماني', date: '2023-11-20' },
  { id: 4, team1: 'أرسنال', team1Logo: '⚔️', score1: 3, team2: 'تشيلسي', team2Logo: '🦁', score2: 0, time: 'FT', status: 'finished', league: 'الدوري الإنجليزي', date: '2023-11-19' },
  { id: 5, team1: 'الهلال', team1Logo: '🌙', score1: null, team2: 'النصر', team2Logo: '☀️', score2: null, time: '21:00', status: 'upcoming', league: 'الدوري السعودي', date: '2023-11-21' },
  { id: 6, team1: 'ميلان', team1Logo: '😈', score1: 1, team2: 'إنتر', team2Logo: '🐍', score2: 1, time: 'HT', status: 'live', league: 'الدوري الإيطالي', date: '2023-11-20' },
  { id: 7, team1: 'باريس سان جيرمان', team1Logo: '🗼', score1: 2, team2: 'مارسيليا', team2Logo: '⚓', score2: 0, time: 'FT', status: 'finished', league: 'الدوري الفرنسي', date: '2023-11-19' },
];

export const teamsData = [
  {
    id: 1,
    name: 'مانشستر سيتي',
    logo: '🦅',
    league: 'الدوري الإنجليزي',
    established: '1880',
    stadium: 'ملعب الاتحاد',
    coach: 'بيب جوارديولا',
    coverImage: 'https://images.unsplash.com/photo-1518605368461-1ee711612df2?q=80&w=2000&auto=format&fit=crop',
    description: 'نادي مانشستر سيتي لكرة القدم هو نادي كرة قدم إنجليزي من مدينة مانشستر. يلعب في الدوري الإنجليزي الممتاز ويعد من أنجح الأندية في الآونة الأخيرة.',
    stats: { played: 12, won: 9, drawn: 1, lost: 2, points: 28 },
  },
  {
    id: 2,
    name: 'ريال مدريد',
    logo: '👑',
    league: 'الدوري الإسباني',
    established: '1902',
    stadium: 'سانتياغو برنابيو',
    coach: 'كارلو أنشيلوتي',
    coverImage: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=2000&auto=format&fit=crop',
    description: 'ريال مدريد هو نادي كرة قدم احترافي إسباني يقع مقره في العاصمة مدريد. تم اختياره كأفضل نادي كرة قدم في القرن العشرين.',
    stats: { played: 13, won: 10, drawn: 2, lost: 1, points: 32 },
  },
  {
    id: 3,
    name: 'برشلونة',
    logo: '🛡️',
    league: 'الدوري الإسباني',
    established: '1899',
    stadium: 'سبوتيفاي كامب نو',
    coach: 'تشافي هيرنانديز',
    coverImage: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=2000&auto=format&fit=crop',
    description: 'نادي برشلونة لكرة القدم، وغالباً ما يُعرف اختصاراً باسم برشلونة، هو نادي رياضي إسباني احترافي، من مدينة برشلونة.',
    stats: { played: 13, won: 9, drawn: 3, lost: 1, points: 30 },
  },
  {
    id: 4,
    name: 'ليفربول',
    logo: '🐦',
    league: 'الدوري الإنجليزي',
    established: '1892',
    stadium: 'أنفيلد',
    coach: 'يورغن كلوب',
    coverImage: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=2000&auto=format&fit=crop',
    description: 'نادي ليفربول لكرة القدم هو نادي كرة قدم إنجليزي محترف، يقع مقره في مدينة ليفربول، مرزيسايد، إنجلترا.',
    stats: { played: 12, won: 8, drawn: 3, lost: 1, points: 27 },
  }
];

export const playersData = [
  {
    id: 1,
    name: 'إيرلينغ هالاند',
    teamId: 1,
    teamName: 'مانشستر سيتي',
    image: 'https://images.unsplash.com/photo-1563299796-b729d0af101b?q=80&w=800&auto=format&fit=crop',
    position: 'مهاجم',
    nationality: 'النرويج',
    number: 9,
    age: 23,
    height: '1.95 متر',
    description: 'إيرلينغ براوت هالاند هو لاعب كرة قدم نرويجي يلعب كمهاجم لصالح نادي مانشستر سيتي في الدوري الإنجليزي الممتاز والمنتخب النرويجي.',
    stats: { appearances: 12, goals: 14, assists: 3, yellowCards: 1, redCards: 0 },
  },
  {
    id: 2,
    name: 'جود بيلينغهام',
    teamId: 2,
    teamName: 'ريال مدريد',
    image: 'https://images.unsplash.com/photo-1551280857-2b9eb0adddfc?q=80&w=800&auto=format&fit=crop',
    position: 'خط وسط',
    nationality: 'إنجلترا',
    number: 5,
    age: 20,
    height: '1.86 متر',
    description: 'جود فيكتور ويليام بيلينغهام هو لاعب كرة قدم إنجليزي يلعب كلاعب خط وسط لصالح نادي ريال مدريد في الدوري الإسباني والمنتخب الإنجليزي.',
    stats: { appearances: 13, goals: 11, assists: 2, yellowCards: 3, redCards: 0 },
  },
  {
    id: 3,
    name: 'روبرت ليفاندوفسكي',
    teamId: 3,
    teamName: 'برشلونة',
    image: 'https://images.unsplash.com/photo-1510566337590-2fc1f21100ab?q=80&w=800&auto=format&fit=crop',
    position: 'مهاجم',
    nationality: 'بولندا',
    number: 9,
    age: 35,
    height: '1.85 متر',
    description: 'روبرت ليفاندوفسكي هو لاعب كرة قدم بولندي يلعب كمهاجم لصالح نادي برشلونة في الدوري الإسباني وهو قائد المنتخب البولندي.',
    stats: { appearances: 11, goals: 7, assists: 3, yellowCards: 1, redCards: 0 },
  },
  {
    id: 4,
    name: 'محمد صلاح',
    teamId: 4,
    teamName: 'ليفربول',
    image: 'https://images.unsplash.com/photo-1434648957308-5e6a859697e8?q=80&w=800&auto=format&fit=crop',
    position: 'جناح أيمن',
    nationality: 'مصر',
    number: 11,
    age: 31,
    height: '1.75 متر',
    description: 'محمد صلاح حامد محروس غالي هو لاعب كرة قدم مصري، يلعب كجناح أيمن مع نادي ليفربول في الدوري الإنجليزي الممتاز ويقود منتخب مصر.',
    stats: { appearances: 12, goals: 10, assists: 4, yellowCards: 0, redCards: 0 },
  }
];

export const standingsFull = {
  'الدوري الإنجليزي': [
    { rank: 1, team: 'مانشستر سيتي', logo: '🦅', played: 12, won: 9, drawn: 1, lost: 2, gf: 32, ga: 12, gd: 20, points: 28 },
    { rank: 2, team: 'أرسنال', logo: '⚔️', played: 12, won: 8, drawn: 3, lost: 1, gf: 26, ga: 10, gd: 16, points: 27 },
    { rank: 3, team: 'ليفربول', logo: '🐦', played: 12, won: 8, drawn: 3, lost: 1, gf: 27, ga: 10, gd: 17, points: 27 },
    { rank: 4, team: 'توتنهام', logo: '🐓', played: 12, won: 8, drawn: 2, lost: 2, gf: 24, ga: 15, gd: 9, points: 26 },
    { rank: 5, team: 'أستون فيلا', logo: '🦁', played: 12, won: 8, drawn: 1, lost: 3, gf: 29, ga: 17, gd: 12, points: 25 },
  ],
  'الدوري الإسباني': [
    { rank: 1, team: 'جيرونا', logo: '🛡️', played: 13, won: 11, drawn: 1, lost: 1, gf: 31, ga: 16, gd: 15, points: 34 },
    { rank: 2, team: 'ريال مدريد', logo: '👑', played: 13, won: 10, drawn: 2, lost: 1, gf: 28, ga: 9, gd: 19, points: 32 },
    { rank: 3, team: 'برشلونة', logo: '🛡️', played: 13, won: 9, drawn: 3, lost: 1, gf: 26, ga: 13, gd: 13, points: 30 },
  ]
};
