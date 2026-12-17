// All content comes from Ree's public Vagaro and My Salon Suite pages (Dec 17, 2026).
// Descriptions are her wording, trimmed for length. Reviews are verbatim.

export const BOOKING_URL = 'https://www.vagaro.com/reespectwellness';
export const PHONE = '303-819-0866';
export const EMAIL = 'reespectwellness@gmail.com';
export const TIMEZONE = 'America/Denver';

// 0 = Sunday. Open days only; times in 24h minutes.
export const HOURS = Object.freeze({
  2: { open: 600, close: 990 },
  3: { open: 600, close: 990 },
  5: { open: 600, close: 990 },
  6: { open: 600, close: 990 },
});

export const DAY_NAMES = Object.freeze([
  'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday',
]);

export const BODY_SERVICES = Object.freeze([
  {
    id: 'massage',
    art: 'massage',
    name: 'Massage Therapy',
    options: [
      { label: '60 min', price: 'from $125' },
      { label: '90 min', price: 'from $165' },
    ],
    description:
      'Therapeutic relaxing Swedish or deep tissue massage with customized pressure tailored to your needs. Relieves tension, improves circulation, reduces stress and enhances flexibility.',
  },
  {
    id: 'hotstone',
    art: 'hotstone',
    name: 'Hot Stone Massage',
    options: [{ label: '80 min', price: '$150' }],
    description:
      'Heated stones glide across your muscles and rest on key areas of your body to melt away tension. Leave feeling warm, rejuvenated and harmonized.',
  },
  {
    id: 'lymph',
    art: 'lymph',
    name: 'Lymphatic Drainage',
    options: [
      { label: '30 min', price: '$85' },
      { label: '60 min', price: '$140' },
    ],
    description:
      'Specialized hand techniques promote lymphatic fluid movement, improving circulation and reducing swelling. The 60-minute session includes 10 minutes on the vibration plate.',
  },
  {
    id: 'cupping',
    art: 'cupping',
    name: 'Cupping',
    options: [{ label: '30 min', price: '$75' }],
    description:
      'A traditional healing practice. Suction promotes blood flow and relieves muscle tension and knots, and can improve skin elasticity.',
    note: 'Cupping may cause temporary bruising to the treated area.',
  },
  {
    id: 'shockwave',
    art: 'shockwave',
    name: 'Shockwave',
    options: [{ label: '20 min', price: '$100' }],
    description:
      'High-pressure waves support natural healing in injured tissue by breaking down scar tissue, enhancing blood flow and stimulating cell repair.',
    note: 'Not suitable for heart conditions, pregnancy, or a history of seizures.',
  },
  {
    id: 'stretching',
    art: 'stretching',
    name: 'Stretching',
    options: [{ label: '30 min', price: '$50' }],
    description:
      'Enhances flexibility, improves range of motion and reduces muscle tension. Aids injury prevention, relaxation and recovery after exercise.',
    note: 'Wear flexible clothing such as shorts or leggings.',
  },
  {
    id: 'tmj',
    art: 'tmj',
    name: 'TMD / TMJ',
    options: [{ label: '30 min', price: 'from $75' }],
    description:
      'For clicking, headaches, inflammation, pain or stiffness of the jaw. Special techniques break down scar tissue and relieve the muscles of the face, head and neck.',
    note: 'Gloves are worn when working inside the mouth.',
  },
]);

export const MIND_SERVICES = Object.freeze([
  {
    id: 'listening',
    name: 'Empathetic Listening',
    options: [{ label: '30 min', price: '$80' }],
    description:
      'Express your thoughts and feelings freely, without the pressure of solutions or interruptions. A safe, non-judgmental space where you feel heard, supported and understood.',
  },
  {
    id: 'transformation',
    name: 'Transformation Consultant',
    options: [{ label: '60 min', price: 'from $160' }],
    description:
      'A partnership to clarify your personal, professional, relationship or spiritual goals, with actionable strategies and one-on-one support for growth, accountability and empowerment.',
    note: 'For people who are committed to their goals.',
  },
]);

export const REVIEWS = Object.freeze([
  {
    name: 'Kristen H.',
    date: 'Nov 2026',
    text: 'This is a wellness massage that heals your mind body soul. It’s an experience like no other massage can give you. Arishe is gifted with the touch of healing your body where it needs it. This is where you should seek your health and wellness sessions weekly. There is no substitute. Arishe is a blessing to the health and wellness industry.',
  },
  {
    name: 'Christopher E.',
    date: 'Jul 2026',
    text: 'Ari she is a Godsend! Finally found a therapist with excellent instincts and insight into what’s truly is causing you discomfort and works to rectify the situation. Although she does all types of massage, if your like me and have sport related injuries, she excels in that department. I am confident in her ability to fix just about anything. Thanks again!',
  },
  {
    name: 'Damian H.',
    date: 'Mar 2026',
    text: 'Arishe is the best massage therapist in Colorado. Hands down. She has been instrumental in my recovery from being rear ended. Excellent Therapist',
  },
  {
    name: 'Michael L.',
    date: 'Mar 2026',
    text: 'Incredible massage therapist. Very knowledgeable, kind and respectful. Throughough and professional massage',
  },
  {
    name: 'Laura B.',
    date: 'Jan 2026',
    text: 'If you have not experienced a massage by Arishe, you are missing out! She is extremely intuitive, knows exactly what your body needs and beyond that, as a coach, she know where you are storing past “ick, trauma, or unhealed issues” within your body! You guys, she’s got you!',
  },
  {
    name: 'Laura B.',
    date: 'Jan 2026',
    text: 'Thank you for always listening to my needs. For being gentle with my body when needed and gentle with my heart always. You are a very blessed and unique woman with a gift that will heal many in your path. If they are lucky to find you, they will see a new version of themselves through your healing!',
  },
]);

export const ARRIVAL_STEPS = Object.freeze([
  { title: 'Second entry door', text: 'At 5150 E Arapahoe Rd, head to the second entry door of My Salon Suite.' },
  { title: 'Directory box', text: 'You’ll find a directory box on your right-hand side.' },
  { title: 'Search Suite 117', text: 'Tap the box and search for Arishe Price or suite #117.' },
  { title: 'Buzz in', text: 'Tap her name to call. Ree will promptly buzz you in.' },
]);

// Vagaro rating summary (all categories 5 of 5 on Dec 17, 2026).
export const RATINGS = Object.freeze({
  overall: 5.0,
  count: 6,
  categories: ['Overall', 'Punctuality', 'Value', 'Service'],
});
