    const audio = document.querySelector("#audio");
    const playButton = document.querySelector("#playButton");
    const progress = document.querySelector("#progress");

    console.log({ audio, playButton, progress });

    playButton.addEventListener("click", async () => {
      if (audio.paused) {
        try {
          await audio.play();
          playButton.textContent = "Pause";
        } catch (error) {
          console.error("Playback failed:", error);
          alert("The audio could not be played.");
        }
      } else {
        audio.pause();
        playButton.textContent = "Play";
      }
    });

    audio.addEventListener("loadedmetadata", () => {
      progress.value = 0;
    });

    audio.addEventListener("timeupdate", () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        progress.value = (audio.currentTime / audio.duration) * 100;
      }
    });

    progress.addEventListener("input", () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = (progress.value / 100) * audio.duration;
      }
    });

    audio.addEventListener("ended", () => {
      playButton.textContent = "Play";
      progress.value = 0;
    });

    audio.addEventListener("error", () => {
      console.error("Audio error:", audio.error);
    });
