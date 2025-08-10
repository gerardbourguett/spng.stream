// Types para la API de Spotify
interface SpotifyImage {
  height: number;
  url: string;
  width: number;
}

interface SpotifyEpisode {
  audio_preview_url: string | null;
  description: string;
  duration_ms: number;
  explicit: boolean;
  external_urls: {
    spotify: string;
  };
  href: string;
  html_description: string;
  id: string;
  images: SpotifyImage[];
  is_externally_hosted: boolean;
  is_playable: boolean;
  language: string;
  languages: string[];
  name: string;
  release_date: string;
  release_date_precision: string;
  resume_point: {
    fully_played: boolean;
    resume_position_ms: number;
  };
  type: string;
  uri: string;
}

interface SpotifyEpisodesResponse {
  href: string;
  items: SpotifyEpisode[];
  limit: number;
  next: string | null;
  offset: number;
  previous: string | null;
  total: number;
}

// Datos mock basados en la respuesta real de Spotify que proporcionaste
const mockSpotifyEpisodes: SpotifyEpisode[] = [
  {
    audio_preview_url:
      "https://podz-content.spotifycdn.com/audio/clips/4RdxnBMOamfEQAmjcbNODG/clip_346582_406582.mp3",
    description:
      "En este nuevo episodio, @vanderfondi, @e_a_e_e, @jmcandiag1 y @_cide hablan sobre los hechos más recientes a nivel nacional e internacional, junto con deportes, el Calendario Electoral y el No Somos Nada.",
    duration_ms: 15196528,
    explicit: true,
    external_urls: {
      spotify: "https://open.spotify.com/episode/5dKxNkAKyhFmDfVwoioJI2",
    },
    href: "https://api.spotify.com/v1/episodes/5dKxNkAKyhFmDfVwoioJI2",
    html_description:
      "<p>En este nuevo episodio, &#64;vanderfondi, &#64;e_a_e_e, &#64;jmcandiag1 y &#64;_cide hablan sobre los hechos más recientes a nivel nacional e internacional, junto con deportes, el Calendario Electoral y el No Somos Nada.</p>",
    id: "5dKxNkAKyhFmDfVwoioJI2",
    images: [
      {
        height: 640,
        url: "https://i.scdn.co/image/ab6765630000ba8a563aae2450b9ddc231dce28c",
        width: 640,
      },
      {
        height: 300,
        url: "https://i.scdn.co/image/ab67656300005f1f563aae2450b9ddc231dce28c",
        width: 300,
      },
      {
        height: 64,
        url: "https://i.scdn.co/image/ab6765630000f68d563aae2450b9ddc231dce28c",
        width: 64,
      },
    ],
    is_externally_hosted: false,
    is_playable: true,
    language: "es-CL",
    languages: ["es-CL"],
    name: "S08E03 - 7 Junio 2024",
    release_date: "2025-06-07",
    release_date_precision: "day",
    resume_point: {
      fully_played: false,
      resume_position_ms: 0,
    },
    type: "episode",
    uri: "spotify:episode:5dKxNkAKyhFmDfVwoioJI2",
  },
  {
    audio_preview_url:
      "https://podz-content.spotifycdn.com/audio/clips/5VG5knJXwltAAq2KWULaqM/clip_525640_585640.mp3",
    description:
      "En nuestro nuevo episodio, @vanderfondi, @e_a_e_e y @_cide hablan sobre los nuevos escándalos del gobierno, la crisis económica por los aranceles de Trump y más. Además, las secciones favoritas: Calendario Electoral, Entrevista a Fondi y el No somos Nada.",
    duration_ms: 10786462,
    explicit: true,
    external_urls: {
      spotify: "https://open.spotify.com/episode/4AhmP5Yn4iIPBJj0lOOdB1",
    },
    href: "https://api.spotify.com/v1/episodes/4AhmP5Yn4iIPBJj0lOOdB1",
    html_description:
      "<p>En nuestro nuevo episodio, &#64;vanderfondi, &#64;e_a_e_e y &#64;_cide hablan sobre los nuevos escándalos del gobierno, la crisis económica por los aranceles de Trump y más. Además, las secciones favoritas: Calendario Electoral, Entrevista a Fondi y el No somos Nada.</p>",
    id: "4AhmP5Yn4iIPBJj0lOOdB1",
    images: [
      {
        height: 640,
        url: "https://i.scdn.co/image/ab6765630000ba8a563aae2450b9ddc231dce28c",
        width: 640,
      },
      {
        height: 300,
        url: "https://i.scdn.co/image/ab67656300005f1f563aae2450b9ddc231dce28c",
        width: 300,
      },
      {
        height: 64,
        url: "https://i.scdn.co/image/ab6765630000f68d563aae2450b9ddc231dce28c",
        width: 64,
      },
    ],
    is_externally_hosted: false,
    is_playable: true,
    language: "es-CL",
    languages: ["es-CL"],
    name: "S08E02 - 12 Abril 2025",
    release_date: "2025-04-12",
    release_date_precision: "day",
    resume_point: {
      fully_played: false,
      resume_position_ms: 0,
    },
    type: "episode",
    uri: "spotify:episode:4AhmP5Yn4iIPBJj0lOOdB1",
  },
  {
    audio_preview_url:
      "https://podz-content.spotifycdn.com/audio/clips/36THwXUqqMcyZ9LxaVN9kz/clip_377883_437883.mp3",
    description:
      "En nuestra octava temporada, @vanderfondi @_cide y @e_a_e_e analizan un nuevo año de novedades nacionales, internacionales y deportivos. También el regreso de las secciones tradicionales como Calendario Electoral, Entrevista a Fondi y el inicio de una Sección de Cine. Además de el TOP 10 del No Somos Nada 2024",
    duration_ms: 14924989,
    explicit: false,
    external_urls: {
      spotify: "https://open.spotify.com/episode/4bHctiBtEFeucV1HDnwftn",
    },
    href: "https://api.spotify.com/v1/episodes/4bHctiBtEFeucV1HDnwftn",
    html_description:
      "<p>En nuestra octava temporada, &#64;vanderfondi &#64;_cide y &#64;e_a_e_e analizan un nuevo año de novedades nacionales, internacionales y deportivos. También el regreso de las secciones tradicionales como Calendario Electoral, Entrevista a Fondi y el inicio de una Sección de Cine. Además de el TOP 10 del No Somos Nada 2024</p>",
    id: "4bHctiBtEFeucV1HDnwftn",
    images: [
      {
        height: 640,
        url: "https://i.scdn.co/image/ab6765630000ba8a563aae2450b9ddc231dce28c",
        width: 640,
      },
      {
        height: 300,
        url: "https://i.scdn.co/image/ab67656300005f1f563aae2450b9ddc231dce28c",
        width: 300,
      },
      {
        height: 64,
        url: "https://i.scdn.co/image/ab6765630000f68d563aae2450b9ddc231dce28c",
        width: 64,
      },
    ],
    is_externally_hosted: false,
    is_playable: true,
    language: "es-CL",
    languages: ["es-CL"],
    name: "S08E01 - 12 de Marzo de 2025",
    release_date: "2025-03-12",
    release_date_precision: "day",
    resume_point: {
      fully_played: false,
      resume_position_ms: 0,
    },
    type: "episode",
    uri: "spotify:episode:4bHctiBtEFeucV1HDnwftn",
  },
  {
    audio_preview_url:
      "https://podz-content.spotifycdn.com/audio/clips/0c8fEnpTtH4yHo792mWZt9/clip_208042_268042.mp3",
    description:
      "En este nuevo episodio, @vanderfondi, @e_a_e_e, @jmcandiag1 y @_Cide repasan los hechos nacionales e internacionales del año, junto con lo que ha pasado en el ámbito deportivo.",
    duration_ms: 14787497,
    explicit: true,
    external_urls: {
      spotify: "https://open.spotify.com/episode/2DMgZV2W3MmnNMy5ItioMl",
    },
    href: "https://api.spotify.com/v1/episodes/2DMgZV2W3MmnNMy5ItioMl",
    html_description:
      "<p>En este nuevo episodio, &#64;vanderfondi, &#64;e_a_e_e, &#64;jmcandiag1 y &#64;_Cide repasan los hechos nacionales e internacionales del año, junto con lo que ha pasado en el ámbito deportivo.</p><br/><p><br /></p><br/><p><br /></p>",
    id: "2DMgZV2W3MmnNMy5ItioMl",
    images: [
      {
        height: 640,
        url: "https://i.scdn.co/image/ab6765630000ba8a563aae2450b9ddc231dce28c",
        width: 640,
      },
      {
        height: 300,
        url: "https://i.scdn.co/image/ab67656300005f1f563aae2450b9ddc231dce28c",
        width: 300,
      },
      {
        height: 64,
        url: "https://i.scdn.co/image/ab6765630000f68d563aae2450b9ddc231dce28c",
        width: 64,
      },
    ],
    is_externally_hosted: false,
    is_playable: true,
    language: "es-CL",
    languages: ["es-CL"],
    name: "S07E11 - Resumen 2024",
    release_date: "2025-02-02",
    release_date_precision: "day",
    resume_point: {
      fully_played: false,
      resume_position_ms: 751000,
    },
    type: "episode",
    uri: "spotify:episode:2DMgZV2W3MmnNMy5ItioMl",
  },
];

// Función para obtener episodios de Spotify
export async function getSpotifyEpisodes(
  limit: number = 6
): Promise<SpotifyEpisode[]> {
  // Por ahora usamos datos mock ya que la autenticación de Spotify requiere configuración adicional
  // En el futuro, esto se puede reemplazar con llamadas reales a la API cuando se configuren las credenciales
  return mockSpotifyEpisodes.slice(0, limit);
}

// Función helper para formatear duración
export function formatDuration(duration_ms: number): string {
  const hours = Math.floor(duration_ms / (1000 * 60 * 60));
  const minutes = Math.floor((duration_ms % (1000 * 60 * 60)) / (1000 * 60));

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
}

// Función helper para formatear fecha
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Función helper para limpiar la descripción HTML
export function cleanDescription(htmlDescription: string): string {
  return htmlDescription
    .replace(/<[^>]*>/g, "") // Remover tags HTML
    .replace(/&#64;/g, "@") // Convertir entidades HTML
    .replace(/&[^;]+;/g, "") // Remover otras entidades HTML
    .trim();
}

export type { SpotifyEpisode, SpotifyImage };
