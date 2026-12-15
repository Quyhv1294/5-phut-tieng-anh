// VIỆC NHỎ NGOÀI ĐỜI — hiện ở màn "Xong" của mỗi chủ đề từ vựng (app.js: finishTopic), trước nút "Tắt máy".
// Mỗi chủ đề có 1 việc bé làm được ngay trong 1 phút, không cần chuẩn bị, không cần máy.
//   e = emoji hiển thị, t = câu ngắn (ba mẹ đọc cho bé; từ tiếng Anh viết HOA)
// Khoá = id chủ đề (giống data/guide.js). Người duyệt nội dung chỉ cần sửa file này.
const REAL_TASK = {
  // ---------- Lớp Mầm ----------
  family:    { e: '👨‍👩‍👧', t: 'Chạy đến ôm một người trong nhà và nói tên người đó bằng tiếng Anh nhé!' },
  animals:   { e: '🐶', t: 'Bắt chước tiếng kêu một con vật rồi nói tên con vật đó bằng tiếng Anh nhé!' },
  objects:   { e: '🔍', t: 'Chỉ vào một đồ vật trong nhà và nói tên nó bằng tiếng Anh nhé!' },
  colors:    { e: '🌈', t: 'Tìm một món đồ màu RED trong nhà, giơ lên và nói "red" nhé!' },
  greetings: { e: '👋', t: 'Nói "Hello!" với một người trong nhà, rồi vẫy tay nói "Bye!" nhé!' },
  numbers:   { e: '🔢', t: 'Đếm to bằng tiếng Anh các ngón tay của con nhé!' },
  weather:   { e: '🌤️', t: 'Nhìn ra cửa sổ và nói hôm nay trời thế nào bằng tiếng Anh nhé!' },
  food:      { e: '🍚', t: 'Lúc ăn cơm, chỉ vào một món và nói tên món đó bằng tiếng Anh nhé!' },
  body:      { e: '👃', t: 'Chạm vào mũi, mắt, tai của con và nói tên từng bộ phận bằng tiếng Anh nhé!' },
  transport: { e: '🚗', t: 'Lần sau thấy xe ngoài đường, con nói tên xe bằng tiếng Anh nhé!' },
  fruits:    { e: '🍌', t: 'Lấy một quả và nói tên nó bằng tiếng Anh trước khi ăn nhé!' },
  toys:      { e: '🧸', t: 'Đưa một món đồ chơi cho người nhà và nói tên món đó bằng tiếng Anh nhé!' },

  // ---------- Lớp Chồi ----------
  choi_school:   { e: '✏️', t: 'Cầm một đồ dùng học tập và nói tên nó bằng tiếng Anh nhé!' },
  choi_days:     { e: '📅', t: 'Nhìn tờ lịch và nói hôm nay là thứ mấy bằng tiếng Anh nhé!' },
  choi_shapes:   { e: '🔷', t: 'Tìm một vật hình tròn trong nhà và nói "circle" nhé!' },
  choi_clothes:  { e: '👕', t: 'Chỉ vào đồ con đang mặc và nói tên từng món bằng tiếng Anh nhé!' },
  choi_house:    { e: '🏠', t: 'Đi đến một phòng trong nhà và nói tên phòng đó bằng tiếng Anh nhé!' },
  choi_actions:  { e: '🏃', t: 'Nhảy 3 cái và nói "jump" thật to nhé!' },
  choi_jobs:     { e: '👩‍⚕️', t: 'Nói cho người nhà biết con muốn làm nghề gì, bằng tiếng Anh nhé!' },
  choi_places:   { e: '🌳', t: 'Kể cho người nhà một nơi con thích đến, nói tên nơi đó bằng tiếng Anh nhé!' },
  choi_feelings: { e: '😊', t: 'Làm mặt vui, buồn hoặc giận và nói tên cảm xúc đó bằng tiếng Anh nhé!' },
  choi_farm:     { e: '🐄', t: 'Bắt chước tiếng một con vật ở nông trại và nói tên nó bằng tiếng Anh nhé!' },
  choi_zoo:      { e: '🦒', t: 'Chọn con vật sở thú con thích, nói tên và bắt chước dáng của nó nhé!' },
  choi_sea:      { e: '🐢', t: 'Vẫy tay như con cá và nói tên một con vật biển bằng tiếng Anh nhé!' },
  choi_garden:   { e: '🌻', t: 'Nhìn một bông hoa hoặc cái cây và nói tên nó bằng tiếng Anh nhé!' },
  choi_veggies:  { e: '🥕', t: 'Chỉ vào một loại rau củ và nói tên nó bằng tiếng Anh nhé!' },
  choi_table:    { e: '🥄', t: 'Đặt một cái thìa hoặc cái bát lên bàn và nói tên nó bằng tiếng Anh nhé!' },

  // ---------- Lớp Lá ----------
  la_school:    { e: '🎒', t: 'Kể cho người nhà một môn học con thích, nói tên môn đó bằng tiếng Anh nhé!' },
  la_hobbies:   { e: '🎨', t: 'Nói "I like ..." với một sở thích của con nhé!' },
  la_time:      { e: '🕒', t: 'Nói bây giờ là buổi nào trong ngày bằng tiếng Anh nhé!' },
  la_shopping:  { e: '🛒', t: 'Hỏi người nhà "How much is it?" về một món đồ nhé!' },
  la_health:    { e: '💊', t: 'Nói với người nhà một cách để giữ sức khỏe bằng tiếng Anh nhé!' },
  la_seasons:   { e: '🍂', t: 'Nói mùa hiện tại là mùa gì bằng tiếng Anh nhé!' },
  la_town:      { e: '🏙️', t: 'Nhớ một nơi con thấy trên phố và nói tên nơi đó bằng tiếng Anh nhé!' },
  la_sports:    { e: '⚽', t: 'Diễn tả một môn thể thao không lời, cho người nhà đoán nhé!' },
  la_meals:     { e: '🍽️', t: 'Nói bữa này con muốn ăn món gì bằng tiếng Anh nhé!' },
  la_tech:      { e: '🎧', t: 'Chỉ vào một thiết bị trong nhà và nói tên nó bằng tiếng Anh nhé!' },
  la_festivals: { e: '🏮', t: 'Nói một câu chúc bằng tiếng Anh với người nhà nhé!' },
};
