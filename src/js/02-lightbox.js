import { galleryItems } from "./gallery-items.js";
// Change code below this line

const list = document.querySelector("ul");

// const makeItems = (galleryItems) => {
//   const arr = [];

//   for (const { original, preview, description } of galleryItems) {
//     const item = document.createElement("li");
//     item.classList.add("gallery__item");

//     const link = document.createElement("a");
//     link.classList.add("gallery__link");
//     link.href = `${original}`;

//     const img = document.createElement("img");
//     img.classList.add("gallery__image");
//     img.src = `${preview}`;
//     img.alt = `${description}`;

//     link.append(img);

//     item.append(link);

//     arr.push(item);
//   }

//   return arr;
// };

// list.append(...makeItems(galleryItems));

const makeItems = galleryItems
  .map(({ original, preview, description }) => {
    const elem = `<li class="gallery__item">
   <a class="gallery__link" href=${original}>
      <img class="gallery__image" src=${preview} alt=${description} />
   </a>
</li>`;

    return elem;
  })
  .join("");

list.insertAdjacentHTML("beforeend", makeItems);

let lightbox = new SimpleLightbox(".gallery a", {
  captionsData: "alt",
  captionPosition: "bottom",
  captionDelay: 250,
});
