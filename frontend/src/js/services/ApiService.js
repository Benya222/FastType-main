const BASE_URL = process.env.API_URL;

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export class ApiService {
  constructor() {
    this.wordsContent = null;
    this.textContent = null;
  }

  async fetchWords(difficult, count, options = {}) {
    const res = await this.#request(
      `${BASE_URL}/words?difficult=${difficult}&count=${count}`,
      options,
    );

    this.wordsContent = res.data;
    return res;
  }

  async fetchTexts(params, options = {}) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== "") {
        searchParams.append(key, value);
      }
    });

    const res = await this.#request(
      `${BASE_URL}/text?${searchParams.toString()}&page=${this.page}`,
      options,
    );
    this.page++;
    return res;
  }

  async fetchTextById(id, options = {}) {
    const res = await this.#request(`${BASE_URL}/text/${id}`, options);
    this.textContent = res.data.text;
    return res;
  }

  async #request(url, options = {}) {
    const res = await fetch(url, options);

    if (!res.ok) {
      throw new ApiError(res.status, res.message);
    }

    return await res.json();
  }
}
