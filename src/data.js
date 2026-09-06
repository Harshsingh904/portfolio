// Central content store. Edit this file to update site content —
// components below just render these arrays.

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

// TODO: replace with your real profile links
export const profileLinks = {
  github: 'https://github.com/Harshsingh904',
  linkedin: 'https://www.linkedin.com/in/harsh-singh-ba3463311',
  leetcode: 'https://leetcode.com/REPLACE_WITH_YOUR_USERNAME', // TODO: replace placeholder
  email: 'hardieeharsh1212144@gmail.com',
  phone: '+91-9508993572',
  resume: '/resume.pdf',
}

export const skillGroups = [
  {
    title: 'Languages',
    skills: ['Python', 'SQL', 'C/C++'],
  },
  {
    title: 'Machine Learning & DL',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'Computer Vision',
      'Transfer Learning',
      'Feature Engineering',
      'Data Preprocessing',
      'Model Optimization',
      'Model Evaluation',
    ],
  },
  {
    title: 'Frameworks & Libraries',
    skills: ['TensorFlow', 'Keras', 'Scikit-learn', 'OpenCV', 'Pandas', 'NumPy'],
  },
  {
    title: 'Tools & Platforms',
    skills: ['Streamlit', 'FastAPI', 'Node.js', 'MySQL', 'Docker', 'Git/GitHub', 'REST API', 'Google Colab'],
  },
]

export const projects = [
  {
    id: 'crop-disease-detection',
    title: 'Crop Disease Detection Using Deep Learning',
    description:
      'A deep learning web application that identifies plant leaf diseases from the PlantVillage dataset, trained with transfer learning across three architectures and served through an interactive Streamlit interface.',
    tech: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'Streamlit'],
    metricLabel: 'Classification accuracy',
    metricValue: '98.98%',
    details: [
      'Trained MobileNet, ResNet50, and EfficientNetB0 using transfer learning',
      'Applied image preprocessing and data augmentation',
      'Streamlit interface for image upload with live confidence scores',
    ],
    github: 'https://github.com/Harshsingh904', // TODO: replace with the project's actual repo URL
    demo: '#', // TODO: replace with a live demo URL, or remove the button
  },
  {
    id: 'smart-energy-management',
    title: 'Smart Energy Management System',
    description:
      'An ANN-based system that predicts household electricity consumption patterns, built with a full preprocessing, feature engineering, and evaluation pipeline behind an interactive dashboard.',
    tech: ['Python', 'TensorFlow/Keras', 'ANN', 'Scikit-learn', 'Pandas', 'Streamlit'],
    metricLabel: 'Accuracy · ROC-AUC',
    metricValue: '90% · 0.9789',
    details: [
      'Evaluated across 189K+ samples',
      'Complete preprocessing, normalization, training and evaluation pipeline',
      'Interactive Streamlit dashboard for live predictions',
    ],
    github: 'https://github.com/Harshsingh904', // TODO: replace with the project's actual repo URL
    demo: '#', // TODO: replace with a live demo URL, or remove the button
  },
  {
    id: 'movie-recommender',
    title: 'Movie Recommender System',
    description:
      'A content-based recommendation engine built on the TMDB 5000 dataset, ranking films by combined genre, keyword, overview, cast, and crew similarity.',
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Streamlit', 'TMDB API'],
    metricLabel: 'Movies indexed',
    metricValue: '4,806',
    details: [
      'CountVectorizer with 5,000 features across combined tags',
      'Cosine similarity ranking for top-5 recommendations',
      'Live poster display via the TMDB API',
    ],
    github: 'https://github.com/Harshsingh904', // TODO: replace with the project's actual repo URL
    demo: '#', // TODO: replace with a live demo URL, or remove the button
  },
]

export const experience = [
  {
    role: 'AI/ML Training & Internship Program',
    org: 'CDAC Patna',
    period: 'May – June 2026',
    points: [
      'Completed an intensive AI/ML training and internship program',
      'Applied machine learning and data-handling concepts to real-world problem statements',
      'Worked through the full AI/ML workflow, from data preparation to model building and evaluation',
    ],
  },
]

export const certifications = [
  { name: 'AI & Data Science', issuer: 'CDAC' },
  { name: 'Oracle SQL Certification', issuer: 'Oracle' },
  { name: 'Object-Oriented Programming using Java', issuer: 'GeeksforGeeks' },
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
