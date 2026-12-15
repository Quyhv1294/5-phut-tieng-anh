// "TAI THÍNH" — nghe 1 từ rồi chạm vào 1 trong 2 hình (app.js, tab Trò chơi). Luyện tai phân biệt những âm
// trẻ nói tiếng Việt hay lẫn: âm TH và âm cuối. Không cần đọc chữ, không dùng micro.
// Mỗi cặp chỉ khác nhau đúng 1 âm. Người duyệt nội dung chỉ cần sửa file này (giọng đọc: tools/tts tự gom trường en).
const EAR_PAIRS = [
  // ---- âm TH ----
  { group: 'th', a: { en: 'THREE', emoji: '3️⃣' }, b: { en: 'TREE', emoji: '🌳' } },
  { group: 'th', a: { en: 'MOUTH', emoji: '👄' }, b: { en: 'MOUSE', emoji: '🐭' } },
  { group: 'th', a: { en: 'BATH', emoji: '🛁' }, b: { en: 'BAT', emoji: '🦇' } },
  { group: 'th', a: { en: 'TEETH', emoji: '🦷' }, b: { en: 'TEA', emoji: '🍵' } },
  // ---- âm cuối ----
  { group: 'end', a: { en: 'CAT', emoji: '🐱' }, b: { en: 'CAP', emoji: '🧢' } },
  { group: 'end', a: { en: 'BEE', emoji: '🐝' }, b: { en: 'BEEF', emoji: '🥩' } },
  { group: 'end', a: { en: 'CAR', emoji: '🚗' }, b: { en: 'CARD', emoji: '🃏' } },
  { group: 'end', a: { en: 'BOW', emoji: '🎀' }, b: { en: 'BOAT', emoji: '⛵' } },
  { group: 'end', a: { en: 'BUG', emoji: '🐛' }, b: { en: 'BUS', emoji: '🚌' } },
  { group: 'end', a: { en: 'PIG', emoji: '🐷' }, b: { en: 'PIN', emoji: '📌' } },
  { group: 'end', a: { en: 'BAT', emoji: '🦇' }, b: { en: 'BAG', emoji: '👜' } },
];
