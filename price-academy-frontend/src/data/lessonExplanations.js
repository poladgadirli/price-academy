const lessonExplanationTitles = [
  'IELTS Writing Task 1 izahı',
  'SAT riyaziyyat sualının izahı',
  'Reading Passage izahı',
  'Listening Practice izahı',
  'IELTS Writing Task 2 izahı',
  'SAT cəbr mövzusunun izahı',
  'Present Perfect mövzusu',
  'IELTS Speaking Part 1 izahı',
  'Akademik söz ehtiyatı',
  'Mətnin əsas ideyasının tapılması',
  'Listening xəritə tapşırığı',
  'Essay giriş hissəsinin yazılması',
  'SAT həndəsə mövzusu',
  'Modal feillərin izahı',
  'IELTS Speaking Part 2 izahı',
  'Reading True False Not Given',
  'Writing proses diaqramı',
  'SAT mətn təhlili',
  'İngilis dilində zamanlar',
  'Listening çoxseçimli suallar',
  'Essay nəticə hissəsinin yazılması',
  'IELTS Speaking Part 3 izahı',
  'Şərt cümlələrinin izahı',
  'Reading başlıq uyğunlaşdırma',
  'SAT funksiyalar mövzusu',
  'Passive Voice mövzusu',
  'Writing qrafik müqayisəsi',
  'Listening qeyd tamamlama',
  'Relative Clauses mövzusu',
  'IELTS vaxt bölgüsü',
  'SAT problem həlli strategiyası',
  'Akademik paraqraf quruluşu',
  'Sınaq imtahanı izahı',
  'Final imtahan hazırlığı',
];

const youtubeUrls = [
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'https://www.youtube.com/watch?v=ysz5S6PUM-U',
  'https://www.youtube.com/watch?v=jNQXAC9IVRw',
  'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
];

const lessonExplanations = lessonExplanationTitles.map((title, index) => ({
  id: index + 1,
  title,
  youtubeUrl: youtubeUrls[index % youtubeUrls.length],
  subtitle: 'Dərs izah videosu',
}));

export default lessonExplanations;
