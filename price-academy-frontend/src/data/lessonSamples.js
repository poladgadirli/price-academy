const lessonSampleTitles = [
  'IELTS Writing Task',
  'SAT Math Problem',
  'Reading Passage',
  'Listening Practice',
  'IELTS Speaking Part 1',
  'Academic Vocabulary',
  'Grammar in Context',
  'SAT Reading Practice',
  'Essay Structure',
  'Listening for Detail',
  'Speaking Fluency',
  'Writing Task 2',
  'Critical Reading',
  'Everyday English',
  'Pronunciation Practice',
  'Exam Strategies',
  'IELTS Reading Tips',
  'SAT Algebra',
  'Formal Letter Writing',
  'Listening Mock Test',
  'Speaking Part 2',
  'Advanced Grammar',
  'Reading Comprehension',
  'Academic Writing',
  'Vocabulary Builder',
  'SAT Geometry',
  'IELTS Speaking Part 3',
  'Note-taking Skills',
  'Paragraph Development',
  'English for Travel',
  'Time Management',
  'Problem Solving',
  'Mock Exam Review',
  'Final Exam Preparation',
];

const youtubeUrls = [
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'https://www.youtube.com/watch?v=ysz5S6PUM-U',
  'https://www.youtube.com/watch?v=jNQXAC9IVRw',
  'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
];

const lessonSamples = lessonSampleTitles.map((title, index) => ({
  id: index + 1,
  title,
  youtubeUrl: youtubeUrls[index % youtubeUrls.length],
  subtitle: 'Video nümunə',
}));

export default lessonSamples;
