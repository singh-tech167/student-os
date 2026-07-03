const API_KEY = "PASTE_YOUR_KEY_HERE";

async function getAIResponse(name, interest, goal) {
    let prompt = `
You are an expert career mentor for students.

Student Info:
Name: ${name}
Interest: ${interest}
Goal: ${goal}

Give:
1. Best career path
2. Skills to learn
3. First 3 steps
4. Motivation message
Keep it simple and student friendly.
`;

    const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        }
    );

    const data = await response.json();

    return data.candidates[0].content.parts[0].text;
}
