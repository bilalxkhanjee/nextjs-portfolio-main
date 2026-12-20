import WorkHeader, { WorkFooter } from "../WorkHeader";
import ProjectsSection from "../../components/ProjectsSection";

export const metadata = {
  title: "UI/UX & app design · Muhammad Bilal",
  description: "Web and mobile app designs by Muhammad Bilal.",
};

export default function UiUxPage() {
  return (
    <main className="min-h-screen bg-paper">
      <WorkHeader />
      <div className="pt-6"><ProjectsSection /></div>
      <WorkFooter />
    </main>
  );
}
