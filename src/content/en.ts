/**
 * 英語版（/en/）の文。Claude の下書き（2026-12）。本人の確認を受けてから公開する。
 * もとは日本語の確定版（src/content/profile.ts・トップの数字と実績・data/themes.json）。日本語を直したら、ここもそろえる。
 * 団体・受賞の英語名は公式の表記にそろえた（2026-12 調べ）：アイリスの英語サイト（受賞名・役職）、学会の定款（Japan Healthcare Innovation Society）、
 * UTCMR の英語サイト、MEDISO の英語サイト、日本抗加齢医学会の英語ページ、日本メンズヘルス医学会の学術集会の英語表記。
 * 日本健康経営専門医機構は公式の英語名が見つからないため、意味を訳した表記にしている。
 */

export const EN_TITLE = 'Physician Entrepreneur, MD, MBA';

export const EN_HERO = {
  kicker: 'Proponent of “Healthcare 4.0” — Hiroaki Kato, MD, MBA',
  h1a: 'Building the future of healthcare,',
  h1b: 'through business.',
  lead: 'He became an ophthalmologist to help end blindness, helped shape policy at Japan’s Ministry of Health, Labour and Welfare, and co-founded Aillis, which brought Japan’s first AI-based new medical device to market. Today he builds businesses, supports corporate new ventures, mentors entrepreneurs, invests, and helps design new rules. The question is always the same: “What future do we want to build?”',
};

export const EN_NUMBERS = [
  { n: '1,500+', t: 'eye surgeries performed', c: '#1f9ad9' },
  { n: 'Japan’s first', t: 'AI-based new medical device approved and covered by insurance (nodoca)', c: '#00a89c' },
  { n: '200+', t: 'new business initiatives supported, at 100+ organizations', c: '#2fa85a' },
  { n: '50+', t: 'books, including co-authored works', c: '#f29100' },
];

export const EN_PATHS = [
  { k: 'Business creation', t: 'Building businesses himself', c: '#1f9ad9' },
  { k: 'Co-creation', t: 'Co-creating new businesses with companies', c: '#00a89c' },
  { k: 'Entrepreneur development', t: 'Nurturing entrepreneurs', c: '#2fa85a' },
  { k: 'Invest', t: 'Investing in promising ventures', c: '#f29100' },
  { k: 'Policy design', t: 'Helping shape policies that let new industries emerge', c: '#e8413c' },
];

export const EN_HIGHLIGHTS = [
  { y: '2016', t: 'Medical officer, Ministry of Health, Labour and Welfare', s: 'Worked on medical venture policy and legislation, including the Clinical Trials Act' },
  { y: '2017', t: 'Proposed insurance reimbursement for online medical care', s: 'Reported the regulatory issues of telemedicine to a national council' },
  { y: '2018', t: 'Published “Healthcare 4.0” (Iryo 4.0)', s: 'Nikkei BP' },
  { y: '2022', t: 'nodoca, Japan’s first AI-based new medical device', s: 'Regulatory approval and insurance coverage, achieved at Aillis' },
  { y: '2023', t: 'World Champion, Startup World Cup 2023', s: 'Aillis, Inc. (as the Japan representative)' },
  { y: '2025', t: 'Startup Encouragement Award, 7th Japan Medical Research and Development Grand Prize', s: 'Aillis, Inc.' },
  { y: '2025', t: 'Founded the Japan Healthcare Innovation Society (JHIS)', s: 'Serves as president' },
  { y: '2026', t: 'Special Jury Award, Nippon Startup Awards 2026', s: 'Aillis, Inc.' },
];

/** 講演テーマ（data/themes.json の5つ） */
export const EN_SPEAKING = {
  intro: 'As the physician who proposed “Healthcare 4.0” and brought Japan’s first AI-based new medical device to market, Hiroaki Kato speaks about the future of healthcare from three perspectives: clinical practice, policy and business.',
  groups: [
    { t: 'The future of healthcare', d: '2030, 2040, 2050 and beyond. Working backward from social change to the future of healthcare.', tags: ['Healthcare in 2030 (Healthcare 4.0)', 'Healthcare in 2040', 'Zero-stage prevention', 'Healthcare in 2050'] },
    { t: 'Digital health, AI, SaMD and telemedicine', d: 'AI, software as a medical device and online care — from development and regulation to use in clinical practice.', tags: ['Digital transformation', 'Medical AI', 'SaMD', 'Online medical care'] },
    { t: 'Healthcare business and new ventures', d: 'How to build businesses in healthcare: startups and corporate new business development.', tags: ['New business', 'Startups', 'Corporate partnerships'] },
    { t: 'Longevity and men’s health', d: 'Living longer and living well: anti-aging, men’s health and rest, seen through technology and policy.', tags: ['Longevity', 'Men’s health', 'Rest and recovery'] },
    { t: 'Medical education and careers', d: 'How physicians and healthcare professionals can open paths beyond clinical work, including entrepreneurship and new ways of working.', tags: ['Medical education', 'Physician entrepreneurship', 'Careers'] },
  ],
};

