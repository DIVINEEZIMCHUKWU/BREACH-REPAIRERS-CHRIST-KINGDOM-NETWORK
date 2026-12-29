import type {
  AnnualProgramme,
  GovernanceOffice,
  MinisterialPortfolio,
  ServiceUnit,
  TerritorialLevel,
  TrainingProgramme,
  WeeklyProgramme,
  WelfareProgramme,
} from '../types/ministry';
import { CHURCH_IMAGES } from '../config/assets';

export const MINISTRY_IDENTITY = {
  fullName: 'BREACH REPAIRERS CHRIST KINGDOM NETWORK INC.',
  shortName: 'BRCKN',
  domain: 'BRCKN.ORG',
  vision: 'HEALING MEN INTO THEIR UNIQUENESS IN CHRIST AS WITNESSES',
  supportingText:
    'Raising a generation of Christ witnesses, Kingdom ambassadors and purpose-driven people equipped to transform lives and influence nations.',
  message:
    'God became the Son of Man (Christ Jesus) to Repair The Breach; Reconciling Men as Sons of God.',
  faith: 'THE REVEALED WORD OF GOD FROM THE SCRIPTURES (BIBLE)',
  roleModel: 'Jesus Christ',
  cacRegisteredName: 'BREACH REPAIRERS CHRIST KINGDOM NETWORK',
  cacRegNumber: '7913281',
  cacIncorporationDate: '10th September 2024',
  commencementDate: '27th October 2017',
  formerNames: [
    'Breach Repairers Intercessory Outreach',
    'Breach Repairers Global Kingdom Network',
  ],
  visionScriptures: [
    'Psalm 60:2',
    'Isaiah 2:1–4',
    'Isaiah 49:8',
    'Isaiah 58:12',
    'Isaiah 61:4',
    'Matthew 24:14',
    'Acts 1:8',
    'Revelation 5:12',
  ],
  missionStatements: [
    'To Raise Pacesetters that shall shine as Light in the Mountains of Influence (GOVERNANCE, ECONOMY, EDUCATION, MEDIA, ENTERTAINMENT/ARTS, RELIGION AND FAMILY)',
    'To Disciple the Nations through Media',
    "To Organize a Network of God's Kingdom Oriented givers of Time, Talent and Treasures willing to feed the hungry, cloth the Naked, Shelter the homeless, Voice to the voiceless and Hope to the Hopeless.",
    'To Recruit an End Time Army of Global Intercessors and Fishers of Men.',
  ],
  coreValues: [
    {
      title: 'EXCELLENCE',
      summary:
        'A standard of spiritual discipline, order, and quality that honours God in every gathering, unit, and assignment.',
    },
    {
      title: 'INTEGRITY',
      summary:
        'Transparent stewardship, sound biblical character, and unwavering truthfulness in private and institutional life.',
    },
    {
      title: 'HONOUR',
      summary:
        'Deep reverence for God, respect for divine order, leadership protocols, and the dignity of every soul.',
    },
    {
      title: 'POWER',
      summary:
        'Demonstration of the Holy Spirit in healing, deliverance, transformation, and advancing the Kingdom of Christ.',
    },
  ],
  mountainsOfInfluence: [
    'Governance',
    'Economy',
    'Education',
    'Media',
    'Entertainment / Arts',
    'Religion',
    'Family',
  ],
};

export const ORIGIN_TIMELINE = [
  {
    date: '14th October 2013',
    title: 'Encounter Concerning Identity & Purpose',
    body: "On 14th October 2013 after I sought earnestly from God on who am I? Trying to know my Identity, source, purpose, potential and destiny.. the Lord spoke to me thus 'You are the Daniel of this Generation'.. he confirmed that with a sign when a child born by a prophetess on that same day was named 'Daniel' without a disclosure of my Encounter with the baby's parents.",
  },
  {
    date: '7th May 2014',
    title: 'Encounter on Raising Nobodies to Some-bodies',
    body: 'On 7th of May 2014 God spoke to me (William Opara) as I was busy on a sanitation exercise "you\'re like Jephthah and shall be used by me to raise nobodies to some-bodies (sons of men to step into their divinely-ordained purposes in Christ as sons of God) emphasis mine."',
  },
  {
    date: 'August 2015',
    title: 'The Isaiah 58:12 Mandate',
    body: 'On August 2015 during a month fasting at FELIMMA HOSTEL ROOM 15 @ Federal Polytechnic Nekede Owerri asking Jesus for Purpose and direction.., the Lord spoke to me from Isaiah 58 especially verse 12: "Those that shall be of thee shall rebuild the old waste places they shall lay the foundation of many generation they shall be called THE REPAIRERS OF THE BREACH and the restorers of path to dwell in."',
  },
  {
    date: '27th October 2017',
    title: 'Ministry Commencement — Friday Night Vigil',
    body: 'It started with 24 persons on a Friday night vigil on 27th October 2017 by 9PM @ 2nd residence off No 3/4 unique junction old road Nekede.',
  },
  {
    date: '10th September 2024',
    title: 'Corporate Affairs Commission Incorporation',
    body: 'Having borne the name Breach Repairers Intercessory Outreach and Later Breach Repairers Global Kingdom Network it was later Incorporated in Nigeria with the Corporate Affairs Commission as BREACH REPAIRERS CHRIST KINGDOM NETWORK with the Acronym BRCKN. Registered with CAC on 10th September 2024 with REG. NO: 7913281.',
  },
];

export const PROPHECIES = [
  {
    date: '8th December 2017',
    title: 'Foundational Prophetic Word',
    text: '"Train to be exceptional, a true soldier that would die at his post opening the eyes to understanding of my word a people that would forsake competition and strife; holy life as a motto expressed in character filled with the Holy Spirit and Power, Mission being the heartbeat, No discrimination, Peculiar and Royal Priesthood, Dominion and Taking over territories. Teaching by my Inspiration and to deliver others from the wrong ways. Love being the ultimate, it is something that has not been done on earth before, accepting each other as one, No silly talk shall come out of your mouth, No Indecent dressing, Never you vote to choose for any position I will choose for myself. Be always Conscious of heaven and Rapture. A foundation being Laid by the Holy Spirit, accomplished by the Holy Spirit and Established by the Holy spirit"',
  },
  {
    date: '5th December 2019',
    title: 'Confirmation of Scope',
    text: '"This is an Eagle Vision"',
  },
];

