import { LocalStorage, OAuth } from "@raycast/api";

const api = "https://api.agentrouter.to";
const registrationKey = "agentrouter-client-v1";
const client = new OAuth.PKCEClient({
  redirectMethod: OAuth.RedirectMethod.App,
  providerId: "agentrouter-opportunity-radar",
  providerName: "AgentRouter",
  description: "Connect a read-only account. Feeds stay on this Mac.",
  revocationEndpoint: api + "/oauth/revoke",
});

async function register() {
  const saved = await LocalStorage.getItem<string>(registrationKey);
  if (saved) return saved;
  // Ask Raycast for its exact redirect URI before registering this public client.
  const { redirectURI } = await client.authorizationRequest({
    clientId: "opportunity-radar",
    endpoint: api + "/oauth/authorize",
    scope: "read",
  });
  const response = await fetch(api + "/oauth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      client_name: "Opportunity Radar for Raycast",
      client_uri: "https://github.com/pageonelab/agentrouter-raycast",
      redirect_uris: [redirectURI],
      token_endpoint_auth_method: "none",
    }),
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw new Error("Could not register this installation.");
  const data = (await response.json()) as { client_id?: string };
  if (!data.client_id) throw new Error("Missing OAuth client ID.");
  await LocalStorage.setItem(registrationKey, data.client_id);
  return data.client_id;
}

async function exchange(params: Record<string, string>) {
  const response = await fetch(api + "/oauth/token", {
    method: "POST",
    body: new URLSearchParams(params),
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw new Error("Could not authorize AgentRouter.");
  const tokens = (await response.json()) as OAuth.TokenResponse;
  if (!tokens.access_token || tokens.scope !== "read")
    throw new Error("Expected read-only access.");
  await client.setTokens(tokens);
  return tokens.access_token;
}

export async function connect() {
  const id = await register();
  const session = await client.getTokens();
  let token = session?.accessToken;
  if (!session || session.isExpired()) {
    if (session?.refreshToken) {
      try {
        token = await exchange({
          client_id: id,
          grant_type: "refresh_token",
          refresh_token: session.refreshToken,
        });
      } catch {
        token = undefined;
      }
    } else token = undefined;
    if (!token) {
      const request = await client.authorizationRequest({
        clientId: id,
        endpoint: api + "/oauth/authorize",
        scope: "read",
      });
      const { authorizationCode } = await client.authorize(request);
      token = await exchange({
        client_id: id,
        grant_type: "authorization_code",
        code: authorizationCode,
        code_verifier: request.codeVerifier,
        redirect_uri: request.redirectURI,
      });
    }
  }
  const me = await fetch(api + "/v1/me", {
    headers: { Authorization: "Bearer " + token },
    signal: AbortSignal.timeout(12000),
  });
  if (me.status === 401) await client.removeTokens();
  if (!me.ok) throw new Error("Could not verify your account. Try again.");
  return ((await me.json()) as { account: { name?: string } }).account.name;
}
