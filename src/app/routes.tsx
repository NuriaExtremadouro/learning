import { Navigate, type RouteObject } from 'react-router'
import { CourseLessonPage } from '../features/course/CourseLessonPage'
import { CourseListPage } from '../features/course/CourseListPage'
import { GrammarListPage } from '../features/grammar/GrammarListPage'
import { GrammarTopicPage } from '../features/grammar/GrammarTopicPage'
import { VocabularyGroupPage } from '../features/vocabulary/VocabularyGroupPage'
import { VocabularyListPage } from '../features/vocabulary/VocabularyListPage'
import { AppLayout } from './AppLayout'
import { NotFoundPage } from './NotFoundPage'

export const routes: RouteObject[] = [
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/course" replace /> },
      { path: 'course', element: <CourseListPage /> },
      { path: 'course/:entryId', element: <CourseLessonPage /> },
      { path: 'vocabulary', element: <VocabularyListPage /> },
      { path: 'vocabulary/:groupId', element: <VocabularyGroupPage /> },
      { path: 'grammar', element: <GrammarListPage /> },
      { path: 'grammar/:topicId', element: <GrammarTopicPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
