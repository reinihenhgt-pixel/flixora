import type { Category, Title } from '@/types';

export const categories: { id: Category | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'filmes', label: 'Filmes' },
  { id: 'series', label: 'Séries' },
  { id: 'animes', label: 'Animes' },
  { id: 'desenhos', label: 'Desenhos' },
];

const API_KEY = 'ea5a92220d31f5dd3c375f64d52550bf';
const BASE_URL = 'https://' + 'api.themoviedb.org/3';
const IMG_POSTER = 'https://' + 'image.tmdb.org/t/p/w500';
const IMG_BACKDROP = 'https://' + 'image.tmdb.org/t/p/original';
const VIDEO_SAMPLE = 'https://' + 'https://googleapis.com';

export let catalog: Title[] = [];

async function carregarCatalogoTMDB() {
  try {
    const [filmesP1, filmesP2, seriesP1, seriesP2, animesRes] = await Promise.all([
      fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=pt-BR&page=1`),
      fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=pt-BR&page=2`),
      fetch(`${BASE_URL}/tv/popular?api_key=${API_KEY}&language=pt-BR&page=1`),
      fetch(`${BASE_URL}/tv/popular?api_key=${API_KEY}&language=pt-BR&page=2`),
      fetch(`${BASE_URL}/discover/tv?api_key=${API_KEY}&language=pt-BR&with_genres=16&with_original_language=ja&page=1`)
    ]);

    const [f1, f2, s1, s2, a1] = await Promise.all([
      filmesP1.json(),
      filmesP2.json(),
      seriesP1.json(),
      seriesP2.json(),
      animesRes.json()
    ]);

    const rawFilmes = [...(f1.results || []), ...(f2.results || [])];
    const rawSeries = [...(s1.results || []), ...(s2.results || [])];
    const rawAnimes = a1.results || [];

    const filmes: Title[] = rawFilmes.map((item: any, index: number) => ({
      id: `movie-${item.id}`,
      name: item.title || 'Título indisponível',
      category: 'filmes',
      year: item.release_date ? Number(item.release_date.slice(0, 4)) : 2025,
      rating: Number((item.vote_average || 0).toFixed(1)),
      ageRating: item.adult ? '18+' : '14+',
      duration: '2h 00m',
      genres: ['Filme', 'Popular'],
      synopsis: item.overview || 'Sinopse indisponível em português.',
      poster: item.poster_path ? `${IMG_POSTER}${item.poster_path}` : '',
      backdrop: item.backdrop_path ? `${IMG_BACKDROP}${item.backdrop_path}` : '',
      featured: index < 3,
      trending: index < 10,
      video: { type: 'mp4', src: VIDEO_SAMPLE }
    }));

    const series: Title[] = rawSeries.map((item: any, index: number) => ({
      id: `tv-${item.id}`,
      name: item.name || 'Título indisponível',
      category: 'series',
      year: item.first_air_date ? Number(item.first_air_date.slice(0, 4)) : 2025,
      rating: Number((item.vote_average || 0).toFixed(1)),
      ageRating: '14+',
      duration: '1 Temporada',
      genres: ['Série', 'Popular'],
      synopsis: item.overview || 'Sinopse indisponível em português.',
      poster: item.poster_path ? `${IMG_POSTER}${item.poster_path}` : '',
      backdrop: item.backdrop_path ? `${IMG_BACKDROP}${item.backdrop_path}` : '',
      featured: index === 0,
      trending: index < 8,
      video: { type: 'mp4', src: VIDEO_SAMPLE }
    }));

    const animes: Title[] = rawAnimes.map((item: any, index: number) => ({
      id: `anime-${item.id}`,
      name: item.name || 'Título indisponível',
      category: 'animes',
      year: item.first_air_date ? Number(item.first_air_date.slice(0, 4)) : 2025,
      rating: Number((item.vote_average || 0).toFixed(1)),
      ageRating: '12+',
      duration: '1 Temporada',
      genres: ['Anime', 'Animação'],
      synopsis: item.overview || 'Sinopse indisponível em português.',
      poster: item.poster_path ? `${IMG_POSTER}${item.poster_path}` : '',
      backdrop: item.backdrop_path ? `${IMG_BACKDROP}${item.backdrop_path}` : '',
      featured: false,
      trending: index < 5,
      video: { type: 'mp4', src: VIDEO_SAMPLE }
    }));

    catalog.splice(0, catalog.length, ...filmes, ...series, ...animes);
    window.dispatchEvent(new Event('resize'));
  } catch (error) {
    console.error('Erro ao buscar dados do TMDB:', error);
  }
}

carregarCatalogoTMDB();



