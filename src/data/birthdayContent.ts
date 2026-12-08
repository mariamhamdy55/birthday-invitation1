export interface ChapterMeta {
  id: string;
  index: number;
  shortLabel: string;
  title: string;
}

export const CHAPTERS: ChapterMeta[] = [
  { id: 'cover', index: 0, shortLabel: '01', title: 'Cover' },
  { id: 'invite', index: 1, shortLabel: '02', title: 'Invite' },
  { id: 'plan', index: 2, shortLabel: '03', title: 'Plan' },
  { id: 'dress', index: 3, shortLabel: '04', title: 'Dress Code' },
  { id: 'gift', index: 4, shortLabel: '05', title: 'Gift' },
  { id: 'wishes', index: 5, shortLabel: '06', title: 'Wishes' },
  { id: 'location', index: 6, shortLabel: '07', title: 'Location' },
  { id: 'finale', index: 7, shortLabel: '08', title: 'Finale' },
];

export const ASSETS = {
  sunburstBg: '/assets/birthday/crops/sunburst-bg.png',
  ovalStamp: '/assets/birthday/crops/oval-stamp.png',
  parchmentBg: '/assets/birthday/crops/parchment-bg.jpg',
  cakeStars: '/assets/birthday/crops/cake-stars.png',
  catGlasses: '/assets/birthday/crops/cat-glasses.png',
  cupcakeFlame: '/assets/birthday/crops/cupcake-flame.png',
  babyHat: '/assets/birthday/crops/baby-hat.png',
  catWinkPolka: '/assets/birthday/crops/cat-wink-polka.png',
  catPlaidWhiskers: '/assets/birthday/crops/cat-plaid-whiskers.png',
  heartBalloon: '/assets/birthday/crops/heart-balloon.png',
  catWinkWavy: '/assets/birthday/crops/cat-wink-wavy.png',
  outfitWoman: '/assets/birthday/crops/outfit-woman.png',
  outfitMan: '/assets/birthday/crops/outfit-man.png',
  balloonsHand: '/assets/birthday/crops/balloons-hand.png',
  walletCash: '/assets/birthday/crops/wallet-cash.png',
  giftBox: '/assets/birthday/crops/gift-box.png',
  curlyArrow: '/assets/birthday/crops/curly-arrow.png',
  catStripedWhiskers: '/assets/birthday/crops/cat-striped-whiskers.png',
  estroPhoto: '/assets/birthday/crops/estro-photo.png',
  mapPin: '/assets/birthday/crops/map-pin.png',
  calendarIcon: '/assets/birthday/crops/calendar-icon.png',
  
  projectZip: '/downloads/happy-birthday-react-app.zip',
  projectZipApi: '/api/download-project-zip',
} as const;

export const PLAN_ITEMS = [
  'get ready and look handsome.',
  'lets head to our special spot.',
  'enjoy the view together.',
  'delicious food. good vibes.',
  'celebration&gift reveal.',
  'photooooooos.',
] as const;

export const DRESS_SWATCHES = [
  { name: 'Deep Burgundy', hex: '#6A151B', note: 'Her top & his quarter-zip' },
  { name: 'Midnight Black', hex: '#181818', note: 'Belted A-line skirt, trousers & boots' },
  { name: 'Crisp Ivory', hex: '#FAF6EE', note: 'Clean collared shirt accent' },
] as const;

export const WISHES_SENTENCES = [
  'Happy birthday to the most amazing man, my wonderful fiancé!',
"Thank you for all the happiness, comfort, and laughter you've brought into my life.",
"Having you by my side is truly one of the most beautiful things in my life, and I'm grateful for you every single day.",
"For all these years, you've been my everything, my best friend, and the person I can tell all my secrets to.",
'No one has ever been loved by me the way you are, and no one ever will.',
"I love you so much, habibi. I can't imagine my life without you. You are my sweetheart, and I can't wait for our future together!",
] as const;

export const EVENT_DETAILS = {
  venueName: 'Estro',
  timeLabel: '4PM',
  dateLabel: '30.12.2026',
  targetIso: '2026-12-30T16:00:00',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Estro+Rooftop+Restaurant',
} as const;
