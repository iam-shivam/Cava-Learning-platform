import { useState } from 'react';
import { Box, Container } from '@mui/material';
import { useAppTheme } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Courses } from './pages/Courses';
import { Contact } from './pages/Contact';
import { MockPage } from './pages/MockPage';

// Full custom mock dataset matching screenshots exactly
import type { CourseItem } from './components/CourseCard';

const MOCK_COURSES: CourseItem[] = [
  {
    id: '1',
    title: 'Freedom Business Model',
    author: 'Siddharth Rajsekar',
    coverImage: '/images/freedom_business_model.png',
    progress: 95,
    isCompleted: false,
    isNew: false,
    category: 'Paid',
    description: 'The ultimate training system designed to give you freedom.',
    sectionsCount: 3,
    lecturesCount: 16,
    duration: '3hr 57min 15s',
    sections: [
      {
        title: 'Day 1',
        lectureCount: 5,
        duration: '1hr 40min 45s',
        lessons: [
          { title: 'Freedom Journey - Launch Orientation', duration: '39min 10s', isCompleted: true },
          { title: 'How The FREEDOM Business Model Really Works', duration: '34min 27s', isCompleted: true },
          { title: 'The Self Discovery Process To Attain FREEDOM', duration: '4min 20s', isCompleted: true },
          { title: 'How To Set Your Intentions & Goals To Achieve F...', duration: '12min 47s', isCompleted: true, resources: 3 },
          { title: 'How To Make This A Fail-Proof Journey', duration: '9min 58s', isCompleted: true },
        ],
      },
      {
        title: 'Day 2',
        lectureCount: 5,
        duration: '32min 32s',
        lessons: [
          { title: 'What Are The Top 10 Skills You\'ll Need To Acquire', duration: '5min 28s', isCompleted: true },
          { title: 'How To Identify Your Niche & What Products To ...', duration: '7min 44s', isCompleted: true },
          { title: 'How To Validate Your Micro-Niche', duration: '3min 59s', isCompleted: true, resources: 1 },
          { title: 'How To Define Your Personal Brand Positioning ...', duration: '10min 41s', isCompleted: true },
          { title: 'The Ultimate Textbook For Coaches & Experts', duration: '4min 38s', isCompleted: true },
        ],
      },
      {
        title: 'Day 3',
        lectureCount: 6,
        duration: '1hr 43min 57s',
        lessons: [
          { title: 'Elements Of A Top Money Making Digital Sales F...', duration: '12min 16s', isCompleted: true },
          { title: 'Top Recommended Systems To Build Your FREE...', duration: '4min 21s', isCompleted: true },
          { title: 'What You Can Expect On This Journey - Phases...', duration: '3min 15s', isCompleted: true },
          { title: 'Earn ₹5000 In The Next 30 Days', duration: '10min 24s', isCompleted: true },
          { title: 'Connect The Dots & Level Up Your Game', duration: '10min 27s', isCompleted: true },
          { title: 'The Past, Present & Future of ILH', duration: '1hr 3min 12s', isCompleted: false, isActive: true },
        ],
      },
    ],
  },
  {
    id: '2',
    title: 'My Freedom Codex',
    author: 'Siddharth Rajsekar',
    coverImage: '/images/my_freedom_codex.png',
    progress: 100,
    isCompleted: true,
    isNew: false,
    category: 'Completed',
    description: 'Unlock your private pathway and define your personal compass values.',
    sectionsCount: 2,
    lecturesCount: 8,
    duration: '2hr 15min',
    sections: [
      {
        title: 'Section 1: Foundations',
        lectureCount: 4,
        duration: '1hr 05min',
        lessons: [
          { title: 'Orientation & Codex Introduction', duration: '15min 12s', isCompleted: true },
          { title: 'Discovering Your Core Beliefs', duration: '20min 45s', isCompleted: true },
          { title: 'Mapping Core Skills & Competencies', duration: '14min 30s', isCompleted: true },
          { title: 'Setting Boundless Codex Goals', duration: '15min', isCompleted: true, resources: 2 },
        ],
      },
    ],
  },
  {
    id: '3',
    title: 'Niche Clarity Codex',
    author: 'Siddharth Rajsekar',
    coverImage: '/images/niche_clarity_codex.png',
    progress: 62,
    isCompleted: false,
    isNew: false,
    category: 'In Progress',
    description: 'Define your super-niche with laser focus using our structured target validation templates.',
    sectionsCount: 2,
    lecturesCount: 10,
    duration: '2hr 45min',
    sections: [
      {
        title: 'Section 1: Niche Discovery',
        lectureCount: 5,
        duration: '1hr 15min',
        lessons: [
          { title: 'The Core Concept of Niche Clarity', duration: '12min', isCompleted: true },
          { title: 'Mapping Your Passion vs Market Need', duration: '18min 45s', isCompleted: true },
          { title: 'Identifying Your Perfect Target Avatar', duration: '22min 10s', isCompleted: true, resources: 1 },
          { title: 'Validating Market Size & Intent', duration: '10min 45s', isCompleted: false, isActive: true },
          { title: 'Formulating Your Niche Statement', duration: '12min', isCompleted: false },
        ],
      },
    ],
  },
  {
    id: '4',
    title: 'Curriculum Design Codex',
    author: 'Siddharth Rajsekar',
    coverImage: '/images/freedom_business_model.png',
    progress: 44,
    isCompleted: false,
    isNew: false,
    category: 'In Progress',
    description: 'Structure your learning systems like a professional curriculum architect.',
    sectionsCount: 1,
    lecturesCount: 6,
    duration: '1hr 30min',
    sections: [],
  },
  {
    id: '5',
    title: 'AI Content Mastery',
    author: 'Siddharth Rajsekar',
    coverImage: '/images/my_freedom_codex.png',
    progress: 1,
    isCompleted: false,
    isNew: false,
    category: 'In Progress',
    description: 'Master creative copywriting and assets delivery using AI prompt utilities.',
    sectionsCount: 1,
    lecturesCount: 5,
    duration: '1hr 12min',
    sections: [],
  },
  {
    id: '6',
    title: 'Freedom Budget Blueprint',
    author: 'Siddharth Rajsekar',
    coverImage: '/images/niche_clarity_codex.png',
    progress: 0,
    isCompleted: false,
    isNew: true,
    category: 'Paid',
    description: 'Construct custom financial budgeting templates to automate savings and track returns.',
    sectionsCount: 1,
    lecturesCount: 4,
    duration: '45min',
    sections: [],
  },
  {
    id: '7',
    title: 'Freedom Hackathon 12',
    author: 'Siddharth Rajsekar',
    coverImage: '/images/freedom_business_model.png',
    progress: 0,
    isCompleted: false,
    isNew: true,
    category: 'Paid',
    description: 'Actionable 24-hour sprint to build, launch, and monetize your initial products.',
    sectionsCount: 1,
    lecturesCount: 8,
    duration: '3hr',
    sections: [],
  },
  {
    id: '8',
    title: 'NalandaX',
    author: 'Siddharth Rajsekar',
    coverImage: '/images/my_freedom_codex.png',
    progress: 0,
    isCompleted: false,
    isNew: true,
    tag: '4 new chapters recently added',
    category: 'Membership',
    description: 'Advanced global community membership portal and joint consultation pathways.',
    sectionsCount: 4,
    lecturesCount: 24,
    duration: '12hr',
    sections: [],
  },
  {
    id: '9',
    title: 'Freedom Leadgen Challenge',
    author: 'Siddharth Rajsekar',
    coverImage: '/images/niche_clarity_codex.png',
    progress: 0,
    isCompleted: false,
    isNew: true,
    category: 'Membership',
    description: 'Master modern organic lead acquisition campaigns using custom viral triggers.',
    sectionsCount: 2,
    lecturesCount: 12,
    duration: '4hr',
    sections: [],
  },
];

