<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <meta name="theme-color" content="#0f0f13">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <link rel="manifest" href="/manifest.json">
    <title>Моя Волна</title>
    <style>
        :root {
            --bg: #0f0f13; --card: #1a1a22; --accent: #ffcc00;
            --text: #ffffff; --muted: #8e8e9e; --like: #ff3b5c; --ai: #7c4dff;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
        body { background: var(--bg); color: var(--text); display: flex; flex-direction: column; align-items: center; min-height: 100vh; padding: 16px; }
        .app-container { width: 100%; max-width: 420px; display: flex; flex-direction: column; gap: 16px; }
        header { display: flex; justify-content: space-between; align-items: center; }
        h1 { font-size: 20px; font-weight: 700; }
        .badge { background: rgba(255, 204, 0, 0.15); color: var(--accent); padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; }
        .wave-card { background: radial-gradient(circle at top right, #2a2415, var(--card) 70%); border-radius: 26px; padding: 24px 18px; text-align: center; border: 1px solid rgba(255,255,255,0.06); }
        .cover-wrap { width: 160px; height: 160px; margin: 0 auto 16px; border-radius: 50%; overflow: hidden; box-shadow: 0 0 35px rgba(255, 204, 0, 0.25); background: #252530; }
        .cover-wrap.playing { animation: pulse 3s infinite ease-in-out; }
        @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.04); } }
        .cover-wrap img { width: 100%; height: 100%; object-fit: cover; }
        .track-title { font-size: 18px; font-weight: 700; margin-bottom: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .track-artist { font-size: 13px; color: var(--muted); margin-bottom: 16px; }
        .progress-container { width: 100%; height: 6px; background: rgba(255,255,255,0.1); border-radius: 5px; cursor: pointer; margin-bottom: 6px; overflow: hidden; }
        .progress-bar { height: 100%; width: 0%; background: var(--accent); }
        .time-row { display: flex; justify-content: space-between; font-size: 11px; color: var(--muted); margin-bottom: 16px; }
        .controls { display: flex; justify-content: center; align-items: center; gap: 22px; }
        button { border: none; background: none; color: var(--text); cursor: pointer; transition: transform 0.15s; }
        button:active { transform: scale(0.92); }
        .btn-round { width: 46px; height: 46px; border-radius: 50%; background: rgba(255,255,255,0.08); display: flex; align-items: center; justify-content: center; font-size: 19px; }
        .btn-like.active { color: var(--like); background: rgba(255, 59, 92, 0.15); }
        .btn-play { width: 64px; height: 64px; border-radius: 50%; background: var(--accent); color: #000; font-size: 24px; display: flex; align-items: center; justify-content: center; }
        .moods { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
        .mood-chip { padding: 7px 12px; border-radius: 20px; background: var(--card); border: 1px solid rgba(255,255,255,0.08); font-size: 12px; color: var(--muted); }
        .mood-chip.active { background: var(--accent); color: #000; font-weight: 600; }
        .panel-box { background: var(--card); padding: 14px; border-radius: 18px; border: 1px solid rgba(255,255,255,0.06); display: flex; flex-direction: column; gap: 10px; }
        .row-between { display: flex; justify-content: space-between; align-items: center; }
        .file-btn { background: rgba(255,255,255,0.1); padding: 8px 12px; border-radius: 12px; font-size: 12px; font-weight: 600; cursor: pointer; }
        input, select { width: 100%; background: #121217; border: 1px solid rgba(255,255,255,0.12); color: #fff; padding: 9px 12px; border-radius: 12px; font-size: 12px; outline: none; }
        .btn-ai { background: var(--ai); color: #fff; padding: 10px; border-radius: 12px; font-size: 13px; font-weight: 600; width: 100%; }
        .btn-ai:disabled { opacity: 0.5; }
        .btn-download { display: none; background: #26a69a; color: #fff; text-align: center; text-decoration: none; padding: 9px; border-radius: 12px; font-size: 12px; font-weight: 600; }
        .status-text { text-align: center; font-size: 12px; color: var(--muted); min-height: 16px; }
    </style>
</head>
<body>

<div class="app-container">
    <header>
        <h1>Моя волна</h1>
        <div class="badge" id="algoBadge">ИИ-подбор: Базовый</div>
    </header>

    <div class="moods" id="moodList">
        <button class="mood-chip active" data-genre="electronic">⚡ Бодрая</button>
        <button class="mood-chip" data-genre="lofi">☕ Лоу-фай</button>
        <button class="mood-chip" data-genre="rock">🎸 Рок</button>
        <button class="mood-chip" data-genre="jazz">🎷 Джаз</button>
    </div>

    <div class="wave-card">
        <div class="cover-wrap" id="coverWrap">
            <img id="coverImg" alt="Cover">
        </div>
        <div class="track-title" id="trackTitle">Нажмите Старт</div>
        <div class="track-artist" id="trackArtist">Бесконечный поток + ИИ-каверы</div>

        <div class="progress-container" id="progressContainer">
            <div class="progress-bar" id="progressBar"></div>
        </div>
        <div class="time-row">
            <span id="currentTime">0:00</span>
            <span id="durationTime">0:00</span>
        </div>

        <div class="controls">
            <button class="btn-round" id="dislikeBtn" title="Не нравится">👎</button>
            <button class="btn-play" id="playBtn">▶</button>
            <button class="btn-round btn-like" id="likeBtn" title="Нравится">❤️</button>
        </div>
    </div>

    <div class="status-text" id="statusText">Готово к запуску</div>

    <div class="panel-box">
        <div style="font-size: 13px; font-weight: 600;">🎹 Инструментальный ИИ-кавер</div>
        <input type="text" id="colabUrl" placeholder="Ссылка ngrok из Colab (https://...)">
        <select id="coverStyle">
            <option value="chill lo-fi hip hop beat, warm electric piano, instrumental">☕ Лоу-фай (Lo-Fi пианино)</option>
            <option value="smooth late night jazz, saxophone and piano, instrumental">🎷 Ночной джаз (Саксофон)</option>
            <option value="soft acoustic piano solo, emotional, no vocals">🎹 Соло на пианино</option>
            <option value="acoustic fingerstyle guitar cover, warm sound, no vocals">🎸 Акустическая гитара</option>
        </select>
        <button class="btn-ai" id="makeCoverBtn">✨ Переиграть текущий трек</button>
        <a id="downloadCoverBtn" class="btn-download" download="ai_cover.wav">💾 Скачать готовый кавер</a>
    </div>

    <div class="panel-box row-between" style="flex-direction: row;">
        <div style="font-size: 13px;">
            Свои MP3-файлы
            <span id="localCount" style="display:block; color:var(--muted); font-size:11px;">Не добавлены</span>
        </div>
        <label class="file-btn">
            + Добавить
            <input type="file" id="localFiles" accept="audio/*" multiple hidden>
        </label>
    </div>
</div>

<audio id="audioPlayer"></audio>

<script>
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').catch(() => {});
    }

    function makeDefaultCover() {
        const c = document.createElement('canvas');
        c.width = 200; c.height = 200;
        const ctx = c.getContext('2d');
        const g = ctx.createRadialGradient(100, 100, 10, 100, 100, 100);
        g.addColorStop(0, '#ffcc00');
        g.addColorStop(1, '#1a1a22');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 200, 200);
        ctx.font = '72px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🎵', 100, 105);
        return c.toDataURL();
    }
    const DEFAULT_COVER = makeDefaultCover();

    const audio = document.getElementById('audioPlayer');
    const playBtn = document.getElementById('playBtn');
    const likeBtn = document.getElementById('likeBtn');
    const dislikeBtn = document.getElementById('dislikeBtn');
    const trackTitle = document.getElementById('trackTitle');
    const trackArtist = document.getElementById('trackArtist');
    const coverImg = document.getElementById('coverImg');
    const coverWrap = document.getElementById('coverWrap');
    const progressBar = document.getElementById('progressBar');
    const progressContainer = document.getElementById('progressContainer');
    const currentTimeEl = document.getElementById('currentTime');
    const durationTimeEl = document.getElementById('durationTime');
    const statusText = document.getElementById('statusText');
    const algoBadge = document.getElementById('algoBadge');
    const makeCoverBtn = document.getElementById('makeCoverBtn');
    const downloadCoverBtn = document.getElementById('downloadCoverBtn');
    const colabUrlInput = document.getElementById('colabUrl');

    coverImg.src = DEFAULT_COVER;
    colabUrlInput.value = localStorage.getItem('colab_url') || '';
    colabUrlInput.addEventListener('input', () => localStorage.setItem('colab_url', colabUrlInput.value.trim()));

    let userPrefs = JSON.parse(localStorage.getItem('wave_prefs')) || { likedArtists: {}, dislikedIds: [] };
    let currentGenre = 'electronic';
    let queue = [];
    let localTracks = [];
    let currentTrack = null;

    function updateMediaSession(track) {
        if ('mediaSession' in navigator) {
            navigator.mediaSession.metadata = new MediaMetadata({
                title: track.title,
                artist: track.artist,
                album: 'Моя Волна'
            });
            navigator.mediaSession.setActionHandler('play', () => { audio.play(); playBtn.textContent = '⏸'; });
            navigator.mediaSession.setActionHandler('pause', () => { audio.pause(); playBtn.textContent = '▶'; });
            navigator.mediaSession.setActionHandler('nexttrack', () => playNext());
        }
    }

    async function fetchMoreTracks() {
        statusText.textContent = 'Подбираю треки...';
        let fetched = [];

        try {
            const likedNames = Object.keys(userPrefs.likedArtists);
            let query = currentGenre;
            if (likedNames.length > 0 && Math.random() > 0.5) {
                query = likedNames[Math.floor(Math.random() * likedNames.length)];
            }

            const res = await fetch('/api/music?genre=' + encodeURIComponent(query));
            if (!res.ok) throw new Error('Server error');
            const data = await res.json();

            if (data && data.tracks) {
                fetched = data.tracks.map(t => ({
                    ...t,
                    cover: t.cover || DEFAULT_COVER,
                    score: (Math.random() * 10) + ((userPrefs.likedArtists[t.artist] || 0) * 5)
                }));
                statusText.textContent = 'Волна настроена (' + data.source + ')';
            }
        } catch (e) {
            statusText.textContent = localTracks.length > 0 ? 'Играют ваши MP3' : 'Ошибка сервера — добавьте свои MP3 ниже';
        }

        fetched = fetched
            .filter(t => !userPrefs.dislikedIds.includes(t.id))
            .concat(localTracks)
            .sort((a, b) => b.score - a.score);

        queue.push(...fetched);
    }

    async function playNext() {
        likeBtn.classList.remove('active');
        downloadCoverBtn.style.display = 'none';
        if (queue.length < 3) await fetchMoreTracks();
        if (queue.length === 0) return;

        currentTrack = queue.shift();
        trackTitle.textContent = currentTrack.title;
        trackArtist.textContent = currentTrack.artist;
        coverImg.src = currentTrack.cover || DEFAULT_COVER;
        coverImg.onerror = () => { coverImg.src = DEFAULT_COVER; };
        audio.src = currentTrack.url;
        updateMediaSession(currentTrack);

        try {
            await audio.play();
            playBtn.textContent = '⏸';
            coverWrap.classList.add('playing');
        } catch (e) {
            statusText.textContent = 'Нажмите ▶ для воспроизведения';
        }
    }

    makeCoverBtn.addEventListener('click', async () => {
        const apiUrl = colabUrlInput.value.trim().replace(/\/$/, "");
        if (!apiUrl) return alert("Вставьте ссылку ngrok из Google Colab!");
        if (!currentTrack) return alert("Сначала включите любой трек!");

        makeCoverBtn.disabled = true;
        makeCoverBtn.textContent = "⏳ Нейросеть переигрывает (30 сек)...";
        statusText.textContent = "Отправляю аудио в Google Colab...";

        try {
            const audioRes = await fetch(currentTrack.url);
            const audioBlob = await audioRes.blob();

            const formData = new FormData();
            formData.append("file", audioBlob, "track.mp3");
            formData.append("style", document.getElementById('coverStyle').value);

            const coverRes = await fetch(apiUrl + '/make_cover', {
                method: "POST",
                headers: { "ngrok-skip-browser-warning": "true" },
                body: formData
            });

            if (!coverRes.ok) throw new Error("Ошибка сервера Colab");

            const coverBlob = await coverRes.blob();
            const coverUrl = URL.createObjectURL(coverBlob);

            trackTitle.textContent = '✨ Кавер: ' + currentTrack.title;
            trackArtist.textContent = "MusicGen AI Instrumental";
            audio.src = coverUrl;
            audio.play();
            playBtn.textContent = '⏸';
            statusText.textContent = "Готово! Играет ваш ИИ-кавер";

            downloadCoverBtn.href = coverUrl;
            downloadCoverBtn.download = 'cover_' + currentTrack.title + '.wav';
            downloadCoverBtn.style.display = 'block';
        } catch (e) {
            statusText.textContent = "Ошибка связи с Colab. Проверьте, запущен ли скрипт.";
        } finally {
            makeCoverBtn.disabled = false;
            makeCoverBtn.textContent = "✨ Переиграть текущий трек";
        }
    });

    playBtn.addEventListener('click', () => {
        if (!currentTrack) return playNext();
        if (audio.paused) { audio.play(); playBtn.textContent = '⏸'; coverWrap.classList.add('playing'); }
        else { audio.pause(); playBtn.textContent = '▶'; coverWrap.classList.remove('playing'); }
    });

    likeBtn.addEventListener('click', () => {
        if (!currentTrack) return;
        likeBtn.classList.toggle('active');
        userPrefs.likedArtists[currentTrack.artist] = (userPrefs.likedArtists[currentTrack.artist] || 0) + 1;
        localStorage.setItem('wave_prefs', JSON.stringify(userPrefs));
        const total = Object.values(userPrefs.likedArtists).reduce((a, b) => a + b, 0);
        algoBadge.textContent = 'ИИ-подбор: Обучен (' + total + ' ❤️)';
    });

    dislikeBtn.addEventListener('click', () => {
        if (!currentTrack) return;
        userPrefs.dislikedIds.push(currentTrack.id);
        localStorage.setItem('wave_prefs', JSON.stringify(userPrefs));
        playNext();
    });

    audio.addEventListener('ended', playNext);
    audio.addEventListener('error', playNext);
    audio.addEventListener('timeupdate', () => {
        if (!audio.duration) return;
        progressBar.style.width = ((audio.currentTime / audio.duration) * 100) + '%';
        currentTimeEl.textContent = Math.floor(audio.currentTime/60) + ':' + String(Math.floor(audio.currentTime%60)).padStart(2,'0');
        durationTimeEl.textContent = Math.floor(audio.duration/60) + ':' + String(Math.floor(audio.duration%60)).padStart(2,'0');
    });

    progressContainer.addEventListener('click', (e) => {
        if (!audio.duration) return;
        audio.currentTime = (e.offsetX / progressContainer.clientWidth) * audio.duration;
    });

    document.querySelectorAll('.mood-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            document.querySelectorAll('.mood-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentGenre = chip.dataset.genre;
            queue = [];
            playNext();
        });
    });

    document.getElementById('localFiles').addEventListener('change', (e) => {
        localTracks = Array.from(e.target.files).map((file, idx) => ({
            id: 'local_' + idx + '_' + file.name,
            title: file.name.replace(/\.[^/.]+$/, ""),
            artist: 'Моя коллекция (MP3)',
            cover: DEFAULT_COVER,
            url: URL.createObjectURL(file),
            score: Math.random() * 12
        }));
        document.getElementById('localCount').textContent = 'Добавлено: ' + localTracks.length + ' шт.';
        queue.unshift(...localTracks);
        if (!currentTrack) playNext();
    });
</script>
</body>
</html>
