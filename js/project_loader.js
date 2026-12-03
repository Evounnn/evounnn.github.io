let image_count = 0;
let image_current = 0;
let folder_image_path;
let image_element;

function reloadimgprojet(projectName){
	folder_image_path = "img/" + projectName + "/";
	switch(projectName){
		case "BDRestauration":
			image_count = 2;
			break;
		case "Echecs":
			image_count = 1;
			break;
		case "LAMP":
			image_count = 3;
			break;
		case "MachineVirtuel":
			image_count = 1;
			break;
		case "RaspberryPi4":
			image_count = 2;
			break;
		case "VirusDefense":
			image_count = 1;
			break;
	}
	image_element = document.getElementById("imageProjet");
	image_element.src = folder_image_path + image_current + ".png"
}

function imgPrec(){
	if (image_current>0){
		image_current-=1;
		image_element.src = folder_image_path + image_current + ".png";
	}
}

function imgSuiv(){
	if (image_current<(image_count-1)){
		image_current+=1;
		image_element.src = folder_image_path + image_current + ".png";
	}
}

function loadProject(value){
	image_current = 0;
	switch(value){
		case "BDRestauration":
			$("#title").text("Base de données de chaine de restauration");
			break;
		case "Echecs":
			$("#title").text("Jeux d'échec");
			break;
		case "LAMP":
			$("#title").text("Linux, Apache, MySQL et PHP");
			break;
		case "MachineVirtuel":
			$("#title").text("Machine Virtuelle");
			break;
		case "RaspberryPi4":
			$("#title").text("Raspberry Pi 4");
			break;
		case "VirusDefense":
			$("#title").text("Virus Defense");
			break;
	}

	try{
		$("#desc").load("html/projects/" + value + "/desc.html");
	}catch(err){
		console.log("description non trouvé");
	}

	try{
		$("#links").load("html/projects/" + value + "/links.html");
	}catch(err){
		console.log("liens non trouvé");
	}

	reloadimgprojet(value);
}