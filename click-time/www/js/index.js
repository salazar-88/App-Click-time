
	document.addEventListener("DOMContentLoaded", function () {
	const links = document.querySelectorAll(".navbar a");

	links.forEach(link => {
		if (window.location.href.includes(link.getAttribute("href"))) {
			link.classList.add("active");
		}
	});
});