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
  resume: '/Harsh_Raj_Resume_Optimized.pdf',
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
    title: 'YouTube RAG Assistant',
    eyebrow: 'AI ENGINEERING · RETRIEVAL AUGMENTED GENERATION',
    description: 'A lecture search and question-answering assistant that helps learners find relevant explanations inside YouTube videos. Ask a DSA question, retrieve matching transcript context, and jump to the relevant moment in the lecture.',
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
    id: 'crop-disease-detection',
    title: 'Crop Disease Detection Using Deep Learning',
    description: 'A deep learning web application that identifies plant leaf diseases from the PlantVillage dataset, trained with transfer learning across three architectures and served through an interactive Streamlit interface.',
    tech: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'Streamlit'],
    metricLabel: 'Best classification accuracy',
    metricValue: '98.98%',
    details: ['Compared MobileNet, ResNet50, and EfficientNetB0 using transfer learning', 'Applied image preprocessing and data augmentation', 'Built a Streamlit interface for image uploads and confidence scores'],
    github: 'https://github.com/Harshsingh904/Crop-Disease-Detection-Using-Deep-Learning',
    demo: '',
  },
  {
    id: 'smart-energy-management',
    title: 'Smart Energy Management System',
    description: 'An ANN-based system that predicts household electricity consumption patterns, with a preprocessing, feature engineering, training, and evaluation pipeline.',
    tech: ['Python', 'TensorFlow/Keras', 'ANN', 'Scikit-learn', 'Pandas', 'Streamlit'],
    metricLabel: 'Accuracy · ROC-AUC',
    metricValue: '90% · 0.9789',
    details: ['Evaluated the model on a dataset containing 189K+ samples', 'Built a complete preprocessing, normalization, training, and evaluation pipeline', 'Presented model outputs through an interactive dashboard'],
    github: 'https://github.com/Harshsingh904/Smart-Energy-Management-System',
    demo: '',
  },
  {
    id: 'movie-recommender',
    title: 'Movie Recommender System',
    description: 'A content-based recommendation engine built on the TMDB 5000 dataset, ranking films using genre, keyword, overview, cast, and crew similarity.',
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Streamlit', 'TMDB API'],
    metricLabel: 'Movies indexed',
    metricValue: '4,806',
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
