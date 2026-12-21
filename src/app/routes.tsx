import { Navigate, type RouteObject } from 'react-router'
import { CoursePage } from '../features/course/CoursePage'
import { GrammarListPage } from '../features/grammar/GrammarListPage'
import { GrammarTopicPage } from '../features/grammar/GrammarTopicPage'
import { VocabularyPage } from '../features/vocabulary/VocabularyPage'
import { AppLayout } from './AppLayout'
import { NotFoundPage } from './NotFoundPage'

export const routes: RouteObject[] = [
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/course" replace /> },
      { path: 'course', element: <CoursePage /> },
      { path: 'vocabulary', element: <VocabularyPage /> },
      { path: 'grammar', element: <GrammarListPage /> },
      { path: 'grammar/:topicId', element: <GrammarTopicPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
