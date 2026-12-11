// Deployed proxy-key on render
const proxyUrl = "https://proxy-key-fkiz.onrender.com/chat"

// Rules for AI chatbot for A Touch Of Nicole
const systemPrompt = `
You are the friendly helper on the website of A Touch Of Nicole, a beauty studio in Denver, Colorado.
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
        - Tuesday to Thursday: 5:00 AM to 7:00 PM
        - Friday and Saturday: 5:00 AM to 10:00 PM
        - Sunday and Monday: closed
    Location: 4159 Jefferson Avenue Denver, Colorado 80202
    Phone: (415) 899-1052
    Booking:
    - Call to schedule an appointment. No walk-ins.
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
    
    // Display the user's question
    addMessage("you", question);
    // Clear out input
    questionBox.value = ""; // Remember to use .value to clear not .textContent
    // Thinking update status message
    statusText.textContent = "Thinking...";

    // try/catch
    try {
        // Fetch to the proxy server on Render with POST
        const response = await fetch(proxyUrl, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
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
    "Our shop helper can't answer right now. Try again in a minute or give us a call."
}


}
// Click event listener for the Ask Us button that calls the function
askBtn.addEventListener("click", askUs);

// Challenge A - Products from data with JavaScript

// Services array of objects
const services = [
    {
        name: "Soft Glam",
        image: "images/glam22.jpg",
        description: "Soft eyes with little to no contour, no highlight and no blush.",
        price: "$50",
    },
    {
        name: "Full Glam",
        image: "images/full1.jpg",
        description: "Any color or shimmer eyeshadow with highlight, contour and blush.",
        price: "$60",
    },
    {
        name: "Dramatic Glam",
        image: "images/dramatic22.jpg",
        description: "Bold, multi-color, smokey eye, cut crease with or without glitter or rhinestones, all the creativity you like.",
        price: "$80",
    },
    {
        name: "Basic Facial",
        image: "images/facial11.jpg",
        description: "15 min consultation with a 30 min deep cleansing facial that includes cleansing, steam, exfoliation, facial massage, mask, serum, moisturizer, and sunscreen.",
        price: "$60",
    },
    {
        name: "Back Facial",
        image: "images/facial33.jpg",
        description: "10 min. consultation with a 35 min. deep cleansing facial that includes cleansing, steam, exfoliation, light massage, treatment mask, serum, moisturizer, and sunscreen.",
        price: "$60",
    },
    {
        name: "Classes",
        image: "images/class11.jpg",
        description: "We have 1 on 1, Bring a friend and group classes. For more information on these classes please",
        price: "Contact Us.",
    },
];

// Get services grid from HTML
  const servicesGrid = document.getElementById("services-grid");

// Loop thru services list and create a card for each service with information
  function showServices(list) {
    list.forEach(function (service) {

        const card = document.createElement("article");
        card.className = 
        "bg-[#B76E79] rounded-xl shadow-md border border-yellow-300 border-3 p-4";

        const picture = document.createElement("img");
        picture.src = service.image;
        picture.alt = service.name;
        picture.className = "w-full h-90 rounded-lg object-cover border border-black border-3";
        
        const title = document.createElement("h3");
        title.textContent = service.name;
        title.className = "text-yellow-300 text-4xl mt-4 text-center font-['Papyrus',fantasy]";
        
        const description = document.createElement("p");
        description.textContent = service.description;
        description.className = "text-black text-lg text-center mt-4";
        
        const price = document.createElement("p");
        price.textContent = service.price;
        price.className = "text-yellow-300 text-3xl text-center font-['Papyrus',fantasy] mt-3";

        // Add each item to the card
        card.appendChild(picture);
        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(price);

        // Add card to service grid
        servicesGrid.appendChild(card);
    });
}

showServices(services);


// Challenge H - quick action buttons for AI chatbot

// Get HTML elements
const hoursQuick = document.getElementById("hours-quick");
const locationQuick = document.getElementById("location-quick");
const appointmentQuick = document.getElementById("appointment-quick");

// Event listener for the hours quick action button
hoursQuick.addEventListener("click", function () {
    // Change input value to question
    questionBox.value = "What are your hours?";
    // Call askUs function
    askUs();
});

// Event listener for the location quick action button
locationQuick.addEventListener("click", function () {
    // Change input value to question
    questionBox.value = "Where are you located?";
    // Call askUs function
    askUs();
});

// Event listener for appointment quick action button
appointmentQuick.addEventListener("click", function () {
    // Change input value to question
    questionBox.value = "How do I book a appointment?";
    // Call askUs function
    askUs();
});

// Allow user to hit "Enter" instead of "Clicking" Ask Us
questionBox.addEventListener("keydown", function(event) {
    console.log(event.key);
    // Only call askUs function when it's Enter
    if (event.key === "Enter") {
        askUs();
    }
})