// <script src=""></script>
{
    const loadPlayer = () => new Promise((resolve) => {
        if (window.podlovePlayer) {
            return resolve(window.podlovePlayer);
        }

        const playerScript = document.createElement("script");
        playerScript.src = "//cdn.podlove.org/web-player/5.x/embed.js";
        playerScript.onload = () => resolve(window.podlovePlayer);

        document.head.appendChild(playerScript);
    });

    const currentScript = document.currentScript;
    const episode = currentScript.dataset?.episode;
    const config = currentScript.dataset?.config;

    loadPlayer().then(async (podlovePlayer) => {
        currentScript.style.display = 'block';
        
        podlovePlayer(currentScript, episode, config);
        currentScript.style.height = 'auto';
    })

}