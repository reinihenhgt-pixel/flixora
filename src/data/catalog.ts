import type { Title } from '@/types';

const API_KEY = 'ea5a92220d31f5dd3c375f64d52550bf';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMG_POSTER = 'https://tmdb.org';
const IMG_BACKDROP = 'https://tmdb.org';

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

    const todosFilmes = [...(f1.results || []), ...(f2.results || [])];
    const todasSeries = [...(s1.results || []), ...(s2.results || [])];
    const todosAnimes = a1.results || [];

    const filmes: Title[] = todosFilmes.map((item: any, index: number) => ({
      id: `movie-${item.id}`,
      name: item.title,
      category: 'filmes',
      year: item.release_date ? Number(item.release_date.split('-')[0]) : 2024,
      rating: Number((item.vote_average || 0).toFixed(1)),
      ageRating: item.adult ? '18+' : '14+',
      duration: '2h 00m',
      genres: ['Filme', 'Popular'],
      synopsis: item.overview || 'Sinopse indisponível em português.',
      poster: item.poster_path ? `${IMG_POSTER}${item.poster_path}` : '',
      backdrop: item.backdrop_path ? `${IMG_BACKDROP}${item.backdrop_path}` : '',
      featured: index < 3,
      trending: index < 10,
      video: {
        type: 'mp4',
        src: 'https://googleapis.com'
      }
    }));

    const series: Title[] = todasSeries.map((item: any, index: number) => ({
      id: `tv-${item.id}`,
      name: item.name,
      category: 'series',
      year: item.first_air_date ? Number(item.first_air_date.split('-')[0]) : 2024,
      rating: Number((item.vote_average || 0).toFixed(1)),
      ageRating: '14+',
      duration: '1 Temporada',
      genres: ['Série', 'Popular'],
      synopsis: item.overview || 'Sinopse indisponível em português.',
      poster: item.poster_path ? `${IMG_POSTER}${item.poster_path}` : '',
      backdrop: item.backdrop_path ? `${IMG_BACKDROP}${item.backdrop_path}` : '',
      featured: index === 0,
      trending: index < 8,
      video: {
        type: 'mp4',
        src: 'https://googleapis.com'
      }
    }));

    const animes: Title[] = todosAnimes.map((item: any, index: number) => ({
      id: `anime-${item.id}`,
      name: item.name,
      category: 'animes',
      year: item.first_air_date ? Number(item.first_air_date.split('-')[0]) : 2024,
      rating: Number((item.vote_average || 0).toFixed(1)),
      ageRating: '14+',
      duration: '1 Temporada',
      genres: ['Anime', 'Animação'],
      synopsis: item.overview || 'Sinopse indisponível em português.',
      poster: item.poster_path ? `${IMG_POSTER}${item.poster_path}` : '',
      backdrop: item.backdrop_path ? `${IMG_BACKDROP}${item.backdrop_path}` : '',
      featured: false,
      trending: index < 6,
      video: {
        type: 'mp4',
        src: 'https://googleapis.com'
      }
    }));

    catalog.splice(0, catalog.length, ...filmes, ...series, ...animes);
  } catch (error) {
    console.error('Erro ao buscar dados do TMDB:', error);
  }
}

carregarCatalogoTMDB();

