import { BOOKS } from '../src/data/books.js'

export default async function handler(req, res) {
  const { book, chapter } = req.query
  const found = BOOKS.find((b) => b.name === book)
  const n = Number(chapter)
  if (!found || !Number.isInteger(n) || n < 1 || n > found.chapters) {
    return res.status(400).json({ error: 'Choose a valid book and chapter.' })
  }

  const prompt = `Summarize ${book} chapter ${n} of the Bible. Be faithful to the text and neutral between denominations. Do not quote verses. Return JSON: {"overview": "3-4 sentences", "themes": ["3 short themes"], "keyVerse": "reference only"}`

  try {
        const models = [process.env.GEMINI_MODEL, 'gemini-3.6-flash', 'gemini-3.7-flash'].filter(Boolean)
        let r;
        for (const model of models) {
          r = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "x-goog-api-key": process.env.GEMINI_API_KEY,
              },
              body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: {
                  responseMimeType: "application/json",
                  thinkingConfig: { thinkingLevel: "low" },
                },
              }),
            },
          );
          if (r.ok || ![429, 500, 503].includes(r.status)) break;
          console.warn(`${model} returned ${r.status}, trying the next model`);
        }
        if (!r.ok) throw new Error(`Gemini ${r.status}: ${await r.text()}`);
    if (!r.ok) throw new Error(`Gemini ${r.status}: ${await r.text()}`)
    const data = await r.json()
    const summary = JSON.parse(data.candidates[0].content.parts[0].text)
    res.setHeader('Cache-Control', 's-maxage=86400')
    res.status(200).json(summary)
  } catch (err) {
    console.error(err)
    res.status(502).json({ error: 'The summary could not be loaded. Please try again.' })
  }
}