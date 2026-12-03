window.addEventListener('load', function() {
	let hours = new Date().getHours();
	//console.log(hours);
	if(hours<8 || hours>=18){
		document.documentElement.classList.add("dark");
	}
});