export const LOGO_MEANINGS = [
  {
    symbol: 'The Dove',
    meaning: "The Activity Symbol of Christ' Spirit Unlimited.",
  },
  {
    symbol: 'The Building',
    meaning: "Christ' Witnesses on earth.",
  },
  {
    symbol: 'The Four Blocs',
    meaning:
      'Represent the Body, Nature, Life and Cross (Death, Burial, Resurrection and Glorification) of Christ which also points towards our Four core values (EXCELLENCE, INTEGRITY, HONOUR And POWER). The book WHERE ARE THE BREACH REPAIRERS? explains better.',
  },
  {
    symbol: 'The Globe',
    meaning: 'The Entire World System.',
  },
  {
    symbol: 'Blue Colour',
    meaning: 'HEALING.',
  },
  {
    symbol: 'White Colour',
    meaning: 'CHRIST WITNESSED AS THE LIGHT.',
  },
];

export const FAMILY_SONG_STANZAS = [
  {
    heading: 'Stanza I',
    lines: [
      'Breach Repairers!',
      'Is a place of Excellence',
      'Integrity, Honour and Power.',
      'We are covenant people,',
      'we are sacrificial people,..',
      'We are people of Divine altar.',
    ],
  },
  {
    heading: 'Chorus',
    lines: ['Breach Repairers rebuilding worst lives to the best.'],
    isChorus: true,
  },
  {
    heading: 'Stanza II',
    lines: [
      'Breach Repairers!!',
      'Koinonia with Holy Spirit.',
      'Reconciling Men to God.',
      'Resilient Army of Gatekeepers..',
      'Passionately serving christ,',
      'We advance kingdom with our treasures...',
    ],
  },
  {
    heading: 'Stanza III',
    lines: [
      'Breach Repairers!!!',
      'Restore Ark to Global Church',
      'Prepare saints to meet Our Christ',
      'Raise Purpose-Driven Minded people',
      'Fight the Good fight of our Faith',
      'Subdue Thrones- Kingdoms from above..',
    ],
  },
  {
    heading: 'Stanza IV',
    lines: [
      'Breach Repairers!!!!',
      'Raising Christ manifest Natures.',
      'Heavenly-minded Earth useful people',
      'Light amidst of the world darkness.',
      'Seven mountains belong to Christ.',
      'We shall reign as kings and priests',
    ],
  },
];

export const PARTNERSHIPS = [
  'HZB GROUP',
  "Ck- Partners INT'L",
  'Christ Kingdom Media',
  "Christ Kingdom Foundation Int'L",
  'Christ Kingdom University (proposed)',
  'ENLIGHTENED PACESETTERS SCHOOLS (proposed)',
];

export const GLOBAL_LOCATIONS = [
  'Satellite Centers Globally (proposed)',
  'Future Camp and Crusade Grounds in Continents',
];

export const MEMBERSHIP_QUALIFICATIONS = [
  'SALVATION BY REVELATION OF JESUS AS THE CHRIST (BE BORN AGAIN)',
  "BELIEVE IN THE SUPREME AUTHORITY OF GOD'S WORD.",
  'SERVICES UNTO GOD',
  'ACTIVE ATTENDANCE / PARTICIPATION (ONLINE - OFFLINE)',
  'FINANCIAL STEWARDSHIP',
  'INTERCESSION',
  'SOUL-WINNING (ONLINE - OFFLINE)',
];

export const EDUCATION_PROGRAMMES: TrainingProgramme[] = [
  {
    id: 'fs',
    name: 'Foundation School',
    acronym: 'FS',
    audience: 'For Disciples',
    division: 'Spiritual Education',
    status: 'Active',
    summary:
      'Structured foundational formation establishing new believers and disciples in Scripture, Christian identity, and Kingdom witness.',
  },
  {
    id: 'clt',
    name: "Christ Labourers' Training",
    acronym: 'CLT',
    audience: 'For Workers',
    division: 'Spiritual Education',
    status: 'Active',
    summary:
      'Equipping committed members for faithful, disciplined service across BRCKN service units and operational mandates.',
  },
  {
    id: 'ckti',
    name: 'Christ Kingdom Transformation Institute',
    acronym: 'CKTI',
    audience: 'For Missionaries and Intercessory Team Coordinators',
    division: 'Spiritual Education',
    status: 'Active',
    summary:
      'Comprising four core schools: School of Excellence, School of Integrity, School of Honour, and School of Power.',
  },
  {
    id: 'cksom',
    name: 'Christ Kingdom School of Ministry',
    acronym: 'CKSoM',
    audience: 'For Ministers',
    division: 'Spiritual Education',
    status: 'Active',
    summary:
      'Advanced ministerial preparation for ordained and commissioned leaders stewarding ecclesiastical and territorial assignments.',
  },
  {
    id: 'pacesetters',
    name: 'Enlightened Pacesetters Group of Schools',
    audience: 'Secular Education Bloc (CkED)',
    division: 'Secular Education',
    status: 'Proposed',
    summary:
      'Proposed educational institution vision under CkED designed to raise pacesetters grounded in Kingdom values and academic excellence.',
  },
  {
    id: 'cku',
    name: 'Christ Kingdom University',
    audience: 'Secular Education Bloc (CkED)',
    division: 'Secular Education',
    status: 'Proposed',
    summary:
      'Proposed university initiative under the BRCKN Education Bloc (CkED). This institution is currently proposed and not yet operational.',
  },
];

