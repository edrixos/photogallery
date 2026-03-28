const sectionPhoto = document.querySelector("#photos");

for (let i = 0; i <= 100; i++) {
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

const addImg = document.querySelector("#add");
let clickerCount = 100;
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

const selectNum = document.querySelector("#selectnum");
const addNum = document.querySelector("#addnum");

addNum.addEventListener("click", () => {
  let number = Number(selectNum.value);
  let photoDiv = document.createElement("div");
  photoDiv.className = "photodiv";
  sectionPhoto.appendChild(photoDiv);
  let photo = document.createElement("img");
  photo.src = `https://picsum.photos/id/${number}/200/200`;
  photoDiv.appendChild(photo);
  let photoDesc = document.createElement("p");
  photoDesc.textContent = `#${number}`;
  photoDiv.appendChild(photoDesc);
});
