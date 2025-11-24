$("#alternar1").hide();
$("#alternar3").hide();
$("#alternar4").hide();

$("#esconder").click(function (){

    //$("#teste1").fadeOut();
  
     $("#teste1").hide();
});

$("#alternar1").hide();

$("#mostrar").click(function (){

    //$("#teste1").fadeIn();
  
     $("#teste1").show();
});

$("#esconder").click(function (){

    $("#teste2").css({
        "background-color": "#0FF",
        "font-size": "200%"
    });
});

$("#alterarClass").click(function (){

     $("#teste3").removeClass("alert-success").addClass("alert-primary");
     $("#alternarClass").removeClass("btn-success").addClass("btn-primary");
});

$("#alternar1").click(function () {
    $("#link").attr({
        "href": "https://www.cps.sp.gov.br/",
        "title": "CPS"
    });
    $("#link").text("CPS");
    $("#alternar1").hide();
    $("#alternar2").show();
    $("#alternar3").hide();
    $("#alternar4").hide();
});

$("#alternar2").click(function () {
    $("#link").attr({
        "href": "https://etecitu.cps.sp.gov.br",
        "title": "Etec Itu"
    });
    $("#link").text("Etec");
    $("#alternar2").hide();
    $("#alternar1").hide();
    $("#alternar3").show();
    $("#alternar4").hide();
});

$("#alternar3").click(function () {
    $("#link").attr({
        "href": "https:vestibulinho.etec.sp.gov.br",
        "title": "Vestibulinho"
    });
    $("#link").text("Vestibulinho");
    $("#alternar3").hide();
    $("#alternar2").hide();
    $("#alternar1").hide();
    $("#alternar4").show();
});

$("#alternar4").click(function () {
    $("#link").attr({
        "href": "https://teams.live.com/free",
        "title": "Teams"
    });
    $("#link").text("Teams");
    $("#alternar4").hide();
    $("#alternar3").hide();
    $("#alternar2").hide();
    $("#alternar1").show();
});