export const CKTI_SCHOOLS = [
  'School of Excellence',
  'School of Integrity',
  'School of Honour',
  'School of Power',
];

export const WELFARE_PROGRAMMES: WelfareProgramme[] = [
  {
    id: 'lights',
    name: 'Lights from The Light',
    ageGroup: '0–12 yrs',
    summary:
      'Nurturing, protecting, and spiritually illuminating children through Christ-centred welfare support and mentorship.',
    imageUrl: CHURCH_IMAGES.ministry3,
  },
  {
    id: 'discover-you',
    name: 'Discover YOU',
    ageGroup: '13–19 yrs',
    summary:
      'Helping teenagers discover their God-given identity, uniqueness, purpose, and wholesome direction in Christ.',
    imageUrl: CHURCH_IMAGES.ministry1,
  },
  {
    id: 'transform-youth',
    name: 'Transform A Youth',
    ageGroup: '20–65 yrs',
    summary:
      'Equipping young adults and working-age adults through restoration, empowerment, and purpose-driven Kingdom stewardship.',
    imageUrl: CHURCH_IMAGES.ministry4,
  },
  {
    id: 'seniors',
    name: 'Senior Citizens For Christ',
    ageGroup: '66 yrs & Above',
    summary:
      'Honouring, caring for, and providing compassionate fellowship and welfare interventions for senior citizens.',
    imageUrl: CHURCH_IMAGES.gathering2,
  },
  {
    id: 'heaven-on-earth',
    name: 'Heaven on Earth Projects',
    ageGroup: 'Community Humanitarian Mandate',
    summary:
      'Tangible humanitarian initiatives feeding the hungry, clothing the naked, sheltering the homeless, giving voice to the voiceless, and bringing hope to the hopeless.',
    imageUrl: CHURCH_IMAGES.gathering1,
  },
];

export const MEDIA_DIVISIONS = [
  {
    id: 'library',
    code: 'Ck-Library',
    title: 'CK-Library',
    summary: 'Digital repository for ministry teachings, literature, doctrinal resources, and study archives.',
  },
  {
    id: 'social',
    code: 'Ck-Social nets',
    title: 'CK-Social Nets',
    summary: 'Official digital outreach across YouTube, X, and Facebook connecting believers globally.',
  },
  {
    id: 'tv',
    code: 'Ck-TV',
    title: 'CK-TV',
    summary: 'Watch official Breach Repairers Christ Kingdom Network video broadcasts directly inside the platform.',
  },
  {
    id: 'publication',
    code: 'Ck-Publication',
    title: 'CK-Publication',
    summary: 'Official written publications, devotionals, doctrinal documents, and ministry books.',
  },
  {
    id: 'music',
    code: 'Ck-Music',
    title: 'CK-Music',
    summary: 'Kingdom worship sounds, prophetic songs, and the musical ministry of BRCKN.',
  },
  {
    id: 'theatre',
    code: 'Ck-Theatre',
    title: 'CK-Theatre',
    summary: 'Inspired drama, creative arts, and scriptural storytelling communicating Kingdom truths.',
  },
  {
    id: 'studios',
    code: 'Ck-Studios',
    title: 'CK-Studios',
    summary: 'Audio-visual production, broadcast engineering, and media stewardship infrastructure.',
  },
];

export const INTERCESSORY_LEVELS = [
  'Local',
  'State',
  'National',
  'Continental',
  'Global',
];

export const MISSION_STRATEGIES = [
  'Diplomatic',
  'Apologetics',
  'Cross-cultural',
  'City-wide',
  'Rural',
];

export const WEEKLY_PROGRAMMES: WeeklyProgramme[] = [
  { day: 'Everyday', title: 'Intercessory Prayers & Evangelisms' },
  { day: 'Sundays', title: 'Evening Of Sacrifice' },
  { day: 'Every Monday', title: 'Mercy Outreach' },
  { day: 'Every Tuesday', title: 'BRCKN Education Classes' },
  { day: 'Every Wednesday', title: 'BEYOND THE VEIL (Hour of Transformation — Online)' },
  { day: 'Every Thursday', title: 'Marriage & Relationship Counselling' },
  { day: 'Every Friday', title: 'Altar Of Encounters' },
  { day: 'Every Saturday', title: 'Evangelism & Discipleship' },
];

export const MONTHLY_PROGRAMME = {
  schedule: 'Every last Friday',
  title: 'Night with the Glorified Christ',
};

export const ANNUAL_PROGRAMMES: AnnualProgramme[] = [
  { month: 'January', monthIndex: 1, programme: '3 Days Indoor Upper-Room Experience', focus: 'Spiritual renewal, consecration, and Upper-Room seeking.' },
  { month: 'February', monthIndex: 2, programme: 'Fasting for Supernatural Open Doors', focus: 'Corporate fasting and intercession for divine openings.' },
  { month: 'March', monthIndex: 3, programme: '24 Hours Transformation with Jesus', focus: 'Quarterly 24-hour corporate encounter and transformation.' },
  { month: 'April', monthIndex: 4, programme: '49 Hours Halleluyah', focus: 'Extended corporate praise and worship sacrifice.' },
  { month: 'May', monthIndex: 5, programme: 'Fasting for Supernatural Manifestation', focus: 'Corporate fasting and prayer for divine manifestation.' },
  { month: 'June', monthIndex: 6, programme: '24 Hours Transformation with Jesus', focus: 'Quarterly 24-hour corporate encounter and transformation.' },
  { month: 'July', monthIndex: 7, programme: 'Audit and Review', focus: 'Annual institutional, spiritual, and operational review.' },
  { month: 'August', monthIndex: 8, programme: 'Fasting for Supernatural Increase and Empowerment', focus: 'Corporate fasting for capacity, increase, and Spirit empowerment.' },
  { month: 'September', monthIndex: 9, programme: '24 Hours Transformation with Jesus', focus: 'Quarterly 24-hour corporate encounter and transformation.' },
  { month: 'October', monthIndex: 10, programme: "Ministry's Anniversary", focus: 'Commemorating the ministry commencement on 27th October 2017.' },
  { month: 'November', monthIndex: 11, programme: 'Christ Kingdom Revival Fire Conference (CKRF)', focus: 'Annual revival and apostolic fire conference.' },
  { month: 'December', monthIndex: 12, programme: '24 Hours Transformation with Jesus', focus: 'Quarterly 24-hour corporate encounter closing the year.' },
];

