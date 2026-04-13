export type PokeApiErrorFields = {
  message: string;
  status: number;
  statusText: string;
  url: string;
  body: string | null;
  cause?: unknown;
};

function parseRetryAfterSeconds(header: string | null): number | undefined {
  if (header == null || header.trim() === "") return undefined;
  const asInt = Number.parseInt(header, 10);
  if (!Number.isNaN(asInt) && String(asInt) === header.trim()) {
    return asInt;
  }
  const until = Date.parse(header);
  if (!Number.isNaN(until)) {
    const seconds = Math.ceil((until - Date.now()) / 1000);
    return seconds > 0 ? seconds : undefined;
  }
  return undefined;
}

async function readResponseBody(response: Response): Promise<string | null> {
  try {
    const text = await response.text();
    return text.length > 2048 ? `${text.slice(0, 2048)}…` : text;
  } catch {
    return null;
  }
}

export class PokeApiError extends Error {
  readonly status: number;
  readonly statusText: string;
  readonly url: string;
  readonly body: string | null;

  protected constructor(options: PokeApiErrorFields) {
    super(options.message, options.cause !== undefined ? { cause: options.cause } : undefined);
    this.name = "PokeApiError";
    this.status = options.status;
    this.statusText = options.statusText;
    this.url = options.url;
    this.body = options.body;
  }

  static async fromResponse(response: Response, operation: string): Promise<PokeApiError> {
    const body = await readResponseBody(response);
    const fields = {
      status: response.status,
      statusText: response.statusText,
      url: response.url,
      body,
    };

    if (response.status === 404) {
      const message = body
        ? `Resource not found (404) for ${operation}: ${body}`
        : `Resource not found (404) for ${operation}`;
      return new PokeApiNotFoundError({ message, ...fields });
    }

    if (response.status === 429) {
      const retryAfterSeconds = parseRetryAfterSeconds(response.headers.get("Retry-After"));
      const retryHint =
        retryAfterSeconds != null ? ` Retry after ${retryAfterSeconds}s (Retry-After header).` : "";
      const message = body
        ? `Rate limited (429) for ${operation}.${retryHint} ${body}`
        : `Rate limited (429) for ${operation}.${retryHint}`.trimEnd();
      return new PokeApiRateLimitError({ message, ...fields, retryAfterSeconds });
    }

    const summary = `${response.status} ${response.statusText}`.trim();
    const message = body
      ? `PokeAPI request failed (${summary}) for ${operation}: ${body}`
      : `PokeAPI request failed (${summary}) for ${operation}`;
    return new PokeApiError({ message, ...fields });
  }
}

export class PokeApiNotFoundError extends PokeApiError {
  constructor(options: PokeApiErrorFields) {
    super(options);
    this.name = "PokeApiNotFoundError";
  }
}

export class PokeApiRateLimitError extends PokeApiError {
  readonly retryAfterSeconds: number | undefined;

  constructor(options: PokeApiErrorFields & { retryAfterSeconds?: number }) {
    super(options);
    this.name = "PokeApiRateLimitError";
    this.retryAfterSeconds = options.retryAfterSeconds;
  }
}
