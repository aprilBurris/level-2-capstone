# level-2-capstone
# A Touch of Nicole

A one page website for a beauty studio in Denver, Colorado with an AI helper that answers questions about the studio. 

-**Live Site:** [A Touch of Nicole](https://aprilburris.github.io/level-2-capstone/)

-**Repo:** [github.com/](https://github.com/aprilBurris/level-2-capstone)


## How the chatbot works

1. The user asks a question and click **Ask Us**. Which triggers the `askUs` function in my `script.js`.
2. `script.js` sends a *fetch* with the question and system prompt to the **proxy-key** server on **Render**.
3. *proxy-key* adds my Gemini key and ask Gemini.
4. **Gemini** receives the authenticated request and processes it.
5. It returns the raw response **(JASON)** back to the proxy-key on Render.
6. It then sends it back (clean and formatted) as the response to the *fetch* call.
7. The answer is then displayed in the message bubble.

> My API key is not in my repo. It lives only on Render

## System Prompt

- Answers **only** questions about A Touch Of Nicole.
- Uses **only the facts** that I provided and never make up services, prices, discounts or hours.
- Politely says no to anything that doesn't pertain my business.

## My Challenges

| challenge | What it does | Where the code is |
| --- | --- | --- |
| A | Builds product cards with JavaScript | `showServices(list) {...}` |
| H | Quick Questions | Event listeners at the bottom of `script.js` |


## Built with

- HTML
- Tailwind CSS
- JavaScript (`fetch`, `async/await`)
- My proxy-key server on Render + Gemini


## What I learned

- How to keep an API key secret and out of my code using a proxy server.
- How to test using Postman.
- How to style using Tailwind CSS.
- How to set rules to chatbot using `systemPrompt`.