export const SERVICE_UNITS: ServiceUnit[] = [
  {
    number: 1,
    name: 'Hospitality Unit',
    duties: [
      'Receive, welcome, and care for ministers, guests, and members with Kingdom warmth',
      'Coordinate accommodation, refreshments, and welfare needs',
      'Create an atmosphere of honor, love, and comfort',
      'Manage hospitality schedules during services, conferences, and retreats',
    ],
    qualifications: [
      'Evident fruit of love, humility, and service',
      'Good organizational and people-management skills',
      'Spirit-filled with a heart for honor and excellence',
      'Hospitable lifestyle (Romans 12:13)',
    ],
  },
  {
    number: 2,
    name: 'Protocol Unit',
    duties: [
      'Manage ministerial order, seating, movement, and honor codes',
      'Ensure proper alignment during services and official functions',
      'Liaise between leadership, guests, and service units',
      'Uphold Kingdom decorum and spiritual order',
    ],
    qualifications: [
      'Disciplined, discreet, and spiritually sensitive',
      'Understanding of honor systems and ministry protocols',
      'Calm under pressure; excellent coordination skills',
      'Teachable and loyal to leadership vision',
    ],
  },
  {
    number: 3,
    name: 'Ushering Unit',
    duties: [
      'Maintain order, reverence, and flow during gatherings',
      'Assist worshippers with seating and movement',
      'Serve as frontline ministers of peace and guidance',
      'Support altar calls and special ministrations',
    ],
    qualifications: [
      'Mature Christian character and humility',
      'Alert, courteous, and prayerful',
      'Strong leadership and teamwork ability',
      'Understanding of spiritual atmosphere management',
    ],
  },
  {
    number: 4,
    name: 'Drama Unit',
    duties: [
      'Communicate Kingdom truths through inspired drama and creative arts',
      'Support evangelism, teaching, and prophetic messages visually',
      'Prepare scriptural and Spirit-led presentations',
      'Train members in Kingdom-based creativity',
    ],
    qualifications: [
      'Creative gifting submitted to the Holy Spirit',
      'Sound doctrine and moral discipline',
      'Ability to disciple creatives spiritually',
      'Passion for evangelism and storytelling',
    ],
  },
  {
    number: 5,
    name: 'Logistics Unit',
    duties: [
      'Manage equipment, materials, transportation, and venue setup',
      'Coordinate physical resources for all programs',
      'Ensure readiness and efficiency before, during, and after events',
      'Inventory and maintenance oversight',
    ],
    qualifications: [
      'Strong planning and execution skills',
      'Reliable, proactive, and solution-oriented',
      'Integrity and accountability',
      'Ability to work under time constraint',
    ],
  },
  {
    number: 6,
    name: 'Sanctuary Keepers Unit',
    duties: [
      'Maintain cleanliness, sanctity, and reverence of worship spaces',
      'Prepare the sanctuary before and after services',
      'Guard spiritual and physical order within holy spaces',
      'Serve with priestly consciousness',
    ],
    qualifications: [
      "Deep reverence for God's presence",
      'Neat, disciplined, and prayerful lifestyle',
      'Understanding of holiness and spiritual symbolism',
      'Faithful and consistent',
    ],
  },
  {
    number: 7,
    name: 'Technical Unit',
    duties: [
      'Handle sound, lighting, visuals, and live streaming',
      'Ensure clarity and excellence in audio-visual delivery',
      'Support recordings, broadcasts, and technical rehearsals',
      'Troubleshoot technical challenges swiftly',
    ],
    qualifications: [
      'Technical competence and continual learning',
      'Spirit-sensitive and service-oriented',
      'Ability to train and manage a technical team',
      'Calm, focused, and accurate',
    ],
  },
  {
    number: 8,
    name: 'Editorial Unit',
    duties: [
      'Edit sermons, teachings, publications, and official documents',
      'Preserve doctrinal accuracy and Kingdom language',
      'Manage written content for books, devotionals, and media',
      'Ensure clarity, grammar, and consistency',
    ],
    qualifications: [
      'Strong command of language and doctrine',
      'Editorial experience or training',
      'Discernment and attention to detail',
      'Loyalty to BRCKN vision and message',
    ],
  },
  {
    number: 9,
    name: 'Special Care Unit',
    duties: [
      'Minister to the elderly, bereaved, sick, and vulnerable',
      'Provide counseling support and follow-up care',
      'Coordinate welfare interventions',
      "Demonstrate Christ's compassion in action",
    ],
    qualifications: [
      'Compassionate, emotionally mature, and discreet',
      'Counseling or caregiving experience (formal or informal)',
      'Spirit-led and patient',
      'Trustworthy and dependable',
    ],
  },
  {
    number: 10,
    name: 'Choir (Music & Worship) Unit',
    duties: [
      'Lead worship that enthrones God and aligns hearts',
      'Minister prophetically through music',
      'Train singers and musicians in skill and spirituality',
      'Preserve worship culture and sound',
    ],
    qualifications: [
      'Proven worship lifestyle, not performance-driven',
      'Musical competence and leadership ability',
      'Strong prayer life and doctrinal grounding',
      'Ability to disciple worshippers',
    ],
  },
  {
    number: 11,
    name: 'Aesthetics Unit',
    duties: [
      'Beautify worship spaces and events',
      'Manage décor, colors, stage design, and ambience',
      'Reflect Kingdom excellence visually',
      'Support branding and presentation',
    ],
    qualifications: [
      'Creative eye with spiritual sensitivity',
      'Excellence-driven and detail-oriented',
      'Ability to work within vision and budget',
      'Team leadership skills',
    ],
  },
  {
    number: 12,
    name: 'Security Unit',
    duties: [
      'Ensure safety of lives and properties',
      'Monitor access points and crowd control',
      'Coordinate emergency responses',
      'Support peace and order discreetly',
    ],
    qualifications: [
      'Alert, disciplined, and emotionally stable',
      'Background in security or safety awareness',
      'Spirit-led, not aggressive',
      'Integrity and confidentiality',
    ],
  },
  {
    number: 13,
    name: 'Peace-Keeping Unit',
    duties: [
      'Resolve conflicts peacefully and biblically',
      'Maintain harmony among members and teams',
      'Support leadership in dispute resolution',
      'Promote Kingdom unity',
    ],
    qualifications: [
      'Mature character and wisdom',
      'Strong understanding of Scripture and reconciliation',
      'Calm, unbiased, and prayerful',
      'Trusted by leadership',
    ],
  },
  {
    number: 14,
    name: 'ICT Unit',
    duties: [
      'Manage digital platforms, websites, databases, and apps',
      'Support online services, registrations, and communications',
      'Secure digital assets and data',
      'Drive digital evangelism',
    ],
    qualifications: [
      'ICT proficiency and adaptability',
      'Innovation mindset',
      'Understanding of ministry digital needs',
      'Reliability and confidentiality',
    ],
  },
  {
    number: 15,
    name: 'Language Unit',
    duties: [
      'Translate messages into local and international languages',
      'Support multilingual services and outreaches',
      'Preserve doctrinal accuracy in translation',
      'Promote inclusiveness',
    ],
    qualifications: [
      'Fluency in relevant languages',
      'Sound doctrinal understanding',
      'Precision and clarity in communication',
      'Cultural sensitivity',
    ],
  },
  {
    number: 16,
    name: 'Empowerment Unit',
    duties: [
      'Design skill-acquisition and economic empowerment programs',
      "Support members' vocational and entrepreneurial growth",
      'Facilitate trainings, mentorships, and partnerships',
      'Advance Kingdom influence in the marketplace',
    ],
    qualifications: [
      'Practical experience in empowerment or business',
      'Visionary and developmental mindset',
      'Integrity and mentorship ability',
      'Alignment with Kingdom economics',
    ],
  },
  {
    number: 17,
    name: 'Finance Unit',
    duties: [
      'Manage offerings, tithes, donations, and expenditures',
      'Maintain transparent records and reports',
      'Support budgeting and financial planning',
      'Uphold financial integrity',
    ],
    qualifications: [
      'Proven honesty and accountability',
      'Financial literacy or professional background',
      'Fear of God and confidentiality',
      'Trusted by leadership',
    ],
  },
  {
    number: 18,
    name: 'Medicals Unit',
    duties: [
      'Provide first aid and emergency medical support',
      'Monitor health safety during gatherings',
      'Support wellness initiatives',
      'Liaise with health professionals when needed',
    ],
    qualifications: [
      'Medical or health-related training',
      'Calm, compassionate, and alert',
      'Certified where applicable',
      'Spiritually grounded',
    ],
  },
  {
    number: 19,
    name: 'Children Unit',
    duties: [
      'Nurture children in Kingdom values and Scripture',
      'Create age-appropriate spiritual programs',
      'Ensure safety and moral guidance',
      'Partner with parents in discipleship',
    ],
    qualifications: [
      'Love for children and patience',
      'Understanding of child development and Scripture',
      'Moral integrity and responsibility',
      'Ability to train and manage teachers',
    ],
  },
  {
    number: 20,
    name: 'Follow-Up Unit',
    duties: [
      'Follow up on new converts, first-time worshippers, and returning members',
      'Ensure proper integration of souls into BRCKN discipleship pathways',
      'Coordinate altar call records, contact databases, and visitation schedules',
      'Organize and execute evangelistic outreaches (street, campus, digital, and community)',
      'Train members in personal evangelism and Kingdom witness',
      'Partner with other Units to ensure holistic soul care and retention',
      'Report growth metrics and testimonies to leadership',
    ],
    qualifications: [
      'Evident passion for souls and the Great Commission',
      'Strong grounding in the Gospel of the Kingdom and sound doctrine',
      'Good communication, counseling, and relational skills',
      'Ability to mobilize, train, and lead evangelism teams',
      'Spirit-filled, prayerful, and compassionate',
      'Organized, consistent, and accountable',
      'Loyal alignment with BRCKN vision and leadership',
    ],
  },
];

