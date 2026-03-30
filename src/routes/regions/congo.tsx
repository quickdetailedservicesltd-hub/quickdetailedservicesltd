import { createFileRoute } from '@tanstack/react-router'
import { ComingSoonRegion } from '@/components/ComingSoonRegion'

export const Route = createFileRoute('/regions/congo')({
  component: CongoPage,
})

function CongoPage() {
  return (
    <ComingSoonRegion
      country="Congo"
      flag="🇨🇩"
      marketStatement="The Democratic Republic of Congo presents one of Africa's most significant workforce markets. QDS recognizes the scale of opportunity and the complexity of operating in Congo — our expansion plan includes thorough market preparation to ensure we deliver the same quality and accountability our clients expect."
    />
  )
}
