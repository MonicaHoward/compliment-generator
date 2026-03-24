const compliments = [
    "You have excellent taste.",
    "Your brain is ridiculously powerful.",
    "You make complicated things look easy.",
    "You're the kind of person people trust.",
    "Your creativity is impressive.",
    "You bring a calm energy to chaos.",
    "Your curiosity makes you interesting.",
    "You're leveling up every day.",
    "You have strong main character energy.",
    "You make the internet a better place."
    ];
    
    const complimentText = document.querySelector("#compliment");
    const button = document.querySelector("#generateBtn");
    
    const generateCompliment = () => {
    
        const randomIndex = Math.floor(Math.random() * compliments.length);
    
        complimentText.style.opacity = 0;
    
        setTimeout(() => {
    
            complimentText.textContent = compliments[randomIndex];
            complimentText.style.opacity = 1;
    
        },200);
    
    };
    
    button.addEventListener("click", generateCompliment);