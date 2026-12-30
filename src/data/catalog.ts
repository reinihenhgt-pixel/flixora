import type { Category, Title } from '@/types';

export const categories: { id: Category | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'filmes', label: 'Filmes' },
  { id: 'series', label: 'Séries' },
  { id: 'animes', label: 'Animes' },
  { id: 'desenhos', label: 'Desenhos' },
];

const ARCHIVE_API = 'https://' + 'archive.org/advancedsearch.php';
const ARCHIVE_IMG = 'https://' + 'archive.org/services/img/';
const ARCHIVE_DL = 'https://' + 'archive.org/download/';

export let catalog: Title[] = [
  {
    id: 'ia-movie-night_of_the_living_dead',
    name: 'A Noite dos Mortos-Vivos',
    category: 'filmes',
    year: 1968,
    rating: 8.8,
    ageRating: '16+',
    duration: '1h 36m',
    genres: ['Terror', 'Clássico'],
    synopsis: 'Um grupo de pessoas fica preso em uma fazenda isolada enquanto os mortos voltam à vida.',
    poster: `${ARCHIVE_IMG}night_of_the_living_dead`,
    backdrop: `${ARCHIVE_IMG}night_of_the_living_dead`,
    featured: true,
    trending: true,
    video: {
      type: 'mp4',
      src: `${ARCHIVE_DL}night_of_the_living_dead/night_of_the_living_dead_512kb.mp4`
    }
  }
];

async function buscarFilmesCompletosAutomatico() {
  try {
    const queryFilmes = 'collection:(feature_films) AND mediatype:(movies) AND format:(MPEG4)';
    const queryDesenhos = 'collection:(classic_cartoons) AND mediatype:(movies) AND format:(MPEG4)';

    const [resFilmes, resDesenhos] = await Promise.all([
      fetch(`${ARCHIVE_API}?q=${encodeURIComponent(queryFilmes)}&fl[]=identifier,title,description,year&sort[]=downloads+desc&rows=40&page=1&output=json`),
      fetch(`${ARCHIVE_API}?q=${encodeURIComponent(queryDesenhos)}&fl[]=identifier,title,description,year&sort[]=downloads+desc&rows=25&page=1&output=json`)
    ]);

    const [dadosFilmes, dadosDesenhos] = await Promise.all([
      resFilmes.json(),
      resDesenhos.json()
    ]);

    const docsFilmes = dadosFilmes?.response?.docs || [];
    const docsDesenhos = dadosDesenhos?.response?.docs || [];

    const filmes: Title[] = docsFilmes.map((item: any, index: number) => ({
      id: `ia-movie-${item.identifier}`,
      name: item.title || item.identifier,
      category: 'filmes',
      year: Number(item.year) || 1968,
      rating: 8.5,
      ageRating: '12+',
      duration: '1h 35m',
      genres: ['Filme Completo', 'Clássico'],
      synopsis: Array.isArray(item.description)
        ? item.description[0]
        : (item.description || 'Filme completo disponível gratuitamente em domínio público.'),
      poster: `${ARCHIVE_IMG}${item.identifier}`,
      backdrop: `${ARCHIVE_IMG}${item.identifier}`,
      featured: index < 3,
      trending: index < 10,
      video: {
        type: 'mp4',
        src: `${ARCHIVE_DL}${item.identifier}/${item.identifier}.mp4`
      }
    }));

    const desenhos: Title[] = docsDesenhos.map((item: any, index: number) => ({
      id: `ia-cartoon-${item.identifier}`,
      name: item.title || item.identifier,
      category: 'desenhos',
      year: Number(item.year) || 1950,
      rating: 8.8,
      ageRating: 'L',
      duration: '15m',
      genres: ['Desenho Completo', 'Animação Clássica'],
      synopsis: Array.isArray(item.description)
        ? item.description[0]
        : (item.description || 'Desenho animado completo em domínio público.'),
      poster: `${ARCHIVE_IMG}${item.identifier}`,
      backdrop: `${ARCHIVE_IMG}${item.identifier}`,
      featured: false,
      trending: index < 8,
      video: {
        type: 'mp4',
        src: `${ARCHIVE_DL}${item.identifier}/${item.identifier}.mp4`
      }
    }));

    if (filmes.length > 0 || desenhos.length > 0) {
      catalog.splice(0, catalog.length, ...filmes, ...desenhos);
      window.dispatchEvent(new Event('resize'));
    }
  } catch (error) {
    console.error('Erro ao buscar filmes completos:', error);
  }
}

buscarFilmesCompletosAutomatico();






