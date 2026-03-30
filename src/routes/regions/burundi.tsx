import { createFileRoute } from '@tanstack/react-router'
import { ComingSoonRegion } from '@/components/ComingSoonRegion'

export const Route = createFileRoute('/regions/burundi')({
  component: BurundiPage,
})

function BurundiPage() {
  return (
    <ComingSoonRegion
      country="Burundi"
      flag="🇧🇮"
      marketStatement="Burundi's proximity to Rwanda and its developing business sector make it a natural next step in QDS's regional growth. We are studying the Burundian market closely to ensure that when we launch, we bring a service model fully adapted to local needs and business realities."
    />
  )
}
