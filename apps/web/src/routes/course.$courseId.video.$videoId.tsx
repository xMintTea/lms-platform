import { createFileRoute } from '@tanstack/react-router'
import { VideoPage } from '../pages/VideoPage'
export const Route = createFileRoute('/course/$courseId/video/$videoId')({ component: VideoPage })
