// Recovered from the production bundle after a bad edit. Behavior matches the last deploy.
// @ts-nocheck
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useRouter } from "@tanstack/react-router";
import { Bookmark } from "lucide-react";
import { BookBar } from "@/components/book-bar";
import { BookProse } from "@/components/book-prose";
import { PlayerBar } from "@/components/player-bar";
import { Shot, markHot } from "@/components/ui";
import { catalog, chapterLabel, channels, chapterIndex, hatShots, links, lucySongs, passport, skills, videoCount, volumes, worlds } from "@/data/content";
import { pathOf } from "@/data/pages";
import { guideCardTitle, guideForWorld, guides, guidesForWorld } from "@/data/guides";
import { loadChapters, loadVideos, platesOf } from "@/data/load";
import { useBookAudio } from "@/lib/book-audio";
import { LedHints } from "@/components/led-hints";
import { AirFeed } from "@/components/air-feed";
import { LiveBadge } from "@/components/live-badge";
import { FigureShelf } from "@/components/figure-shelf";
import { ShardPin, ShardPlate, ShardVault } from "@/components/shards";
import { DustGallery } from "@/components/dust-gallery";
import { usePlayer } from "@/lib/player-store";

export type View =
  | { name: "home" }
  | { name: "world"; id: string }
  | { name: "read"; id: string }
  | { name: "worlds" }
  | { name: "book" }
  | { name: "music" }
  | { name: "gallery" }
  | { name: "shop" }
  | { name: "lucy" }
  | { name: "streams" }
  | { name: "programs" }
  | { name: "about" }
  | { name: "law" };

