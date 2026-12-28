import { PageMessage } from "@/components/shared/page-message/page-message";

export function HomePage() {
  return (
    <>
      <title>Home · Fradelli board</title>
      <PageMessage
        title="No work to show yet"
        description="Epics, stories, and tasks are still in the roadmap files. They will appear here when the board can show them."
      />
    </>
  );
}