export const CHURCH_PLANTING_RULES = [
  'Establishing Intercessory and Soul Winning Teams (ISTs) with minimum of 2 members to maximum of 12 to 70 per team that runs throughout the week at a location licensed by the commission but must not contradict with service time of the Ministry at any level.',
  'IST (Intercessory and Soul Winning Teams) must have a Coordinator and an Assistant from a Single team level to Global Level.',
  'There shall be no offerings nor tithe in the IST rather willing contributions for named specified projects.',
  'Membership recommendation letter must be gotten from an IST concerning any Ministerial Obligation that requires verification.',
];

export const CHURCH_PLANTING_HIERARCHY = [
  { ratio: '2 to 70 Members', level: '1 Intercessory & Soul Winning Team (IST)' },
  { ratio: '4 to 16 ISTs', level: 'Satellite Chapel Branch' },
  { ratio: '4 to 16 Satellite Chapels', level: 'Area Headquarters' },
  { ratio: '4 to 16 Areas', level: 'Zonal Headquarters' },
  { ratio: '4 to 16 Zones', level: 'Province Headquarters' },
  { ratio: '4 to 16 Provinces', level: 'Regional Headquarters' },
  { ratio: '6 to 16 Regions', level: 'National Headquarters' },
  { ratio: '4 to 16 Nations', level: 'Continental / International Headquarters' },
  { ratio: '7 Continents', level: 'Global Headquarters' },
];

