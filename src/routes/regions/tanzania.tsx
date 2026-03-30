import { createFileRoute } from '@tanstack/react-router'
import { ComingSoonRegion } from '@/components/ComingSoonRegion'

export const Route = createFileRoute('/regions/tanzania')({
  component: TanzaniaPage,
})

function TanzaniaPage() {
  return (
    <ComingSoonRegion
      country="Tanzania"
      flag="🇹🇿"
      marketStatement="Tanzania's growing economy and strategic position in East Africa make it an important part of QDS's long-term expansion vision. We are planning our entry into the Tanzanian market to bring our structured HR and operational support services to businesses across Dar es Salaam and the wider country."
    />
  )
}
