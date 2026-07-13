const featuredVideos = [
  {
    title: 'Friends serialından gündəlik danışıq səhnəsi',
    subtitle: 'Kino səhnəsi',
  },
  {
    title: 'Animasiya filmindən maraqlı dialoq',
    subtitle: 'Animasiya səhnəsi',
  },
  {
    title: 'İngilis dilində yumorlu qısa səhnə',
    subtitle: 'Əyləncəli video',
  },
  {
    title: 'Gündəlik ifadələrlə kino dialoqu',
    subtitle: 'Kino səhnəsi',
  },
];

const additionalTitles = [
  'Restoranda sifariş vermək üçün dialoq',
  'Animasiya qəhrəmanlarından yeni ifadələr',
  'İngilis dilində qısa komediya səhnəsi',
  'Səyahət zamanı istifadə olunan ifadələr',
  'Filmdən faydalı gündəlik ifadələr',
  'Maraqlı tanışlıq dialoqu',
  'Animasiya filmində dostluq səhnəsi',
  'İngilis dilində yumorlu müsahibə',
  'Kinodan hava haqqında dialoq',
  'Qısa restoranda görüş səhnəsi',
  'Animasiya qəhrəmanlarının dialoqu',
  'İngilis dilində zarafatlı söhbət',
  'Filmdən alış-veriş ifadələri',
  'Dostlar arasında maraqlı dialoq',
  'Animasiya filmindən məktəb səhnəsi',
  'İngilis dilində qısa viktorina',
  'Kinodan səyahət planı dialoqu',
  'Gündəlik danışıq üçün yumorlu səhnə',
  'Animasiya filmindən ailə dialoqu',
  'İngilis dilində əyləncəli tapmaca',
  'Filmdən iş müsahibəsi səhnəsi',
  'Qısa telefon danışığı nümunəsi',
  'Animasiya qəhrəmanları ilə söz oyunu',
  'İngilis dilində maraqlı hekayə',
  'Kinodan hava limanı dialoqu',
  'Dostlarla həftəsonu planı',
  'Animasiya filmindən macəra səhnəsi',
  'İngilis dilində əyləncəli test',
  'Filmdən istiqamət soruşmaq səhnəsi',
  'Gündəlik ifadələrlə qısa dialoq',
];

const subtitles = [
  'Gündəlik dialoq',
  'Animasiya səhnəsi',
  'Əyləncəli video',
  'Öyrədici video',
  'Kino səhnəsi',
];

const youtubeUrls = [
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'https://www.youtube.com/watch?v=ysz5S6PUM-U',
  'https://www.youtube.com/watch?v=jNQXAC9IVRw',
  'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
];

const videoDetails = [
  ...featuredVideos,
  ...additionalTitles.map((title, index) => ({
    title,
    subtitle: subtitles[index % subtitles.length],
  })),
];

const entertainmentVideos = videoDetails.map((video, index) => ({
  id: index + 1,
  title: video.title,
  youtubeUrl: youtubeUrls[index % youtubeUrls.length],
  subtitle: video.subtitle,
}));

export default entertainmentVideos;
