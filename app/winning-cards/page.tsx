import { EmptyState } from "@/components/EmptyState";
import { PageHeader } from "@/components/PageHeader";

export default function WinningCardsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Production · Winning Cards"
        title="Winning cards"
        description="Celebrate victories and podium results with premium static cards, using approved client images."
      />
      <EmptyState
        eyebrow="Coming in Phase 8"
        title="Winning cards not yet enabled"
        description="The winning card creation flow, including approved media selection and static card export, will be built after the racecard pipeline is stable."
        hint="Phase 1 · UI foundation only"
      />
    </>
  );
}
