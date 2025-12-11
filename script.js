$(document).ready(function(){

  let usuario = $("#usuarioSelect").val();

  // Cargar favoritos al entrar
  cargarFavoritos(usuario);

  // Cuando se cambia usuario
  $("#usuarioSelect").change(function(){
    usuario = $(this).val();
    cargarFavoritos(usuario);
    $("#mensaje").text("Usuario: " + usuario);
  });

  // Click en corazón
  $(".btn-fav").click(function(){
    let card = $(this).closest(".producto");
    let id = card.data("id");

    let favoritos = getFavoritos(usuario);

    if(favoritos.includes(id)){
      favoritos = favoritos.filter(x => x !== id);
      card.find("i").removeClass("bi-heart-fill").addClass("bi-heart");
      card.removeClass("favoritoProducto");
      $("#mensaje").text("Eliminado de favoritos");
    } else {
      favoritos.push(id);
      card.find("i").removeClass("bi-heart").addClass("bi-heart-fill");
      card.addClass("favoritoProducto");
      $("#mensaje").text("Añadido a favoritos");
    }

    guardarFavoritos(usuario, favoritos);
  });


  // FUNCIONES

  function getFavoritos(usuario){
    let data = localStorage.getItem("favoritos_" + usuario);
    return data ? JSON.parse(data) : [];
  }

  function guardarFavoritos(usuario, lista){
    localStorage.setItem("favoritos_" + usuario, JSON.stringify(lista));
  }

  function cargarFavoritos(usuario){
    let favoritos = getFavoritos(usuario);

    $(".producto").removeClass("favoritoProducto");
    $(".producto i").removeClass("bi-heart-fill").addClass("bi-heart");

    favoritos.forEach(id => {
      let card = $(`.producto[data-id='${id}']`);
      card.addClass("favoritoProducto");
      card.find("i").removeClass("bi-heart").addClass("bi-heart-fill");
    });
  }

});