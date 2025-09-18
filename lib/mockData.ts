export const mockJobs = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    description: 'We are seeking a Senior Frontend Developer to join our growing team. You will be responsible for building user-facing features using React, TypeScript, and modern CSS frameworks. This role involves collaborating with designers and backend engineers to create seamless user experiences.\n\nKey Responsibilities:\n• Develop responsive web applications using React and TypeScript\n• Collaborate with UX/UI designers to implement pixel-perfect designs\n• Optimize applications for performance and scalability\n• Mentor junior developers and contribute to code reviews\n• Stay updated with latest frontend technologies and best practices',
    requirements: 'Required: 5+ years React experience, TypeScript, CSS/SCSS, Git. Preferred: Next.js, Testing frameworks, Docker, AWS.',
    salary_min: 120000,
    salary_max: 160000,
    job_type: 'full-time',
    source_url: 'https://indeed.com/job/123',
    source_platform: 'indeed',
    posted_date: '2025-01-20T10:00:00Z',
    scraped_at: '2025-01-20T12:00:00Z',
    is_active: true
  },
  {
    id: '2', 
    title: 'Full Stack Engineer',
    company: 'StartupXYZ',
    location: 'Remote',
    description: 'Join our fast-growing startup as a Full Stack Engineer! You\'ll work on both frontend and backend systems, helping to scale our platform to millions of users. We use modern technologies including React, Node.js, PostgreSQL, and AWS.\n\nWhat You\'ll Do:\n• Build and maintain web applications from frontend to backend\n• Design and implement RESTful APIs\n• Work with databases and optimize queries\n• Deploy and monitor applications in cloud environments\n• Participate in agile development processes',
    requirements: 'Required: 3+ years full-stack development, React, Node.js, SQL databases. Preferred: AWS, Docker, TypeScript.',
    salary_min: 95000,
    salary_max: 135000,
    job_type: 'full-time',
    source_url: 'https://linkedin.com/jobs/456',
    source_platform: 'linkedin',
    posted_date: '2025-01-19T14:30:00Z',
    scraped_at: '2025-01-20T12:15:00Z',
    is_active: true
  },
  {
    id: '3',
    title: 'React Developer',
    company: 'Digital Agency Pro',
    location: 'Austin, TX',
    description: 'We\'re looking for a talented React Developer to join our creative team building cutting-edge web applications for our clients. You\'ll work on diverse projects ranging from e-commerce platforms to corporate websites.\n\nResponsibilities:\n• Develop responsive React applications\n• Implement designs from Figma/Sketch\n• Integrate with various APIs and services\n• Ensure cross-browser compatibility\n• Collaborate with designers and project managers',
    requirements: 'Required: 3+ years React experience, JavaScript ES6+, CSS3, HTML5. Preferred: Next.js, Tailwind CSS, GraphQL.',
    salary_min: 80000,
    salary_max: 110000,
    job_type: 'full-time',
    source_url: 'https://indeed.com/job/789',
    source_platform: 'indeed',
    posted_date: '2025-01-18T09:15:00Z',
    scraped_at: '2025-01-20T12:30:00Z',
    is_active: true
  },
  {
    id: '4',
    title: 'Software Engineer - Platform',
    company: 'MegaCorp',
    location: 'New York, NY',
    description: 'Join our Platform Engineering team to build and maintain the infrastructure that powers our applications. You\'ll work on scalable systems, DevOps tooling, and developer experience improvements.\n\nKey Areas:\n• Backend services and APIs\n• Infrastructure automation\n• CI/CD pipeline optimization\n• Monitoring and observability\n• Developer tooling and workflows',
    requirements: 'Required: 4+ years backend development, Python or Go, Docker, Kubernetes. Preferred: AWS, Terraform, PostgreSQL.',
    salary_min: 130000,
    salary_max: 180000,
    job_type: 'full-time',
    source_url: 'https://linkedin.com/jobs/012',
    source_platform: 'linkedin',
    posted_date: '2025-01-17T16:45:00Z',
    scraped_at: '2025-01-20T12:45:00Z',
    is_active: true
  },
  {
    id: '5',
    title: 'Junior Web Developer',
    company: 'Creative Studio',
    location: 'Portland, OR',
    description: 'Perfect opportunity for a junior developer to grow their skills in a supportive environment. You\'ll work on client projects while learning from experienced developers.\n\nWhat We Offer:\n• Mentorship from senior developers\n• Diverse project portfolio\n• Professional development budget\n• Flexible work arrangements\n• Health and wellness benefits',
    requirements: 'Required: 1+ years web development, HTML/CSS/JavaScript, Git. Preferred: React, responsive design, Figma.',
    salary_min: 60000,
    salary_max: 80000,
    job_type: 'full-time',
    source_url: 'https://indeed.com/job/345',
    source_platform: 'indeed',
    posted_date: '2025-01-16T11:20:00Z',
    scraped_at: '2025-01-20T13:00:00Z',
    is_active: true
  }
];

export const mockMatches = [
  {
    id: '1',
    profile_id: 'user-1',
    job_id: '1',
    fit_score: 98,
    match_reasons: ['React expertise', 'TypeScript experience', 'Senior level', 'Frontend focus', 'San Francisco location'],
    missing_skills: ['Docker'],
    ai_analysis: 'Excellent match! Your React and TypeScript experience aligns perfectly with their requirements. The senior-level position matches your experience, and the salary range fits your expectations. Minor gap in Docker knowledge, but your frontend expertise makes you a strong candidate.',
    created_at: '2025-01-20T12:00:00Z'
  },
  {
    id: '2',
    profile_id: 'user-1', 
    job_id: '2',
    fit_score: 85,
    match_reasons: ['Full-stack capability', 'React knowledge', 'Remote work', 'Startup environment'],
    missing_skills: ['Node.js', 'PostgreSQL'],
    ai_analysis: 'Good match for expanding into full-stack development. Your React skills transfer well, and the remote setup fits your preferences. You\'d need to strengthen backend skills (Node.js, PostgreSQL), but the startup environment offers great learning opportunities.',
    created_at: '2025-01-20T12:05:00Z'
  },
  {
    id: '3',
    profile_id: 'user-1',
    job_id: '3', 
    fit_score: 92,
    match_reasons: ['React specialization', 'Frontend focus', 'Agency experience', 'CSS expertise'],
    missing_skills: ['GraphQL'],
    ai_analysis: 'Very strong match! Your React expertise and frontend specialization align perfectly with their needs. Agency work offers variety and creative challenges. The salary is slightly below your range, but the role could provide valuable diverse project experience.',
    created_at: '2025-01-20T12:10:00Z'
  },
  {
    id: '4',
    profile_id: 'user-1',
    job_id: '4',
    fit_score: 65,
    match_reasons: ['Software engineering background', 'Large company experience'],
    missing_skills: ['Python', 'Go', 'Kubernetes', 'DevOps'],
    ai_analysis: 'Moderate match. While your software engineering background is relevant, this role focuses heavily on backend and infrastructure skills you haven\'t developed yet. The compensation is excellent, but significant upskilling would be required.',
    created_at: '2025-01-20T12:15:00Z'
  },
  {
    id: '5',
    profile_id: 'user-1',
    job_id: '5',
    fit_score: 75,
    match_reasons: ['Web development skills', 'Creative environment', 'Mentorship opportunity'],
    missing_skills: ['Figma'],
    ai_analysis: 'Decent match if you\'re interested in a more creative environment. However, this junior-level position and salary are below your experience level. Could be good for career transition into design-focused work.',
    created_at: '2025-01-20T12:20:00Z'
  }
];