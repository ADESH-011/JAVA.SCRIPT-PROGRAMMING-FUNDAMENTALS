//^                                                          CHAPTER 9: EVENTS IN JAVASCRIPT                                                                 //

if (typeof document !== "undefined") {
    const toggleBtn = document.getElementById("theme-toggle");
    const outerBox = document.getElementById("outer-box");
    const clickBtn = document.getElementById("click-btn");
    const list = document.getElementById("delegated-list");
    const statusLog = document.getElementById("status-log");
    let count = 0;

    toggleBtn?.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
    });

    outerBox?.addEventListener("click", () => {
        if (statusLog) statusLog.textContent = "Outer box received bubbled click event.";
    });

    clickBtn?.addEventListener("click", (event) => {
        event.stopPropagation();
        if (statusLog) statusLog.textContent = `Handled directly on #${event.target.id}`;
    });

    // Event Delegation pattern
    list?.addEventListener("click", (event) => {
        const action = event.target?.getAttribute?.("data-action");
        if (action === "greet" && statusLog) statusLog.textContent = "Hello via Event Delegation!";
        if (action === "count" && statusLog) {
            count += 1;
            statusLog.textContent = `Delegated Count: ${count}`;
        }
    });
}
