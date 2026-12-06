window.addEventListener('load', function() {
	let hours = new Date().getHours();
	if(hours<8 || hours>=18){
		document.documentElement.classList.add("dark");
	}
});