import FloatingNav from "@/components/FloatingNav";
import Section01Hero from "@/components/Section01Hero";
import Section02Profile from "@/components/Section02Profile";
import Section03Projects from "@/components/Section03Projects";
import Section04Closing from "@/components/Section04Closing";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-clip">
      <FloatingNav />
      <Section01Hero />
      <Section02Profile />
      <Section03Projects />
      <Section04Closing />
    </main>
  );
}
