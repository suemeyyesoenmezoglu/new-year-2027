
(() => {
  "use strict";

  const messages = [
    {
      title: "Güzel başlangıçlar! ✨",
      text: "Yeni yılın; içini ısıtan anlarla, yüzünü güldüren insanlarla ve emeklerinin karşılığını aldığın güzelliklerle dolsun. Mutlu yıllar!"
    },
    {
      title: "Dilediğin gibi bir yıl! 🌟",
      text: "Yeni yılda sağlık, huzur ve cesaret hep seninle olsun. Ertelediğin hayallerine yaklaşacağın, kendinle gurur duyacağın bir yıl geçirmeni dilerim."
    },
    {
      title: "Işığın hiç sönmesin! 🎄",
      text: "Her yeni gün sana küçük bir umut, güzel bir sürpriz ve kocaman bir gülümseme getirsin. Sevdiklerin yanında, kalbin hep huzurlu olsun. Mutlu yıllar!"
    },
    {
      title: "Hayallerine doğru! 🌠",
      text: "Bu yıl cesaretin korkularından büyük, umutların engellerinden güçlü olsun. Hayalini kurduğun güzelliklerin gerçeğe dönüştüğü bir yıl dilerim."
    },
    {
      title: "Küçük mutluluklar! ☕",
      text: "En güzel anların plansızca karşına çıktığı, kahkahalarının çoğaldığı ve küçücük şeylerin bile seni mutlu ettiği bir yıl olsun."
    },
    {
      title: "Kendine iyi bak! 💛",
      text: "Bu yıl kendine daha çok zaman ayırdığın, başarılarını kutladığın ve kendine hak ettiğin şefkati gösterdiğin bir yıl olsun."
    },
    {
      title: "Güzel insanlar, güzel anılar! ✨",
      text: "Yolun kalbine iyi gelen insanlarla kesişsin. Birlikte güldüğün, unutamadığın ve yıllar sonra bile hatırladığında gülümsediğin anıların olsun."
    },
    {
      title: "Yeni maceralara! 🎈",
      text: "Bilmediğin sokaklarda kaybolduğun, yeni şeyler öğrendiğin, bol bol keşfettiğin ve kendine yeni hikâyeler biriktirdiğin bir yıl olsun."
    },
    {
      title: "Huzur seninle olsun! 🕊️",
      text: "Zihninin sakin, kalbinin hafif olduğu; telaşlarının azaldığı, içinin ferahladığı ve her şeyin yavaşça yoluna girdiği bir yıl dilerim."
    },
    {
      title: "En güzel sürprizler senin olsun! 🎄",
      text: "Geride bıraktığın her şey sana güç, önündeki her yeni gün sana umut versin. Bu yılın en güzel sürprizleri seni bulsun. Mutlu yıllar!"
    },
    {
      title: "Şans kapını çalsın! 🍀",
      text: "Beklemediğin güzelliklerin seni bulduğu, doğru zamanda doğru yerde olduğun ve şansın yüzüne bolca güldüğü bir yıl olsun."
    },
    {
      title: "Kalbinin sesini dinle! 💫",
      text: "Bu yıl kendi yolunu çizmekten korkma. Attığın her adım seni olmak istediğin insana biraz daha yaklaştırsın."
    },
    {
      title: "Bol kahkahalı günlere! 😄",
      text: "Gülmekten karnının ağrıdığı, zamanın nasıl geçtiğini anlamadığın ve yanında olmaktan mutlu olduğun insanlarla dolu bir yıl geçir."
    },
    {
      title: "Emeklerinin karşılığı! 🌷",
      text: "Sessizce verdiğin mücadelelerin karşılığını aldığın, sabrının güzelliklere dönüştüğü ve kendinle gurur duyduğun bir yıl olsun."
    },
    {
      title: "Biraz da kendini şaşırt! 🎀",
      text: "Daha önce cesaret edemediğin şeyleri denediğin, sınırlarını keşfettiğin ve kendinde yeni güzellikler bulduğun bir yıl olsun."
    },
    {
      title: "Güzel haberler yolda! 💌",
      text: "Telefonuna gelen her güzel haber yüzünü güldürsün. Beklediğin cevaplar olumlu, yeni başlangıçların umut dolu olsun."
    },
    {
      title: "Unutulmaz bir yıl olsun! 🌟",
      text: "Fotoğraflara sığdıramadığın kadar güzel anılar, anlatmaya doyamadığın hikâyeler ve kalbinde saklayacağın mutluluklar biriktir."
    },
    {
      title: "Her şeyin bir zamanı var! ⏳",
      text: "Kendini başkalarıyla yarıştırmadığın, kendi hızında ilerlediğin ve güzel şeylerin zamanla geleceğine inandığın bir yıl olsun."
    },
    {
      title: "Yeni sayfalar aç! 📖",
      text: "Geçmişin yüklerini geride bırakabildiğin, önüne umutla baktığın ve hikâyenin en güzel bölümlerini yazmaya başladığın bir yıl olsun."
    },
    {
      title: "Dileklerin gerçek olsun! ⭐",
      text: "Saatler gece yarısını gösterdiğinde tuttuğun dileklerin birer birer gerçekleşsin. Yeni yıl sana kalbinden geçen en güzel şeyleri getirsin."
    },
    {
      title: "Güzel tesadüflere! 🍀",
      text: "Hiç beklemediğin bir anda karşına çıkan güzellikler, hayatının en sevdiğin anılarına dönüşsün."
    },
    {
      title: "Kendine inan! ✨",
      text: "Bazen zor olsa da kendi gücünü unutma. Attığın her küçük adım seni hayallerine biraz daha yaklaştırsın."
    },
    {
      title: "Kalbin hep hafif olsun! 🕊️",
      text: "Üzerine yük olan düşüncelerin azaldığı, içinin ferahladığı ve huzurun sana eşlik ettiği bir yıl olsun."
    },
    {
      title: "Sevgiyle dolu bir yıl! ❤️",
      text: "Sevildiğini hissettiğin, sevgini özgürce gösterebildiğin ve kalbinin güzelliklerle karşılaştığı bir yıl geçir."
    },
    {
      title: "Cesur başlangıçlara! 🌅",
      text: "Yeni başlangıçlardan korkma. Belki de hayatının en güzel hikâyesi henüz atmadığın bir adımla başlayacak."
    },
    {
      title: "Küçük anların büyüsü! ☕",
      text: "Bir fincan kahvenin, güzel bir şarkının ve içten bir gülümsemenin sana kocaman mutluluklar verdiği günlerin olsun."
    },
    {
      title: "Başarı seninle olsun! 🌟",
      text: "Çabaladığın her konuda yolunun açıldığı, öğrendiklerinin karşılığını aldığın ve başarılarını gururla kutladığın bir yıl olsun."
    },
    {
      title: "Dünyan güzelleşsin! 🌍",
      text: "Yeni yerler, yeni insanlar ve hiç unutmayacağın deneyimlerle hayatına birbirinden güzel renkler kat."
    },
    {
      title: "Umut hep yanında! 💫",
      text: "En karanlık günlerde bile içindeki ışığı kaybetme. Her gecenin ardından yeni bir sabah doğar."
    },
    {
      title: "En güzel günlere! 🎀",
      text: "Bu yıl dönüp baktığında iyi ki yaşamışım diyeceğin, kalbinde sıcacık bir yer edinecek anılarla dolsun."
    }
  ];

  const dialog = document.getElementById("message-dialog");
  const title = document.getElementById("message-title");
  const messageText = document.getElementById("message-text");
  const shownMessages = new Set();

  function openRandomMessage() {
    if (shownMessages.size === messages.length) {
      shownMessages.clear();
    }

    const available = messages
      .map((_, index) => index)
      .filter(index => !shownMessages.has(index));

    const index = available[
      Math.floor(Math.random() * available.length)
    ];

    shownMessages.add(index);

    title.textContent = messages[index].title;
    messageText.textContent = messages[index].text;

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    }
  }

  document.querySelectorAll(".gift").forEach((gift) => {
    gift.addEventListener("click", openRandomMessage);
  });

  document.getElementById("close-dialog").addEventListener("click", () => {
    dialog.close();
  });

  document.getElementById("another-message").addEventListener("click", () => {
    dialog.close();
    openRandomMessage();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  // Video elementleri
  const videoA = document.getElementById("sceneVideoA");
  const videoB = document.getElementById("sceneVideoB");

  const CROSSFADE_DURATION = 0.8;

  let activeVideo = videoA;
  let nextVideo = videoB;
  let isTransitioning = false;

  // iOS Safari için video ayarları
  [videoA, videoB].forEach((video) => {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.preload = "auto";
  });

  async function startVideos() {
    try {
      if (activeVideo.readyState < 2) {
        await new Promise((resolve, reject) => {
          activeVideo.addEventListener("canplay", resolve, { once: true });
          activeVideo.addEventListener("error", reject, { once: true });
        });
      }

      await activeVideo.play();
    } catch (error) {
      console.error("Video başlatılamadı:", error);
    }
  }

  function transitionVideos() {
    if (isTransitioning) return;

    isTransitioning = true;

    nextVideo.currentTime = 0;

    nextVideo.play().then(() => {
      nextVideo.classList.add("fading");
      activeVideo.classList.add("fading");

      nextVideo.classList.add("active");
      activeVideo.classList.remove("active");

      setTimeout(() => {
        activeVideo.pause();
        activeVideo.currentTime = 0;

        activeVideo.classList.remove("fading");

        const oldActive = activeVideo;
        activeVideo = nextVideo;
        nextVideo = oldActive;

        isTransitioning = false;
      }, CROSSFADE_DURATION * 1000);
    }).catch(error => {
      console.error("Geçiş sırasında hata:", error);
      isTransitioning = false;
    });
  }

  function checkVideoLoop() {
    if (
      !isTransitioning &&
      activeVideo.duration &&
      activeVideo.currentTime >= activeVideo.duration - CROSSFADE_DURATION
    ) {
      transitionVideos();
    }

    requestAnimationFrame(checkVideoLoop);
  }

  // Ağaç yıldızının ışık efektini konumlandırma
  const treeEffects = document.querySelector(".tree-effects");

  function positionStarGlow(video) {
    if (!video.videoWidth || !video.videoHeight) return;

    const scene = document.querySelector(".scene");
    const rect = scene.getBoundingClientRect();

    const scale = Math.max(
      rect.width / video.videoWidth,
      rect.height / video.videoHeight
    );

    const renderedWidth = video.videoWidth * scale;
    const renderedHeight = video.videoHeight * scale;

    const objectPosition = getComputedStyle(video)
      .objectPosition
      .split(" ");

    const positionX = parseFloat(objectPosition[0]) / 100 || 0.5;
    const positionY = parseFloat(objectPosition[1]) / 100 || 0.5;

    const offsetX = (rect.width - renderedWidth) * positionX;
    const offsetY = (rect.height - renderedHeight) * positionY;

    const starX = 0.286;
    const starY = 0.134;

    treeEffects.style.setProperty(
      "--star-x",
      `${offsetX + renderedWidth * starX}px`
    );

    treeEffects.style.setProperty(
      "--star-y",
      `${offsetY + renderedHeight * starY}px`
    );
  }

  videoA.addEventListener("loadedmetadata", () => {
    positionStarGlow(videoA);
  });

  videoB.addEventListener("loadedmetadata", () => {
    positionStarGlow(videoB);
  });

  window.addEventListener("resize", () => {
    positionStarGlow(activeVideo);
  });

  // Kar animasyonu
  const canvas = document.getElementById("snow");
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let flakes = [];
  let snowBoostUntil = 0;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const count = Math.min(
      350,
      Math.floor(width * height / 2500)
    );

    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 4.5 + 1.5,
      speed: Math.random() * 1.2 + 0.5,
      drift: (Math.random() - 0.5) * 0.8,
      alpha: Math.random() * 0.55 + 0.25
    }));

    drawStatic();
    positionStarGlow(activeVideo);
  }

  function drawStatic() {
    ctx.clearRect(0, 0, width, height);

    flakes.forEach((f) => {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${f.alpha})`;
      ctx.fill();
    });
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    flakes.forEach((f) => {
      const extraSnow = performance.now() < snowBoostUntil;

      f.y += f.speed * (extraSnow ? 1.8 : 1);
      f.x += f.drift;

      if (f.y > height + 5) {
        f.y = -5;
        f.x = Math.random() * width;
      }

      if (f.x > width + 5) f.x = -5;
      if (f.x < -5) f.x = width + 5;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${f.alpha})`;
      ctx.fill();
    });

    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", resize, { passive: true });

  document.getElementById("snow-trigger").addEventListener("click", () => {
    snowBoostUntil = performance.now() + 8000;

    flakes.forEach((f) => {
      f.y = Math.random() * height;
      f.speed = Math.random() * 2.5 + 1.5;
      f.r = Math.random() * 3.5 + 1;
    });
  });

  resize();

  if (!reducedMotion) {
    requestAnimationFrame(animate);
  }

  // Videoyu başlat ve döngüyü kontrol et
  startVideos();
  checkVideoLoop();
})();
