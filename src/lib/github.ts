// Trae el calendario de contribuciones de GitHub al momento de construir el sitio.
// Necesita la variable de entorno GITHUB_TOKEN (en Vercel: Settings → Environment Variables).
// Sin token devuelve null y la sección simplemente no muestra el heatmap.

export type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type Calendar = { total: number; weeks: Day[][] };

const LEVELS: Record<string, Day['level']> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const QUERY = `
query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
  }
}`;

export async function getContributions(login: string): Promise<Calendar | null> {
  const token = import.meta.env.GITHUB_TOKEN ?? process.env.GITHUB_TOKEN;
  if (!token) {
    console.warn('[github] GITHUB_TOKEN no está definido: se omite el heatmap.');
    return null;
  }
  try {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: QUERY, variables: { login } }),
    });
    const json = await res.json();
    const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!cal) {
      console.warn('[github] Respuesta inesperada:', JSON.stringify(json).slice(0, 300));
      return null;
    }
    return {
      total: cal.totalContributions,
      weeks: cal.weeks.map((w: any) =>
        w.contributionDays.map((d: any) => ({
          date: d.date,
          count: d.contributionCount,
          level: LEVELS[d.contributionLevel] ?? 0,
        })),
      ),
    };
  } catch (err) {
    console.warn('[github] No se pudo consultar la API:', err);
    return null;
  }
}
