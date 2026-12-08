import { createFileRoute } from '@tanstack/react-router'
import { AssignmentPage } from '../pages/AssignmentPage'
export const Route = createFileRoute('/course/$courseId/assignment/$assignmentId')({ component: AssignmentPage })

