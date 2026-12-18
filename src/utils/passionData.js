export const PASSION_CATEGORIES = [
  {
    slug: 'coding',
    name: 'Coding & Software',
    description: 'Building websites, mobile apps, and software tools.',
    careerFields: ['Software Development', 'Web & App Engineering'],
    jobRoles: ['Junior Web Developer', 'Frontend Developer', 'Software Intern'],
  },
  {
    slug: 'technology',
    name: 'Technology & IT Support',
    description: 'Fixing gadgets, helping users with tech, and working with digital tools.',
    careerFields: ['IT Support', 'Technical Operations', 'Quality Testing'],
    jobRoles: ['IT Support Technician', 'Junior QA Tester', 'Tech Helpdesk Associate'],
  },
  {
    slug: 'designing',
    name: 'Graphic & UI Design',
    description: 'Designing clean posters, layouts, brands, and user screens.',
    careerFields: ['Graphic Design', 'UI/UX Design', 'Visual Branding'],
    jobRoles: ['Junior Graphic Designer', 'UI/UX Design Intern', 'Social Media Designer'],
  },
  {
    slug: 'photography',
    name: 'Photography',
    description: 'Capturing portraits, products, and events with a camera.',
    careerFields: ['Commercial Photography', 'Media Production'],
    jobRoles: ['Junior Photographer', 'Product Photo Assistant', 'Photo Retoucher'],
  },
  {
    slug: 'video-editing',
    name: 'Video Editing',
    description: 'Cutting engaging reels, stories, and video content.',
    careerFields: ['Video Production', 'Digital Media'],
    jobRoles: ['Junior Video Editor', 'Short-Form Reel Editor', 'Media Assistant'],
  },
  {
    slug: 'teaching',
    name: 'Teaching & Mentoring',
    description: 'Explaining ideas clearly and helping students learn.',
    careerFields: ['Education', 'Tutoring & Training'],
    jobRoles: ['Junior Tutor', 'Teaching Assistant', 'Student Mentor'],
  },
  {
    slug: 'business',
    name: 'Business & Operations',
    description: 'Organizing teams, schedules, and day-to-day operations.',
    careerFields: ['Business Operations', 'Project Coordination'],
    jobRoles: ['Operations Trainee', 'Junior Business Coordinator', 'Office Associate'],
  },
  {
    slug: 'marketing',
    name: 'Marketing & Promotion',
    description: 'Promoting brands, engaging audiences, and growing sales.',
    careerFields: ['Digital Marketing', 'Brand Promotion'],
    jobRoles: ['Digital Marketing Associate', 'Social Media Coordinator', 'Sales Trainee'],
  },
  {
    slug: 'writing',
    name: 'Writing & Content',
    description: 'Writing clear articles, stories, blogs, and guides.',
    careerFields: ['Content Writing', 'Editorial & Communications'],
    jobRoles: ['Junior Content Writer', 'Blog & Copywriting Intern', 'Documentation Assistant'],
  },
  {
    slug: 'art',
    name: 'Art & Illustration',
    description: 'Drawing, sketching, and creating expressive visual artwork.',
    careerFields: ['Illustration', 'Creative Arts'],
    jobRoles: ['Junior Illustrator', 'Creative Design Assistant', 'Craft Designer'],
  },
  {
    slug: 'music',
    name: 'Music & Audio',
    description: 'Singing, playing music, and editing sound or podcasts.',
    careerFields: ['Audio Production', 'Music & Media'],
    jobRoles: ['Junior Audio Editor', 'Podcast Production Assistant', 'Sound Support Trainee'],
  },
  {
    slug: 'sports',
    name: 'Sports & Fitness',
    description: 'Playing sports, staying active, and coaching fitness.',
    careerFields: ['Fitness & Coaching', 'Sports Management'],
    jobRoles: ['Fitness Trainer Assistant', 'Sports Coach Trainee', 'Recreation Coordinator'],
  },
  {
    slug: 'entrepreneurship',
    name: 'Business & Sales',
    description: 'Selling products, launching ideas, and serving customers.',
    careerFields: ['Sales & Retail', 'Startup Operations'],
    jobRoles: ['Sales & Customer Associate', 'Startup Trainee', 'Store Coordinator'],
  },
  {
    slug: 'other-creative',
    name: 'Cooking & Event Services',
    description: 'Preparing tasty food, baking, and organizing memorable events.',
    careerFields: ['Culinary & Hospitality', 'Event Coordination'],
    jobRoles: ['Kitchen & Bakery Trainee', 'Event Coordinator Assistant', 'Hospitality Associate'],
  },
]

