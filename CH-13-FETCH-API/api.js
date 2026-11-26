//^                                                          CHAPTER 13: FETCH API & NETWORKING                                                               //

if (typeof document !== "undefined" && typeof fetch !== "undefined") {
    const btn = document.getElementById("load-facts-btn");
    const output = document.getElementById("api-output");

    btn?.addEventListener("click", async () => {
        if (output) output.textContent = "Loading...";
        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const data = await response.json();
            if (output) output.textContent = JSON.stringify(data, null, 2);
        } catch (err) {
            if (output) output.textContent = `Request Failed: ${err.message}`;
        }
    });
}
