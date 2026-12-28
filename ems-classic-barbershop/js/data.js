// Everything on the page comes from Em's own website, Booksy page, posters or Instagram.
// Collected Dec 27, 2026. Prices are as listed on Booksy that day.

export const BOOKING_URL = 'https://emsclassicbarbershop.booksy.com/';
export const TIMEZONE = 'America/Denver';
export const DAY_NAMES = Object.freeze(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']);

const h = (open, close) => Object.freeze({ open: open * 60, close: close * 60 });
/** Index = weekday (0 = Sunday). null = closed. Minutes past midnight. */
export const HOURS = Object.freeze([h(14, 19), null, null, h(12, 20), h(12, 20), h(16, 20), h(11, 21)]);

export const MENU = Object.freeze([
  {
    title: 'Hair and Beard!',
    items: [
      { name: 'First Visit Haircut!', price: '$55+', time: '1h 15min', flag: 'New here? Start with this one', text: 'All first time visitors book this one. It gives a bit of extra time for a thorough consultation, and includes a rinse, condition, neck and shoulder massage, and a hot lather neck shave.' },
      { name: 'Em’s Classic Haircut', price: '$55', time: '45min', text: 'Blow dry, style and a hot lather neck shave. “No frills, just solid service and an expert cut leaving you refreshed and ready to conquer the week.”' },
      { name: 'Senior / Student / Servicemen', price: '$50', time: '45min', text: 'Over 65, currently in school, or active or retired military, EMT, fire or police. Includes a blow dry, style and hot lather neck shave.' },
      { name: 'Kiddo Cut', price: '$30', time: '30min', text: 'Kids under 10 years of age. Designs are extra.' },
      { name: 'Beard Sculpt', price: '$30', time: '30min', text: 'A Reuzel Refresh, hydrating foam and a blow dry. “Expertly sculpted and trimmed at any length and texture!”' },
      { name: 'Old School Head Shave!', price: '$55', time: '45min', text: '“No school like the old school!” Hot lather, hot towels, massaging movements, Reuzel aftershave and cologne, and a cold refreshing towel to finish.' },
      { name: 'Old School Face Shave!', price: '$55', time: '45min', text: 'A thorough skin evaluation, hot towels, hot lather, massage, cold towel and Reuzel aftershave to finish.' },
      { name: 'Grey Blend Color!', price: '$35', time: '15min', text: '“Seamlessly blend the entire head for a sultry salt and pepper look.” Works on beards and hair.' },
      { name: 'In and Out!', price: '$35', time: '30min', text: 'Returning clients only, and only when Em has told you to book it. A quick clean up without “all the fru fru stuff.”' },
    ],
  },
  {
    title: 'Spa Day!',
    items: [
      { name: 'Full Service Scalp Treatment!', price: '$45', time: '40min', text: 'Menthol and eucalyptus, scalp rubs, hot towels, steam, “and a nap in the shampoo bowl. Let us pamper you!!”' },
      { name: 'The Works Wax', price: '$30', time: '15min', text: 'Nose, eyebrows, and ears waxed with skill and precision.' },
      { name: 'Eyebrow Waxing', price: '$10', time: '5min', text: 'A clean up of unruly hairs and natural shape.' },
      { name: 'Nose Wax', price: '$10', time: '5min', text: 'Quick, with skill and precision.' },
      { name: 'Ear Waxing!', price: '$10', time: '5min', text: '“Can you hear me now??? Clear out those ears in style.”' },
    ],
  },
  {
    title: 'Combine it!',
    items: [
      { name: 'Haircut + Beard Sculpt', price: '$85', time: '1h 15min', text: 'A haircut and a beard sculpt packaged together.' },
      { name: 'Head Shave + Beard Sculpt', price: '$85', time: '1h 30min', flag: 'Em’s personal favorite', text: 'An old school head shave and a beard sculpt “fit for royalty.”' },
      { name: 'Classic Cut + Shave', price: '$100', time: '1h 30min', text: '“A service package for the modern dapper dan.” Classic haircut and an old school face shave.' },
      { name: 'Double Trouble', price: '$90', time: '1h 30min', text: 'Parent and child, together. More than one kid can be added when booking.' },
    ],
  },
]);

/** `own: true` = Em's own caption from her website. The rest simply describe the photo. */
export const GALLERY = Object.freeze([
  { img: 'pomp', w: 1100, h: 1467, frame: 'gold', caption: 'The higher the hair, the closer to God!', own: true },
  { img: 'green', w: 1100, h: 1467, frame: 'black', caption: 'Razor undercut pompadour by Em!', own: true },
  { img: 'honeycomb', w: 1100, h: 1848, frame: 'walnut', caption: 'Honeycomb design' },
  { img: 'rainbow', w: 954, h: 1134, frame: 'gold', caption: 'Rainbow beard, hearts and flowers' },
  { img: 'vanguard', w: 1100, h: 1467, frame: 'blue', caption: 'Classic Vanguard by Em', own: true },
  { img: 'redbeard', w: 1100, h: 1100, frame: 'black', caption: 'Beard, sculpted' },
  { img: 'design', w: 1100, h: 1467, frame: 'gold', caption: 'ALL are welcome here! Design and cut by Em', own: true },
  { img: 'yellow', w: 1080, h: 1080, frame: 'walnut', caption: 'Sunshine yellow' },
  { img: 'flattop', w: 1100, h: 1375, frame: 'black', caption: 'Flat-top by Em at Reuzel University', own: true },
  { img: 'mohawk', w: 1100, h: 1100, frame: 'blue', caption: 'Swept back, faded down' },
  { img: 'wave', w: 1100, h: 1100, frame: 'gold', caption: 'Waves, carved in' },
  { img: 'slick', w: 1100, h: 1100, frame: 'walnut', caption: 'Slicked and smiling' },
]);

export const RATING = Object.freeze({ score: '5.0', count: 194, source: 'Booksy' });

/** Booksy reviews, quoted as written. An ellipsis marks where Booksy's preview cuts off. */
export const REVIEWS = Object.freeze([
  { name: 'Elijah', what: 'Classic Haircut', text: 'I never leave reviews, but Em did such a wonderful job I have to. […] She provided the best service I’ve received in this industry, I felt like a king.' },
  { name: 'Dan', what: 'Em’s Classic Haircut', text: 'Em is, without question, the best barber I have ever been to. She is friendly, welcoming, and will make you look better than you ever have before!' },
  { name: 'Eliza', what: 'First Visit Haircut', text: 'as a first time customer who is EXTREMELY finnicky about my hair, I can tell you Em immediately made me feel comfortable, welcomed, and listened to me…' },
  { name: 'Nima', what: 'Em’s Classic Haircut', text: 'Emmy is the best! Super skilled, kind, and community oriented. I always get compliments on my haircut after I see her.' },
  { name: 'Justin', what: 'Classic Haircut', text: 'After moving to Denver in 2015, I literally searched for years to find a proper barber. About 4 years ago, I found Em and I never looked back.' },
  { name: 'Jessica', what: 'Em’s Classic Haircut', text: 'Em is the best! Affirming and understanding. Will always be sure to cut your hair they way you want it 🫶' },
  { name: 'Shawn', what: 'Em’s Classic Haircut', text: 'Emmy’s the best and I always leave her shop looking and feeling better than when I got there!' },
  { name: 'Alex', what: 'First Visit Haircut', text: 'Great atmosphere, good conversation, and talented with a scissors. I love my haircut after this first visit. Ill be coming back for sure.' },
]);

/** From the "Save the dates" poster on her website: 11am to 5pm. All Mountain Standard Time (UTC-7). */
export const TIN_DAYS = Object.freeze([
  { start: '2026-11-14T11:00:00-07:00', end: '2026-11-14T17:00:00-07:00' },
  { start: '2026-12-12T11:00:00-07:00', end: '2026-12-12T17:00:00-07:00' },
  { start: '2027-01-16T11:00:00-07:00', end: '2027-01-16T17:00:00-07:00' },
]);
export const ADDRESS = '6634 S Broadway Ste B, Centennial, CO 80121';
