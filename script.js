const questions = [
    // FIRE
    { q: "Do you have an intense, fast speed in your work and speech?", m: "Fire" },
    { q: "Do you believe you can achieve anything you set your mind to?", m: "Fire" },
    { q: "Do you prefer to be the leader in every group situation?", m: "Fire" },
    { q: "Do you often ignore advice and do exactly what you want?", m: "Fire" },
    { q: "Are you naturally competitive and always want to win?", m: "Fire" },
    // AIR
    { q: "Are you a social person who finds happiness easily?", m: "Air" },
    { q: "Do you struggle to stay consistent with one project for long?", m: "Air" },
    { q: "Do you hate 9-to-5 office routines?", m: "Air" },
    { q: "Do you get bored with hobbies within a few months?", m: "Air" },
    { q: "Do you consider yourself a 'light-hearted' (Lateef) person?", m: "Air" },
    // WATER
    { q: "Do you find it very difficult to say 'NO' to people?", m: "Water" },
    { q: "Do you adapt your personality to match those around you?", m: "Water" },
    { q: "Are you a peaceful person who rarely starts conflicts?", m: "Water" },
    { q: "Do people say you are a very good listener?", m: "Water" },
    { q: "Do you often prioritize others' needs over your own?", m: "Water" },
    // EARTH
    { q: "Are you a serious, stable, and deeply thoughtful person?", m: "Earth" },
    { q: "Do you tend to over-think or over-complicate things?", m: "Earth" },
    { q: "Do you take a long time to make decisions because you are analyzing?", m: "Earth" },
    { q: "Do you prefer philosophy or art over fast-paced action?", m: "Earth" },
    { q: "Are you extremely persistent once you start a task?", m: "Earth" }
];

let currentIdx = 0;
let scores = { Fire: 0, Air: 0, Water: 0, Earth: 0 };
let finalMijaz = "";

function showQuestion() {
    document.getElementById("question-text").innerText = questions[currentIdx].q;
    document.getElementById("progress").style.width = (currentIdx / questions.length) * 100 + "%";
}

function handleAnswer(isYes) {
    if (isYes) scores[questions[currentIdx].m]++;
    currentIdx++;
    if (currentIdx < questions.length) showQuestion();
    else showResults();
}

function showResults() {
    document.getElementById("quiz-container").classList.add("hidden");
    document.getElementById("result-card").classList.remove("hidden");

    finalMijaz = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);

    const data = {
        Fire: { title: "Safravi (Fire)", symbol: "🔥", chance: "35%", names: "Imran Khan, Elon Musk", advice: "Seek balance (Itaadal) or your fire will burn you out." },
        Air: { title: "Damvi (Air)", symbol: "🌬️", chance: "20%", names: "Barack Obama, Zeeshan Usmani", advice: "Focus on consistency. Execution is your missing piece." },
        Earth: { title: "Saudavi (Earth)", symbol: "🌍", chance: "12%", names: "Allama Iqbal, Bill Gates", advice: "Stop overthinking. Use your persistence to build wealth." },
        Water: { title: "Balgami (Water)", symbol: "💧", chance: "6%", names: "Edhi, Mother Teresa", advice: "Learn to say 'No'. Your kindness needs boundaries." }
    };

    const res = data[finalMijaz];
    document.getElementById("mijaz-symbol").innerText = res.symbol;
    document.getElementById("user-type-title").innerText = res.title;
    document.getElementById("type-description").innerHTML = `
        <p><strong>Billionaire Probability:</strong> ${res.chance}</p>
        <p><strong>Like-minded People:</strong> ${res.names}</p>
        <p><em>${res.advice}</em></p>
    `;
}

function checkChemistry() {
    const friend = document.getElementById("friend-mijaz").value;
    const chemistryMap = {
        "Fire-Water": "⚠️ 40% - Friction. Fire vs Water conflict.",
        "Water-Earth": "🌱 95% - Best! Highly productive pairing.",
        "Fire-Earth": "✅ 85% - Solid foundation and drive.",
        "Air-Air": "🌬️ 80% - Great ideas, low stability."
    };
    let key = `${finalMijaz}-${friend}`;
    let altKey = `${friend}-${finalMijaz}`;
    let res = chemistryMap[key] || chemistryMap[altKey] || "⚖️ 60% - Moderate compatibility.";
    document.getElementById("chemistry-result").classList.remove("hidden");
    document.getElementById("chemistry-result").innerText = res;
}

function downloadPDF() {
    const element = document.getElementById('certificate-content');
    html2pdf().from(element).save('Mijaz_Report.pdf');
}

function shareOnWhatsApp() {
    const msg = `🧭 I just found my Mijaz is *${document.getElementById("user-type-title").innerText}*! Check yours: ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
}

showQuestion();