export const ASSESSMENT_QUESTIONS = [
  {
    id: 'q1',
    question: 'What do you like doing in your free time?',
    options: [
      { id: 'q1a', label: 'Playing', imageSrc: '/assessment/playing.svg', weights: { sports: 3 } },
      { id: 'q1b', label: 'Cooking', imageSrc: '/assessment/cooking.svg', weights: { 'other-creative': 3, entrepreneurship: 1 } },
      { id: 'q1c', label: 'Singing', imageSrc: '/assessment/singing.svg', weights: { music: 3 } },
      { id: 'q1d', label: 'Reading', imageSrc: '/assessment/photos/reading.jpg', weights: { writing: 2, teaching: 2 } },
    ],
  },
  {
    id: 'q2',
    question: 'What would you enjoy learning?',
    options: [
      { id: 'q2a', label: 'Coding', imageSrc: '/assessment/coding.svg', weights: { coding: 3, technology: 2 } },
      { id: 'q2b', label: 'Drawing', imageSrc: '/assessment/drawing.svg', weights: { art: 3, designing: 2 } },
      { id: 'q2c', label: 'Photography', imageSrc: '/assessment/photography.svg', weights: { photography: 3 } },
      { id: 'q2d', label: 'Public Speaking', imageSrc: '/assessment/speaking.svg', weights: { teaching: 2, marketing: 2, business: 1 } },
    ],
  },
  {
    id: 'q3',
    question: 'Which activity sounds fun to you?',
    options: [
      { id: 'q3a', label: 'Video Editing', imageSrc: '/assessment/video-editing.svg', weights: { 'video-editing': 3 } },
      { id: 'q3b', label: 'Selling Products', imageSrc: '/assessment/selling.svg', weights: { entrepreneurship: 3, marketing: 2, business: 1 } },
      { id: 'q3c', label: 'Teaching Kids', imageSrc: '/assessment/teaching.svg', weights: { teaching: 3 } },
      { id: 'q3d', label: 'Fixing Gadgets', imageSrc: '/assessment/gadgets.svg', weights: { technology: 3, coding: 1 } },
    ],
  },
  {
    id: 'q4',
    question: 'What do you enjoy creating?',
    options: [
      { id: 'q4a', label: 'Mobile Apps', imageSrc: '/assessment/apps.svg', weights: { coding: 3, technology: 2, designing: 1 } },
      { id: 'q4b', label: 'Tasty Recipes', imageSrc: '/assessment/baking.svg', weights: { 'other-creative': 3, art: 1 } },
      { id: 'q4c', label: 'Short Videos', imageSrc: '/assessment/reels.svg', weights: { 'video-editing': 3, photography: 1 } },
      { id: 'q4d', label: 'Stories & Blogs', imageSrc: '/assessment/writing.svg', weights: { writing: 3 } },
    ],
  },
  {
    id: 'q5',
    question: 'How do you like helping others?',
    options: [
      { id: 'q5a', label: 'Tutoring Friends', imageSrc: '/assessment/tutoring.svg', weights: { teaching: 3, writing: 1 } },
      { id: 'q5b', label: 'Fitness Training', imageSrc: '/assessment/fitness.svg', weights: { sports: 3 } },
      { id: 'q5c', label: 'Planning Events', imageSrc: '/assessment/events.svg', weights: { 'other-creative': 2, business: 2, entrepreneurship: 1 } },
      { id: 'q5d', label: 'Tech Support', imageSrc: '/assessment/support.svg', weights: { technology: 3 } },
    ],
  },
  {
    id: 'q6',
    question: 'Which task would you choose?',
    options: [
      { id: 'q6a', label: 'Taking Photos', imageSrc: '/assessment/portrait-photo.svg', weights: { photography: 3, art: 1 } },
      { id: 'q6b', label: 'Making Music', imageSrc: '/assessment/music-studio.svg', weights: { music: 3 } },
      { id: 'q6c', label: 'Designing Posters', imageSrc: '/assessment/poster-design.svg', weights: { designing: 3, art: 2 } },
      { id: 'q6d', label: 'Promoting Brands', imageSrc: '/assessment/social-ads.svg', weights: { marketing: 3 } },
    ],
  },
  {
    id: 'q7',
    question: 'What kind of work interests you?',
    options: [
      { id: 'q7a', label: 'Starting a Business', imageSrc: '/assessment/startup.svg', weights: { entrepreneurship: 3, business: 2 } },
      { id: 'q7b', label: 'Managing Teams', imageSrc: '/assessment/teamwork.svg', weights: { business: 3, entrepreneurship: 1 } },
      { id: 'q7c', label: 'Building Websites', imageSrc: '/assessment/websites.svg', weights: { coding: 2, designing: 2, technology: 1 } },
      { id: 'q7d', label: 'Writing Articles', imageSrc: '/assessment/journalism.svg', weights: { writing: 3, marketing: 1 } },
    ],
  },
]

export function computePassionResults(answersByQuestionId) {
  const scoreMap = Object.fromEntries(PASSION_CATEGORIES.map((c) => [c.slug, 0]))

  ASSESSMENT_QUESTIONS.forEach((q) => {
    const selectedOptionId = answersByQuestionId[q.id]
    const opt = q.options.find((o) => o.id === selectedOptionId)
    if (!opt) return
    Object.entries(opt.weights).forEach(([slug, pts]) => {
      if (scoreMap[slug] !== undefined) {
        scoreMap[slug] += pts
      }
    })
  })

  const ranked = PASSION_CATEGORIES.map((c) => ({
    ...c,
    score: scoreMap[c.slug] || 0,
  })).sort((a, b) => b.score - a.score)

  const topThree = ranked.slice(0, 3)
  const primary = topThree[0]
  const suitableCareers = Array.from(new Set(topThree.flatMap((c) => c.careerFields))).slice(0, 4)
  const recommendedJobRoles = Array.from(new Set(topThree.flatMap((c) => c.jobRoles))).slice(0, 6)

  return {
    primary,
    topThree,
    ranked,
    scoreMap,
    suitableCareers,
    recommendedJobRoles,
  }
}
