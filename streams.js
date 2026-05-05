exports.handler = async function (event, context) {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Content-Type": "application/json",
  };

  try {
    const res = await fetch(
      "https://kworb.net/spotify/artist/4Uc8Dsxct0oMqx0P6i60ea_songs.html",
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (compatible; ConanGrayStreamTracker/1.0)",
        },
      }
    );

    if (!res.ok) {
      return {
        statusCode: 502,
        headers,
        body: JSON.stringify({ error: "Falha ao buscar dados do kworb.net" }),
      };
    }

    const html = await res.text();

    // Parse table rows
    const songs = [];
    const rowRegex =
      /\*?\s*\[([^\]]+)\]\(https:\/\/open\.spotify\.com\/track\/[^)]+\)\s*\|\s*([\d,]+)\s*\|\s*([\d,]+)/g;

    let match;
    while ((match = rowRegex.exec(html)) !== null) {
      const title = match[1].trim();
      const streams = parseInt(match[2].replace(/,/g, ""), 10);
      const daily = parseInt(match[3].replace(/,/g, ""), 10);

      // Skip live/remix versions from auto-update to keep it clean
      if (title.includes("[Live]")) continue;

      songs.push({ title, streams, daily });
    }

    if (songs.length === 0) {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ error: "Nenhuma música encontrada no parse" }),
      };
    }

    const today = new Date().toISOString().split("T")[0];

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ date: today, songs }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: err.message }),
    };
  }
};
