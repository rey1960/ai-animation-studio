
export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    if (request.method === "GET") {
      return Response.json({
        status: "AI Animation Studio aktif"
      }, { headers: cors });
    }

    if (request.method === "POST") {
      try {
        const data = await request.json();

        const result = await env.AI.run(
          "@cf/black-forest-labs/flux-1-schnell",
          {
            prompt: data.prompt,
            steps: 4
          }
        );

        return Response.json({
          image: result.image
        }, { headers: cors });

      } catch (error) {
        return Response.json({
          error: error.message
        }, {
          status: 500,
          headers: cors
        });
      }
    }

    return new Response("Not found", {
      status: 404,
      headers: cors
    });
  }
};