export const ECCLESIA_MATTERS = [
  {
    title: 'Ordination and Commissioning',
    points: [
      'At the end of each school Impartation prayers shall be made to commission Disciples, Workers, Intercessory Team Leads, Missionaries and Ordain Ministers; Water Baptism is also Encouraged for all members.',
    ],
  },
  {
    title: 'Delegations',
    points: [
      'DISCIPLES are to ensure they make other Disciples',
      'WORKERS are to find a unit in the ministry where they are divinely enabled to serve',
      'INTERCESSORY TEAM LEADS: A well structured Covenant hours of prayer is expected to be going on in the ministry from Global to local level (Sunday to Saturday) uninterrupted.. and it should be coordinated online/offline with kingdom advancement prayers.',
      'MISSIONARIES are assigned tasks in their jurisdiction in the seven mountains of Influence as regards Governance, Economy, Education, Media, Entertainment/Arts, Religion and Family whether with the strategy of Diplomacy, Apologetics, cross cultural relations, citywide or rural Invasions, also to collaborate with the welfare bloc in discipling all participants.',
      'MINISTERS shall be assigned to either Lead a satellite center, assist a leader, head a unit or any other special duty as the calling demands.',
    ],
  },
  {
    title: 'Dedications',
    points: [
      "Baby dedication is due from the eighth day of delivery and can be done by any delegated Minister with prayers and naming the child in God's presence.",
      'Same with dedication of Individuals, Family, Community, house, car, office or any possessions of members.',
      "In a situation where the ministry is invited to a Dedication as an observer by one who is partly a member it's also essential to attend with gifts.",
      'Dedication of any ministry property shall be done by the President or anyone he wishes to delegate.',
    ],
  },
  {
    title: 'Wedding',
    points: [
      "Any Wedding being officiated in the ministry shall go through six months courtship, marriage seminar, without pre-marital sex, Both parent's consent (especially the wife-to-be), traditional and civil rites. Members are also expected to participate with freewill gifts even if the ministry is invited as an observer.",
    ],
  },
  {
    title: 'Burial',
    points: [
      'At the demise of any member or minister or their relative, members are expected to pay a condolence visit to the bereaved family and also physically participate in the funeral. If permitted a BRCKN Minister is meant to officiate the service with freewill donations too even if the ministry is invited as an observer.',
    ],
  },
];

export const GOVERNANCE_OFFICES: GovernanceOffice[] = [
  {
    id: 'vision-bearer',
    order: 1,
    title: 'Office Of The Vision Bearer / President',
    ecclesiasticalAuthority: 'Apostolic & Prophetic Oversight',
    corporateAuthority: 'Chief Executive Officer (CEO)',
    description:
      'The Vision Bearer serves as the spiritual father, chief apostolic steward, and principal executive officer of BRCKN Inc. He provides doctrinal guardianship, visionary direction, and executive leadership, ensuring that all ecclesiastical expressions align with the divine mandate and institutional objectives of the organization.',
  },
  {
    id: 'vice-president',
    order: 2,
    title: 'Office Of The Vice President',
    ecclesiasticalAuthority: 'Co-Laborer in Apostolic Governance',
    corporateAuthority: 'Deputy Chief Executive Officer (DCEO)',
    description:
      'The Vice President supports executive leadership, oversees delegated portfolios, and ensures continuity of governance, spiritual ethics, welfare systems, and leadership harmony.',
  },
  {
    id: 'bot',
    order: 3,
    title: 'Board Of Trustees (BoT)',
    role: 'Custodial, Fiduciary & Legal Oversight Body',
    description:
      "The Board of Trustees holds BRCKN Inc.'s assets and legal interests in trust, ensuring compliance with statutory regulations, safeguarding institutional continuity, and providing fiduciary accountability in line with NGO and CAC requirements.",
  },
  {
    id: 'advisory-board',
    order: 4,
    title: 'Advisory Board',
    role: 'Professional, Technical & Strategic Counsel',
    description:
      'The Advisory Board functions as a consultative body offering expert guidance in law, finance, security, health, technology, human resources, and project execution without interfering with day-to-day ecclesiastical authority.',
  },
];

export const MINISTERIAL_COUNCIL: MinisterialPortfolio[] = [
  {
    code: 'MICAD',
    title: 'Minister In Charge Of Administration',
    mandate: 'Administration & Secretariat',
  },
  {
    code: 'MICAU',
    title: 'Minister In Charge Of Audit',
    mandate: 'Audit, Compliance & Financial Integrity',
  },
  {
    code: 'MICIN',
    title: 'Minister In Charge Of Intercession',
    mandate: 'Intercession & Spiritual Coverage',
  },
  {
    code: 'MICMI',
    title: 'Minister In Charge Of Missions',
    mandate: 'Missions, Evangelism & Church Planting',
  },
  {
    code: 'MICED',
    title: 'Minister In Charge Of Education',
    mandate: 'Education, Training & Doctrine',
  },
  {
    code: 'MICWE',
    title: 'Minister In Charge Of Welfare',
    mandate: 'Welfare & Humanitarian Services',
  },
  {
    code: 'MICME',
    title: 'Minister In Charge Of Media',
    mandate: 'Media, Communications & Public Relations',
  },
];

export const TERRITORIAL_LEVELS: TerritorialLevel[] = [
  { code: 'GC', title: 'Global Coordinator', summary: 'Global oversight across all continents.' },
  { code: 'CC', title: 'Continental Coordinator', summary: 'Continental / international coordination.' },
  { code: 'NC', title: 'National Coordinator', summary: 'National mission and ecclesiastical oversight.' },
  { code: 'RC', title: 'Regional Coordinator', summary: 'Regional coordination of provinces.' },
  { code: 'PC', title: 'Provincial Coordinator', summary: 'Provincial leadership across zones.' },
  { code: 'ZC', title: 'Zonal Coordinator', summary: 'Zonal alignment across areas.' },
  { code: 'AC', title: 'Area Coordinator', summary: 'Area oversight of satellite chapels.' },
  { code: 'BC', title: 'Branch Coordinator', summary: 'Local satellite chapel branch coordination.' },
];