var NAV = [{
  id: "home",
  label: "Главная"
}, {
  id: "worlds",
  label: "Миры"
}, {
  id: "book",
  label: "Книга"
}, {
  id: "music",
  label: "Музыка"
}, {
  id: "gallery",
  label: "Галерея"
}, {
  id: "shop",
  label: "Шапка"
}, {
  id: "lucy",
  label: "Люси"
}, {
  id: "streams",
  label: "Эфиры"
}, {
  id: "programs",
  label: "Программы"
}, {
  id: "about",
  label: "Обо мне"
}];
export function parseHash(source) {
  const hash = source == null ? window.location.hash : source;
  const raw = decodeURIComponent(String(hash).replace(/^#/, ""));
  if (!raw || raw === "home") return {
    name: "home"
  };
  if (raw.startsWith("world=")) return {
    name: "world",
    id: raw.slice(6)
  };
  if (raw.startsWith("read=")) return {
    name: "read",
    id: raw.slice(5)
  };
  const known = NAV.map(item => item.id);
  if (raw === "law" || known.includes(raw)) return {
    name: raw
  };
  return {
    name: "home"
  };
}
function hrefFor(view) {
  if (view.name === "world") return `#world=${encodeURIComponent(view.id)}`;
  if (view.name === "read") return `#read=${encodeURIComponent(view.id)}`;
  if (view.name === "home") return "#home";
  return `#${view.name}`;
}
function readPlace() {
  try {
    const raw = localStorage.getItem("ghostpot-place");
    if (!raw) return null;
    const place = JSON.parse(raw);
    if (!place.id) return null;
    return {
      id: place.id,
      y: place.y ?? 0
    };
  } catch {
    return null;
  }
}
function tomeKey(id) {
  const value = String(id || "");
  if (value.startsWith("dd-")) return "dd";
  if (value.startsWith("qm-")) return "qm";
  if (value.startsWith("ny-")) return "ny";
  if (value.startsWith("t3-")) return "3";
  if (value.startsWith("t2-")) return "2";
  return "1";
}
function readPlaces() {
  try {
    const raw = localStorage.getItem("ghostpot-places");
    const places = raw ? JSON.parse(raw) : {};
    const book = places && typeof places === "object" ? places : {};
    const legacy = readPlace();
    if (legacy?.id && !book[tomeKey(legacy.id)]) book[tomeKey(legacy.id)] = legacy;
    return book;
  } catch {
    return {};
  }
}
function savePlace(id, y) {
  const places = readPlaces();
  const spot = { id, y };
  places[tomeKey(id)] = spot;
  localStorage.setItem("ghostpot-places", JSON.stringify(places));
  localStorage.setItem("ghostpot-place", JSON.stringify(spot));
}
function Here() {
  return <Bookmark className="here" size={14} aria-label="Здесь ты остановился" />;
}
var leaveSite = null;
export function openSite(hash) {
  const clean = hash.replace(/^#/, "");
  const path = pathOf(parseHash(`#${clean}`));
  if (path && leaveSite) {
    leaveSite(path);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
    return;
  }
  if (window.location.pathname !== "/" && leaveSite) {
    leaveSite(clean);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
    return;
  }
  if (window.location.pathname !== "/") {
    window.location.assign(`/#${clean}`);
    return;
  }
  window.location.hash = `#${clean}`;
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}
function go(view) {
  openSite(hrefFor(view).replace(/^#/, ""));
}
export function Shell({
  view,
  guides = false,
  children
}) {
  const router = useRouter();
  useEffect(() => {
    leaveSite = target => {
      if (target.startsWith("/")) router.navigate({ href: target });
      else router.navigate({ to: "/", hash: target });
    };
    return () => {
      leaveSite = null;
    };
  }, [router]);
  return <div className="app"><LedHints viewName={view.name} /><div className="embers" aria-hidden="true">{Array.from({
        length: 14
      }, (_, index) => <span key={index} className="ember" style={{
        left: `${index * 7.3 % 100}%`,
        animationDuration: `${11 + index % 6 * 2.2}s`,
        animationDelay: `${index * .7}s`,
        opacity: .25 + index % 4 * .1
      }} />)}</div><header className="topbar"><a className="brand" href="/" aria-label="Ghostpot, на главную" onClick={event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        go({
          name: "home"
        });
      }}><img src="/brand/ghostpot-word.webp" alt="Ghostpot" width="1280" height="401" /></a><nav className="nav" aria-label="Разделы сайта">{NAV.map(item => <a key={item.id} href={pathOf({ name: item.id }) || `#${item.id}`} data-on={view.name === item.id || item.id === "worlds" && view.name === "world" || item.id === "book" && view.name === "read"} onClick={event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        go({
          name: item.id
        });
      }}>{item.label}</a>)}<Link to="/guides" data-on={guides ? "true" : void 0}>Гайды</Link><a className="nav-read" href="/book" data-on={view.name === "book" || view.name === "read"} onClick={event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        go({ name: "book" });
      }}>Читать книгу</a></nav></header><main className="stage"><div key={view.name === "read" ? `read-${"id" in view ? view.id : ""}` : view.name === "world" ? view.id : view.name} className="view">{children}</div></main><BookBar /><PlayerBar /><footer className="foot"><a className="foot-brand" href="/" aria-label="Ghostpot, на главную" onClick={event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        go({ name: "home" });
      }}><img src="/brand/ghostpot-word.webp" alt="Ghostpot" width="1280" height="401" /></a><p>18+ · игровые эфиры. Ghostpot · хостинг в Российской Федерации.</p><p><button type="button" onClick={() => go({
          name: "law"
        })}>Политика, соглашение, cookie</button> · <Link to="/guides">Гайды</Link> · <a href={links.mail}>{links.email}</a> · <a href={links.telegram}>Telegram</a> · <a href={links.max}>MAX</a></p><p>Персональные данные россиян на сайт не собираются. Место в книге и громкость остаются в браузере.</p></footer></div>;
}
function worldIntro(world) {
  const intro = String(world.lead || "").trim();
  if (intro) return intro;
  const text = String(world.text || "").trim();
  const glued = `${world.game || ""} ${world.lived || ""}`.replace(/\s+/g, " ").trim();
  if (!text || text === glued || text === String(world.game || "").trim() || text === String(world.lived || "").trim()) return "";
  return text;
}
function worldTitle(name) {
  return name === "PROJECT ZOMBOID" ? "Project Zomboid" : name;
}
function tapes(count) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  const word = mod10 === 1 && mod100 !== 11 ? "запись" : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? "записи" : "записей";
  return `${count} ${word}`;
}
function WorldCard({
  world,
  featured = false
}) {
  const songs = world.tracks.filter(track => track.src).length;
  const videos = useVideos();
  const tapesInWorld = videos?.[world.name]?.reduce((sum, list) => sum + list.videos.length, 0);
  const count = typeof tapesInWorld === "number" ? tapesInWorld : videoCount(world.name);
  return <a className={`world-card ${featured ? "feature" : ""}`} href={pathOf({ name: "world", id: world.name }) || "#worlds"} onClick={event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    go({
      name: "world",
      id: world.name
    });
  }} onPointerEnter={() => void loadVideos()}><div className="card-media"><Shot className={world.name === "Нью-Йорк" || world.name === "Квазиморф" || world.name === "Дабл Драгон" ? "face-high" : undefined} src={world.cover} alt="" /><span className="badge" data-hot={markHot(world.mark)}>{world.mark}</span><ShardPin world={world.name} /></div><div className="card-body"><div className="album">{world.album}</div><h3>{world.name}</h3><p>{world.text}</p><div className="meta">{songs ? `${songs} ${songs === 1 ? "песня" : songs < 5 ? "песни" : "песен"}` : "песни ещё в пути"} · {tapes(count)}</div></div></a>;
}
var SLIDES = [{
  src: "/brand/worlds/quasimorph.webp",
  world: "Квазиморф",
  film: "Quasimorph",
  line: "Жёлтый комбинезон. Клон 4471. Корабль «Магнум»."
}, {
  src: "/brand/worlds/quasimorph-corridor.webp",
  world: "Квазиморф",
  film: "Quasimorph",
  line: "Коридор станции. Броня в крови, и тварь уже смотрит в спину."
}, {
  src: "/brand/worlds/double-dragon.webp",
  world: "Дабл Драгон",
  film: "Double Dragon Gaiden",
  line: "Руины, пистолет и кот. Конец улицы."
}, {
  src: "/brand/worlds/double-dragon-casino.webp",
  world: "Дабл Драгон",
  film: "Double Dragon Gaiden",
  line: "Веер, сталь и фишки. Игорный дом."
}, {
  src: "/brand/worlds/double-dragon-hall.webp",
  world: "Дабл Драгон",
  film: "Double Dragon Gaiden",
  line: "Знак дракона у мраморной ратуши."
}, {
  src: "/brand/worlds/new-york.webp",
  world: "Нью-Йорк",
  film: "TMNT: Shredder's Revenge",
  line: "Жёлтый комбинезон. Клан Фут. Черепашки только в кат-сценах."
}, {
  src: "/brand/worlds/new-york-kick.webp",
  world: "Нью-Йорк",
  film: "TMNT: Shredder's Revenge",
  line: "Удар ногой. Жестяные ниндзя сыпятся искрами."
}, {
  src: "/brand/worlds/new-york-metro.webp",
  world: "Нью-Йорк",
  film: "TMNT: Shredder's Revenge",
  line: "Метро. Роботы в кимоно, и она одна."
}, {
  src: "/brand/slides/nito3.webp",
  video: "/brand/slides/nito3.mp4",
  world: "Клип",
  line: "Нажми, если хочешь смотреть."
}, {
  src: "/brand/slides/rangers.webp",
  world: "Space Rangers",
  line: "Свет среди звёзд. Корабль и тишина."
}, {
  src: "/brand/slides/gothic.webp",
  world: "Готика",
  line: "Колония под куполом. Она только очнулась."
}, {
  src: "/brand/slides/calradia.webp",
  world: "Кальрадия",
  line: "Степь, щит и чужие знамёна."
}, {
  src: "/brand/slides/azeroth.webp",
  world: "Азерот",
  line: "Жрица. Эльфийские уши только здесь."
}, {
  src: "/brand/slides/zomboid.webp",
  world: "PROJECT ZOMBOID",
  line: "Ночь без сейва. Копьё у костра."
}, {
  src: "/brand/slides/kenshi.webp",
  world: "Кенши",
  line: "Кандалы сняты. За барханом — дом."
}, {
  src: "/brand/slides/fallout.webp",
  world: "Fallout",
  line: "Одна пустошь. Пустая миска."
}];
export function HomeView() {
  const play = usePlayer(s => s.play);
  const featured = worlds.filter(world => world.live && world.name === "Квазиморф").concat(worlds.filter(world => world.live && world.name !== "Квазиморф"));
  const rest = worlds.filter(world => !world.live);
  const [slide, setSlide] = useState(0);
  const [clipOn, setClipOn] = useState(false);
  const clipRef = useRef(null);
  useEffect(() => {
    if (clipOn) return undefined;
    const timer = window.setInterval(() => setSlide(value => (value + 1) % SLIDES.length), 6500);
    return () => window.clearInterval(timer);
  }, [slide, clipOn]);
  useEffect(() => {
    const node = clipRef.current;
    if (!clipOn || !node) return;
    node.muted = false;
    usePlayer.getState().pause();
    const pending = node.play();
    if (pending) pending.catch(() => {});
  }, [clipOn]);
  return <><section className="hall" aria-label="Кинозал Ghostpot"><div className="theater"><img className="theater-bg" src="/brand/slides/hall.webp" alt="" fetchPriority="high" decoding="async" /><div className="theater-screen" data-led="screen" aria-roledescription="карусель" aria-label="Эпизоды Люси">{SLIDES.map((item, index) => {
            const last = (slide + SLIDES.length - 1) % SLIDES.length;
            const next = (slide + 1) % SLIDES.length;
            const visible = index === slide || index === next || slide !== 0 && index === last;
            return <button key={item.src} className="theater-frame" type="button" data-on={index === slide} onClick={() => {
              if (item.video) {
                if (!clipOn) {
                  setClipOn(true);
                  return;
                }
                const node = clipRef.current;
                if (!node) return;
                if (node.paused) node.play();
                else node.pause();
                return;
              }
              go({
                name: "world",
                id: item.world
              });
            }} aria-label={`${item.world}. ${item.line}`}>{visible ? item.video && clipOn && index === slide ? <video ref={clipRef} src={item.video} poster={item.src} playsInline preload="none" onEnded={() => {
              setClipOn(false);
              setSlide(value => (value + 1) % SLIDES.length);
            }} /> : <img src={item.src} alt="" decoding="async" fetchPriority={index === slide ? "high" : "low"} /> : null}{item.video && index === slide && !clipOn ? <span className="clip-play">Смотреть</span> : null}</button>;
          })}<div className="screen-card"><p className="screen-kicker">Сейчас в эфире</p><p className="screen-film">{SLIDES[slide].film || SLIDES[slide].world}</p><p className="screen-line">{SLIDES[slide].line}</p></div><div className="theater-dots">{SLIDES.map((item, index) => <button key={item.src} type="button" data-on={index === slide} aria-label={item.world} onClick={() => {
            setClipOn(false);
            setSlide(index);
          }} />)}</div></div><p className="arrival">Ночной кинозал открыт. На экране — новая глава путешествий Люси.</p><a className="popcorn" data-led="popcorn" href={links.boosty}><span className="bucket" aria-hidden="true" /><span>Купить попкорн<small>донат на сеанс</small></span></a></div><aside className="bill"><p className="bill-side">17 игр · одна героиня</p><div><p className="kicker">Кино и игра</p><h2>Когда игра становится <em>книгой</em></h2><p className="below">Ниже: миры, книга, музыка</p><p className="lead">Люси — девушка с рысьими ушами и ростом 172 сантиметра, которая переходит из одной игровой вселенной в другую. Для неё это не просто сюжетные кампании, а настоящая жизнь: в каждом новом мире она просыпается без снаряжения и памяти, учится выживать заново, заводит друзей, поёт у костра и закрывает главную цель, чтобы открыть дорогу дальше. На ночных стримах Николая Чичканя эти прохождения превращаются в большую художественную книгу, песни и гайды.</p><div className="roles"><article><b>Эфиры</b><span>Прохождения игр в режиме одного окна</span></article><article><b>Книга</b><span>Роман о путешествиях Люси между мирами</span></article><article><b>Саундтрек</b><span>Песни, написанные по мотивам пройденных историй</span></article></div><div className="actions"><a className="solid" href={links.twitch}>Смотреть стрим</a><button className="ghost" type="button" onClick={() => go({
              name: "worlds"
            })}>Миры</button><button className="ghost" type="button" onClick={() => go({
              name: "book"
            })} onPointerEnter={() => void loadChapters()}>Читать книгу</button><a className="ghost" href={links.alerts}>Ещё на чай</a><LiveBadge /></div><p className="kicker" style={{
            marginTop: "0.9rem"
          }}>Подписаться</p><div className="subs">{channels.map(channel => <a key={channel.href} href={channel.href} rel="noreferrer">{channel.name}</a>)}</div></div></aside></section><section className="section"><header><div><h2>Миры Люси</h2><p className="sub">Вселенные, в которых она успела пожить: от суровых фэнтези-колоний до далёкого космоса. В углу каждой карточки — артефакт, который героиня забрала с собой на память.</p></div><button className="ghost" type="button" onClick={() => go({
          name: "worlds"
        })}>Все миры</button></header><div className="grid-2" style={{
        marginTop: "1rem"
      }}>{featured.map(world => <WorldCard key={world.name} world={world} featured={true} />)}</div><div className="world-grid" style={{
        marginTop: "0.9rem"
      }}>{rest.map(world => <WorldCard key={world.name} world={world} />)}</div></section><FigureShelf onOpen={id => go({
        name: "world",
        id
      })} /><ShardVault onOpen={id => go({
        name: "world",
        id
      })} /><section className="section"><header><div><h2>Гайды по пройденным мирам</h2><p className="sub">Практические заметки, разборы механик и советы по выживанию, собранные во время хардкорных прохождений Gothic, Fallout, Kenshi, World of Warcraft и других игр.</p></div><Link className="ghost" to="/guides">Все гайды</Link></header><div className="guide-list">{guides.map(guide => <Link key={guide.slug} className="guide-card" to="/guides/$slug" params={{
          slug: guide.slug
        }}><img src={guide.cover} alt="" /><span className="guide-copy"><span className="meta">{guide.game}</span><b>{guideCardTitle(guide)}</b></span></Link>)}</div></section><section className="section grid-2"><article className="panel"><p className="kicker">Музыка</p><h2>Песни, плейлисты, атмосфера.</h2><div className="cover" style={{
          margin: "1rem 0",
          maxWidth: 280
        }}><Shot src="/chronicle/music/gothic.jpg" alt="Обложка колонии" /></div>{catalog.slice(0, 5).map((track, index) => <button key={track.src} className="track" type="button" onClick={() => play(track, catalog)}><span className="idx">{index + 1}</span><span><b>{track.title}</b><em>{track.world}</em></span><span className="time">{track.length}</span></button>)}<button className="ghost" type="button" onClick={() => go({
          name: "music"
        })}>Слушать песни</button></article><article className="panel"><p className="kicker">Книга</p><h2>Моя история. От первого мира до сейчас.</h2><div className="cover" style={{
          margin: "1rem 0",
          maxWidth: 220
        }}><Shot src="/brand/book.webp" alt="Люси. Обложка тома." /></div><p>Художественный роман о девушке с рысьими ушами, написанный по мотивам ночных стримов. {chapterIndex.length} глав: три тома Азерота, «Месть Шреддера» по TMNT, «Короли помойки» по Double Dragon и первая часть «Хроник Люси» по Quasimorph.</p><button className="solid" type="button" onClick={() => go({
          name: "read",
          id: "prolog"
        })} onPointerEnter={() => void loadChapters()}>Читать книгу</button></article></section><section className="section"><header><div><h2>Последние ночи</h2></div><button className="quiet" type="button" onClick={() => go({
          name: "streams"
        })}>Все записи</button></header><AirFeed /></section><section className="section"><article className="panel"><div className="row"><div className="disc"><Shot src="/brand/nikolay.webp" alt="Николай, Ghostpot." /></div><div><h2>Николай</h2><p className="script" style={{
              fontSize: "1.4rem"
            }}>40 уровень</p></div></div><p>Автор проекта Ghostpot, стример и писатель. Люси проживает истории на экране, а Николай переносит их в книгу и собирает этот сайт.</p>{skills.map(skill => <div key={skill.name} className="skill" style={{
          marginBottom: "0.4rem"
        }}><b>{skill.name}</b><div className="meta">{skill.note}</div></div>)}<div className="actions"><button className="ghost" type="button" onClick={() => go({
            name: "about"
          })}>Обо мне</button><a className="ghost" href={links.mail}>Написать</a></div></article></section><section className="section panel" style={{
      display: "grid",
      gap: "0.8rem"
    }}><div className="grid-2" style={{
        alignItems: "center"
      }}><figure className="still"><Shot src="/brand/hungry.webp" alt="Люси с пустой миской." /><figcaption>Кадр · пустая миска</figcaption></figure><div><h2>Поддержать Ghostpot</h2><p className="script" style={{
            fontSize: "1.55rem",
            marginTop: "0.6rem"
          }}>Отец родной, добавь на чай. На меня ты не серчай: я тут собрал всё для тебя. Бесплатно, может, и нехотя. Если можешь — поддержи. Сюда.</p><div className="actions"><a className="solid" href={links.boosty}>Boosty</a><a className="ghost" href={links.alerts}>DonationAlerts</a></div></div></div></section></>;
}
export function WorldsView() {
  return <section><p className="kicker">Репертуар зала</p><h1 className="script" style={{
      fontSize: "clamp(3rem, 8vw, 5.5rem)",
      color: "var(--color-parchment)"
    }}>Все миры</h1><p className="lead">Архив всех игровых вселенных, через которые прошла Люси. В каждом новом мире она получает новое тело, но сохраняет своё лицо, рысьи уши и упрямый характер — и живёт там по местным законам, пока главная история не будет завершена.</p><ShardVault onOpen={id => go({
      name: "world",
      id
    })} /><div className="world-grid" style={{
      marginTop: "1.2rem"
    }}>{[...worlds.filter(world => world.live && world.name === "Квазиморф"), ...worlds.filter(world => world.live && world.name !== "Квазиморф"), ...worlds.filter(world => !world.live)].map(world => <WorldCard key={world.name} world={world} />)}</div></section>;
}
function mirrorOf(href) {
  const host = href.toLowerCase();
  if (host.includes("rutube.ru")) return "rutube";
  if (host.includes("vk.com") || host.includes("vkvideo") || host.includes("vk.ru")) return "vk";
  if (host.includes("youtube.com") || host.includes("youtu.be")) return "youtube";
  return null;
}
function youtubeId(href) {
  let url;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  if (url.hostname.endsWith("youtu.be")) return url.pathname.split("/").filter(Boolean)[0] ?? null;
  const pathId = url.pathname.match(/\/(?:shorts|embed|live)\/([^/?]+)/);
  if (pathId) return pathId[1];
  return url.searchParams.get("v");
}
function pageOf(href) {
  const id = youtubeId(href);
  return id ? `https://www.youtube.com/watch?v=${id}` : href;
}
function videoTitle(title) {
  const cut = title.indexOf("#");
  if (cut < 0) return { name: title.trim(), tags: "" };
  return {
    name: title.slice(0, cut).replace(/[\s|·\-–—]+$/u, "").trim() || title.trim(),
    tags: title.slice(cut).trim()
  };
}
function embedOf(href) {
  let url;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  const host = mirrorOf(href);
  if (host === "youtube") {
    const id = youtubeId(href);
    return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  }
  if (host === "rutube") {
    const parts = url.pathname.split("/").filter(Boolean);
    const id = parts[0] === "video" ? parts[1] : null;
    return id ? `https://rutube.ru/play/embed/${id}` : null;
  }
  if (host === "vk") {
    const live = href.match(/live\.vkvideo\.ru\/([^/?#]+)\/record\/([0-9a-f-]{36})/i);
    if (live) return `https://live.vkvideo.ru/app/embed/${live[1]}/${live[2]}`;
    const match = href.match(/video(-?\d+)_(\d+)/);
    if (!match) return null;
    return `https://vk.com/video_ext.php?oid=${match[1]}&id=${match[2]}&hd=2`;
  }
  return null;
}
function videoStamp(video) {
  const months = { янв: 0, фев: 1, мар: 2, апр: 3, мая: 4, май: 4, июн: 5, июл: 6, авг: 7, сен: 8, окт: 9, ноя: 10, дек: 11 };
  const match = String(video?.date || "").match(/(\d{1,2})\s+([а-яё]+)\.?\s+(\d{4})/i);
  if (!match) return 0;
  const month = months[match[2].slice(0, 3).toLowerCase()];
  if (month == null) return 0;
  return Date.UTC(Number(match[3]), month, Number(match[1]));
}
function newestOf(lists) {
  let best = 0;
  for (const list of lists || []) {
    for (const video of list.videos || []) best = Math.max(best, videoStamp(video));
  }
  return best;
}
function listsOn(lists, host) {
  return lists.map(list => ({
    ...list,
    videos: list.videos.filter(video => mirrorOf(video.href) === host)
  })).filter(list => list.videos.length);
}
function hostCount(videos, host, needle) {
  if (!videos) return "…";
  let count = 0;
  const names = [...worlds.map(world => world.name), "Прочее"];
  for (const name of names) {
    for (const list of videos[name] ?? []) {
      for (const video of list.videos) {
        if (mirrorOf(video.href) !== host) continue;
        if (needle && !`${video.title} ${video.note} ${name}`.toLowerCase().includes(needle)) continue;
        count += 1;
      }
    }
  }
  return count;
}
function VideoCard({ video, cover, on, onOpen, note }) {
  const { name, tags } = videoTitle(video.title);
  return <div className="video" data-on={on}><button type="button" onClick={onOpen}><Shot src={video.poster} fallback={cover} alt="" /></button><b>{name}</b>{video.date ? <span className="meta">{video.date}</span> : null}{tags ? <span className="v-tags">{tags}</span> : null}{note ? <p>{note}</p> : null}<a className="v-out" href={pageOf(video.href)} target="_blank" rel="noopener noreferrer">Открыть</a></div>;
}
function useVideos() {
  const [data, setData] = useState(null);
  useEffect(() => {
    let live = true;
    loadVideos().then(lists => {
      if (live) setData(lists);
    });
    return () => {
      live = false;
    };
  }, []);
  return data;
}
export function WorldView({
  id
}) {
  const world = worlds.find(item => item.name === id) ?? worlds[0];
  const videos = useVideos();
  const lists = videos?.[world.name] ?? [];
  const [limit, setLimit] = useState(3);
  const [host, setHost] = useState("youtube");
  const [clip, setClip] = useState(null);
  const [frame, setFrame] = useState(null);
  const stills = world.frames || [];
  const play = usePlayer(s => s.play);
  const songs = world.tracks.filter(track => track.src).map(track => ({
    title: track.title,
    world: world.name,
    src: track.src,
    cover: world.cover,
    length: track.length,
    note: track.note ?? ""
  }));
  const shelf = listsOn(lists, host);
  const shown = shelf.map(list => ({
    ...list,
    videos: list.videos.slice(0, limit)
  }));
  const hidden = shelf.reduce((sum, list) => sum + Math.max(0, list.videos.length - limit), 0);
  useEffect(() => {
    setHost("youtube");
    setClip(null);
    setLimit(3);
  }, [id]);
  function choose(next) {
    setHost(next);
    setLimit(3);
    const first = lists.flatMap(list => list.videos).find(video => mirrorOf(video.href) === next);
    setClip(first ? embedOf(first.href) : null);
  }
  const index = worlds.findIndex(item => item.name === world.name);
  const prevWorld = index > 0 ? worlds[index - 1] : null;
  const nextWorld = index >= 0 ? worlds[index + 1] : null;
  const worldGuides = guidesForWorld(world.name);
  function watch(video) {
    setClip(embedOf(video.href));
  }
  return <article><button className="quiet" type="button" onClick={() => go({
      name: "worlds"
    })}>← Все миры</button><div className="grid-2" style={{
      marginTop: "0.8rem",
      alignItems: "start"
    }}><div className="cover" style={{
        maxWidth: 460
      }}><Shot className={world.name === "Нью-Йорк" || world.name === "Квазиморф" || world.name === "Дабл Драгон" ? "face-high" : undefined} src={world.cover} alt={world.name} /></div><div><p className="kicker">{world.mark} · {world.album}</p><h1 style={{
          fontSize: "clamp(3rem, 7vw, 5.2rem)"
        }}>{world.name}</h1>{worldIntro(world) ? <p className="lead">{worldIntro(world)}</p> : null}<ShardPlate world={world.name} /><div className="actions">{songs[0] ? <button className="solid" type="button" onClick={() => play(songs[0], songs)}>Слушать альбом</button> : null}{guideForWorld(world.name) ? <Link className="ghost" to="/guides/$slug" params={{
            slug: guideForWorld(world.name).slug
          }}>Гайд по миру</Link> : null}{world.name === "Нью-Йорк" ? <button className="solid" type="button" onClick={() => go({ name: "read", id: readPlaces()["ny"]?.id || "ny-01" })} onPointerEnter={() => void loadChapters()}>Читать «Месть Шреддера»</button> : null}{world.name === "Квазиморф" ? <button className="solid" type="button" onClick={() => go({ name: "read", id: readPlaces()["qm"]?.id || "qm-01" })} onPointerEnter={() => void loadChapters()}>Читать «Хроники Люси»</button> : null}{world.name === "Дабл Драгон" ? <button className="solid" type="button" onClick={() => go({ name: "read", id: readPlaces()["dd"]?.id || "dd-01" })} onPointerEnter={() => void loadChapters()}>Читать «Короли помойки»</button> : null}<a className="ghost" href={links.twitch}>Смотреть стрим</a></div></div></div>{stills.length ? <section className="section"><header><h2>Кадры заезда</h2></header><div className="shot-grid">{stills.map(item => <button key={item.src} className="shot wide" type="button" onClick={() => setFrame(item)}><Shot src={item.src} alt={item.alt} /><span className="caption">{item.alt}</span></button>)}</div></section> : null}<section className="section grid-2"><article className="panel"><h2>Какой это мир</h2><p>{world.game}</p></article><article className="panel"><h2>Как там жила Люси</h2><p>{world.lived}</p></article></section>{world.diary || world.cycle || world.tricks?.length ? <section className="section world-notes">{world.diary ? <article className="panel diary"><h2>Дневник Люси: как всё было на самом деле</h2><p>{world.diary}</p></article> : null}{world.cycle ? <article className="panel cycle"><h2>Книжный цикл по этому миру</h2><p className="kicker">{world.cycle.title}</p><p>{world.cycle.text}</p><button className="solid" type="button" onClick={() => go({ name: "book" })}>Читать цикл книг →</button></article> : null}{world.tricks?.length ? <article className="panel tricks"><h2>Спорные решения и трюки заезда</h2><ul>{world.tricks.map(item => <li key={item.title}><b>{item.title}</b><span>{item.text}</span></li>)}</ul></article> : null}</section> : null}{songs.length ? <section className="section album-compact"><header><h2>Альбом «{world.album}»</h2><span className="meta">{songs.length} {songs.length === 1 ? "песня" : songs.length < 5 ? "песни" : "песен"}</span></header><div className="track-list">{songs.map((track, index) => <button key={track.src} className="track slim" type="button" onClick={() => play(track, songs)}><span className="idx">{index + 1}</span><b>{track.title}</b><span className="time">{track.length}</span></button>)}</div></section> : <p className="section meta">Песни этого заезда ещё не выложены. Записи эфиров — ниже.</p>}{worldGuides.length ? <section className="section"><header><h2>Гайды по этому миру</h2></header><div className="guide-list">{worldGuides.map(guide => <Link key={guide.slug} className="guide-card" to="/guides/$slug" params={{ slug: guide.slug }}><img src={guide.cover} alt="" /><span className="guide-copy"><span className="meta">{guide.game}</span><b>{guide.h1}</b></span></Link>)}</div></section> : null}<section className="section"><header><h2>Записи</h2><div className="actions" data-led="host"><button className="ghost" type="button" data-on={host === "youtube"} onClick={() => choose("youtube")}>YouTube</button><button className="ghost" type="button" data-on={host === "rutube"} onClick={() => choose("rutube")}>RuTube</button><button className="ghost" type="button" data-on={host === "vk"} onClick={() => choose("vk")}>VK Видео</button></div></header><p className="meta">Та же полка на странице. RuTube и VK Видео — зеркала, если YouTube не открывается.</p>{clip ? <div className="reel"><iframe src={clip} title="Запись" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen={true} /></div> : null}{videos === null ? <p className="meta">Записи открываются.</p> : null}{videos && shelf.length === 0 ? <p className="meta">На этой площадке записей мира на странице пока нет. Кнопка никуда не уводит.</p> : null}{shown.map(list => <div key={list.name} style={{
        marginTop: "1rem"
      }}><h3>{list.name.replace(/^(?:YouTube|Rutube|RuTube|VK Видео) · /, "")}</h3><div className="video-grid" style={{
          marginTop: "0.6rem"
        }}>{list.videos.map(video => <VideoCard key={video.href} video={video} cover={world.cover} on={clip === embedOf(video.href)} onOpen={() => watch(video)} note={video.note} />)}</div></div>)}{hidden ? <button className="ghost" type="button" style={{
        marginTop: "0.8rem"
      }} onClick={() => setLimit(value => value + 12)}>Ещё {Math.min(12, hidden)}</button> : limit > 3 ? <button className="ghost" type="button" style={{
        marginTop: "0.8rem"
      }} onClick={() => setLimit(3)}>Свернуть</button> : null}</section><nav className="world-pager" aria-label="Соседние миры">{prevWorld ? <button type="button" onClick={() => go({ name: "world", id: prevWorld.name })}>← Предыдущий мир: {worldTitle(prevWorld.name)}</button> : <button type="button" onClick={() => go({ name: "worlds" })}>← Все миры</button>}{nextWorld ? <button type="button" onClick={() => go({ name: "world", id: nextWorld.name })}>Следующий мир: {worldTitle(nextWorld.name)} →</button> : <button type="button" onClick={() => go({ name: "worlds" })}>Все миры Люси →</button>}</nav>{frame ? <div className="lightbox" role="dialog" aria-label={frame.alt} onClick={() => setFrame(null)}><div onClick={event => event.stopPropagation()}><Shot src={frame.src} alt={frame.alt} /><p>{frame.alt}</p></div></div> : null}</article>;
}
export function MusicView() {
  const play = usePlayer(s => s.play);
  const index = usePlayer(s => s.index);
  const queue = usePlayer(s => s.queue);
  const playing = usePlayer(s => s.playing);
  const current = index >= 0 ? queue[index] : void 0;
  return <section><p className="kicker">Плеер</p><h1 style={{
      fontSize: "clamp(3rem, 8vw, 5.4rem)"
    }}>Музыка</h1><p className="lead">Саундтрек к путешествиям Люси: песни, написанные по следам ночных стримов, хардкорных прохождений и глав книги. Выбирай любой трек — плеер закрепится внизу и продолжит играть, даже если ты пойдёшь читать роман или листать миры.</p><div className="albums"><article className="album-row" data-on={lucySongs.some(track => track.src === current?.src)}><Shot className={`album-face ${lucySongs.some(track => track.src === current?.src) && playing ? "is-on" : ""}`} src="/chronicle/music/sleeves/lucy.jpg" alt="Люси" /><div><div className="row"><h3>Люси</h3><span className="meta">её песни</span></div>{lucySongs.map((track, songIndex) => <button key={track.src} className="track" type="button" data-on={current?.src === track.src} onClick={() => play(track, lucySongs)}><span className="idx">{songIndex + 1}</span><span><b>{track.title}</b><em>{track.note}</em></span><span className="time">{track.length}</span></button>)}</div></article>{worlds.map(world => {
        const songs = catalog.filter(track => track.world === world.name);
        if (!songs.length) return null;
        const on = songs.some(track => track.src === current?.src);
        return <article key={world.name} className="album-row" data-on={on}><Shot className={`album-face ${on && playing ? "is-on" : ""}`} src={world.sleeve || world.cover} alt={world.name} /><div><div className="row"><h3>{world.name}</h3><span className="meta">{world.album}</span></div>{songs.map((track, songIndex) => <button key={track.src} className="track" type="button" data-on={current?.src === track.src} onClick={() => play(track, songs)}><span className="idx">{songIndex + 1}</span><span><b>{track.title}</b><em>{track.note}</em></span><span className="time">{track.length}</span></button>)}</div></article>;
      })}</div><nav className="world-pager" aria-label="Дальше"><button type="button" onClick={() => go({ name: "worlds" })}>Перейти к мирам Люси →</button></nav></section>;
}
export function BookView() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(null);
  const [places, setPlaces] = useState({});
  const play = usePlayer(s => s.play);
  const index = usePlayer(s => s.index);
  const queue = usePlayer(s => s.queue);
  const current = index >= 0 ? queue[index] : void 0;
  const tomeSong = catalog.find(track => track.src.endsWith("/schit.mp3"));
  const tomeTwoSong = catalog.find(track => track.src.endsWith("/derzhitsya.mp3"));
  const tomeNySong = catalog.find(track => track.src.endsWith("/kryshi.mp3"));
  const tomeDdSong = catalog.find(track => track.src.endsWith("/koroli.mp3"));
  useEffect(() => {
    setPlaces(readPlaces());
  }, []);
  const groups = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return volumes().map(volume => ({
      ...volume,
      chapters: volume.chapters.filter(chapter => {
        if (!needle) return true;
        return `${chapter.title} ${chapter.kicker} ${chapter.dek} ${chapter.numeral}`.toLowerCase().includes(needle);
      })
    })).filter(volume => volume.chapters.length);
  }, [query]);
  return <section className="toc"><p className="kicker">Полка</p><h1 style={{
      fontSize: "clamp(3rem, 8vw, 5.4rem)"
    }}>Книги</h1><p className="lead">Художественный роман о путешествиях рысьеухой Люси по вселенной World of Warcraft и отдельная книга по TMNT: Shredder's Revenge. Два первых тома Азерота с озвучкой, третий — дорога до Тёмного портала. «Месть Шреддера» дописана до эпилога. «Хроники Люси» по Quasimorph только начались: пролог и три контракта. «Короли помойки» — вся книга Double Dragon, от пролога до эпилога. Песня этого заезда лежит на карточке.</p><div className="shelf"><article className="tome"><img src="/brand/book.webp" alt="Обложка тома «Моя история»" /><div><p className="kicker">Том I</p><h2>Моя история</h2><p>Первая часть приключений Люси в Азероте. Пробуждение без памяти на холодных камнях, первые шаги эльфийки-жрицы, опасные дороги, новые друзья и путь к таинственному порталу.</p>{tomeSong ? <button className="track tome-song" data-led="tome-song" type="button" data-on={current?.src === tomeSong.src} onClick={() => play(tomeSong, [tomeSong])}><span className="idx">♪</span><span><b>{tomeSong.title}</b><em>Песня этого тома</em></span><span className="time">{tomeSong.length}</span></button> : null}<div className="actions"><button className="solid" type="button" onClick={() => go({
              name: "read",
              id: places["1"]?.id || "prolog"
            })} onPointerEnter={() => void loadChapters()}>{places["1"] ? "Продолжить" : "Читать"}</button><button className="ghost" type="button" onClick={() => setOpen(value => value === "1" ? null : "1")}>{open === "1" ? "Скрыть главы" : "Оглавление"}</button></div></div></article><article className="tome"><img src="/brand/tome2.webp" alt="Обложка тома «Штормград»" /><div><p className="kicker">Том II</p><h2>Штормград</h2><p>Продолжение истории после разрыва портала. Люси оказывается по другую сторону одна — с важным письмом для короля Штормграда, без спутников рядом, но с твёрдым решением отыскать Рафа и Асценси.</p>{tomeTwoSong ? <button className="track tome-song" data-led="tome-song" type="button" data-on={current?.src === tomeTwoSong.src} onClick={() => play(tomeTwoSong, [tomeTwoSong])}><span className="idx">♪</span><span><b>{tomeTwoSong.title}</b><em>Песня этого тома</em></span><span className="time">{tomeTwoSong.length}</span></button> : null}<div className="actions"><button className="solid" type="button" onClick={() => go({
              name: "read",
              id: places["2"]?.id || "t2-g1-01"
            })} onPointerEnter={() => void loadChapters()}>{places["2"] ? "Продолжить" : "Читать"}</button><button className="ghost" type="button" onClick={() => setOpen(value => value === "2" ? null : "2")}>{open === "2" ? "Скрыть главы" : "Оглавление"}</button></div></div></article><article className="tome"><img src="/brand/tome3.webp" alt="Обложка тома «Тёмный портал»" /><div><p className="kicker">Том III</p><h2>Тёмный портал</h2><p>Люси сказала у портала «не сегодня» — и поехала дальше. Тыквовин, Калимдор, подземелья на одной жизни, и снова зелёная арка. До края света она доходит и не входит.</p><div className="actions"><button className="solid" type="button" onClick={() => go({
              name: "read",
              id: places["3"]?.id || "t3-01-01"
            })} onPointerEnter={() => void loadChapters()}>{places["3"] ? "Продолжить" : "Читать"}</button><button className="ghost" type="button" onClick={() => setOpen(value => value === "3" ? null : "3")}>{open === "3" ? "Скрыть главы" : "Оглавление"}</button></div></div></article><article className="tome"><img src="/brand/worlds/new-york.webp" alt="Обложка книги «Месть Шреддера»" /><div><p className="kicker">TMNT</p><h2>Месть Шреддера</h2><p>Люси просыпается в Нью-Йорке в жёлтом комбинезоне Эйприл и доходит до Статуи Тирании. Пролог, шестнадцать миссий и эпилог — книга этого прохождения.</p>{tomeNySong ? <button className="track tome-song" data-led="tome-song" type="button" data-on={current?.src === tomeNySong.src} onClick={() => play(tomeNySong, [tomeNySong])}><span className="idx">♪</span><span><b>{tomeNySong.title}</b><em>Песня этого мира</em></span><span className="time">{tomeNySong.length}</span></button> : null}<div className="actions"><button className="solid" type="button" onClick={() => go({
              name: "read",
              id: places["ny"]?.id || "ny-01"
            })} onPointerEnter={() => void loadChapters()}>{places["ny"] ? "Продолжить" : "Читать"}</button><button className="ghost" type="button" onClick={() => setOpen(value => value === "ny" ? null : "ny")}>{open === "ny" ? "Скрыть главы" : "Оглавление"}</button></div></div></article><article className="tome"><img src="/brand/worlds/quasimorph.webp" alt="Обложка «Хроник Люси»" style={{ objectPosition: "center 18%" }} /><div><p className="kicker">Quasimorph</p><h2>Хроники Люси</h2><p>Клон, который слишком много о себе думает. Люси просыпается в капсуле на «Магнуме» с номером 4471 и берёт первые контракты. Первая часть: пролог и три миссии. Дальше будет «Тартар».</p><div className="actions"><button className="solid" type="button" onClick={() => go({
              name: "read",
              id: places["qm"]?.id || "qm-01"
            })} onPointerEnter={() => void loadChapters()}>{places["qm"] ? "Продолжить" : "Читать"}</button><button className="ghost" type="button" onClick={() => setOpen(value => value === "qm" ? null : "qm")}>{open === "qm" ? "Скрыть главы" : "Оглавление"}</button></div></div></article><article className="tome"><img src="/brand/worlds/double-dragon.webp" alt="Обложка «Королей помойки»" style={{ objectPosition: "center 18%" }} /><div><p className="kicker">Double Dragon</p><h2>Короли помойки</h2><p>Люси просыпается в теле Мариан — светлые волосы, оранжевая водолазка, пистолет — и доходит до ратуши. Пролог, пять миссий, интерлюдии и эпилог. Песня этого заезда — на карточке.</p>{tomeDdSong ? <button className="track tome-song" data-led="tome-song" type="button" data-on={current?.src === tomeDdSong.src} onClick={() => play(tomeDdSong, [tomeDdSong])}><span className="idx">♪</span><span><b>{tomeDdSong.title}</b><em>Песня этого конца</em></span><span className="time">{tomeDdSong.length}</span></button> : null}<div className="actions"><button className="solid" type="button" onClick={() => go({
              name: "read",
              id: places["dd"]?.id || "dd-01"
            })} onPointerEnter={() => void loadChapters()}>{places["dd"] ? "Продолжить" : "Читать"}</button><button className="ghost" type="button" onClick={() => setOpen(value => value === "dd" ? null : "dd")}>{open === "dd" ? "Скрыть главы" : "Оглавление"}</button></div></div></article></div>{open ? <><input className="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Найти главу" aria-label="Найти главу" />{groups.filter(volume => tomeKey(volume.chapters[0]?.id) === open).map(volume => <div key={volume.name}><h3>{volume.name}</h3><div className="grid-2">{volume.chapters.map(chapter => <button key={chapter.id} className="chapter-link" type="button" onClick={() => go({
            name: "read",
            id: chapter.id
          })}><span className="meta">{chapter.numeral} · {chapter.count} абзацев</span><b>{chapter.kicker === "Месть Шреддера" || chapter.kicker === "Хроники Люси" || chapter.kicker === "Короли помойки" || chapter.title === chapter.kicker ? chapter.title : `${chapter.kicker}. ${chapter.title}`}{places[open]?.id === chapter.id ? <Here /> : null}</b><span>{chapter.dek.slice(0, 180)}</span></button>)}</div></div>)}</> : null}</section>;
}
var PAPERS = [{
  id: "night",
  label: "Ночь"
}, {
  id: "sepia",
  label: "Сепия"
}, {
  id: "paper",
  label: "Бумага"
}, {
  id: "day",
  label: "День"
}];
export function ReadView({
  id
}) {
  const [pack, setPack] = useState(null);
  const [size, setSize] = useState("m");
  const [toc, setToc] = useState(false);
  const [paper, setPaper] = useState("night");
  const [placeId, setPlaceId] = useState(null);
  const [karaoke, setKaraoke] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("ghostpot-paper");
    if (saved === "night" || saved === "sepia" || saved === "paper" || saved === "day") setPaper(saved);
    setKaraoke(localStorage.getItem("ghostpot-karaoke") === "1");
  }, []);
  useEffect(() => {
    let live = true;
    loadChapters().then(chapters => {
      if (live) setPack(chapters);
    });
    return () => {
      live = false;
    };
  }, [id]);
  const tome = tomeKey(id);
  const chapters = (pack ?? []).filter(chapter => tomeKey(chapter.id) === tome);
  const index = Math.max(0, chapters.findIndex(chapter => chapter.id === id));
  const chapter = chapters[index];
  useEffect(() => {
    setPlaceId(readPlace()?.id ?? null);
  }, [id]);
  useEffect(() => {
    if (!chapter) return;
    setPlaceId(chapter.id);
    if (karaoke && useBookAudio.getState().playing) return;
    const place = readPlace();
    if (place?.id === chapter.id && place.y > 40) window.scrollTo({
      top: place.y
    });else savePlace(chapter.id, window.scrollY);
  }, [chapter, karaoke]);
  useEffect(() => {
    if (!chapter) return;
    const onScroll = () => savePlace(chapter.id, window.scrollY);
    window.addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => {
      savePlace(chapter.id, window.scrollY);
      window.removeEventListener("scroll", onScroll);
    };
  }, [chapter]);
  if (!chapter) return <article className="reader"><p className="kicker">Книга</p><h1>Открываю главу</h1></article>;
  const prev = chapters[index - 1];
  const next = chapters[index + 1];
  return <div className="read-layout"><aside className={toc ? "reader-toc is-open" : "reader-toc"}><button className="ghost toc-toggle" type="button" onClick={() => setToc(value => !value)}>{toc ? "Скрыть главы" : "Главы"}</button><div className="toc-list">{volumes().filter(volume => tomeKey(volume.chapters[0]?.id) === tome).map(volume => <div key={volume.name}><h3>{volume.name}</h3>{volume.chapters.map(item => <button key={item.id} className="chapter-link" type="button" data-on={item.id === chapter.id} onClick={() => go({
            name: "read",
            id: item.id
          })}><b>{chapterLabel(item)}{placeId === item.id ? <Here /> : null}</b></button>)}</div>)}</div></aside><article className="reader" data-paper={paper}><button className="quiet" type="button" onClick={() => go({
        name: "book"
      })}>← Оглавление</button><p className="kicker" style={{
        marginTop: "0.8rem"
      }}>{chapter.kicker} · {index + 1} / {chapters.length}</p><h1>{chapter.title}</h1>{(chapter.paragraphs || []).some(paragraph => String(paragraph).trim().startsWith(String(chapter.dek || "").trim().replace(/[.…\s]+$/, "").slice(0, 24))) ? null : <p className="dek">{chapter.dek}</p>}<div className="paper-row" data-led="papers" aria-label="Фон страницы">{PAPERS.map(item => <button key={item.id} className="paper" type="button" data-paper={item.id} data-on={paper === item.id} onClick={() => {
          setPaper(item.id);
          localStorage.setItem("ghostpot-paper", item.id);
        }}>{item.label}</button>)}</div><div className="actions" data-led="size" aria-label="Размер шрифта">{["s", "m", "l"].map(step => <button key={step} className="ghost" type="button" data-on={size === step} onClick={() => setSize(step)}>{step === "s" ? "А" : step === "m" ? "Аа" : "Ааа"}</button>)}<button className="ghost" type="button" data-on={karaoke} aria-pressed={karaoke} data-led="karaoke" title="Закрашивать буквы за голосом" onClick={() => {
          const next = !karaoke;
          setKaraoke(next);
          localStorage.setItem("ghostpot-karaoke", next ? "1" : "0");
        }}>Караоке</button></div><BookProse chapterId={chapter.id} chapters={chapters} paragraphs={chapter.paragraphs} plates={chapter.plates} size={size} karaoke={karaoke} onFollow={nextId => {
        if (nextId !== chapter.id) go({
          name: "read",
          id: nextId
        });
      }} /><nav className="pager" aria-label="Соседние главы"><button className="ghost" type="button" disabled={!prev} onClick={() => prev && go({
          name: "read",
          id: prev.id
        })}>Назад</button><button className="solid" type="button" onClick={() => next ? go({
          name: "read",
          id: next.id
        }) : go({
          name: "book"
        })}>{next ? "Дальше" : "К оглавлению"}</button></nav></article></div>;
}
export function GalleryView() {
  const [filter, setFilter] = useState("миры");
  const [open, setOpen] = useState(null);
  const [plates, setPlates] = useState([]);
  useEffect(() => {
    if (filter !== "книга" || plates.length) return;
    let live = true;
    loadChapters().then(chapters => {
      if (live) setPlates(platesOf(chapters));
    });
    return () => {
      live = false;
    };
  }, [filter, plates.length]);
  const faces = [{
    src: "/brand/gallery-lucy.webp",
    alt: "Люси"
  }, {
    src: "/brand/book.webp",
    alt: "Люси. Обложка тома."
  }, {
    src: "/brand/hungry.webp",
    alt: "Люси с пустой миской."
  }, {
    src: "/brand/nikolay.webp",
    alt: "Николай, Ghostpot."
  }];
  const items = filter === "миры" ? worlds.flatMap(world => [{
    src: world.cover,
    alt: world.album ? `${world.name}. ${world.album}` : world.name,
    text: world.album ? `${world.name}. ${world.album}` : world.name,
    wide: true
  }, ...(world.frames || []).map(frame => ({
    src: frame.src,
    alt: frame.alt,
    text: frame.alt,
    wide: true
  }))]) : filter === "шапка" ? hatShots : filter === "лица" ? faces : plates;
  const filters = [{
    id: "миры",
    label: `Миры · ${worlds.length}`
  }, {
    id: "лица",
    label: `Герои · ${faces.length}`
  }, {
    id: "шапка",
    label: `Шапка Люси · ${hatShots.length}`
  }, {
    id: "книга",
    label: `Из книги · ${plates.length || 120}`
  }];
  return <section><p className="kicker">Галерея</p><h1 style={{
      fontSize: "clamp(3rem, 8vw, 5rem)"
    }}>Кадры пути</h1><p className="lead">Визуальный архив путешествий Люси: портреты из пройденных игровых вселенных, иллюстрации к главам романа, герои проекта и та самая банная шапка с прорезями под рысьи уши.</p><DustGallery onOpen={setOpen} /><div className="chips" data-led="filters" style={{
      margin: "1rem 0"
    }}>{filters.map(item => <button key={item.id} className="ghost" type="button" data-on={filter === item.id} onClick={() => setFilter(item.id)}>{item.label}</button>)}</div><div className="shot-grid">{items.map(item => <button key={item.src + item.alt} className={item.wide ? "shot wide" : "shot"} type="button" onClick={() => setOpen(item)}><Shot src={item.src} alt={item.alt} /><span className="caption">{item.alt}</span></button>)}</div>{open ? <div className="lightbox" role="dialog" aria-label={open.alt} onClick={() => setOpen(null)}><div onClick={event => event.stopPropagation()}><Shot src={open.src} alt={open.alt} /><p>{open.text || open.alt}</p></div></div> : null}</section>;
}
export function ShopView() {
  const [shot, setShot] = useState(0);
  const photo = hatShots[shot] ?? hatShots[0];
  return <section><p className="kicker">Шапка</p><div className="grid-2"><div><button className="shot" type="button" onClick={() => setShot((shot + 1) % hatShots.length)} aria-label="Следующее фото шапки" data-led="hat"><Shot src={photo.src} alt={photo.alt} /></button><div className="chips" style={{
          marginTop: "0.6rem"
        }}>{hatShots.map((item, index) => <button key={item.src} className="ghost" type="button" data-on={index === shot} onClick={() => setShot(index)}>{index + 1}</button>)}</div></div><div className="hat"><h1>Банная шапка из альпаки, мериноса, конопли и хлопка</h1><p className="script">2 500 ₽</p><p className="meta">«Двойная природа» · вяжу на заказ · новое · универсальный размер</p><div className="fibers">{["Альпака 50%", "Меринос 50%", "Хлопок 70%", "Конопля 30%"].map(fiber => <span key={fiber}>{fiber}</span>)}</div><p>Снаружи альпака и меринос, внутри хлопок и конопля. Голова дышит, влага уходит, в парной можно стоять дольше. В подарок льняной или хлопковый мешочек.</p><div className="hat-order"><h2>Заказать</h2><p>Чтобы заказать, напиши мне в Telegram, MAX или спроси прямо во время стрима. Укажи нужный цвет, обхват головы (если нужен индивидуальный размер) и вариант кроя — классический купол или модель с прорезями под уши, как у Люси.</p><div className="actions"><a className="solid" href={links.telegram}>Telegram</a><a className="ghost" href={links.max}>MAX</a><a className="ghost" href={links.twitch}>На стриме</a></div></div></div></div><section className="section hat-story"><h2>Банная шапка «Двойная природа»: как устроена</h2><p>Вяжу её сам, вручную, в Новосибирске — в виде многослойного «сэндвича» из четырёх натуральных волокон. Снаружи идут 50% альпаки и 50% мериноса: они держат тепло и защищают от жара парной. Внутри — мягкая подкладка из 70% хлопка и 30% конопли, которая приятно касается кожи, не сушит волосы и быстро отводит пот без эффекта парника, а волокна конопли работают как природный антисептик. Весит шапка всего около 150 граммов, поэтому не давит на голову даже после долгого парения.</p><p>За счёт правильного теплообмена в жаре спокойно сидишь на 20–30% дольше, а макушка остаётся сухой. По умолчанию вяжу классическую закрытую шапку универсального размера, но по запросу сделаю точно под твой обхват головы — и при желании добавлю фирменные прорези для ушей, как на фото с Люси. Доступные цвета: чёрный, белый, серый, коричневый, бежевый, зелёный и золотистый (другие оттенки обсуждаются лично). В комплекте сразу идут льняной или хлопковый мешочек для хранения и надёжная упаковка для отправки.</p><h2>Чем она лучше обычной банной шапки</h2><ul><li>Не акрил: не парит, не колется, не скатывается и не впитывает запах парной.</li><li>Не джут: не натирает кожу, не плесневеет и не теряет форму.</li><li>Не мех и не кожа: голова не преет, шапка не тяжелеет от влаги и быстро сохнет.</li><li>Гипоаллергенная. Подходит, если обычная шерсть зудит или есть реакция на синтетику.</li></ul><h2>Кому подойдёт и как заказать</h2><p>Подойдёт тем, кто любит подолгу сидеть в русской бане, хаммаме или сауне, ценит вещи ручной работы на каждый день или ищет необычный подарок, который не выглядит как дешёвый войлочный колпак из магазина у дома.</p><p>Самовывоз у меня: Новосибирский район, посёлок Элитный, микрорайон Фламинго. Доставка через Озон в пункт выдачи. На сайте оплату не беру. Напишите мне в Telegram или MAX, какой цвет нужен, или спросите на моём стриме. Стирка ручная, в прохладной воде. При таком уходе шапка служит годами.</p></section></section>;
}
export function LucyView() {
  const play = usePlayer(s => s.play);
  const index = usePlayer(s => s.index);
  const queue = usePlayer(s => s.queue);
  const playing = usePlayer(s => s.playing);
  const current = index >= 0 ? queue[index] : void 0;
  const on = lucySongs.some(track => track.src === current?.src);
  return <section><p className="kicker">В главной роли</p><div className="grid-2"><figure className="portrait sheet"><Shot src="/chronicle/party/lucy-ref.jpg?v=2" alt="Люси. Crafted by ghostpot." /></figure><div><h1 style={{
          fontSize: "clamp(3.4rem, 8vw, 6rem)"
        }}>Люси</h1><p className="lead">Одна героиня на десятки игровых вселенных. Каждый новый мир меняет правила, эпоху, снаряжение и даже тело, но лицо, упрямый характер и привычка комментировать происходящее с сухим сарказмом остаются прежними.</p><p className="quote">«Я не знаю, куда откроется следующий мир. Но уши и сарказм всегда со мной.»</p></div></div><dl className="passport">{passport.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl><div className="grid-3"><article className="panel"><h2>Кто она</h2><p>Двадцатипятилетняя путешественница между мирами со шрамом на скуле и рысьими ушами. Несмотря на внешность, характер у неё далёк от сказочной героини: Люси цинична, остра на язык, не любит нытьё спутников и редко помогает кому-то бесплатно. Пройдя через десятки смертей, рабство, радиацию и осады, она давно перестала впечатляться местными пророчествами — и если вокруг становится по-настоящему жарко, просто шутит ещё суше.</p></article><article className="panel"><h2>Как живёт в игре</h2><p>В каждом новом мире она очухивается с пустыми карманами и дальше действует по обстоятельствам — часто вопреки тому, что задумали разработчики. В «Готике» вскрывает замки в обход гринда, в «Кальрадии» выходит замуж ради захвата престола и рожает между штурмами, в «Кенши» сбегает из рабства и в одиночку разносит роботов, а в хардкорном «Азероте» сама обшивает себя на швейной машинке и тащит подземелья на одной жизни.</p></article><article className="panel"><h2>Зачем она на эфире</h2><p>Ночной стрим — это и есть её настоящая жизнь в очередном мире. Любая случайная фраза, глупая смерть или спорное решение на эфире становятся основой для новых глав книги или строчками песен. Николай за клавиатурой не переписывает историю задним числом: если на хардкоре Люси погибла — история этого мира обрывается, и портал открывает следующую вселенную.</p></article></div><section className="section"><header><h2>Альбом Люси</h2><span className="meta">её песни</span></header><article className="album-row" data-on={on}><Shot className={`album-face ${on && playing ? "is-on" : ""}`} src="/chronicle/music/sleeves/lucy.jpg" alt="Люси" /><div>{lucySongs.map((track, songIndex) => <button key={track.src} className="track" type="button" data-on={current?.src === track.src} onClick={() => play(track, lucySongs)}><span className="idx">{songIndex + 1}</span><span><b>{track.title}</b><em>{track.note}</em></span><span className="time">{track.length}</span></button>)}</div></article></section><nav className="world-pager" aria-label="Дальше по Люси"><button type="button" onClick={() => go({ name: "worlds" })}>Все миры Люси →</button><button type="button" onClick={() => go({ name: "book" })}>Читать книгу о Люси →</button></nav></section>;
}
function ChannelMark({ name }) {
  const glyph = {
    YouTube: <path d="M4 8.2A2.2 2.2 0 0 1 6.2 6h11.6A2.2 2.2 0 0 1 20 8.2v7.6a2.2 2.2 0 0 1-2.2 2.2H6.2A2.2 2.2 0 0 1 4 15.8V8.2zm6.1 1.1v5.4l4.6-2.7-4.6-2.7z" />,
    Twitch: <path d="M6 4h12v9.2l-3.2 3.2H10.4L8.2 18.6V16.4H6V4zm3 3.1v5.2h1.5V7.1H9zm4.2 0v5.2H15V7.1h-1.8z" />,
    Boosty: <path d="M12 18.4s-6.2-3.8-6.2-8.1A3.5 3.5 0 0 1 12 7.6a3.5 3.5 0 0 1 6.2 2.7c0 4.3-6.2 8.1-6.2 8.1z" />,
    "VK Видео": <path d="M4 7.2h2.3l2.4 4.6L11.4 7.2H14l-3.6 5.3L14.2 17h-2.4l-2.6-4.4L6.5 17H4.2l3.8-4.6L4 7.2zm10.2 0H20v1.7h-3.6V11H20v1.6h-3.6v2.7H20V17h-5.8V7.2z" />,
    Rutube: <path d="M12 4.5a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15zm-1.3 4.4 4.4 3.1-4.4 3.1V8.9z" />,
    GoodGame: <path d="M7 9.2h10a2 2 0 0 1 2 2v2.2a2 2 0 0 1-1.2 1.8l-1.3 2.1h-2.1l-.8-1.6H10.4l-.8 1.6H7.5l-1.3-2.1A2 2 0 0 1 5 13.4v-2.2a2 2 0 0 1 2-2zm1.3 2.2a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8zm7.4 0a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8z" />,
    Trovo: <path d="M13 3.5 6.2 13H11l-1 7.5L17.8 11H13l0-7.5z" />,
    Kick: <path d="M6 5h3.2l2.8 5.2L14.8 5H18v14h-3.1v-7.2L12 16.2 9.1 11.8V19H6V5z" />,
    DLive: <>
      <circle cx="12" cy="12" r="3.1" />
      <path d="M6.4 8.4a6.6 6.6 0 0 0 0 7.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M17.6 8.4a6.6 6.6 0 0 1 0 7.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </>,
    Steam: <path d="M12 4.2a7.8 7.8 0 1 0 1.2 15.5l-1.6-3.2a2.2 2.2 0 1 1 2.6-2.8l3.1-1.2A7.8 7.8 0 0 0 12 4.2zm-2.4 6.1a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" />,
    "W.TV": <path d="M4 7h16v9.2H4V7zm2.1 1.7v5.8h11.8V8.7H6.1zM8 18.2h8v1.5H8z" />,
    Дзен: <path d="M12 3.6 14.1 9.2 19.8 10.2 15.2 14.1 16.6 19.8 12 16.6 7.4 19.8 8.8 14.1 4.2 10.2 9.9 9.2z" />,
  }[name] ?? <circle cx="12" cy="12" r="4" />;
  return <span className="ch-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd">{glyph}</svg></span>;
}

export function AboutView() {
  return <section><p className="kicker">За клавиатурой</p><div className="grid-2"><div className="portrait person"><Shot src="/brand/nikolay.webp" alt="Николай, Ghostpot." /></div><div><h1 style={{
          fontSize: "clamp(3rem, 8vw, 5.5rem)"
        }}>Николай</h1><p className="script">40 уровень. Класс: ночной эфир.</p><p className="lead">Николай Чичкань, Новосибирск. Стример, писатель, разработчик и ремесленник в одном лице. Люси проживает хардкорные миры на экране, а я превращаю её ночные приключения в главы книги, саундтрек, программы для стримеров и этот сайт.</p><div className="actions"><a className="solid" href={links.mail}>Написать</a><a className="ghost" href={links.telegram}>Telegram</a></div><article className="panel why-note"><h2>Зачем всё это</h2><p>Мне сорок лет, и в какой-то момент обычные прохождения игр «пробежал и забыл» перестали цеплять. Захотелось, чтобы у каждого ночного эфира оставался след. Так появилась Люси — рысьеухая путешественница, которая не строит из себя святую героиню, а выживает в играх с юмором, сарказмом и спорными решениями. Из этих эфиров выросла двухтомная книга на 153 главы, десятки песен, программа для озвучки чата «Речь» и даже банные шапки, которые я вяжу вручную. Этот сайт — единый дом для всего, что я делаю ночью после работы.</p></article></div></div><div className="grid-3" style={{
      marginTop: "1rem"
    }}>{skills.map(skill => <article key={skill.name} className="skill"><h3>{skill.name}</h3><p>{skill.note}</p></article>)}</div><section className="section panel"><h2>Каналы</h2><div className="grid-2" style={{
        marginTop: "0.7rem"
      }}>{channels.map(channel => <a key={channel.href} className={channel.main ? "night is-main" : "night"} href={channel.href} rel="noreferrer"><ChannelMark name={channel.name} /><span className="ch-copy"><b>{channel.name}{channel.main ? <em>сначала сюда</em> : null}</b><span>{channel.note}</span></span></a>)}</div></section></section>;
}
export function StreamsView() {
  const [query, setQuery] = useState("");
  const [host, setHost] = useState("youtube");
  const [clip, setClip] = useState(null);
  const videos = useVideos();
  const [extra, setExtra] = useState({});
  const needle = query.trim().toLowerCase();
  const pageOfRows = (key, rows) => {
    const cap = (needle ? 36 : 12) + (extra[key] || 0);
    return { visible: rows.slice(0, cap), rest: Math.max(0, rows.length - cap) };
  };
  const more = key => setExtra(prev => ({ ...prev, [key]: (prev[key] || 0) + 12 }));
  return <section><p className="kicker">Эфиры</p><h1 style={{
      fontSize: "clamp(3rem, 8vw, 5rem)"
    }}>Ночи и записи</h1><p className="lead">Архив ночных стримов и коротких моментов со всех площадок. Выбирай платформу (Twitch, YouTube, RuTube или VK Видео) или ищи нужную игру и серию через поиск.</p><AirFeed /><p className="meta host-note">Если YouTube в твоём регионе не грузится или открывается с ошибкой — переключись на зеркала в VK Видео или RuTube, там лежат те же записи.</p><div className="actions" data-led="host"><a className="solid" href={links.twitch}>Twitch</a><button className="ghost" type="button" data-on={host === "youtube"} onClick={() => {
        setHost("youtube");
        setClip(null);
      }}>YouTube ({hostCount(videos, "youtube", needle)})</button><button className="ghost" type="button" data-on={host === "rutube"} onClick={() => {
        setHost("rutube");
        setClip(null);
      }}>RuTube ({hostCount(videos, "rutube", needle)})</button><button className="ghost" type="button" data-on={host === "vk"} onClick={() => {
        setHost("vk");
        setClip(null);
      }}>VK Видео ({hostCount(videos, "vk", needle)})</button></div><input className="search" style={{
      marginTop: "1.2rem"
    }} value={query} placeholder="Найти запись" data-led="search" aria-label="Найти запись" onChange={event => setQuery(event.target.value)} />{clip ? <div className="reel"><iframe src={clip} title="Запись" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen={true} /></div> : null}{videos === null ? <p className="meta" style={{
      marginTop: "1rem"
    }}>Записи открываются.</p> : null}{[...worlds].sort((a, b) => {
      const fresh = newestOf(videos?.[b.name]) - newestOf(videos?.[a.name]);
      if (fresh) return fresh;
      return Number(b.live) - Number(a.live);
    }).map(world => {
      const rows = listsOn(videos?.[world.name] ?? [], host).flatMap(list => list.videos).filter(video => !needle || `${video.title} ${video.note} ${world.name}`.toLowerCase().includes(needle));
      if (!rows.length) return null;
      const shelf = pageOfRows(world.name, rows);
      return <div key={world.name} className="section"><h2>{world.name}</h2><div className="video-grid" style={{
            marginTop: "0.55rem"
          }}>{shelf.visible.map(video => <VideoCard key={video.href} video={video} cover={world.cover} on={clip === embedOf(video.href)} onOpen={() => setClip(embedOf(video.href))} />)}</div>{shelf.rest ? <button className="ghost" type="button" style={{
            marginTop: "0.8rem"
          }} onClick={() => more(world.name)}>Ещё {Math.min(12, shelf.rest)}</button> : null}</div>;
    })}{(() => {
      const rows = listsOn(videos?.["Прочее"] ?? [], host).flatMap(list => list.videos).filter(video => !needle || `${video.title} ${video.note}`.toLowerCase().includes(needle));
      if (!rows.length) return null;
      const shelf = pageOfRows("Прочее", rows);
      return <div className="section"><h2>Ещё записи</h2><p className="meta">Заголовки без названия мира. Если площадка не отдала превью, на карточке остаётся общая обложка.</p><div className="video-grid" style={{
          marginTop: "0.55rem"
        }}>{shelf.visible.map(video => <VideoCard key={video.href} video={video} cover="/brand/hero-photo.webp" on={clip === embedOf(video.href)} onOpen={() => setClip(embedOf(video.href))} />)}</div>{shelf.rest ? <button className="ghost" type="button" style={{
          marginTop: "0.8rem"
        }} onClick={() => more("Прочее")}>Ещё {Math.min(12, shelf.rest)}</button> : null}</div>;
    })()}</section>;
}
export function ProgramsView() {
  return <section><p className="kicker">Программы</p><h1 style={{
      fontSize: "clamp(3rem, 8vw, 5.5rem)"
    }}>Речь (ЛюсиЧат)</h1><p className="script">Мультичат с озвучкой для стримов и экранный переводчик игр в реальном времени.</p><p className="lead">Бесплатная программа для стримеров на Windows (мультичат + экранный переводчик с TTS). Собирает сообщения со всех площадок в единую ленту для OBS, озвучивает чат и донаты разными нейросетевыми голосами на русском и английском языках, а также мгновенно переводит и зачитывает выделенный участок экрана в любой игре по нажатию горячей клавиши. Если зрители в чате обращаются к «Люси», встроенный бот коротко отвечает про книгу, эфир и песни.</p><div className="actions"><a className="solid" data-led="speech" href="https://github.com/Ghostpot/LucyChat/releases/download/v1.7.63/RECH-Windows.zip">Скачать Речь</a><span className="meta">Windows 10 или 11, 64-bit · без установки · около 70 МБ · <a className="meta-link" href="https://github.com/Ghostpot/LucyChat">исходники</a> · <a className="meta-link" href="https://github.com/Ghostpot/LucyChat/blob/main/docs/KAK.md">как подключить</a></span></div><div className="video-grid" style={{
      marginTop: "1.2rem"
    }}><figure className="video program-shot"><img src="/programs/efir.webp" alt="Лента чата и голос в окне Речи" width="1280" height="800" /><b>Эфир</b><p>Сообщения со всех стриминговых площадок в одной общей ленте — окно легко захватывается в OBS.</p></figure><figure className="video program-shot"><img src="/programs/igra.webp" alt="Список обведённого текста из игры" width="1280" height="800" /><b>Игра</b><p>Выделяешь рамкой любую область с диалогом в игре — текст мгновенно переводится на русский и зачитывается вслух.</p></figure><figure className="video program-shot"><img src="/programs/ramka.webp" alt="Рамка перевода поверх игры" width="1280" height="800" /><b>Рамка</b><p>Отдельное окно для перевода и озвучки — можно вставить любой свой текст и прослушать его выбранным голосом.</p></figure></div><div className="grid-3" style={{
      marginTop: "1rem"
    }}><article className="skill"><h3>Экран</h3><p>Запуск по Ctrl+Ё или кнопке «Обвести сейчас». Рамку удобно перетаскивать за верхнюю панель. Озвучка срабатывает по горячей клавише, а при желании голос можно отключить и оставить только текстовый перевод на экране.</p></article><article className="skill"><h3>Чат</h3><p>Поддерживает Twitch, YouTube, VK Видео, GoodGame, Rutube и Steam. Сообщения зачитываются строго по очереди, не перебивая друг друга. За баллы канала зрители могут заказать песню или задать вопрос Люси. Фильтр «Не читать ругань» оставляет слово в чате, но не пускает его в эфир голосом. Быстрая пауза озвучки — F8.</p></article><article className="skill"><h3>Голоса</h3><p>На выбор доступны голоса Ксения, Ксюша, Бая, Айдар и Евгений — русский и английский языки озвучиваются своими моделями. Голосовой пакет скачивается один раз, после чего синтез речи работает полностью офлайн без интернета.</p></article></div><section className="section panel"><h2>Как запустить</h2><div className="hat-story"><ul><li>Распакуй архив в любую отдельную папку (напрямую из ZIP-архива программа не запустится).</li><li>Запусти программу. Если сработает фильтр Windows SmartScreen («Система защитила ваш ПК»), нажми «Подробнее», а затем «Выполнить в любом случае».</li><li>При первом запуске скачай пакеты озвучки и нейросети: во вкладке «Голос» нажми «Скачать голос», а во вкладке «Люси» — «Скачать модели Люси (речь и модерация)» (это загрузит локальную разговорную модель и модель автомодерации чата, после чего интернет для работы ИИ не понадобится).</li><li>В левой панели выбери нужные площадки (Twitch, YouTube, VK Видео, RuTube, GoodGame, Steam), впиши свои каналы и нажми «Подключить», а затем «Старт» в верхнем правом углу.</li></ul></div></section></section>;
}
export function LawView() {
  return <section className="reader"><p className="kicker">Правила дома</p><h1>Политика, соглашение, cookie</h1><div className="prose"><p>Сайт про ночные игровые эфиры, книгу и песни. Контент 18+. Это не магазин с оплатой на странице: шапку и поддержку оформляют напрямую, в Telegram, MAX, Boosty или DonationAlerts.</p><p>Персональные данные россиян на сайт не собираются. Форм с паспортом, телефоном и адресом нет. Письмо уходит на nikolay@whitebunny.ru только если написать самому.</p><p>На устройстве запоминаются только выбор cookie, место в книге и громкость плеера. На сервер это не уходит.</p><p>Чужие площадки — Twitch, YouTube, Rutube, VK, GoodGame, W.TV, Yappy, Boosty, DonationAlerts, MAX — живут по своим правилам. Ссылки ведут туда как есть.</p><p>Тексты, песни и образ Люси принадлежат Николаю Чичкань. Игровые миры принадлежат своим правообладателям. Картинки миров — иллюстрации к хронике, не официальные обложки студий.</p></div></section>;
}
var LINES = ["Спрашивай. Только коротко. Я занята тем, что пытаюсь не умереть.", "Новые миры. Те же вопросы. Кто я?", "То же лицо. Те же уши. Новое тело.", "Я не знаю, куда откроется следующий мир. Но уши и сарказм всегда со мной.", "Если мир молчит, песня поёт. Не орёшь на пустую миску.", "Осколки. По одному из мира. Этот сайт — комната, где я их держу."];
export function Whisper() {
  const [open, setOpen] = useState(false);
  const [line, setLine] = useState(LINES[0]);
  return <div className="whisper">{open ? <div className="whisper-card" role="dialog" aria-label="Люси"><p className="kicker">Люси, не поднимая глаз</p><p>{line}</p><div className="whisper-asks"><button type="button" onClick={() => setLine(LINES[1])}>Ты здесь?</button><button type="button" onClick={() => setLine(LINES[3])}>Кто ты?</button><button type="button" onClick={() => setLine(LINES[5])}>Что в руках?</button><button type="button" onClick={() => setOpen(false)}>Поняла, спрячься</button></div></div> : null}<button className="whisper-face" type="button" aria-label="Помощник Люси" data-led="whisper" onClick={() => setOpen(value => !value)}><Shot src="/brand/hungry.webp" alt="" /></button></div>;
}
export function CookieNote() {
  const [ok, setOk] = useState(true);
  useEffect(() => {
    setOk(localStorage.getItem("ghostpot-cookies") === "1");
  }, []);
  if (ok) return null;
  return <div className="cookie"><p style={{
      margin: 0
    }}>На устройстве запоминаются только выбор cookie, место в книге и громкость. На сервер это не уходит.</p><button className="solid" type="button" onClick={() => {
      localStorage.setItem("ghostpot-cookies", "1");
      setOk(true);
    }}>Понятно</button></div>;
}