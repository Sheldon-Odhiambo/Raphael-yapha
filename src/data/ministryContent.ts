export const MEDIA_ASSETS = {
  heroPortrait:
    'https://res.cloudinary.com/di15s67o/image/upload/v1795521998/yy_sddit4.jpg',
  pastoralCouple:
    'https://res.cloudinary.com/di15s67o/image/upload/v1795530605/leadpastor_and_wif_e_bmiywi.jpg',
  worshipSanctuary:
    'https://res.cloudinary.com/di15s67o/image/upload/v1795549629/worshipp_ohrtny.jpg',
  stewardshipSanctuary:
    'https://res.cloudinary.com/di15s67o/image/upload/v1795549629/fhg_mfbhd1.jpg',
  churchGathering:
    'https://res.cloudinary.com/di15s67o/image/upload/v1795554600/church_opyoaw.jpg',
  ministryOversight:
    'https://res.cloudinary.com/di15s67o/image/upload/v1795681966/y1_rtnnfl.jpg',
  pastoralCare:
    'https://res.cloudinary.com/di15s67o/image/upload/v1795681968/y2_x48mrm.jpg',
  charityOutreach:
    'https://res.cloudinary.com/di15s67o/image/upload/v1795522026/y3_n9hnys.jpg',
  missionsHorizon:
    'https://res.cloudinary.com/di15s67o/image/upload/v1795522015/y4_o0u6pf.jpg',
  officePortrait:
    'https://res.cloudinary.com/di15s67o/image/upload/v1796128715/IMG_0159_1_wchevb.jpg',
  sermonPulpit:
    'https://res.cloudinary.com/di15s67o/image/upload/v1795549043/yyyy_kbip70.jpg',
  fieldMinistryGathering:
    'https://res.cloudinary.com/di15s67o/image/upload/v1796128444/sdsdsdssd_ebhzlc.jpg',
  fieldOutreachMoment:
    'https://res.cloudinary.com/di15s67o/image/upload/v1796128444/WhatsApp_Image_2026-12-01_at_15.02.52_dy8hv8.jpg',
  fieldFellowshipMoment:
    'https://res.cloudinary.com/di15s67o/image/upload/v1796127014/WhatsApp_Image_2026-12-01_at_14.51.30_ydpdec.jpg',
  fieldStewardshipMoment:
    'https://res.cloudinary.com/di15s67o/image/upload/v1796127012/pp_ryfarm.jpg',
  churchEmblem:
    'https://res.cloudinary.com/di15s67o/image/upload/v1793788980/Living_Springs_Illuminated_Emblem-removebg-preview_nrlfxm.png',
} as const;

export interface HeroSlide {
  src: string;
  alt: string;
  caption: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: MEDIA_ASSETS.heroPortrait,
    alt: 'Raphael Yapha ministering in deep navy tailoring',
    caption: 'Overseer · Living Springs Sanctuary',
  },
  {
    src: MEDIA_ASSETS.officePortrait,
    alt: 'Raphael Yapha in pastoral ministry portrait',
    caption: 'Revealing Jesus, Empowering Destinies',
  },
  {
    src: MEDIA_ASSETS.pastoralCare,
    alt: 'Raphael Yapha in pastoral fellowship and mentorship',
    caption: 'Pastoral Care & Generational Discipleship',
  },
  {
    src: MEDIA_ASSETS.ministryOversight,
    alt: 'Raphael Yapha leading church ministry and leadership governance',
    caption: 'Whole-Body Ministry & Leadership Stewardship',
  },
  {
    src: MEDIA_ASSETS.charityOutreach,
    alt: 'Raphael Yapha serving through charity and community compassion',
    caption: 'Practical Compassion & Community Relief',
  },
];

export interface FieldGalleryItem {
  id: string;
  src: string;
  alt: string;
  label: string;
  caption: string;
}

export const FIELD_GALLERY: FieldGalleryItem[] = [
  {
    id: 'field-gathering',
    src: MEDIA_ASSETS.fieldMinistryGathering,
    alt: 'Raphael Yapha ministering during a church and leadership gathering',
    label: 'Ministry Oversight',
    caption: 'Word, worship, and leadership alignment across the Church Families.',
  },
  {
    id: 'field-outreach',
    src: MEDIA_ASSETS.fieldOutreachMoment,
    alt: 'Community compassion and charity outreach moment',
    label: 'Charity & Relief',
    caption: 'Demonstrating the love of Christ through practical community care.',
  },
  {
    id: 'field-fellowship',
    src: MEDIA_ASSETS.fieldFellowshipMoment,
    alt: 'Missions and covenant fellowship engagement',
    label: 'Missions & Fellowship',
    caption: 'Strengthening local assemblies, households, and ministry workers.',
  },
  {
    id: 'field-stewardship',
    src: MEDIA_ASSETS.fieldStewardshipMoment,
    alt: 'Raphael Yapha engaged in community stewardship and outreach',
    label: 'Stewardship & Impact',
    caption: 'Building sustainable community and generational Kingdom legacy.',
  },
];

