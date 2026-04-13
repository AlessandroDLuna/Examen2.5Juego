(() => {
  const ASSETS = {
    bg: 'assets/bg_halloween.jpg',
    music: 'assets/bg_music.mp3',
    sprites: [
      'assets/sprite_calavera1.png',
      'assets/sprite_calavera2.png',
      'assets/sprite_calavera3.png',
      'assets/sprite_fantasma1.png',
      'assets/sprite_fantasma2.png',
      'assets/sprite_pumpkin1.png',
      'assets/sprite_pumpkin2.png'
    ]
  };

  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const scoreEl = document.getElementById('score');
  const levelLbl = document.getElementById('currentLevelLbl');
  const pointsNeededLbl = document.getElementById('pointsNeeded');
  const levelScreen = document.getElementById('levelScreen');
  const toggleMusicBtn = document.getElementById('toggleMusic');

  let score = 0;
  let level = 1;
  let pointsToNextLevel = 150;
  let isPaused = false;
  let objects = [];
  let images = {};
  let lastSpawn = 0;

  // --- AUDIO ---
  const audio = new Audio(ASSETS.music);
  audio.loop = true;
  audio.volume = 0.4;

  toggleMusicBtn.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().then(() => {
        toggleMusicBtn.textContent = "🔊 MÚSICA: ON";
        toggleMusicBtn.classList.replace('btn-outline-warning', 'btn-warning');
      }).catch(err => alert("Debes interactuar con la pantalla (hacer un clic) antes de activar la música por reglas del navegador."));
    } else {
      audio.pause();
      toggleMusicBtn.textContent = "🔈 MÚSICA: OFF";
      toggleMusicBtn.classList.replace('btn-warning', 'btn-outline-warning');
    }
  });

  // --- NIVELES ---
  document.getElementById('btnNext').onclick = () => {
    level++;
    pointsToNextLevel += 100; // Incremento progresivo documentado en el README
    levelLbl.textContent = level;
    pointsNeededLbl.textContent = pointsToNextLevel;
    isPaused = false;
    levelScreen.style.display = 'none';
    objects = []; 
  };

  document.getElementById('btnReset').onclick = () => {
    score = (level === 1) ? 0 : (level - 1) * 150; 
    scoreEl.textContent = score;
    isPaused = false;
    levelScreen.style.display = 'none';
    objects = [];
  };

  // --- LÓGICA DE JUEGO ---
  function spawnObject() {
    const src = ASSETS.sprites[Math.floor(Math.random() * ASSETS.sprites.length)];
    const img = images[src];
    
    const scale = Math.random() * 0.3 + 0.4;
    const baseSpeed = 1.2 + (level * 0.6);

    objects.push({
      img,
      x: Math.random() * (canvas.width - 150) + 75,
      y: Math.random() * (canvas.height - 150) + 75,
      w: img.width * scale,
      h: img.height * scale,
      vx: (Math.random() - 0.5) * baseSpeed * 2,
      vy: (Math.random() - 0.5) * baseSpeed * 2,
    });
  }

  function update() {
    if (isPaused) return;
    
    objects.forEach(o => {
      o.x += o.vx;
      o.y += o.vy;
      
      // Rebote en bordes
      if(o.x - o.w/2 < 0 || o.x + o.w/2 > canvas.width) o.vx *= -1;
      if(o.y - o.h/2 < 0 || o.y + o.h/2 > canvas.height) o.vy *= -1;
    });
    
    // Validar victoria
    if (score >= pointsToNextLevel) {
      isPaused = true;
      levelScreen.style.display = 'block';
    }
  }

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if(images[ASSETS.bg]) ctx.drawImage(images[ASSETS.bg], 0, 0, canvas.width, canvas.height);
    objects.forEach(o => ctx.drawImage(o.img, o.x - o.w/2, o.y - o.h/2, o.w, o.h));
  }

  function loop(t) {
    update();
    render();
    
    const spawnRate = Math.max(250, 1000 - (level * 80));
    if(!isPaused && t - lastSpawn > spawnRate) {
      spawnObject();
      lastSpawn = t;
    }
    requestAnimationFrame(loop);
  }

  // --- INTERACCIÓN ---
  canvas.addEventListener('mousedown', e => {
    if(isPaused) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    for(let i = objects.length - 1; i >= 0; i--) {
      const o = objects[i];
      if(Math.hypot(mx - o.x, my - o.y) < o.w / 2) {
        score += 10;
        scoreEl.textContent = score;
        objects.splice(i, 1);
        break; 
      }
    }
  });

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  // --- PRELOADER ---
  let loaded = 0;
  const allAssets = [ASSETS.bg, ...ASSETS.sprites];
  
  allAssets.forEach(src => {
    const img = new Image();
    img.src = src;
    img.onload = () => {
      if(++loaded === allAssets.length) {
        resize();
        window.addEventListener('resize', resize);
        requestAnimationFrame(loop);
      }
    };
    img.onerror = () => {
      console.warn("Imagen no encontrada:", src);
      if(++loaded === allAssets.length) {
        resize();
        window.addEventListener('resize', resize);
        requestAnimationFrame(loop);
      }
    };
    images[src] = img;
  });

})();