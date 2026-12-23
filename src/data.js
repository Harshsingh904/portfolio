// Central content store. Update portfolio content here.

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

export const profileLinks = {
  github: 'https://github.com/Harshsingh904',
  linkedin: 'https://www.linkedin.com/in/harsh-singh-ba3463311',
  email: 'hardieeharsh1212144@gmail.com',
  resume: '/resume.pdf',
}

export const skillGroups = [
  { title: 'Languages', skills: ['Python', 'SQL', 'C/C++'] },
  { title: 'Machine Learning & DL', skills: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Transfer Learning', 'Feature Engineering', 'Data Preprocessing', 'Model Optimization', 'Model Evaluation'] },
  { title: 'Frameworks & Libraries', skills: ['TensorFlow', 'Keras', 'Scikit-learn', 'OpenCV', 'Pandas', 'NumPy'] },
  { title: 'Tools & Platforms', skills: ['Streamlit', 'FastAPI', 'Node.js', 'MySQL', 'Docker', 'Git/GitHub', 'REST API', 'Google Colab'] },
]

export const projects = [
  {
    id: 'youtube-rag-assistant',
    featured: true,
    status: 'CURRENTLY BUILDING',
    title: 'YouTube RAG Assistant',
    eyebrow: 'AI ENGINEERING · RETRIEVAL AUGMENTED GENERATION',
    description: 'A lecture assistant that searches YouTube transcripts, answers DSA questions using relevant context, and links you to the exact moment in a video.',
    tech: ['Python', 'FastAPI', 'Groq', 'Qdrant', 'Embeddings', 'RAG'],
    metricLabel: 'Core experience',
    metricValue: 'Ask · Retrieve · Jump to timestamp',
    details: [
      'Retrieves relevant chunks from indexed YouTube lecture transcripts',
      'Uses vector search to ground answers in matching lecture context',
      'Returns timestamp references so learners can open the relevant video moment',
    ],
    github: 'https://github.com/Harshsingh904/youtube-rag-assistant',
    demo: 'https://youtube-rag-assistant-pi.vercel.app',
  },
  {
    id: 'invoice-intelligence-portal',
    title: 'Invoice Intelligence Portal',
    eyebrow: 'MACHINE LEARNING · TABULAR REGRESSION',
    description: 'A freight-cost prediction system that benchmarks vendor invoice shipping charges against historical purchasing data to help flag unusual costs.',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Gradient Boosting', 'SQLite', 'Streamlit'],
    metricLabel: 'Model performance',
    metricValue: 'R² 0.987 · MAE $21.86',
    details: [
      'Processed and joined 5,500+ vendor invoices with purchase-order data',
      'Engineered shipment complexity, timing, and vendor-history features',
      'Compared regression models and selected Gradient Boosting for freight prediction',
    ],
    github: 'https://github.com/Harshsingh904/invoice-intelligence-portal',
    demo: '',
  },
  {
    id: 'crop-disease-detection',
    title: 'Crop Disease Detection Using Deep Learning',
    description: 'A Streamlit app that identifies plant leaf diseases using transfer learning and image classification.',
    tech: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'Streamlit'],
    details: ['Compared MobileNet, ResNet50, and EfficientNetB0 using transfer learning', 'Applied image preprocessing and data augmentation', 'Built a Streamlit interface for image uploads and confidence scores'],
    github: 'https://github.com/Harshsingh904/Crop-Disease-Detection-Using-Deep-Learning',
    demo: '',
  },
  {
    id: 'smart-energy-management',
    title: 'Smart Energy Management System',
    description: 'An ANN-based application that classifies household electricity usage as high or low from seven input features.',
    tech: ['Python', 'TensorFlow/Keras', 'ANN', 'Scikit-learn', 'Pandas', 'Streamlit'],
    details: ['Prepared and processed household power-consumption data', 'Built an ANN prediction pipeline with a Streamlit interface'],
    github: 'https://github.com/Harshsingh904/Smart-Energy-Management-System',
    demo: '',
  },
  {
    id: 'movie-recommender',
    title: 'Movie Recommender System',
    description: 'A content-based movie recommender that suggests similar films using genre, keywords, overview, cast and crew.',
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Streamlit', 'TMDB API'],
    details: ['Used CountVectorizer to represent combined movie tags', 'Applied cosine similarity to rank relevant recommendations', 'Integrated movie poster retrieval through the TMDB API'],
    github: 'https://github.com/Harshsingh904/movie-recommender-system',
    demo: '',
  },
]

export const experience = [
  {
    role: 'AI/ML Training & Internship Program',
    org: 'C-DAC Patna',
    period: 'May – June 2026',
    points: ['Completed an intensive AI/ML training and internship program', 'Applied machine learning and data-handling concepts to practical problem statements', 'Worked through the ML workflow, from data preparation to model building and evaluation'],
  },
]

export const achievements = [
  { label: 'LeetCode problems solved', value: '250+' },
  { label: 'Consistency streaks', value: '50-day & 100-day' },
  { label: 'ACM role', value: 'Event Head' },
  { label: 'Event participation growth', value: '+30%' },
]

export const education = {
  degree: 'B.Tech, Information Technology',
  university: 'Manipal University Jaipur',
  graduation: 'Expected June 2027',
  cgpa: 'CGPA: 7.25',
}

// No certifications are listed yet.
export const certifications = []
