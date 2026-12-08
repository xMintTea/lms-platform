import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/course/$courseId/chat')({
  component: () => <div className="p-8">Course Chat (Coming Soon)</div>,
})
