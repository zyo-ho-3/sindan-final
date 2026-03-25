const questions = [
    { text: "他の人に囲まれていると、活力が湧いてくる。", axis: "EI", direction: 1 },
    { text: "抽象的な哲学や概念について考えるのが好きだ。", axis: "SN", direction: 1 },
    { text: "決断を下すときは、論理よりも感情を優先する。", axis: "TF", direction: -1 },
    { text: "スケジュールをきっちり立てて行動する方が落ち着く。", axis: "JP", direction: 1 },
    { text: "会話の輪の中心になることが多い。", axis: "EI", direction: 1 },
    { text: "細かい事実や詳細よりも、全体のイメージを重視する。", axis: "SN", direction: 1 },
    { text: "他人の感情に共感しやすい。", axis: "TF", direction: -1 },
    { text: "直前になって予定を変更するのは苦手だ。", axis: "JP", direction: 1 },
    { text: "週末は外に出かけるよりも、家で静かに過ごしたい。", axis: "EI", direction: -1 },
    { text: "現実的で実用的な解決策を好む。", axis: "SN", direction: -1 },
    { text: "議論では、相手の気持ちを傷つけてでも真実を追求すべきだ。", axis: "TF", direction: 1 },
    { text: "選択肢を開いたままにしておき、状況に合わせて柔軟に対応したい。", axis: "JP", direction: -1 }
];
const typesData = {
    "INTJ": { name: "建築家", desc: "想像力が豊かで、戦略的な思考の持ち主。常に計画を持って行動します。" },
    "INTP": { name: "論理学者", desc: "貪欲な知識欲を持つ、革新的な発明家。論理を重視します。" },
    "ENTJ": { name: "指揮官", desc: "大胆で想像力豊か、かつ強い意志を持つリーダー。道を切り拓きます。" },
    "ENTP": { name: "討論者", desc: "賢く好奇心旺盛な思考家。知的な挑戦を心から楽しみます。" },
    "INFJ": { name: "提唱者", desc: "物静かで神秘的だが、人々を非常に勇気づける飽くなき理想主義者。" },
    "INFP": { name: "仲介者", desc: "詩人肌で親切な利他主義者。良い物事のためなら、いつでも懸命に手を差し伸べます。" },
    "ENFJ": { name: "主人公", desc: "カリスマ性があり、人々を励ますリーダー。聞く人を魅了します。" },
    "ENFP": { name: "運動家", desc: "情熱的で独創的、かつ社交的な自由人。常に笑いほほ笑みの種を見つけられます。" },
    "ISTJ": { name: "管理者", desc: "実用的で事実に基づいた思考の持ち主。その信頼性は紛れもなく本物です。" },
    "ISFJ": { name: "擁護者", desc: "非常に献身的で心の温かい擁護者。いつでも大切な人を守る準備ができています。" },
    "ESTJ": { name: "幹部", desc: "優秀な管理者で、物事や人々を管理する能力にかけては右に出る者はいません。" },
    "ESFJ": { name: "領事", desc: "非常に思いやりがあり社交的で、人気がある人。常に人々に手を差し伸べます。" },
    "ISTP": { name: "巨匠", desc: "大胆で実践的な思考を持つ実験者。あらゆる道具を使いこなします。" },
    "ISFP": { name: "冒険家", desc: "柔軟性と魅力がある芸術家。常に新しいことを探索して経験しようとします。" },
    "ESTP": { name: "起業家", desc: "賢くてエネルギッシュで、非常に鋭い知覚の持ち主。危険と隣り合わせの人生を心から楽しみます。" },
    "ESFP": { name: "エンターテイナー", desc: "自発性があり、エネルギッシュで熱心な人。近くにいると退屈しません。" }
};
let currentQuestionIndex = 0;
let answers = {};
// Scoring: EI (E>0, I<0), SN (N>0, S<0), TF (T>0, F<0), JP (J>0, P<0)
let scores = { EI: 0, SN: 0, TF: 0, JP: 0 };
document.addEventListener("DOMContentLoaded", () => {
    const landingPage = document.getElementById("landing-page");
    const questionPage = document.getElementById("question-page");
    const resultPage = document.getElementById("result-page");
    const header = document.getElementById("header");
    const progressBar = document.getElementById("progress-bar");
    const progressText = document.getElementById("progress-text");
    const questionText = document.getElementById("question-text");
    const prevBtn = document.getElementById("prev-btn");
    
    // Start Button
    document.getElementById("start-btn").addEventListener("click", () => {
        landingPage.classList.remove("active");
        landingPage.classList.add("hidden");
        header.classList.remove("hidden");
        questionPage.classList.remove("hidden");
        questionPage.classList.add("active", "fade-in");
        showQuestion(0);
    });
    // Previous Button
    prevBtn.addEventListener("click", () => {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            showQuestion(currentQuestionIndex, 'left');
        }
    });
    // Handle Radio Changes
    const radios = document.querySelectorAll(".option-radio");
    radios.forEach(radio => {
        radio.addEventListener("change", (e) => {
            const val = parseInt(e.target.value);
            // Save answer
            answers[currentQuestionIndex] = val;
            
            // Advance to next question after short delay
            setTimeout(() => {
                if (currentQuestionIndex < questions.length - 1) {
                    currentQuestionIndex++;
                    showQuestion(currentQuestionIndex, 'right');
                } else {
                    calculateResult();
                    showResult();
                }
            }, 500);
        });
    });
    // Restart
    document.getElementById("restart-btn").addEventListener("click", () => {
        currentQuestionIndex = 0;
        answers = {};
        scores = { EI: 0, SN: 0, TF: 0, JP: 0 };
        
        resultPage.classList.remove("active");
        resultPage.classList.add("hidden");
        landingPage.classList.remove("hidden");
        landingPage.classList.add("active");
        header.classList.add("hidden");
    });
    function showQuestion(index, direction = 'right') {
        const q = questions[index];
        
        // Update text with simple animation
        questionText.style.opacity = 0;
        setTimeout(() => {
            questionText.textContent = q.text;
            questionText.style.opacity = 1;
        }, 150);
        // Update progress
        const p = Math.round(((index) / questions.length) * 100);
        progressBar.style.width = p + "%";
        progressText.textContent = p + "%";
        // Reset radios or check previously answered
        radios.forEach(r => r.checked = false);
        if (answers[index] !== undefined) {
            const rad = Array.from(radios).find(r => parseInt(r.value) === answers[index]);
            if (rad) rad.checked = true;
        }
        // Toggle prev button
        if (index === 0) {
            prevBtn.classList.add("hidden");
        } else {
            prevBtn.classList.remove("hidden");
        }
    }
    function calculateResult() {
        scores = { EI: 0, SN: 0, TF: 0, JP: 0 };
        
        for (let i = 0; i < questions.length; i++) {
            const q = questions[i];
            const val = answers[i] || 0;
            scores[q.axis] += val * q.direction;
        }
    }
    function showResult() {
        questionPage.classList.remove("active");
        questionPage.classList.add("hidden");
        header.classList.add("hidden");
        
        resultPage.classList.remove("hidden");
        resultPage.classList.add("active", "fade-in");
        // Determine letters (default to E, N, T, J if 0 for simplicity)
        const E_I = scores.EI >= 0 ? "E" : "I";
        const S_N = scores.SN >= 0 ? "N" : "S"; // Note: SN > 0 means N
        const T_F = scores.TF >= 0 ? "T" : "F";
        const J_P = scores.JP >= 0 ? "J" : "P";
        
        const typeStr = E_I + S_N + T_F + J_P;
        const typeInfo = typesData[typeStr] || { name: "不明", desc: "ミステリアスな性格です。" };
        document.getElementById("result-type").textContent = typeStr;
        document.getElementById("result-name").textContent = typeInfo.name;
        document.getElementById("result-description").textContent = typeInfo.desc;
        // Animate Bars. Max possible score per axis is 3 * (number of questions per axis=3) = 9
        // Normalize to %. Say range is -9 to +9.
        // We have 3 questions per axis. Max is +9, min is -9.
        // E side is positive, I side is negative. So percentage of E = (score + 9) / 18 * 100
        const maxScore = 9;
        
        const eiPct = ((scores.EI + maxScore) / (maxScore * 2)) * 100;
        const snPct = ((scores.SN + maxScore) / (maxScore * 2)) * 100;
        const tfPct = ((scores.TF + maxScore) / (maxScore * 2)) * 100;
        const jpPct = ((scores.JP + maxScore) / (maxScore * 2)) * 100;
        setTimeout(() => {
            // E is left (0%), I is right (100%) but our CSS fills from left.
            // Wait, if E is left, high E score should mean bar is small? 
            // In CSS, `width` goes from 0 to 100% from left to right.
            // Left label is E, Right label is I.
            // If E is 100%, bar width should be tiny so it stays near E? Or fill indicates dominance?
            // Usually, a 50% line in middle. Let's just fill based on the right-side trait dominance.
            // So if I is dominant (negative score), % should be higher.
            const eiFill = ((maxScore - scores.EI) / (maxScore * 2)) * 100;
            const snFill = ((maxScore - scores.SN) / (maxScore * 2)) * 100; // S is negative, N is positive. Left=N, Right=S. Fill for S.
            const tfFill = ((maxScore - scores.TF) / (maxScore * 2)) * 100; // Left T(pos), Right F(neg). Fill for F.
            const jpFill = ((maxScore - scores.JP) / (maxScore * 2)) * 100; // Left J(pos), Right P(neg). Fill for P.
            
            document.getElementById("bar-ei").style.width = Math.max(10, Math.min(90, eiFill)) + "%";
            document.getElementById("bar-sn").style.width = Math.max(10, Math.min(90, snFill)) + "%";
            document.getElementById("bar-tf").style.width = Math.max(10, Math.min(90, tfFill)) + "%";
            document.getElementById("bar-jp").style.width = Math.max(10, Math.min(90, jpFill)) + "%";
        }, 100);
    }
});
