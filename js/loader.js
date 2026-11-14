function accueil(){
	$("main").load("html/accueil.html section");
	$("#cssFile").attr("href","css/index.css");
}

function apropos(){
	$("main").load("html/apropos.html section");
	$("#cssFile").attr("href","css/apropos.css");
}

function projets(){
	$("main").load("html/projet.html section");
	$("#cssFile").attr("href","css/projets.css");
}

function virusDefense(){
	$("main").load("html/projects/VirusDefense.html section");
	$("#cssFile").attr("href","css/projet.css");
}

function echecs(){
	$("main").load("html/projects/Echecs.html section");
	$("#cssFile").attr("href","css/projet.css");
}