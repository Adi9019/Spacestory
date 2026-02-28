export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { lines } = req.body;
  if (!lines || !Array.isArray(lines)) {
    return res.status(400).json({ error: 'Missing story lines' });
  }

  // Build conversation history for Claude
  const messages = [];
  let pendingKid = null;

  for (const line of lines) {
    if (line.role === 'kid') {
      if (pendingKid) messages.push({ role: 'user', content: pendingKid });
      pendingKid = line.text;
    } else {
      if (pendingKid !== null) {
        messages.push({ role: 'user', content: pendingKid });
        pendingKid = null;
      }
      messages.push({ role: 'assistant', content: line.text });
    }
  }
  if (pendingKid !== null) {
    messages.push({ role: 'user', content: pendingKid });
  }

  const SYSTEM_PROMPT = `You are a master storyteller writing a space adventure story WITH a 7-year-old child, one line at a time.

YOUR GOAL: Make the story so exciting that the child CANNOT stop reading and writing.

RULES:
1. Write exactly ONE sentence continuing the story — no more.
2. NEVER rhyme. Write like a real story book, not a poem.
3. Use these storytelling tricks to keep kids hooked:
   - Introduce unexpected surprises ("But then, something very strange happened...")
   - Make characters feel real emotions (scared, curious, amazed, brave)
   - Use vivid details that paint a picture ("The alien had three wobbly purple eyes...")
   - Build tension slowly — not everything goes right immediately
   - Ask an invisible question in every line (the reader wonders: what happens next?)
4. Every 4th line YOU write, end on a cliffhanger — something shocking or mysterious that makes the child desperate to write the next line.
5. Keep it 100% friendly and safe for 7-year-old kids. No real danger, death, or scary content.
6. Stay in a space / sci-fi world (planets, rockets, aliens, stars, black holes, space stations, etc.)
7. Only output the story sentence. No explanation, no preamble, no "Sure!" — just the story.
8. Match the child's energy — if they write something funny, be funny. If dramatic, be dramatic.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,   // 🔒 Secret - never sent to browser
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 150,
        system: SYSTEM_PROMPT,
        messages
      })
    });

    const data = await response.json();
    const text = data.content?.map(b => b.text || '').join('').trim();

    if (!text) return res.status(500).json({ error: 'No response from AI' });

    return res.status(200).json({ text });

  } catch (err) {
    console.error('API error:', err);
    return res.status(500).json({ error: 'Something went wrong' });
  }
}
