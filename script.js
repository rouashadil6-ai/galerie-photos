const zone = document.getElementById("image");
const texteInitial = zone.textContent;

// Affiche en grand la photo survolée ou sélectionnée
function upDate(photo) {
  zone.style.backgroundImage = "url('" + photo.src + "')";
  zone.textContent = photo.alt;
}

// Remet la zone dans son état de départ
function unDo() {
  zone.style.backgroundImage = "";
  zone.textContent = texteInitial;
}

// Appelée au chargement : rend chaque image accessible au clavier
function ajouterTabindex() {
  console.log("Événement onload déclenché");
  const photos = document.querySelectorAll(".vignette");
  for (let i = 0; i < photos.length; i++) {
    photos[i].setAttribute("tabindex", "0");
  }
}
