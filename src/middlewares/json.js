export async function json(req, res) {
  const buffers = [];

  for await (const chunk of req) {
    buffers.push(chunk);
  }

  const bodyString = Buffer.concat(buffers).toString();

  if (bodyString.length > 0) {
    try {
      req.body = JSON.parse(bodyString);
    } catch {
      req.body = null;
    }
  } else {
    req.body = null;
  }

  res.setHeader("Content-Type", "application/json");
}