export const LINKS = {
  youtubeChannel: 'https://www.youtube.com/@Pst.Raphael_Yapha',
  instagram: 'https://www.instagram.com/',
  facebook: 'https://www.facebook.com/',
  tiktok: 'https://www.tiktok.com/',
  livingSpringsChapel: '#living-springs',
  overseerEmail: 'overseeroffice@livingspringschapel.org',
} as const;

export interface ConvictionItem {
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export const CORE_CONVICTIONS: ConvictionItem[] = [
  {
    index: '01.',
    title: 'Word & Sound Doctrine',
    subtitle: 'Scriptural Foundation',
    description:
      'Expository preaching grounding believers in the full counsel of Scripture, cultivating discernment, doctrinal clarity, and daily obedience to Christ.',
  },
  {
    index: '02.',
    title: 'Revealing Jesus, Empowering Destinies',
    subtitle: 'Whole-Body Leadership',
    description:
      'Collaborative leadership across the Workforce Council, 12 Church Families, 9 Service Groups, and 13 Ministry Wings—equipping every saint for ministry.',
  },
  {
    index: '03.',
    title: 'Generational Legacy',
    subtitle: 'Covenant Continuity',
    description:
      'Intentional discipleship connecting children, youth, marriages, and elders so faith, character, and spiritual inheritance endure across households.',
  },
  {
    index: '04.',
    title: 'Practical Compassion',
    subtitle: 'Mercy in Action',
    description:
      'Demonstrating the love of Christ beyond the sanctuary through community relief, hospital care, education support, and sustained local and global missions.',
  },
];

export interface StrategicPillar {
  label: string;
  detail: string;
}

export const STRATEGIC_HORIZON_PILLARS: StrategicPillar[] = [
  {
    label: 'Accredited Bible Training',
    detail:
      'Structured theological formation and leadership institutes preparing pastors, elders, and ministry workers with sound biblical literacy.',
  },
  {
    label: 'Global Digital Broadcasts',
    detail:
      'Extending expository teaching, doctrinal study clinics, and worship gatherings from Maasai Lodge Road to believers worldwide.',
  },
  {
    label: 'Practical Compassion Outreach',
    detail:
      'Expanding sustained community relief, hospital visitation, scholarship care, and church-planting missions through 2033.',
  },
];

export interface SermonSeries {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  scriptureFocus: string;
  imageUrl: string;
  imageAlt: string;
  youtubeUrl: string;
  themes: string[];
}

export const SERMON_SERIES: SermonSeries[] = [
  {
    id: 'disciples-order',
    title: 'Disciples Order Series',
    kicker: 'Foundations · Spiritual Maturity',
    summary:
      'An expository walk through the posture, discipline, and daily rhythms of a believer formed after the pattern of Christ—moving from casual attendance to rooted discipleship.',
    scriptureFocus: 'Luke 9:23 · Ephesians 4:11–16',
    imageUrl: MEDIA_ASSETS.officePortrait,
    imageAlt: 'Raphael Yapha teaching on spiritual maturity and discipleship',
    youtubeUrl: LINKS.youtubeChannel,
    themes: [
      'The Posture of a True Disciple',
      'Rooted in the Apostolic Word',
      'Accountability within the Church Family',
    ],
  },
  {
    id: 'divine-stewardship',
    title: 'Divine Stewardship Series',
    kicker: 'Leadership · Faithful Service',
    summary:
      'Biblical instruction on stewarding grace, time, households, and ministry assignments with integrity—recognizing that every gift is entrusted for the building of the Body.',
    scriptureFocus: '1 Corinthians 4:1–2 · 1 Peter 4:10',
    imageUrl: MEDIA_ASSETS.sermonPulpit,
    imageAlt: 'Raphael Yapha preaching at the pulpit during the Divine Stewardship Series',
    youtubeUrl: LINKS.youtubeChannel,
    themes: [
      'Faithfulness in Hidden Assignments',
      'Stewarding Grace Across Generations',
      'Integrity in Ministry & Marketplace',
    ],
  },
  {
    id: 'kingdom-mandate',
    title: 'Kingdom Mandate Series',
    kicker: 'Missions · Purpose & Impact',
    summary:
      'Unpacking the call of the local church to reveal Christ in every sphere of society—uniting sound doctrine, prayer, and compassionate outreach for generational transformation.',
    scriptureFocus: 'Matthew 28:18–20 · Isaiah 61:1–4',
    imageUrl: MEDIA_ASSETS.missionsHorizon,
    imageAlt: 'Raphael Yapha ministering on missions and Kingdom impact',
    youtubeUrl: LINKS.youtubeChannel,
    themes: [
      'Revealing Jesus in Word and Deed',
      'Building Christ-Centered Families',
      'Advancing the 2026–2033 Horizon',
    ],
  },
  {
    id: 'sound-doctrine-prayer',
    title: 'Sound Doctrine & Prayer Series',
    kicker: 'Exposition · Midweek Clinic',
    summary:
      'Verse-by-verse teaching from the weekly Doctrinal Study & Prayer Clinic—anchoring believers in the full counsel of Scripture and sustained, faith-filled intercession.',
    scriptureFocus: '2 Timothy 3:16–17 · Colossians 4:2',
    imageUrl: MEDIA_ASSETS.worshipSanctuary,
    imageAlt: 'Worship and prayer gathering inside Living Springs Sanctuary',
    youtubeUrl: LINKS.youtubeChannel,
    themes: [
      'Rightly Dividing the Word of Truth',
      'Disciplines of Corporate Intercession',
      'Standing Firm in Discernment',
    ],
  },
];

export interface WorshipService {
  day: string;
  time: string;
  title: string;
  description: string;
}

export const WORSHIP_SCHEDULE: WorshipService[] = [
  {
    day: 'Sundays',
    time: '9:00 AM EAT',
    title: 'Main Celebration & Livestream',
    description:
      'Corporate worship, expository preaching of Scripture, family dedication, and live YouTube broadcast from the sanctuary.',
  },
  {
    day: 'Wednesdays',
    time: '6:00 PM EAT',
    title: 'Doctrinal Study & Prayer Clinic',
    description:
      'Deep verse-by-verse teaching, biblical Q&A, and fervent midweek intercession for households and nations.',
  },
];

export type MinistrySphereCategory =
  | 'Church Ministry'
  | 'Charity & Mercy'
  | 'Missions & Outreach';

export interface MinistrySphere {
  id: string;
  index: string;
  category: MinistrySphereCategory;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  highlights: string[];
  actionLabel: string;
  actionPurpose:
    | 'Speaking Invitation'
    | 'Charity & Missions'
    | 'Pastoral Guidance'
    | 'Prayer Request';
}

export const MINISTRY_SPHERES: MinistrySphere[] = [
  {
    id: 'church-oversight',
    index: '01.',
    category: 'Church Ministry',
    title: 'Running the Ministry & Whole-Body Governance',
    description:
      'Providing spiritual oversight, doctrinal direction, and structured leadership across Living Springs Chapel International—uniting pastors, trustees, and ministry workers in shared stewardship.',
    imageUrl: MEDIA_ASSETS.ministryOversight,
    imageAlt: 'Raphael Yapha overseeing church ministry and leadership counsel',
    highlights: [
      'Workforce Council, Board of Trustees, and Pastoral Team alignment',
      '12 Church Families, 9 Service Groups, and 13 Ministry Wings',
      'Accredited Bible training and leadership formation institutes',
    ],
    actionLabel: 'Connect on Ministry Leadership',
    actionPurpose: 'Speaking Invitation',
  },
  {
    id: 'pastoral-care',
    index: '02.',
    category: 'Church Ministry',
    title: 'Pastoral Care, Discipleship & Family Formation',
    description:
      'Shepherding individuals and households across every season of life—anchoring marriages, mentoring youth and children, and strengthening believers through biblical counsel and prayer.',
    imageUrl: MEDIA_ASSETS.pastoralCare,
    imageAlt: 'Raphael Yapha in pastoral care and teaching fellowship',
    highlights: [
      'Marriage enrichment, family dedication, and household mentorship',
      'Generational discipleship bridging elders, young adults, and children',
      'One-on-one pastoral guidance and midweek prayer clinic care',
    ],
    actionLabel: 'Request Pastoral Guidance',
    actionPurpose: 'Pastoral Guidance',
  },
  {
    id: 'charity-compassion',
    index: '03.',
    category: 'Charity & Mercy',
    title: 'Charity, Benevolence & Community Relief',
    description:
      'Extending the tangible mercy of Christ beyond the sanctuary walls through organized benevolence, hospital visitation, educational support, and practical assistance for vulnerable families.',
    imageUrl: MEDIA_ASSETS.charityOutreach,
    imageAlt: 'Raphael Yapha engaged in community charity and benevolence ministry',
    highlights: [
      'Community food, clothing, and household relief distributions',
      'Hospital care, bereavement support, and medical assistance',
      'School-fee bursaries, mentorship, and widow and orphan care',
    ],
    actionLabel: 'Partner in Charity Outreach',
    actionPurpose: 'Charity & Missions',
  },
  {
    id: 'missions-outreach',
    index: '04.',
    category: 'Missions & Outreach',
    title: 'Apostolic Missions & Global Gospel Outreach',
    description:
      'Mobilizing teams and resources for Gospel crusades, rural and urban church planting, pastors’ strengthening conferences, and global digital broadcasts toward the 2026–2033 horizon.',
    imageUrl: MEDIA_ASSETS.missionsHorizon,
    imageAlt: 'Raphael Yapha ministering in Gospel missions and outreach',
    highlights: [
      'Regional Gospel crusades, campus outreach, and rural missions',
      'Equipping local pastors and planting healthy Bible-believing churches',
      'Global digital broadcasts reaching believers across borders',
    ],
    actionLabel: 'Invite or Partner in Missions',
    actionPurpose: 'Charity & Missions',
  },
];

