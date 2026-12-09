import {
  AboutView,
  BookView,
  CookieNote,
  GalleryView,
  HomeView,
  LawView,
  LucyView,
  MusicView,
  ProgramsView,
  ReadView,
  Shell,
  ShopView,
  StreamsView,
  Whisper,
  WorldView,
  WorldsView,
  type View,
} from "@/components/chronicle";

export function ChroniclePage({ view }: { view: View }) {
  return (
    <Shell view={view}>
      {view.name === "home" ? <HomeView /> : null}
      {view.name === "worlds" ? <WorldsView /> : null}
      {view.name === "world" ? <WorldView id={view.id} /> : null}
      {view.name === "book" ? <BookView /> : null}
      {view.name === "read" ? <ReadView id={view.id} /> : null}
      {view.name === "music" ? <MusicView /> : null}
      {view.name === "gallery" ? <GalleryView /> : null}
      {view.name === "shop" ? <ShopView /> : null}
      {view.name === "about" ? <AboutView /> : null}
      {view.name === "lucy" ? <LucyView /> : null}
      {view.name === "streams" ? <StreamsView /> : null}
      {view.name === "programs" ? <ProgramsView /> : null}
      {view.name === "law" ? <LawView /> : null}
      <Whisper />
      <CookieNote />
    </Shell>
  );
}
