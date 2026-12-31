import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  return (
    <div className="p-2">
      <h3>Edgeline - Welcome</h3>
      <p>Full routes loading in subsequent commits.</p>
    </div>
  )
}
