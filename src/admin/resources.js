/**
 * Website content sections managed in the admin panel.
 * Field types: text | textarea | number | select | checkbox | image | images | list | date
 * Add a field here (and to backend/models/content.js) and the form + table pick it up automatically.
 */
const visibility = [
  { name: 'published', label: 'Show on website', type: 'checkbox', default: true, half: true },
]

const resources = {
  projects: {
    title: 'Projects',
    singular: 'Project',
    hint: 'Shown on the Projects page under each category filter.',
    columns: ['image', 'title', 'category', 'status', 'published'],
    filters: [{ name: 'category', options: ['residential', 'commercial', 'interior'] }],
    fields: [
      { name: 'image', label: 'Photo', type: 'image', required: true },
      { name: 'title', label: 'Project name', type: 'text', half: true, placeholder: 'e.g. Villa at Mayiladuthurai' },
      { name: 'category', label: 'Category', type: 'select', options: ['residential', 'commercial', 'interior'], required: true, half: true, default: 'residential' },
      { name: 'status', label: 'Status', type: 'select', options: ['completed', 'ongoing'], half: true, default: 'completed' },
      { name: 'location', label: 'Location', type: 'text', half: true },
      { name: 'description', label: 'Description', type: 'textarea', rows: 3 },
      ...visibility,
    ],
  },
  packages: {
    title: 'Packages',
    singular: 'Package',
    hint: 'Price cards and the "Compare Packages" table on the Packages page.',
    columns: ['name', 'price', 'popular', 'showInCompare', 'published'],
    fields: [
      { name: 'name', label: 'Package name', type: 'text', required: true, half: true },
      { name: 'price', label: 'Price (₹)', type: 'number', required: true, half: true, min: 0 },
      { name: 'unit', label: 'Unit', type: 'text', half: true, default: '/sq.ft' },
      { name: 'popular', label: 'Highlight as "Most Popular"', type: 'checkbox', half: true },
      { name: 'features', label: 'Features (one per line)', type: 'list' },
      { name: 'showInCompare', label: 'Show in compare table', type: 'checkbox', default: true },
      { name: 'materials', label: 'Compare: Materials', type: 'text', half: true, placeholder: 'Grade A' },
      { name: 'interiorSupport', label: 'Compare: Interior Support', type: 'text', half: true, placeholder: 'Consultation (✕ for none)' },
      { name: 'customization', label: 'Compare: Customization', type: 'text', half: true, placeholder: 'High' },
      { name: 'warranty', label: 'Compare: Structural Warranty', type: 'text', half: true, placeholder: '15 Years' },
      ...visibility,
    ],
  },
  services: {
    title: 'Services',
    singular: 'Service',
    hint: 'Core Services on the Home page. The 3 main cards keep their places; services you add appear as extra cards below them. Images rotate as a slideshow.',
    columns: ['images', 'title', 'key', 'published'],
    canDelete: (item) => !item.key,
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'description', label: 'Description', type: 'textarea', rows: 3 },
      { name: 'images', label: 'Slideshow images', type: 'images' },
      ...visibility,
    ],
  },
  testimonials: {
    title: 'Testimonials',
    singular: 'Testimonial',
    hint: 'Client Testimonials section on the Home page.',
    columns: ['name', 'role', 'message', 'rating', 'published'],
    fields: [
      { name: 'name', label: 'Client name', type: 'text', required: true, half: true },
      { name: 'role', label: 'Role', type: 'text', half: true, placeholder: 'Home Owner' },
      { name: 'message', label: 'Testimonial', type: 'textarea', required: true, rows: 3 },
      { name: 'rating', label: 'Stars (1–5)', type: 'number', min: 1, max: 5, default: 5, half: true },
      ...visibility,
    ],
  },
  blogs: {
    title: 'Blog',
    singular: 'Blog post',
    hint: '"Latest from Our Blog" on the Home page.',
    columns: ['image', 'title', 'category', 'date', 'published'],
    fields: [
      { name: 'image', label: 'Cover image', type: 'image' },
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'category', label: 'Tag', type: 'text', half: true, placeholder: 'Residential' },
      { name: 'author', label: 'Author', type: 'text', half: true },
      { name: 'date', label: 'Date', type: 'date', half: true },
      { name: 'readTime', label: 'Read time', type: 'text', half: true, placeholder: '5 min read' },
      { name: 'excerpt', label: 'Short description', type: 'textarea', rows: 2 },
      { name: 'content', label: 'Full article (optional)', type: 'textarea', rows: 8 },
      ...visibility,
    ],
  },
}

export default resources
