//^                                                          CHAPTER 8: DOM (PART 2)                                                                        //

//& ATTRIBUTES, STYLES, DYNAMIC CREATION & REMOVAL
if (typeof document !== "undefined") {
    const heading = document.getElementById("main-heading");
    const container = document.getElementById("dynamic-container");

    if (heading) {
        console.log("Chapter attr:", heading.getAttribute("data-chapter"));
        heading.setAttribute("aria-label", "Chapter 8 Dynamic DOM");
        heading.classList.add("active-theme");
    }

    if (container) {
        const fragment = document.createDocumentFragment();
        ["Attributes API", "classList Manipulation", "createElement + append"].forEach((topic, idx) => {
            const card = document.createElement("div");
            card.className = "badge";
            card.textContent = `${idx + 1}. ${topic}`;
            fragment.appendChild(card);
        });
        container.append(fragment);
    }
}
