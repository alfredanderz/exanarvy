const video = document.querySelector("#video");
const canvas = document.querySelector("#canvas");
const btn = document.querySelector("#btn-photo");
const coords = document.querySelector("#coords");

let map, marker;

navigator.mediaDevices
  .getUserMedia({ video: true })
  .then((stream) => (video.srcObject = stream))
  .catch(() => alert("No se pudo acceder a la cámara"));

btn.addEventListener("click", () => {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext("2d").drawImage(video, 0, 0);

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      coords.textContent = `Lat: ${latitude} | Lng: ${longitude}`;

      if (!map) {
        map = L.map("map").setView([latitude, longitude], 16);
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "© OpenStreetMap",
        }).addTo(map);
        marker = L.marker([latitude, longitude]).addTo(map);
      } else {
        map.setView([latitude, longitude], 16);
        marker.setLatLng([latitude, longitude]);
      }
    },
    () => {
      coords.textContent = "No se pudo obtener la ubicación";
    }
  );
});
