import { A as e, k as s } from "./index-K7fQ2mR9.js";

const w = e(s(), 1);
const h = w.createElement;

function Detail({ title, children }) {
  return h(
    "div",
    { className: "region-detail" },
    h("h4", { className: "region-detail__title" }, title),
    h("p", { className: "region-detail__text" }, children),
  );
}

export function RegionCard({ region }) {
  const [active, setActive] = w.useState(0);
  const [failed, setFailed] = w.useState(false);
  const photos = region.photos || [];
  const photo = photos[active];

  w.useEffect(() => {
    setActive(0);
    setFailed(false);
  }, [region.id]);

  const selectPhoto = (index) => {
    setActive(index);
    setFailed(false);
  };
  const author = photo && /unknown/i.test(photo.author) ? "не указан" : photo?.author;

  return h(
    "div",
    { className: "region-card" },
    h(
      "div",
      { className: "region-card__heading" },
      h(
        "div",
        null,
        h("p", { className: "region-card__kicker" }, "Субъект Российской Федерации"),
        h("h3", { className: "region-card__title" }, region.officialName),
        h("p", { className: "region-card__capital" }, `Административный центр: ${region.capital}`),
      ),
      h(
        "a",
        {
          className: "region-card__source",
          href: region.sourceUrl,
          target: "_blank",
          rel: "noreferrer",
        },
        "Текстовые источники",
      ),
    ),
    h("p", { className: "region-card__description" }, region.description),
    photo
      ? h(
          "div",
          { className: "region-gallery" },
          h(
            "div",
            { className: "region-gallery__main" },
            failed
              ? h("div", { className: "region-image-fallback", role: "status" }, "Фото недоступно")
              : h("img", {
                  key: photo.src,
                  src: photo.src,
                  alt: photo.alt || `${region.officialName} — ${photo.category}`,
                  loading: "lazy",
                  decoding: "async",
                  onError: () => setFailed(true),
                }),
            photos.length > 1 &&
              h("span", { className: "region-gallery__count" }, `${active + 1} / ${photos.length}`),
          ),
          photos.length > 1 &&
            h(
              "div",
              {
                className: "region-gallery__thumbs",
                role: "group",
                "aria-label": "Фотографии региона",
              },
              photos.map((item, index) =>
                h(
                  "button",
                  {
                    type: "button",
                    key: item.src,
                    className: `region-gallery__thumb${index === active ? " is-active" : ""}`,
                    onClick: () => selectPhoto(index),
                    "aria-label": `Показать фото ${index + 1}: ${item.category}`,
                    "aria-pressed": index === active,
                  },
                  h("img", { src: item.src, alt: "", loading: "lazy", decoding: "async" }),
                ),
              ),
            ),
          h(
            "div",
            { className: "region-credit" },
            h("p", { className: "region-credit__category" }, photo.category),
            h("p", null, `Автор: ${author || "Wikimedia Commons"}`),
            h("p", null, `Лицензия: ${photo.license}`),
            h(
              "div",
              { className: "region-credit__links" },
              h(
                "a",
                { href: photo.source, target: "_blank", rel: "noreferrer" },
                "Оригинал на Wikimedia Commons",
              ),
              photo.licenseUrl &&
                h(
                  "a",
                  { href: photo.licenseUrl, target: "_blank", rel: "noreferrer" },
                  "Текст лицензии",
                ),
            ),
            h(
              "p",
              { className: "region-credit__terms" },
              `${photo.commercialUse}. Изменение: ${photo.modification}.`,
            ),
          ),
        )
      : h("div", { className: "region-image-fallback" }, "Фотография не добавлена"),
    h(
      "div",
      { className: "region-details__grid" },
      h(Detail, { title: "Географическое положение" }, region.geography),
      h(Detail, { title: "История региона" }, region.history),
      h(Detail, { title: "Основные народы" }, region.peoples),
      h(Detail, { title: "Национальные языки" }, region.languages),
      h(Detail, { title: "Традиции и культурные особенности" }, region.traditions),
      h(Detail, { title: "Национальные костюмы и промыслы" }, region.costumesCrafts),
      h(Detail, { title: "Достопримечательности" }, region.landmarks),
      h(Detail, { title: "Традиционная кухня" }, region.cuisine),
      h(Detail, { title: "Интересный факт" }, region.fact),
    ),
    h(
      "p",
      { className: "region-card__note" },
      "Фотографии приведены с исходными ссылками и условиями лицензии. При недоступности файла показывается заглушка.",
    ),
  );
}
