import { createFileRoute } from '@tanstack/react-router'
import { ResourcePage } from '../pages/ResourcePage'
export const Route = createFileRoute('/course/$courseId/resource/$resourceId')({ component: ResourcePage })
