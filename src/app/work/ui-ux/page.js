import WorkHeader, { WorkFooter } from "../WorkHeader";
import ProjectsSection from "../../components/ProjectsSection";

export const metadata = {
  title: "Mobile app UI designs · Muhammad Bilal",
  description: "Mobile app UI designs by Muhammad Bilal.",
};

export default function UiUxPage() {
  return (
    <main className="min-h-screen bg-paper">
      <WorkHeader />
      <div className="pt-6"><ProjectsSection only="Mobile app" /></div>
      <WorkFooter />
    </main>
  );
}
