export default async function handler(req, res) {
  const code = req.query.code;

  const response = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code,
    }),
  });

  const data = await response.json();

  if (!data.access_token) {
    return res.status(500).send("OAuth failed");
  }

  const token = data.access_token;

  res.redirect(
    `https://maxmatrix.vercel.app/admin/#access_token=${token}&token_type=bearer`
  );
}