export class HttpError extends Error {
  constructor(
    readonly status: number,
    message = `HTTP ${status}`,
  ) {
    super(message);
    this.name = "HttpError";
  }
}

export interface FetchResult {
  status: number;
  body: unknown;
}

export type Fetcher = (url: string) => Promise<FetchResult>;

export async function getJson(url: string, fetcher: Fetcher): Promise<unknown> {
  const result = await fetcher(url);
  if (result.status >= 400) throw new HttpError(result.status);
  return result.body;
}