export const EN_BOOKS = [
  { ja: '医療4.0', t: 'Healthcare 4.0', p: 'Nikkei BP', y: '2018', img: '/img/books2/iryo40.webp' },
  { ja: '医療4.0 実践編', t: 'Healthcare 4.0: In Practice', p: 'Nikkei BP', y: '2022', img: '/img/books2/iryo40jissen.webp' },
  { ja: '医療と算盤', t: 'Medicine and the Abacus', p: 'MC Medica', y: '2025', img: '/img/books2/soroban.webp' },
  { ja: '0次予防から始まる健康国家戦略', t: 'A National Health Strategy Starting from Zero-Stage Prevention', p: 'Medical Review', y: '2026', img: '/img/books2/zero.webp' },
];

/** プロフィール（PROFILE_600 の英訳） */
export const EN_PROFILE = [
  'After serving as a medical officer at Japan’s Ministry of Health, Labour and Welfare, Hiroaki Kato co-founded Aillis, Inc. in 2017. As Director, Vice President and CSO, he led nodoca — Japan’s first AI-powered new medical device — to regulatory approval and national health insurance coverage. He is an advisor to the Healthcare Innovation Hub of the Ministry of Economy, Trade and Industry and to MEDISO (Medical Innovation Support Office) of the Ministry of Health, Labour and Welfare.',
  'In 20 years as a physician, moving between clinical practice, policy and business, he has supported more than 200 new business initiatives at over 100 organizations, including large corporations, local governments and startups. He has also built businesses himself: ophthalmic surgical instruments, tele-ophthalmology, online medical care, digital therapeutics and AI medical devices. His specialty is “future design”: starting from the question “What future do we want to build?” and turning the answer into action today, from corporate mid-term plans to the careers of healthcare professionals. Since 2017 he has led the Healthcare Business Study Group.',
  'MBA, Hitotsubashi University, where he is now a doctoral student. Clinical Professor, School of Medicine, Institute of Science Tokyo; Specially Appointed Professor, Digital Hollywood University Graduate School; Fellow, UTokyo Center for Applied Capital Markets Research (UTCMR); Medical DX Promotion Advisor, National Hospital Organization Mito Medical Center. President, Japan Healthcare Innovation Society (JHIS).',
  'Board-certified specialist and councilor, Japanese Society of Anti-Aging Medicine; director and certified testosterone therapy physician, Japanese Society of Men’s Health; advisor and certified specialist, Japan Health and Productivity Management Specialist Organization; board-certified ophthalmologist. Author of more than 50 books including co-authored works, among them “A National Health Strategy Starting from Zero-Stage Prevention,” “Healthcare 4.0” and “Medicine and the Abacus” (in Japanese).',
];

/** 略歴（PROFILE_TIMELINE の英訳） */
export const EN_TIMELINE: [string, string][] = [
  ['2007', 'Graduated from Hamamatsu University School of Medicine. Initial clinical training at the University Hospital, Kyoto Prefectural University of Medicine'],
  ['2009', 'Department of Ophthalmology, Kyoto Prefectural University of Medicine. Performed more than 1,500 cataract and glaucoma surgeries as a board-certified ophthalmologist'],
  ['2014', 'Developed a cataract surgery instrument, the “Nitoryu chopper” (Kato nucleus-splitting chopper)'],
  ['2015', 'Transferred a tele-ophthalmology service he had developed to Xmedio, Inc., and became its Chief Medical Officer'],
  ['2016', 'Deputy Director, Clinical Trial Promotion Office, Research and Development Division, Health Policy Bureau, Ministry of Health, Labour and Welfare (medical officer). Worked on legislation and medical venture policy'],
  ['2017', 'Visiting Professor, Digital Hollywood University Graduate School (Specially Appointed Professor from 2020). Launched the Healthcare Business Study Group. Proposed insurance reimbursement for online medical care at the Regulatory Reform Promotion Council'],
  ['2017', 'Chief Medical Officer, CureApp, Inc. Involved in launching the clinical trial of a nicotine-dependence treatment app'],
  ['2017', 'Co-founded Aillis, Inc. (Director and Vice President from 2019)'],
  ['2018', 'Advisor, MEDISO (Medical Innovation Support Office), Ministry of Health, Labour and Welfare'],
  ['2019', 'Advisor, Healthcare Innovation Hub, Ministry of Economy, Trade and Industry. Clinical Associate Professor, School of Medicine, Tokyo Medical and Dental University'],
  ['2021', 'MBA in Finance, Hitotsubashi University Graduate School'],
  ['2022', 'Aillis’s AI medical device nodoca received regulatory approval and insurance coverage as Japan’s first AI-based new medical device. Clinical Professor, School of Medicine, Institute of Science Tokyo (formerly Tokyo Medical and Dental University). Co-owner and physician, THIRD CLINIC GINZA'],
  ['2023', 'Aillis, which he co-founded, became World Champion at Startup World Cup 2023 as the Japan representative'],
  ['2025', 'Fellow, UTokyo Center for Applied Capital Markets Research (UTCMR). Founded the Japan Healthcare Innovation Society (JHIS) and became its president'],
  ['2026', 'Doctoral program in innovation and management, Hitotsubashi University Graduate School. Medical DX Promotion Advisor, National Hospital Organization Mito Medical Center'],
];
