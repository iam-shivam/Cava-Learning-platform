import React, { useState } from 'react';
import {
  Box,
  Typography,
  Chip,
  Button,
  Breadcrumbs,
  Link,
  LinearProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import {
  Search,
  ArrowBack,
  ExpandMore,
  CheckCircle,
  PlayCircleOutlined,
  FolderOpen,
} from '@mui/icons-material';
import type { CourseItem } from '../components/CourseCard';
import { CourseCard } from '../components/CourseCard';

interface CoursesProps {
  courses: CourseItem[];
  selectedCourseId?: string;
  onCourseClick?: (course: CourseItem) => void;
}

export const Courses: React.FC<CoursesProps> = ({ courses, selectedCourseId, onCourseClick }) => {
  const [activeView, setActiveView] = useState<'list' | 'details'>('list');
  const [selectedCourse, setSelectedCourse] = useState<CourseItem>(courses[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPill, setFilterPill] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [expandedSection, setExpandedSection] = useState<string | false>(false);

  React.useEffect(() => {
    if (selectedCourseId) {
      const course = courses.find((c) => c.id === selectedCourseId);
      if (course) {
        setSelectedCourse(course);
        setActiveView('details');
        setExpandedSection(course.sections[0]?.title || false);
      }
    }
  }, [selectedCourseId, courses]);

  const handleCardClick = (course: CourseItem) => {
    setSelectedCourse(course);
    setActiveView('details');
    setExpandedSection(course.sections[0]?.title || false);
    if (onCourseClick) {
      onCourseClick(course);
    }
  };

  // Dynamic filter logic
  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      categoryFilter === 'All' ||
      (categoryFilter === 'Paid' && course.category === 'Paid') ||
      (categoryFilter === 'Membership' && course.category === 'Membership');

    if (!matchesSearch || !matchesCategory) return false;

    if (filterPill === 'All') return true;
    if (filterPill === 'In Progress') return course.progress > 0 && course.progress < 100;
    if (filterPill === 'Completed') return course.isCompleted;
    if (filterPill === 'Expired') return false; // Mock state
    if (filterPill === 'Paid') return course.category === 'Paid';
    if (filterPill === 'Membership') return course.category === 'Membership';

    return true;
  });

  return (
    <Box sx={{ minHeight: '80vh' }}>
      {activeView === 'list' ? (
        /* ==========================================
           COURSES LISTING VIEW
           ========================================== */
        <Box>
          {/* Header Title */}
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              mb: 3,
              fontSize: { xs: '28px', md: '36px' },
              letterSpacing: '-1px',
              color: 'text.primary',
            }}
          >
            Courses
          </Typography>

          {/* Search Area: Left (Search Input), Right (Category Dropdown) */}
          <Box
            sx={{
              display: 'flex',
              gap: 2,
              mb: 3.5,
              flexDirection: { xs: 'column', md: 'row' },
            }}
          >
            <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 75%' } }}>
              <div className="search-container">
                <Search sx={{ color: 'text.secondary', fontSize: 20 }} />
                <input
                  type="text"
                  className="search-input-field"
                  placeholder="Search by course title or description"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </Box>
            <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 25%' }, minWidth: '160px' }}>
              <select
                className="custom-select-field"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="All">All Categories</option>
                <option value="Paid">Paid Courses</option>
                <option value="Membership">Membership Courses</option>
              </select>
            </Box>
          </Box>

          {/* Oval Filters Pill Row */}
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 1.2,
              mb: 4,
            }}
          >
            {['All', 'In Progress', 'Completed', 'Expired', 'Paid', 'Membership'].map((pill) => {
              const isActive = filterPill === pill;
              return (
                <Chip
                  key={pill}
                  label={pill}
                  onClick={() => setFilterPill(pill)}
                  sx={{
                    px: 1.5,
                    py: 2,
                    fontSize: '13px',
                    fontWeight: isActive ? 700 : 500,
                    borderRadius: '20px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    backgroundColor: isActive ? 'primary.main' : 'background.paper',
                    border: '1px solid',
                    borderColor: isActive ? 'primary.main' : 'divider',
                    color: isActive ? '#ffffff' : 'text.secondary',
                    '&:hover': {
                      backgroundColor: isActive ? 'primary.dark' : 'rgba(108, 99, 255, 0.05)',
                      borderColor: isActive ? 'primary.dark' : 'primary.light',
                    },
                  }}
                />
              );
            })}
          </Box>

          {/* Grid Layout (3 Col Desktop, 2 Col Tablet, 1 Col Mobile) */}
          {filteredCourses.length === 0 ? (
            <Box
              sx={{
                textAlign: 'center',
                py: 10,
                border: '1px dashed',
                borderColor: 'divider',
                borderRadius: 3,
                backgroundColor: 'background.paper',
              }}
            >
              <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 600, mb: 1 }}>
                No courses found
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Try adjusting your search keywords or selection filters.
              </Typography>
            </Box>
          ) : (
            <div className="course-grid-container">
              {filteredCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onClick={handleCardClick}
                />
              ))}
            </div>
          )}
        </Box>
      ) : (
        /* ==========================================
           COURSES DETAILED SYLLABUS VIEW
           ========================================== */
        <Box>
          {/* Back Navigation Link */}
          <Box sx={{ mb: 4 }}>
            <Breadcrumbs aria-label="breadcrumb">
              <Link
                component="button"
                onClick={() => setActiveView('list')}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                  fontWeight: 600,
                  color: 'text.secondary',
                  textDecoration: 'none',
                  fontSize: '13px',
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  '&:hover': {
                    color: 'primary.main',
                  },
                }}
              >
                <ArrowBack sx={{ fontSize: 16 }} />
                Back to courses
              </Link>
            </Breadcrumbs>
          </Box>

          {/* Course Overview Banner */}
          <div className="course-hero-block">
            <div style={{ flex: '1 1 40%', width: '100%' }}>
              <img
                className="course-hero-image"
                src={selectedCourse.coverImage}
                alt={selectedCourse.title}
              />
            </div>
            <div style={{ flex: '1 1 60%', width: '100%' }}>
              <Box
                sx={{
                  display: 'inline-block',
                  px: 1.5,
                  py: 0.5,
                  borderRadius: 1,
                  backgroundColor: 'primary.glow',
                  border: '1px solid',
                  borderColor: 'primary.light',
                  color: 'primary.main',
                  fontSize: '11px',
                  fontWeight: 700,
                  mb: 2,
                }}
              >
                {selectedCourse.category.toUpperCase()} COURSE
              </Box>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  mb: 1.5,
                  fontSize: { xs: '24px', md: '32px' },
                  letterSpacing: '-0.5px',
                  color: 'text.primary',
                }}
              >
                {selectedCourse.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 4, fontSize: '14.5px' }}>
                Conducted by <strong>{selectedCourse.author}</strong>
              </Typography>

              {/* Progress and Continue Button */}
              <Box sx={{ mb: 2 }}>
                <Box className="flex-between" sx={{ mb: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.secondary' }}>
                    Overall Progress
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 800, color: 'primary.main' }}>
                    {selectedCourse.progress}%
                  </Typography>
                </Box>
                <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
                  <div style={{ flexGrow: 1, minWidth: '200px' }}>
                    <LinearProgress
                      variant="determinate"
                      value={selectedCourse.progress}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        backgroundColor: 'divider',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: '#22C55E', // Green progress line
                        },
                      }}
                    />
                  </div>
                  <Button
                    variant="contained"
                    sx={{
                      backgroundColor: 'primary.main',
                      color: '#ffffff',
                      px: 4,
                      py: 1.2,
                      fontWeight: 700,
                      borderRadius: '6px',
                      '&:hover': {
                        backgroundColor: 'primary.dark',
                      },
                    }}
                  >
                    Continue Learning
                  </Button>
                </div>
              </Box>
            </div>
          </div>

          {/* Syllabus Section Heading */}
          <Typography variant="h5" sx={{ fontWeight: 800, mt: 5, mb: 1, fontSize: '20px', letterSpacing: '-0.5px' }}>
            Course Syllabus
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3.5, fontSize: '14px' }}>
            {selectedCourse.sectionsCount} sections • {selectedCourse.lecturesCount} lectures • {selectedCourse.duration}
          </Typography>

          {/* Dynamic Accordion Chapters */}
          {selectedCourse.sections.length === 0 ? (
            <Box
              sx={{
                p: 4,
                textAlign: 'center',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
                backgroundColor: 'background.paper',
                mb: 4,
              }}
            >
              <Typography color="text.secondary" variant="body2">
                Syllabus contents are being compiled. Check back shortly.
              </Typography>
            </Box>
          ) : (
            <Box sx={{ mb: 5 }}>
              {selectedCourse.sections.map((section, sIdx) => (
                <Accordion
                  key={sIdx}
                  expanded={expandedSection === section.title}
                  onChange={() => setExpandedSection(expandedSection === section.title ? false : section.title)}
                  sx={{
                    backgroundColor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'divider',
                    mb: 1.5,
                    boxShadow: 'none',
                    borderRadius: '8px !important',
                    overflow: 'hidden',
                    '&::before': { display: 'none' },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMore sx={{ color: 'text.secondary' }} />}
                    sx={{
                      px: 3,
                      py: 0.5,
                      borderBottom: expandedSection === section.title ? '1px solid' : 'none',
                      borderColor: 'divider',
                    }}
                  >
                    <Box className="flex-between" sx={{ width: '100%', pr: 2 }}>
                      <Typography sx={{ fontWeight: 700, fontSize: '15px' }}>
                        {section.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                        {section.lectureCount} lectures • {section.duration}
                      </Typography>
                    </Box>
                  </AccordionSummary>

                  <AccordionDetails sx={{ p: 0 }}>
                    {section.lessons.map((lesson, lIdx) => (
                      <Box
                        key={lIdx}
                        className="flex-between"
                        sx={{
                          px: 3,
                          py: 2,
                          borderBottom: lIdx === section.lessons.length - 1 ? 'none' : '1px solid',
                          borderColor: 'divider',
                          backgroundColor: lesson.isActive ? 'primary.glow' : 'transparent',
                          transition: 'background-color 0.2s',
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexGrow: 1, pr: 2 }}>
                          {/* Checkbox state */}
                          {lesson.isCompleted ? (
                            <CheckCircle sx={{ color: '#22C55E', fontSize: 20 }} />
                          ) : lesson.isActive ? (
                            <Box
                              sx={{
                                width: 20,
                                height: 20,
                                borderRadius: '50%',
                                border: '2px solid',
                                borderColor: 'primary.main',
                                borderTopColor: 'transparent',
                                animation: 'spin 1s linear infinite',
                                '@keyframes spin': {
                                  '0%': { transform: 'rotate(0deg)' },
                                  '100%': { transform: 'rotate(360deg)' },
                                },
                              }}
                            />
                          ) : (
                            <Box
                              sx={{
                                width: 20,
                                height: 20,
                                borderRadius: '50%',
                                border: '2px solid',
                                borderColor: 'divider',
                              }}
                            />
                          )}

                          {/* Play Icon */}
                          <PlayCircleOutlined sx={{ color: 'text.secondary', fontSize: 20 }} />

                          {/* Lesson Title */}
                          <Typography
                            sx={{
                              fontSize: '14px',
                              fontWeight: lesson.isActive ? 700 : 500,
                              color: lesson.isActive ? 'primary.main' : 'text.primary',
                            }}
                          >
                            {lesson.title}
                          </Typography>

                          {/* Resource indicators */}
                          {lesson.resources && (
                            <Chip
                              icon={<FolderOpen sx={{ fontSize: '11px !important', color: 'primary.main' }} />}
                              label={`Resources (${lesson.resources})`}
                              size="small"
                              sx={{
                                fontSize: '10px',
                                fontWeight: 700,
                                backgroundColor: 'primary.glow',
                                color: 'primary.main',
                                border: '1px solid',
                                borderColor: 'primary.light',
                                borderRadius: '4px',
                                height: 20,
                              }}
                            />
                          )}
                        </Box>

                        <Typography
                          variant="caption"
                          sx={{
                            fontWeight: 600,
                            color: 'text.secondary',
                            minWidth: 60,
                            textAlign: 'right',
                            fontSize: '11px',
                          }}
                        >
                          {lesson.duration}
                        </Typography>
                      </Box>
                    ))}
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          )}

          {/* Description Section */}
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 1.5, fontSize: '18px', letterSpacing: '-0.5px' }}>
            Course Description
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 850, lineHeight: 1.7, fontSize: '14.5px', mb: 6 }}>
            {selectedCourse.description}
          </Typography>
        </Box>
      )}
    </Box>
  );
};
