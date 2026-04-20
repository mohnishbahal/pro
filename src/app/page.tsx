import Nav from "./components/banx/Nav";
import Hero from "./components/banx/Hero";
import Thesis from "./components/banx/Thesis";
import Loop from "./components/banx/Loop";
import Layers from "./components/banx/Layers";
import Screens from "./components/banx/Screens";
import Control from "./components/banx/Control";
import Journeys from "./components/banx/Journeys";
import Architecture from "./components/banx/Architecture";
import V1 from "./components/banx/V1";
import Finale from "./components/banx/Finale";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="relative bg-ink text-cream">
        <Hero />
        <Thesis />
        <Loop />
        <Layers />
        <Screens />
        <Control />
        <Journeys />
        <Architecture />
        <V1 />
        <Finale />
      </main>
    </>
  );
}
