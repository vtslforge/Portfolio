
import type { VercelRequest, VercelResponse } from "@vercel/node";

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const apiKey = process.env.POSTHOG_PERSONAL_API_KEY;
  const projectId = process.env.POSTHOG_PROJECT_ID;
  const apiHost = process.env.POSTHOG_API_HOST;

  if (!apiKey || !projectId || !apiHost) {
    return res.status(500).json({
      message: "Missing environment variables",
      host: Boolean(apiHost),
      projectId: Boolean(projectId),
      apiKey: Boolean(apiKey),
    });
  }

  try {
    const response = await fetch(
      `${apiHost}/api/projects/${projectId}/query/`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: {
            kind: "HogQLQuery",
            query: `
              SELECT count(DISTINCT person_id)
              FROM events
              WHERE event = '$pageview'
              AND timestamp >= now() - INTERVAL 30 DAY
            `,
          },
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error("PostHog error:", result);

      return res.status(response.status).json({
        message: "PostHog request failed",
        status: response.status,
        error: result,
      });
    }

    return res.status(200).json({
      visitors: Number(result.results[0][0]),
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Server error",
    });
  }
}
