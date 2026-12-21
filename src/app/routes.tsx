import { Navigate, type RouteObject } from 'react-router'
import { CourseEntryPage } from '../features/course/CourseEntryPage'
import { CourseListPage } from '../features/course/CourseListPage'
import { DataPage } from '../features/data/DataPage'
import { GrammarListPage } from '../features/grammar/GrammarListPage'
import { GrammarTopicPage } from '../features/grammar/GrammarTopicPage'
import { VocabularyPracticePage } from '../features/practice/VocabularyPracticePage'
import { VocabularyStudyPage } from '../features/study/VocabularyStudyPage'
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
      { path: 'course/:entryId', element: <CourseEntryPage /> },
      { path: 'vocabulary', element: <VocabularyListPage /> },
      { path: 'vocabulary/:groupId', element: <VocabularyGroupPage /> },
      { path: 'vocabulary/:groupId/study', element: <VocabularyStudyPage /> },
      { path: 'vocabulary/:groupId/practice/all', element: <VocabularyPracticePage key="all" mode="all" /> },
      { path: 'vocabulary/:groupId/practice/unlearned', element: <VocabularyPracticePage key="unlearned" mode="unlearned" /> },
      { path: 'grammar', element: <GrammarListPage /> },
      { path: 'grammar/:topicId', element: <GrammarTopicPage /> },
      { path: 'data', element: <DataPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
