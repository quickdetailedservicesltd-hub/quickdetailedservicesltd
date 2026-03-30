import { createFileRoute } from '@tanstack/react-router'
import { ComingSoonRegion } from '@/components/ComingSoonRegion'

export const Route = createFileRoute('/regions/kenya')({
  component: KenyaPage,
})

function KenyaPage() {
  return (
    <ComingSoonRegion
      country="Kenya"
      flag="🇰🇪"
      marketStatement="Kenya represents a significant growth opportunity for QDS. With one of East Africa's most dynamic business environments and a large, skilled labor market, Kenya is a top priority in our regional expansion strategy. QDS will bring the same structured HR and operational support model that has proven effective in Rwanda to businesses across Nairobi and beyond."
    />
  )
}
