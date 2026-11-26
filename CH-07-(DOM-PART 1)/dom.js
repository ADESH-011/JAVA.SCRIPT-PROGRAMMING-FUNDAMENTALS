//^                                                          CHAPTER 7: DOM (PART 1)                                                                        //

//& DOM (Document Object Model)
// The DOM is a programming interface for web documents representing structure, style, and content as a tree of nodes.

if (typeof document !== "undefined") {
    //& SELECTING ELEMENTS
    const heading = document.getElementById("main-heading");
    console.log("Heading:", heading?.textContent);

    const paragraphs = document.getElementsByClassName("text");
    console.log("HTMLCollection count:", paragraphs.length);

    const byTag = document.getElementsByTagName("p");
    console.log("Tag count:", byTag.length);

    //& QUERY SELECTOR (Modern CSS Selectors)
    const firstText = document.querySelector(".text");
    const allTexts = document.querySelectorAll(".text");
    console.log("First matched text:", firstText?.innerText);
    allTexts.forEach((node, idx) => console.log(`Item ${idx}:`, node.textContent));

    //& PROPERTIES & TREE TRAVERSAL
    const list = document.getElementById("node-list");
    if (list) {
        console.log("tagName:", list.tagName);
        console.log("firstElementChild:", list.firstElementChild?.textContent);
        console.log("lastElementChild:", list.lastElementChild?.textContent);
        console.log("children count:", list.children.length);
    }
}
