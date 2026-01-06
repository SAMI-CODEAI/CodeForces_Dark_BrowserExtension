function init() {
    console.log(" Dark mode for Codeforces extension loaded.");

    // Optional: Add a class to body to indicate theme is active, useful for debugging or specific CSS targeting
    if (document.body) {
        document.body.classList.add('gh-dark-theme-active');

        // Observer to handle dynamic content if necessary (e.g., Codeforces often reloads parts of the page via AJAX)
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                // Future logic for dynamic element styling can go here
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
