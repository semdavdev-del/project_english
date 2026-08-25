const copyEmailButton = document.getElementById("copyEmail");
const toast = document.getElementById("toast");

if (copyEmailButton) {
	copyEmailButton.addEventListener("click", async () => {
		const email = "sem.dav.dev@gmail.com";
		const icon = copyEmailButton.querySelector("i");

		try {
			if (navigator.clipboard) {
				await navigator.clipboard.writeText(email);
			} else {
				const emailInput = document.createElement("textarea");
				emailInput.value = email;
				emailInput.setAttribute("readonly", "");
				emailInput.style.position = "fixed";
				emailInput.style.opacity = "0";
				document.body.appendChild(emailInput);
				emailInput.select();
				document.execCommand("copy");
				emailInput.remove();
			}

			copyEmailButton.setAttribute("aria-label", "Email address copied");
			copyEmailButton.title = "Email address copied";

			if (icon) {
				icon.className = "fa-solid fa-check";
			}

			if (toast) {
				toast.classList.add("show");
				setTimeout(() => toast.classList.remove("show"), 2000);
			}

			setTimeout(() => {
				copyEmailButton.setAttribute("aria-label", "Copy email address");
				copyEmailButton.title = "Copy email address";

				if (icon) {
					icon.className = "fa-regular fa-copy";
				}
			}, 2000);
		} catch (error) {
			copyEmailButton.setAttribute("aria-label", "Copy failed");
			copyEmailButton.title = "Copy failed";
		}
	});
}

const themeButton = document.getElementById("themeBtn");
const menuButton = document.getElementById("menuBtn");
const navigationMenu = document.getElementById("navMenu");
const navigationLinks = document.querySelectorAll(".nav-link");

if (themeButton) {
	const themeIcon = themeButton.querySelector("i");
	const savedTheme = localStorage.getItem("theme");

	if (savedTheme === "light") {
		document.body.classList.add("light");
	}

	const updateThemeButton = () => {
		const isLightTheme = document.body.classList.contains("light");

		if (themeIcon) {
			themeIcon.className = isLightTheme
				? "fa-solid fa-sun"
				: "fa-solid fa-moon";
		}

		const label = isLightTheme
			? "Switch to dark theme"
			: "Switch to light theme";

		themeButton.setAttribute("aria-label", label);
		themeButton.title = label;
	};

	updateThemeButton();

	themeButton.addEventListener("click", () => {
		document.body.classList.toggle("light");
		localStorage.setItem(
			"theme",
			document.body.classList.contains("light") ? "light" : "dark"
		);
		updateThemeButton();
	});
}

if (menuButton && navigationMenu) {
	menuButton.addEventListener("click", () => {
		const isOpen = navigationMenu.classList.toggle("open");
		const label = isOpen ? "Close navigation menu" : "Open navigation menu";

		menuButton.setAttribute("aria-label", label);
		menuButton.title = label;
		menuButton.setAttribute("aria-expanded", String(isOpen));
	});

	navigationLinks.forEach((link) => {
		link.addEventListener("click", () => {
			navigationMenu.classList.remove("open");
			menuButton.setAttribute("aria-label", "Open navigation menu");
			menuButton.title = "Open navigation menu";
			menuButton.setAttribute("aria-expanded", "false");
		});
	});
}
