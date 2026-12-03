window.addEventListener('load', function() {
	if (window.innerHeight<window.innerWidth){
		document.documentElement.classList.add("desktop");
		console.log("width>height");
	}else{
		document.documentElement.classList.remove("desktop");
		console.log("width<height");
	}
	console.log("h:" + document.documentElement.height);
	console.log("w:" + document.documentElement.width);
});