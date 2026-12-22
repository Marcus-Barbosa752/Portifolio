document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.getElementById("WindowLoading")
    const counter = document.getElementById("SpanLoadingPage")
    if (!overlay || !counter) return

    let progress = 0
    const interval = window.setInterval(() => {
        progress = Math.min(progress + 4, 100)
        counter.textContent = `${String(progress).padStart(3, "0")}%`

        if (progress >= 100) {
            window.clearInterval(interval)
            window.setTimeout(() => {
                overlay.classList.add("LoadingPageHidden")
                window.setTimeout(() => overlay.remove(), 350)
            }, 120)
        }
    }, 25)
})