export const OPERATIONAL_WORKFORCE = [
  {
    role: 'Heads Of Units',
    description: 'Provide leadership over specialized service departments and ensure operational excellence.',
  },
  {
    role: 'Missionaries',
    description: 'Execute evangelistic, apostolic, and humanitarian assignments across territories.',
  },
  {
    role: 'Intercessory Coordinators',
    description: 'Ensure continuous prayer coverage and spiritual alignment.',
  },
  {
    role: 'Workers',
    description: 'Serve as trained operational personnel supporting ministry execution.',
  },
];

export const COMMUNITY_TIERS = [
  { label: 'Disciples', description: 'Under structured spiritual formation' },
  { label: 'Members', description: 'Active participants in ministry life' },
  { label: 'Friends', description: 'Partners, collaborators, and supporters' },
];

export const COMPLIANCE_STANDARDS = [
  'Clear separation of governance, management, and operations',
  'Defined fiduciary responsibility of Trustees',
  'Transparent audit and financial reporting systems',
  'Formalized human resource and welfare policies',
  'Documented decision-making and reporting lines',
  'Non-profit, non-dividend organizational framework',
];

export const GOVERNING_PRINCIPLES = [
  'Apostolic-Evangelistic authority with institutional accountability',
  'Servant leadership within bureaucratic order',
  'Transparency, stewardship, and compliance',
  'Scalability for global missions and humanitarian impact',
];

/** Operational Manual policies documented for the Members & Staff Area (log-in only) */
export const OPERATIONAL_MANUAL_POLICIES = [
  {
    title: 'Appointments and Employment',
    points: [
      'All Appointments shall be made known to the Appointee through a written letter by the Board of Trustees Approval.',
      'Employments shall either be on the condition of Full-Time, Part-Time, Contract or Volunteering Conditions after necessary Interviews.',
    ],
  },
  {
    title: 'Resignation and Retirement',
    points: [
      "At any point of decisive resignation, the appointee should duly inform the ministry by a written letter one month before leaving either stepping down or total exit from the ministry's covering.",
      'All serving at different levels except the Vision Bearers/President/Vice President are to retire from active service by age of 65yrs so as to enable them put their houses in order, serve as Supervisory Elders to the next generation or pursue any legacy project as they so wish. Retirees shall be sent forth based on the cadre of their service to the commission and all benefits paid off as agreed by the BoT.',
    ],
  },
  {
    title: 'Guest Invitation',
    points: [
      'Any Satellite center inviting guest ministers or a minister/appointee under BRCKN INC. being invited elsewhere must have to get permission from the BoT by writing.',
    ],
  },
  {
    title: 'Handover',
    points: [
      'At an Event of Sack, Suspension, Resignation, Retirement or Death, an Appointee is meant to handover to another with all necessary documents and official gadgets/devices in their possession. The Vision Bearer/President through the leading of the Holy Spirit appoints who takes over from him and approves every appointment globally in the ministry.',
    ],
  },
  {
    title: 'Finance & Remuneration Framework',
    points: [
      'Revenue: Offerings / Tithes / Partnerships / Media Monetization and more future prospects.',
      'Expenditures: Ministerial Programs, Welfares, Evangelical Missions and Kingdom Projects.',
      'Audit: Monthly Internal Audit and Yearly External Audit.',
      'Remuneration Plan: Salary for Full Time Staff; Incentives for Part-time Staff; General Seasonal Welfare Packages for all Disciples, Members and Friends; Pay off for Contract Staff; Allowances (optional) for BoT and AB; Health Insurance, Retirement Benefits and Subsidies for full-time staff and their families.',
    ],
  },
  {
    title: 'Review of the Operational Manual',
    points: [
      "This Operational Manual is subject to review after every 10 years starting from the Ministry's Commencement (27th October 2017). It shall all be according to Scriptural Principles, Godly Moral Standards, The Revelation of Jesus Christ and the Visionary Structure of The BREACH REPAIRERS Mandate. — William Opara, Vision Bearer.",
    ],
  },
];

export const BANKING_DETAILS = {
  accountName: 'BREACH REPAIRERS CHRIST KINGDOM NETWORK INC.',
  accountNumber: '3640081775',
  bank: 'ECO BANK',
  note: 'All giving accounts are verified official channels. Please include your name and giving purpose in the transfer reference where applicable.',
};

export interface GivingAccountField {
  label: string;
  value: string;
  copyable?: boolean;
}

export interface GivingAccountGroup {
  id: 'local' | 'usd' | 'eur' | 'gbp' | 'crypto';
  currency: string;
  title: string;
  subtitle: string;
  fields: GivingAccountField[];
}

