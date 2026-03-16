$(document).ready(function () {

    let boton = $("#btnModal");

    $("#miModal").on("show.bs.modal", function () {

        console.log("Comienza a abrir el modal");

        boton.prop("disabled", true);

        boton.removeClass("btn-primary");

        boton.addClass("btn-danger");

    });

    $("#miModal").on("shown.bs.modal", function () {

        console.log("Modal abierto completamente");

    });

    $("#miModal").on("hide.bs.modal", function () {

        console.log("Comienza a cerrarse el modal");

    });

    $("#miModal").on("hidden.bs.modal", function () {

        console.log("Modal cerrado completamente");

        boton.prop("disabled", false);

        boton.removeClass("btn-danger");

        boton.addClass("btn-primary");

    });

});