function accueil(){
	$("main").load("html/accueil.html section");
	$("#cssFile").attr("href","css/index.css");
}

function apropos(){
	$("main").load("html/apropos.html section");
	$("#cssFile").attr("href","css/apropos.css");
}

function projets(){
	$("main").load("html/projets.html section");
	$("#cssFile").attr("href","css/projets.css");
}

function projet(element){
	$("main").load("html/projet.html section",function() {loadProject(element.value);});
	$("#cssFile").attr("href","css/projet.css");
}