export const GIVING_ACCOUNTS: GivingAccountGroup[] = [
  {
    id: 'local',
    currency: 'NGN',
    title: 'Local Account (Nigeria)',
    subtitle: 'Domestic Naira transfers for offerings, tithes, and partnership',
    fields: [
      { label: 'Account Name', value: 'BREACH REPAIRERS CHRIST KINGDOM NETWORK INC.' },
      { label: 'Account Number', value: '3640081775', copyable: true },
      { label: 'Bank Name', value: 'ECO BANK' },
    ],
  },
  {
    id: 'usd',
    currency: 'USD',
    title: 'United States Dollar',
    subtitle: 'International USD ACH & Wire Transfers',
    fields: [
      { label: 'Account Name', value: 'William Chidinma Opara' },
      { label: 'Account Number', value: '214856058214', copyable: true },
      { label: 'Bank Name', value: 'LEAD BANK' },
      { label: 'ACH Routing', value: '101019644', copyable: true },
      { label: 'Wire Routing', value: '101019644', copyable: true },
      { label: 'Account Type', value: 'CHECKING' },
      { label: 'Bank Address', value: '1801 Main St., Kansas City, MO 64108' },
    ],
  },
  {
    id: 'eur',
    currency: 'EUR',
    title: 'Euro',
    subtitle: 'International SEPA & SWIFT EUR Transfers',
    fields: [
      { label: 'Account Name', value: 'William Chidinma Opara' },
      { label: 'Bank Name', value: 'Clear Junction Limited' },
      { label: 'SWIFT Code', value: 'CLJUGB21XXX', copyable: true },
      { label: 'IBAN', value: 'GB61CLJU04130768592649', copyable: true },
      {
        label: 'Bank Address',
        value: '4th Floor Imperial House, 15 Kingsway, London, United Kingdom, WC2B 6UN',
      },
    ],
  },
  {
    id: 'gbp',
    currency: 'GBP',
    title: 'Pounds Sterling',
    subtitle: 'UK Domestic & International GBP Transfers',
    fields: [
      { label: 'Account Name', value: 'William Chidinma Opara' },
      { label: 'Account Number', value: '68592649', copyable: true },
      { label: 'Bank Name', value: 'Clear Junction Limited' },
      { label: 'Sort Code', value: '04-13-07', copyable: true },
      {
        label: 'Bank Address',
        value: '4th Floor Imperial House, 15 Kingsway, London, United Kingdom, WC2B 6UN',
      },
    ],
  },
  {
    id: 'crypto',
    currency: 'USDT',
    title: 'Cryptocurrency — USDT (BEP20)',
    subtitle: 'Send USDT strictly on the BNB Smart Chain (BEP20) network',
    fields: [
      { label: 'Token / Network', value: 'USDT (BEP20)' },
      {
        label: 'Wallet Address',
        value: '0x21648A02cf6Fa4a345e5F057102A9181DBf504Ab',
        copyable: true,
      },
    ],
  },
];

export const CONTACT_PLACEHOLDERS = {
  email: 'breachrepairersinfo@gmail.com',
  phone: '+2349067562019',
  phoneDisplay: '+234 906 756 2019',
  phoneNote: 'Direct Call, Text or WhatsApp',
  whatsappUrl: 'https://wa.me/2349067562019',
  address:
    'Opposite National primary health care center off bus stop 8 old road Nekede, Owerri, Imo State, Nigeria',
};

export const VERIFIED_TESTIMONIES = [
  {
    id: 'test-chidinma',
    title: 'My Testimony — Instant Healing',
    category: 'Healing & Deliverance',
    author: 'Sis Chidinma A.',
    location: 'Old Road Nekede',
    submittedAt: 'August 2026',
    body: `On the 7th of August 2026 I woke-up in the morning and saw that my monthly flow has come; other days I use to cry over it but this time, I changed it into praises. I sang for 3 hours, so I became exhausted. I made a switched to the songs on my flash drive.
Listening to worship songs, I fell asleep. When I woke-up from the quick nap, I noticed on the left side of my body was so painful that I can’t lift nor walk properly, so I called my brother and explained everything to him. He asked his wife to take me to the Man of God, Pastor Williams. Reaching there, everything changed and the pastor made a declaration that today, I will not feel the pain and I won’t see it again, that same day I got my healing. Thank you Lord Jesus Christ.`,
  },
  {
    id: 'test-ifeoma',
    title: 'Testimony of Healing (English Version)',
    category: 'Healing & Deliverance',
    author: 'Sister Ifeoma .O',
    submittedAt: 'August 2026',
    body: `My Father was diagnosed of prostrate Issue ,he was put on catheter and drugs to always come back every 2weeks at a point he got tired because there was no Improvement.. we got referred to another person who handles such issue to no avail.. Then on the Last Sunday Evening of Sacrifice in August 2026 during the High Praise when Pastor William Opara told us to ask God whatever we desire I presented my Dad's case and the next time we got to the hospital till now the catheter has been removed; he has been urinating on his own freely without hitches.. Thank you Jesus`,
  },
  {
    id: 'test-clara',
    title: 'Testimony on Divine Protection',
    category: 'Divine Protection',
    author: 'CLARA. E',
    submittedAt: '70-Day Fasting Programme',
    imageUrl: 'https://i.ibb.co/7tkcJjz9/baby.jpg',
    body: `During the just concluded 70days Fasting we had at Breach Repairers Christ Kingdom Network Inc.

My Little son of 1yr old Left our Flat and climbed the general- porous staircase and as we searched was found at the Last Floor of a 2 storey building; he got there without supervision or anyone around..

I'm grateful to God for saving his life from death, should he had missed a step it would have been fatal..

HALLELUYAH!!`,
  },
  {
    id: 'test-job',
    title: 'Miraculous New Role & Open Door',
    category: 'Provision & Open Doors',
    author: 'Sis. Ifeoma',
    submittedAt: 'December 14',
    imageUrl: 'https://i.ibb.co/bj5KK2Zn/Whats-App-Image-2026-12-29-at-2-20-43-AM.jpg',
    body: `Good afternoon, Sir.

Sir, it has happened again! I have a testimony.
Before our conference started on the 3rd , I came to you to pray for me for another job. You said it would come, though I might not do it for long, but it would elevate me to something bigger.

After the prayers, I continued trusting God. Interestingly, a friend I previously worked with at a radio station called and said, “God has answered your prayers.” She had secured a managerial position with a real estate company and wanted me to join her.

I met with her and the MD on Friday and explained that, following my younger brother’s kidnapping incident earlier this year, I wasn’t comfortable going for property inspections. I declined and but I can help her post their videos on my status if I see a client we deal
To God’s glory, this morning, December 14th, I was asked to resume as a Business Development Executive, on same salary and without inspection duties. The MD agreed to my terms
Sir, God answered in a way that accommodated my concern.
Thank you Jesus
Thank you daddy`,
  },
];
