// Who this site is about: one place for the name variants and profile links.
// Used by the search-engine data on the home page (BaseLayout + index.astro),
// the page descriptions, the Contact page and the footer.

export const person = {
  name: 'Max Nishibuchi',
  // Other names Max is known by (papers use "George M. Nishibuchi"). Search
  // engines read these from the structured data so all of them lead here.
  alternateNames: ['George Nishibuchi', 'George M. Nishibuchi', 'G. M. Nishibuchi'],
  // Default page description: what appears under the link in search results.
  summary:
    'Max Nishibuchi (George M. Nishibuchi): researcher and engineer in deep learning for chemistry, materials science, and high-performance computing.',
  jobTitle: 'Machine learning researcher and engineer',
  alumniOf: 'Purdue University',
  knowsAbout: [
    'Deep Learning',
    'Computational Chemistry',
    'Materials Science',
    'High-Performance Computing',
  ],
  image: 'about/my_face.jpg', // under public/
  email: 'max.nishibuchi@gmail.com',
  profiles: {
    linkedin: 'https://www.linkedin.com/in/max-nishibuchi/',
    scholar: 'https://scholar.google.com/citations?user=V1OG24AAAAAJ&hl=en',
    github: 'https://github.com/max-nishibuchi',
  },
};