function App() {
  const [currentTab, setCurrentTab] = useState<string>('courses');
  const [selectedCourseId, setSelectedCourseId] = useState<string | undefined>(undefined);
  const { themeMode, toggleTheme } = useAppTheme();

  const handleTabChange = (tabId: string) => {
    setCurrentTab(tabId);
    // Reset selectedCourseId when user navigates directly to Courses tab from navbar
    if (tabId === 'courses') {
      setSelectedCourseId(undefined);
    }
  };

  const renderPageContent = () => {
    switch (currentTab) {
      case 'home':
        return (
          <Home
            courses={MOCK_COURSES}
            onCourseClick={(course) => {
              setSelectedCourseId(course.id);
              setCurrentTab('courses');
            }}
            setCurrentTab={handleTabChange}
          />
        );
      case 'courses':
        return (
          <Courses
            courses={MOCK_COURSES}
            selectedCourseId={selectedCourseId}
            onCourseClick={(course) => setSelectedCourseId(course.id)}
          />
        );
      case 'contact':
        return <Contact />;
      case 'feed':
        return <MockPage title="Feed" />;
      case 'quest':
        return <MockPage title="Quest" />;
      case 'events':
        return <MockPage title="Events" />;
      case 'sidz-ai':
        return <MockPage title="Sidz AI" />;
      case 'level-up':
        return <MockPage title="Level Up" />;
      case 'universe':
        return <MockPage title="Universe" />;
      default:
        return <MockPage title="Dashboard" />;
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'background.default' }}>
      {/* 1. Header Navigation Bar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={handleTabChange}
        themeMode={themeMode}
        toggleTheme={toggleTheme}
      />

      {/* 2. Page Content Body */}
      <Container maxWidth="lg" sx={{ mt: 4, mb: 6, flexGrow: 1 }}>
        {renderPageContent()}
      </Container>

      {/* 3. Footer */}
      <Footer setCurrentTab={handleTabChange} />
    </Box>
  );
}

export default App;
