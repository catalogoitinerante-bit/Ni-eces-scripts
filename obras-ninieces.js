// Función callback para JSONP
function mostrarObras(json) {
  var contenedor = document.getElementById("obras-ninieces");
  var entries = json.feed.entry || [];
  var obras = [];

  for (var i = 0; i < entries.length; i++) {
    var entry = entries[i];
    var titulo = entry.title.$t;
    var link = "";
    for (var j = 0; j < entry.link.length; j++) {
      if (entry.link[j].rel === "alternate") {
        link = entry.link[j].href;
        break;
      }
    }
    var thumbnail = "";
    if (entry.media$thumbnail) {
      thumbnail = entry.media$thumbnail.url.replace("s72-c", "s400");
    }
    obras.push({titulo: titulo, link: link, thumbnail: thumbnail});
  }

  // Mezclar aleatoriamente
  for (let i = obras.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [obras[i], obras[j]] = [obras[j], obras[i]];
  }

  // Renderizar en HTML
  obras.forEach(function(obra) {
    var html = `
      <div class="obra-item" style="text-align:center; margin:10px;">
        <a href="${obra.link}" target="_blank">
          ${obra.thumbnail ? `<img src="${obra.thumbnail}" alt="${obra.titulo}" style="width:100%; max-width:200px; border-radius:10px; display:block; margin:0 auto;">` : ""}
          <p>${obra.titulo}</p>
        </a>
      </div>
    `;
    contenedor.innerHTML += html;
  });
}

// Cargar dinámicamente el feed con etiqueta "niñeces"
(function(){
  var script = document.createElement('script');
  script.src = "https://itinerantescatalogo.blogspot.com/feeds/posts/default/-/niñeces?alt=json-in-script&max-results=100&callback=mostrarObras";
  document.body.appendChild(script);
})();
