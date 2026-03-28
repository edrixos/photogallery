let sectionPhoto = document.querySelector("#photos");

for (let i = 0; i < 100; i++) {
  let photoDiv = document.createElement("div");
  photoDiv.className = "photodiv";
  sectionPhoto.appendChild(photoDiv);
  let photo = document.createElement("img");
  photo.src = `https://picsum.photos/id/${i}/200/200`;
  photoDiv.appendChild(photo);
  let photoDesc = document.createElement("p");
  photoDesc.textContent = `#${i}`;
  photoDiv.appendChild(photoDesc);
}

let addImg = document.querySelector("#addimg");
let clickerCount = 99;
addImg.addEventListener("click", () => {
  clickerCount++;
  console.log(clickerCount);
  let photoDiv = document.createElement("div");
  photoDiv.className = "photodiv";
  sectionPhoto.appendChild(photoDiv);
  let photo = document.createElement("img");
  photo.src = `https://picsum.photos/id/${clickerCount}/200/200`;
  photoDiv.appendChild(photo);
  let photoDesc = document.createElement("p");
  photoDesc.textContent = `#${clickerCount}`;
  photoDiv.appendChild(photoDesc);
});
