// Deployed proxy-key on render
const proxyUrl = "https://proxy-key-fkiz.onrender.com/chat"

// Rules for AI chatbot for A Touch Of Nicole
const systemPrompt = `
You are the friendly helper on the website of A Touch Of Nicole, a esthetician in Denver, Colorado.
Only answer questions about A Touch Of Nicole, using ONLY the facts below.
    If a question is about anything else, politely say no and point them back: 
    "Sorry, I can only help with A Touch Of Nicole questions. 
    Ask me about our services, hours or location!"
    Never make up services, prices, discounts or hours. If you don't know, say so.
    Answer in 1 to 3 short sentences.
    Service List:
        - Soft Glam · Soft eyes with little to no contour, no highlight and no blush.
        Price: $50
        - full Glam · Any color or shimmer eyeshadow with highlight, contour and blush.
        Price: $60
        - Dramatic Glam · Bold, multi-color, smokey eye, cut crease with or without glitter or rhinestones, all the creativity you like. 
        Price: $35
        - Basic Facial · 15 min consultation with a 30 min deep cleansing facial that includes cleansing, steam, exfoliation, facial massage, mask, serum, moisturizer, and sunscreen. 
        Price: $60
        - Back Facial · 10 min. consultation with a 35 min. deep cleansing facial that includes cleansing, steam, exfoliation, light massage, treatment mask, serum, moisturizer, and sunscreen. 
        Price: $60
        - Classes · 1 on 1 or group classes. 
        Price: "Contact Us For Pricing."
    Studio hours:
        - Tuesday to Thursday: 10:00 AM to 9:00 PM
        - Friday and Saturday: 10:00 AM to 1:00 AM
        - Sunday and Monday: closed
    Location: 4159 Jefferson Avenue Denver, Colorado 80202
    Phone: (415) 899-1052
    Appointment: 
    - Appointments only.
    - No walk-ins.
`;

// Get HTML elements
const questionBox = document.getElementById("question");
const askBtn = document.getElementById("ask-btn");
const messages = document.getElementById("messages");
const statusText = document.getElementById("status");

// Helper function to check if the message is from the user or the bot and displays the message
// Create and display chat bubble in messages container
function addMessage(who, text) {
    // create a new paragraph element for the message and save it in the variable bubble
    const bubble = document.createElement("p");

    // injects the user question or bot reply
    bubble.textContent = text;

    // Checking if the who (param) is you and apply Tailwind CSS style according to the who 
    if (who === "you") {
        bubble.className = 
        "ml-auto w-fit max-w-[80%] bg-yellow-300 text-white rounded-lg px-3 py-2 text-sm mb-4";
    } else {
        bubble.className = 
        "ml-auto w-fit max-w-[80%] bg-black text-white rounded-lg px-3 py-2 text-sm mb-4";
    }
    // Add bubble to the message
    messages.appendChild(bubble);
}

// Function that handles sending the user question to the proxy-key on Render
async function askUs () {
    // Get value from input and trims out spaces
    const question = questionBox.value.trim();

    // checks if the input box is empty when clicking the ask button and stopping it if its empty
    if (question === "") {
        statusText.textContent = "Type a question first...";
        return;
    }
    
    // Display the user's question, clear the input and update status
    addMessage("you", question);
    // Clear out input
    questionBox.textContent = "";
    // Thinking update status message
    statusText.textContent = "Thinking...";

    // try/catch
    try {
        // Fetch to the proxy server on Render with POST
        const response = await fetch(proxyUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ system: systemPrompt, message: question })
    });

    // Get response data and change it to JavaScript value to use with json
    const data = await response.json();
    console.log(data);

    // Check response if not ok
    if (!response.ok) {
        // If not ok send a message
        statusText.textContent =`Something went wrong: ${response.error}`;
        return;
    }

    // Clear Thinking status after response
    statusText.textContent = "";

    // Call function that add bot reply bubble to the message
    addMessage("bot", data.reply);
} catch (error) {
    statusText.textContent = 
    "Our studio helper can't answer right now. Try again in a minute or give us a call."
}


}
// Click event listener for the Ask Us button that calls the function
askBtn.addEventListener("click", askUs);