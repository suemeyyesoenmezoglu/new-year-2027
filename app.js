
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
    }
  ];

  const dialog = document.getElementById("message-dialog");
  const title = document.getElementById("message-title");
  const text = document.getElementById("message-text");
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
    text.textContent = messages[index].text;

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
    openRandomMessage();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  // Kar animasyonu
  const canvas = document.getElementById("snow");
  const ctx = canvas.getContext("2d");
  let width = 0, height = 0, flakes = [];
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
      speed: Math.random() * 1.2 + .5,
      drift: (Math.random() - .5) * .8,
      alpha: Math.random() * .55 + .25
    }));

    drawStatic();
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
})();
