import React from 'react';
import { Card, CardMedia, CardContent, Typography, Box, Button, Chip, LinearProgress } from '@mui/material';

export interface CourseItem {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  progress: number;
  isCompleted: boolean;
  isNew: boolean;
  category: string;
  tag?: string;
  description: string;
  sectionsCount: number;
  lecturesCount: number;
  duration: string;
  sections: {
    title: string;
    lectureCount: number;
    duration: string;
    lessons: {
      title: string;
      duration: string;
      isCompleted: boolean;
      resources?: number;
      isActive?: boolean;
    }[];
  }[];
}

interface CourseCardProps {
  course: CourseItem;
  onClick: (course: CourseItem) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onClick }) => {
  return (
    <Card
      onClick={() => onClick(course)}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        cursor: 'pointer',
        height: '100%',
        backgroundColor: 'background.paper',
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 20px -8px rgba(108, 99, 255, 0.12), 0 4px 6px -2px rgba(0,0,0,0.02)',
          borderColor: 'primary.light',
        },
      }}
    >
      {/* Badges */}
      <Box sx={{ position: 'absolute', top: 12, right: 12, zIndex: 2, display: 'flex', gap: 0.5 }}>
        {course.isCompleted && (
          <Chip
            label="COMPLETED"
            size="small"
            sx={{
              backgroundColor: '#22C55E',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: '9px',
              height: 18,
              borderRadius: '4px',
            }}
          />
        )}
        {course.isNew && (
          <Chip
            label="NEW"
            size="small"
            sx={{
              backgroundColor: 'primary.main',
              color: '#ffffff',
              fontWeight: 800,
              fontSize: '9px',
              height: 18,
              borderRadius: '4px',
            }}
          />
        )}
      </Box>

      {/* Cover Image */}
      <CardMedia
        component="img"
        image={course.coverImage}
        alt={course.title}
        sx={{
          height: 160,
          objectFit: 'cover',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      />

      {/* Card Content */}
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2.5 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            mb: 0.5,
            fontSize: '15px',
            lineHeight: 1.3,
            color: 'text.primary',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: '39px',
          }}
        >
          {course.title}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontSize: '13px' }}>
          By {course.author}
        </Typography>

        <Box sx={{ mt: 'auto' }}>
          {/* Progress Indicators */}
          {course.progress > 0 && (
            <Box sx={{ mb: 2 }}>
              <Box className="flex-between" sx={{ mb: 0.5 }}>
                <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary' }}>
                  Progress
                </Typography>
                <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  {course.progress}%
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={course.progress}
                sx={{
                  height: 5,
                  borderRadius: 2,
                  backgroundColor: 'divider',
                  '& .MuiLinearProgress-bar': {
                    backgroundColor: '#22C55E', // Success Green
                  },
                }}
              />
            </Box>
          )}

          {/* New tags */}
          {course.tag && !course.isCompleted && (
            <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
              <Chip
                label="UPDATE"
                size="small"
                sx={{
                  backgroundColor: 'primary.glow',
                  border: '1px solid',
                  borderColor: 'primary.light',
                  color: 'primary.main',
                  fontWeight: 800,
                  fontSize: '8px',
                  height: 16,
                  borderRadius: '3px',
                }}
              />
              <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary', fontSize: '11px' }}>
                {course.tag}
              </Typography>
            </Box>
          )}

          {/* Action Button */}
          <Button
            fullWidth
            variant="contained"
            sx={{
              backgroundColor: 'primary.main',
              color: '#ffffff',
              borderRadius: '6px',
              fontWeight: 700,
              py: 1,
              fontSize: '13px',
              '&:hover': {
                backgroundColor: 'primary.dark',
              },
            }}
          >
            {course.isCompleted ? 'View Course' : course.progress > 0 ? 'Continue' : 'Start Learning'}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};
