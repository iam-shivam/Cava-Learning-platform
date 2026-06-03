import React from 'react';
import { Box, Container, Typography, Button, Card, CardContent, Avatar } from '@mui/material';
import {
  School,
  Event,
  CardMembership,
  EmojiEvents,
  Groups,
  Psychology,
  ArrowForward,
} from '@mui/icons-material';
import type { CourseItem } from '../components/CourseCard';
import { CourseCard } from '../components/CourseCard';

interface HomeProps {
  courses: CourseItem[];
  onCourseClick: (course: CourseItem) => void;
  setCurrentTab: (tab: string) => void;
}

export const Home: React.FC<HomeProps> = ({ courses, onCourseClick, setCurrentTab }) => {
  // Features List
  const features = [
    {
      title: 'Expert Courses',
      desc: 'Structured curricula designed by leading coaches to teach deep, career-boosting skills.',
      icon: <School sx={{ fontSize: 32, color: 'primary.main' }} />,
    },
    {
      title: 'Interactive Workshops',
      desc: 'Live interactive masterclasses to build networks, ask questions, and practice real cases.',
      icon: <Event sx={{ fontSize: 32, color: 'primary.main' }} />,
    },
    {
      title: 'Exclusive Memberships',
      desc: 'Unlock continuous support, private consultation pathways, and tools access.',
      icon: <CardMembership sx={{ fontSize: 32, color: 'primary.main' }} />,
    },
    {
      title: 'Sprinting Challenges',
      desc: 'Actionable 24-hour sprints to build, launch, and monetize your initial products.',
      icon: <EmojiEvents sx={{ fontSize: 32, color: 'primary.main' }} />,
    },
    {
      title: 'Vibrant Community',
      desc: 'Connect with a global tribe of driven learners, sharing feedback and daily growth hacks.',
      icon: <Groups sx={{ fontSize: 32, color: 'primary.main' }} />,
    },
    {
      title: 'AI Learning Portal',
      desc: 'Harness state-of-the-art AI helpers and creative prompts to scale your execution speed.',
      icon: <Psychology sx={{ fontSize: 32, color: 'primary.main' }} />,
    },
  ];

  // Stats List
  const stats = [
    { value: '10,000+', label: 'Learners' },
    { value: '500+', label: 'Courses' },
    { value: '100+', label: 'Mentors' },
    { value: '95%', label: 'Satisfaction' },
  ];

  // Testimonials List
  const testimonials = [
    {
      name: 'Aditya Verma',
      role: 'Digital Coach',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
      text: 'Joining CAVA transformed my approach to coaching. The structures are hyper-clear, and the community provides incredible motivation daily.',
    },
    {
      name: 'Rohan Sharma',
      role: 'Fullstack Engineer',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
      text: 'The Niche Clarity modules and syllabus structures are world-class. I was able to launch my online school in just 3 weeks.',
    },
    {
      name: 'Kriti Sen',
      role: 'Content Creator',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
      text: 'The absolute best platform out there! No gaming gimmicks or futuristic clutter—just pure, high-quality, impactful SaaS educational design.',
    },
  ];

  // Get 3 Featured Courses
  const featuredCourses = courses.slice(0, 3);

  return (
    <Box sx={{ pb: 8 }}>
      {/* 1. HERO SECTION */}
      <Box
        sx={{
          py: { xs: 8, md: 12 },
          display: 'flex',
          alignItems: 'center',
          background: 'radial-gradient(50% 50% at 50% 50%, rgba(108, 99, 255, 0.04) 0%, rgba(248, 249, 252, 0) 100%)',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 6, alignItems: 'center' }}>
            <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 58%' }, textAlign: { xs: 'center', md: 'left' } }}>
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  px: 2,
                  py: 0.8,
                  borderRadius: 99,
                  backgroundColor: 'primary.glow',
                  border: '1px solid',
                  borderColor: 'primary.light',
                  color: 'primary.main',
                  mb: 3,
                }}
              >
                <Typography variant="caption" sx={{ fontWeight: 800, fontSize: '12px', letterSpacing: '0.5px' }}>
                  🚀 REDESIGNED FOR EXCELLENCE
                </Typography>
              </Box>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '38px', sm: '52px', md: '60px' },
                  fontWeight: 800,
                  lineHeight: 1.15,
                  letterSpacing: '-1.5px',
                  mb: 2.5,
                }}
              >
                Learn, Build &<br />
                <Box component="span" sx={{ color: 'primary.main' }}>
                  Grow Faster
                </Box>
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{
                  fontSize: { xs: '16px', sm: '18px' },
                  lineHeight: 1.6,
                  mb: 4,
                  maxWidth: 550,
                  mx: { xs: 'auto', md: '0' },
                }}
              >
                Access expert-led courses, interactive challenges, premium memberships, and state-of-the-art AI-powered learning systems.
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  justifyContent: { xs: 'center', md: 'flex-start' },
                  gap: 2,
                }}
              >
                <Button
                  variant="contained"
                  onClick={() => setCurrentTab('courses')}
                  endIcon={<ArrowForward />}
                  sx={{
                    px: 4,
                    py: 1.6,
                    fontSize: '15px',
                    borderRadius: '8px',
                    boxShadow: '0 4px 14px rgba(108, 99, 255, 0.25)',
                  }}
                >
                  Explore Courses
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => setCurrentTab('contact')}
                  sx={{
                    px: 4,
                    py: 1.6,
                    fontSize: '15px',
                    borderRadius: '8px',
                    borderColor: 'divider',
                    color: 'text.primary',
                    '&:hover': {
                      borderColor: 'text.primary',
                      backgroundColor: 'rgba(0,0,0,0.02)',
                    },
                  }}
                >
                  Get Started
                </Button>
              </Box>
            </Box>

            {/* Hero Right Visual Column */}
            <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 42%' }, display: { xs: 'none', md: 'block' } }}>
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: 380,
                  borderRadius: 4,
                  overflow: 'hidden',
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.05)',
                  border: '1px solid',
                  borderColor: 'divider',
                  backgroundColor: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="240" height="240" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Outer circle decoration */}
                  <circle cx="60" cy="60" r="54" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="4 4" />
                  <circle cx="60" cy="60" r="44" stroke="#E5E7EB" strokeWidth="1.5" />
                  {/* Central premium design icon */}
                  <rect x="42" y="42" width="36" height="36" rx="8" fill="#6C63FF" />
                  <path d="M53 60L58 65L67 55" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  {/* Glowing background circles */}
                  <circle cx="60" cy="60" r="16" fill="#6C63FF" fillOpacity="0.15" />
                </svg>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* 2. FEATURES SECTION */}
      <Box sx={{ py: { xs: 8, md: 10 }, backgroundColor: '#ffffff', borderTop: '1px solid', borderBottom: '1px solid', borderColor: 'divider' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography variant="h2" sx={{ fontSize: { xs: '28px', md: '36px' }, fontWeight: 800, mb: 1.5 }}>
              All-in-One Learning Ecosystem
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto', fontSize: '15px' }}>
              Eliminating the gaming noise. Providing structured tools designed strictly to help you grow.
            </Typography>
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 3.5 }}>
            {features.map((feature, index) => (
              <Box key={index}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    p: 1.5,
                    border: '1px solid',
                    borderColor: 'divider',
                    boxShadow: 'none',
                    backgroundColor: 'background.default',
                    borderRadius: 3,
                    '&:hover': {
                      borderColor: 'primary.main',
                      transform: 'translateY(-3px)',
                      boxShadow: '0 10px 20px -8px rgba(108, 99, 255, 0.08)',
                    },
                  }}
                >
                  <CardContent sx={{ p: 2 }}>
                    <Box
                      sx={{
                        width: 52,
                        height: 52,
                        borderRadius: '10px',
                        backgroundColor: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid',
                        borderColor: 'divider',
                        mb: 2.5,
                      }}
                    >
                      {feature.icon}
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontSize: '16px' }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '13.5px', lineHeight: 1.6 }}>
                      {feature.desc}
                    </Typography>
                  </CardContent>
                </Card>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* 3. FEATURED COURSES SECTION */}
      <Box sx={{ py: { xs: 8, md: 10 } }}>
        <Container maxWidth="lg">
          <Box className="flex-between" sx={{ mb: 5, flexDirection: { xs: 'column', sm: 'row' }, gap: 2, alignItems: { xs: 'flex-start', sm: 'center' } }}>
            <Box>
              <Typography variant="h2" sx={{ fontSize: { xs: '28px', md: '36px' }, fontWeight: 800, mb: 1 }}>
                Featured Courses
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ fontSize: '14.5px' }}>
                Join our most requested, premium expert coaching path systems.
              </Typography>
            </Box>
            <Button
              variant="outlined"
              onClick={() => setCurrentTab('courses')}
              sx={{
                borderColor: 'divider',
                color: 'primary.main',
                fontWeight: 700,
                borderRadius: '6px',
                '&:hover': {
                  borderColor: 'primary.main',
                  backgroundColor: 'primary.glow',
                },
              }}
            >
              See All Courses
            </Button>
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 3.5 }}>
            {featuredCourses.map((course) => (
              <Box key={course.id}>
                <CourseCard course={course} onClick={onCourseClick} />
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* 4. COMMUNITY STATS SECTION */}
      <Box
        sx={{
          py: 8,
          backgroundColor: 'primary.main',
          color: '#ffffff',
          borderRadius: { xs: 0, md: 4 },
          mx: { xs: 0, md: 4 },
          my: 4,
          boxShadow: '0 20px 40px rgba(108, 99, 255, 0.15)',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 4 }}>
            {stats.map((stat, index) => (
              <Box key={index} sx={{ textAlign: 'center' }}>
                <Typography
                  variant="h2"
                  sx={{
                    fontSize: { xs: '32px', md: '44px' },
                    fontWeight: 800,
                    color: '#ffffff',
                    mb: 0.5,
                  }}
                >
                  {stat.value}
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, color: 'rgba(255, 255, 255, 0.8)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '12px' }}>
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* 5. TESTIMONIALS SECTION */}
      <Box sx={{ py: { xs: 8, md: 10 } }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography variant="h2" sx={{ fontSize: { xs: '28px', md: '36px' }, fontWeight: 800, mb: 1.5 }}>
              Loved by Driven Professionals
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 500, mx: 'auto', fontSize: '15px' }}>
              Hear how students are optimizing their businesses using CAVA modules.
            </Typography>
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3.5 }}>
            {testimonials.map((test, index) => (
              <Box key={index}>
                <Card
                  sx={{
                    height: '100%',
                    p: 3,
                    border: '1px solid',
                    borderColor: 'divider',
                    boxShadow: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: 3,
                    backgroundColor: 'background.paper',
                  }}
                >
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '14.5px', lineHeight: 1.7, fontStyle: 'italic', mb: 3 }}>
                    "{test.text}"
                  </Typography>
                  <Box sx={{ mt: 'auto', display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar src={test.avatar} sx={{ width: 44, height: 44, border: '2px solid', borderColor: 'divider' }} />
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                        {test.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                        {test.role}
                      </Typography>
                    </Box>
                  </Box>
                </Card>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* 6. FINAL CTA SECTION */}
      <Box
        sx={{
          py: { xs: 8, md: 10 },
          textAlign: 'center',
          backgroundColor: 'background.paper',
          borderTop: '1px solid',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '28px', md: '40px' },
              fontWeight: 800,
              lineHeight: 1.2,
              mb: 2,
            }}
          >
            Ready to Accelerate Your Journey?
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{
              fontSize: { xs: '15px', sm: '16px' },
              lineHeight: 1.6,
              mb: 4,
              maxWidth: 550,
              mx: 'auto',
            }}
          >
            Join thousands of global leaders who are learning structures, acquiring codexes, and launching successful careers.
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
            <Button
              variant="contained"
              onClick={() => setCurrentTab('courses')}
              sx={{
                px: 4,
                py: 1.5,
                fontWeight: 700,
                borderRadius: '6px',
                fontSize: '14.5px',
              }}
            >
              Get Started Now
            </Button>
            <Button
              variant="outlined"
              onClick={() => setCurrentTab('contact')}
              sx={{
                px: 4,
                py: 1.5,
                fontWeight: 700,
                borderRadius: '6px',
                fontSize: '14.5px',
                borderColor: 'divider',
                color: 'text.primary',
                '&:hover': {
                  borderColor: 'text.primary',
                  backgroundColor: 'rgba(0,0,0,0.02)',
                },
              }}
            >
              Contact Support
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};
