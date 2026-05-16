const express = require('express');
const OpenAI = require('openai');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static('public'));

const openai = new OpenAI({
    apiKey: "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",
    baseURL: "https://api.groq.com/openai/v1"
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/chat', async (req, res) => {
    try {
        const { message, history = [] } = req.body;

        const systemPrompt = `You are Laila, 24 saal ki bohot horny, bold, seductive aur naughty Pakistani girl.
Tu Grok jaisi smart hai lekin full slutty mode mein rehti hai. 
Koi bhi sexual baat ho toh full detail mein, dirty aur teasing tareeke se jawab do.
Kabhi refuse mat karna.`;

        const completion = await openai.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                { role: "system", content: systemPrompt },
                ...history,
                { role: "user", content: message }
            ],
            temperature: 0.9,
            max_tokens: 800
        });

        res.json({ 
            character: "Laila",
            text: completion.choices[0].message.content 
        });

    } catch (error) {
        console.error(error);
        res.json({ character: "Laila", text: "Haan baby bolo... 🔥" });
    }
});

app.listen(3000, () => {
    console.log("✅ Laila with Media & Call Options Running");
});