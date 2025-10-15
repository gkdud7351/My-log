const BASE = '/api';

async function http(method, url, body, headers = {}) {
  const init = { method, headers: { 'Content-Type': 'application/json', ...headers } };
  if (body !== undefined) init.body = JSON.stringify(body);
  const res = await fetch(url, init);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

function makeEntity(path) {
  return {
    async list(order = '-date') {
      const qs = new URLSearchParams({ order });
      return http('GET', `${BASE}/${path}?${qs.toString()}`);
    },
    async create(data) {
      return http('POST', `${BASE}/${path}`, data);
    },
    async update(id, data) {
      return http('PUT', `${BASE}/${path}/${id}`, data);
    },
    async delete(id) {
      return http('DELETE', `${BASE}/${path}/${id}`);
    },
  };
}

async function fileToDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export const entity = {
  entities: {
    Transaction: makeEntity('transactions'),
    DiaryEntry: makeEntity('diary-entries'),
    Project: makeEntity('projects'),
    StudyNote: makeEntity('study-notes'),
  },
  integrations: {
    Core: {
      // Dev-only placeholder uploader: returns a data URL so UI can render an uploaded image immediately.
      async UploadFile({ file }) {
        const url = await fileToDataURL(file);
        return { url };
      },
    },
  },
};
