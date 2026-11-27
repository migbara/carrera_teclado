$(document).ready(function(){
  var conta = 0;
  var contb = 0;
  var contc = 0;
  var habilitado = true;
  
  $( "#progressbarA" ).progressbar({
    value: conta,
    max: 100,
    create: function(event, ui) {$(this).find('.ui-widget-header').css({'background-color':'#3854B4'})},
    //css: {"background-color": "#3854B4"},
    complete: function(event, ui){
      if(habilitado){
        var cadena = 'Ha ganado A';
		    //alert("Ha ganado A");
		    $("#resultado").text(cadena);
	    }
		  habilitado = false;
    }
  });
  $( "#progressbarB" ).progressbar({
    value: contb,
    max: 100,
    create: function(event, ui) {$(this).find('.ui-widget-header').css({'background-color':'#C21418'})},
    //css: {"background-color": "#C21418"},
    complete: function(event, ui){
      if(habilitado){
        var cadena = 'Ha ganado B';
		    //alert("Ha ganado B");
		    $("#resultado").text(cadena);
	    }
		  habilitado = false;
    }
  });
  $( "#progressbarC" ).progressbar({
    value: contb,
    max: 100,
    create: function(event, ui) {$(this).find('.ui-widget-header').css({'background-color':'#008000'})},
    //css: {"background-color": "#C21418"},
    complete: function(event, ui){
      if(habilitado){
        var cadena = 'Ha ganado C';
		    //alert("Ha ganado C");
		    $("#resultado").text(cadena);
	    }
		  habilitado = false;
    }
  });
  
	$("body").keyup(function(event){
	  /*
	  if(conta==100){
	    if(habilitado){
		    alert("Ha ganado A");
		    $("#resultado").text("Ha ganado A");
	    }
		  habilitado = false;
		}
		if(contb==100){
		  if(habilitado){
		    alert("Ha ganado B");
		    $("#resultado").text("Ha ganado B");
		  }
		  habilitado = false;
		}
		*/
	  if(habilitado){
  		$("#parrafo").text("El código de la tecla " + String.fromCharCode(event.which) + " es: " + event.which);
  		if(event.which=='90'){
  		  //Si pulsamos la Z
  		  conta++;
  		}
  		if(event.which=='77'){
  		  //Si pulsamos la M
  		  contb++;
  		}
      if(event.which=='80'){
  		  //Si pulsamos la P
  		  contc++;
  		}
  		$("#conta").text(conta);
  		$("#contb").text(contb);
      $("#contc").text(contc);
  		$( "#progressbarA" ).progressbar({
        value: conta
      });
      $( "#progressbarB" ).progressbar({
        value: contb
      });
      $( "#progressbarC" ).progressbar({
        value: contc
      });
  		//$("#escribe").val("");
	  }
	}); 
});
