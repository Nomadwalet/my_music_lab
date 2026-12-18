export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const genre = req.query.genre || 'electronic';

  const p = 'https://';
  const jamDomain = 'api' + '.' + 'jamendo' + '.' + 'com';
  const jamUrl = new URL(p + jamDomain + '/v3.0/tracks/');
  jamUrl.searchParams.set('client_id', '56d30c95');
  jamUrl.searchParams.set('format', 'json');
  jamUrl.searchParams.set('limit', '30');
  jamUrl.searchParams.set('offset', String(Math.floor(Math.random() * 80)));
  jamUrl.searchParams.set('tags', genre);
  jamUrl.searchParams.set('audioformat', 'mp32');

  try {
    const r1 = await fetch(jamUrl.toString());
    const d1 = await r1.json();
    if (d1 && d1.results && d1.results.length > 0) {
      return res.status(200).json({
        source: 'jamendo',
        tracks: d1.results.map((t) => ({
          id: 'jam_' + t.id,
          title: t.name,
          artist: t.artist_name,
          cover: t.album_image || '',
          url: t.audio,
        })),
      });
    }
  } catch (e1) {}

  const ituDomain = 'itunes' + '.' + 'apple' + '.' + 'com';
  const ituUrl = new URL(p + ituDomain + '/search');
  ituUrl.searchParams.set('term', genre + ' music');
  ituUrl.searchParams.set('media', 'music');
  ituUrl.searchParams.set('entity', 'song');
  ituUrl.searchParams.set('limit', '30');

  try {
    const r2 = await fetch(ituUrl.toString());
    const d2 = await r2.json();
    if (d2 && d2.results && d2.results.length > 0) {
      return res.status(200).json({
        source: 'itunes',
        tracks: d2.results
          .filter((t) => t.previewUrl)
          .map((t) => ({
            id: 'itu_' + t.trackId,
            title: t.trackName,
            artist: t.artistName,
            cover: t.artworkUrl100 ? t.artworkUrl100.replace('100x100', '400x400') : '',
            url: t.previewUrl,
          })),
      });
    }
  } catch (e2) {
    return res.status(500).json({ error: String(e2) });
  }

  return res.status(500).json({ error: 'Empty response from both APIs' });
}

