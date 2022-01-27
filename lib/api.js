const API_URL = 'https://graphql.datocms.com';
const API_TOKEN = process.env.DATOCMS_API_TOKEN;

async function fetchAPI(query, { variables, preview } = {}) {
  const res = await fetch(API_URL + (preview ? '/preview' : ''), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_TOKEN}`
    },
    body: JSON.stringify({
      query,
      variables
    })
  });

  const json = await res.json();
  if (json.errors) {
    console.error(json.errors);
    throw new Error('Failed to fetch API');
  }
  return json.data;
}

export async function getAllMangasForHome(preview) {
  const data = await fetchAPI(
    `
    {
      allMangas {
        id
        title
        path
        cover {
          url
        }
      }
    }
  `,
    { preview }
  );
  return data?.allMangas;
}

export async function getMangaByPath(path, preview) {
  const data = await fetchAPI(
    `
    {
      allMangas(filter: {path: {eq: ${path} }}) {
        id,
        title,
        path,
        cover {
          url
        },
        authors,
        state,
        stateText,
        rating,
        resume,
        chapters
      }
    }
  `,
    { preview }
  );
  return data?.allMangas[0];
}

export async function getChaptersByPath(path, preview = false) {
  const data = await fetchAPI(
    `
    {
      allMangas(filter: {path: {eq: ${path} }}) {
        id
        path
        chapters
      }
    }
  `,
    { preview }
  );
  return data?.allMangas[0];
}

export async function searchMangasByPattern(pattern, preview) {
  const data = await fetchAPI(
    `
    {
      allMangas(filter: {title: {matches: {pattern: ${pattern}}}}) {
        id
        title
        path
        cover {
          url
        }
      }
    }
  `,
    { preview }
  );
  return data?.allMangas;
}
