import { emptyPlaces, figures } from "@/data/figures";

export function FigureShelf({ onOpen }: { onOpen: (world: string) => void }) {
  return (
    <section className="section" id="figures">
      <header>
        <div>
          <p className="kicker">После миссии</p>
          <h2>Полка фигурок</h2>
          <p className="sub">Коллекция образов Люси из пройденных игр. Когда сюжетная арка мира завершена, на полке появляется фигурка героини в том снаряжении, в котором она прошла это испытание.</p>
        </div>
      </header>
      <div className="figure-case">
        <div className="figure-row">
          {figures.map((figure) => (
            <button key={figure.id} className="figure" type="button" onClick={() => onOpen(figure.world)}>
              <span className="figure-stand">
                <img src={figure.src} alt={`${figure.title}. ${figure.world}.`} />
              </span>
              <span className="figure-plate">
                <b>{figure.title}</b>
                <em>{figure.world}</em>
                <small>{figure.note}</small>
              </span>
            </button>
          ))}
          {emptyPlaces.map((place) => (
            <div key={place} className="figure is-empty">
              <span className="figure-stand" />
              <span className="figure-plate">
                <b>Свободно</b>
                <em>{place}</em>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
