import { galleryItems } from "./gallery-items.js";

const list = document.querySelector(".gallery");

const items = galleryItems.map((el) => {
  const { preview, description, original } = el;

  const li = document.createElement("li");
  li.classList.add("gallery__item");

  const link = document.createElement("a");
  link.classList.add("gallery__link");
  link.href = original;

  const img = document.createElement("img");
  img.classList.add("gallery__image");
  img.src = preview;
  img.alt = description;
  img.dataset.source = original;

  link.append(img);

  li.append(link);

  return li;
});

list.append(...items);

const onPictureClick = list.addEventListener("click", (event) => {
  event.preventDefault();

  if (event.target.nodeName === "IMG") {
    const onEscapeClicken = (e) => {
      if (e.key === "Escape") {
        instance.close();
      }
    };

    const instance = basicLightbox.create(
      `
        <img class="gallery__image" src=${event.target.dataset.source}>
    `,
      {
        onShow: (instance) => {
          document.addEventListener("keydown", onEscapeClicken);
        },
        onClose: (instance) => {
          document.removeEventListener("keydown", onEscapeClicken);
        },
      },
    );

    instance.show();
  }
});
