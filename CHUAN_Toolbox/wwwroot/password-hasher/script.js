// Get DOM elements
const genPasswordInput = document.getElementById("genPassword");
const generateBtn = document.getElementById("generateBtn");
const hashOutput = document.getElementById("hashOutput");

const verifyPasswordInput = document.getElementById("verifyPassword");
const verifyHashInput = document.getElementById("verifyHash");
const verifyBtn = document.getElementById("verifyBtn");
const verifyResult = document.getElementById("verifyResult");

const SALT_ROUNDS = 10;
let isCopying = false;

// 1. Generate hash logic
generateBtn.addEventListener("click", async () => {
    const password = genPasswordInput.value.trim();
    if (!password) {
        alert("Please enter a password first.");
        return;
    }

    generateBtn.textContent = "⏳ Hashing...";
    generateBtn.disabled = true;

    try {
        // Use bcryptjs global object dcodeIO.bcrypt for async hashing
        const salt = await dcodeIO.bcrypt.genSalt(SALT_ROUNDS);
        const hashedPassword = await dcodeIO.bcrypt.hash(password, salt);

        hashOutput.value = hashedPassword;
    } catch (error) {
        console.error("Hashing error:", error);
        alert("Failed to generate hash.");
    } finally {
        generateBtn.textContent = "⚡ Generate Hash";
        generateBtn.disabled = false;
    }
});

// 2. Click to copy hash (and auto-fill verify section)
hashOutput.addEventListener("click", async () => {
    if (!hashOutput.value || isCopying) return;

    const originalText = hashOutput.value;
    isCopying = true;

    try {
        await navigator.clipboard.writeText(originalText);
        // Auto-fill into right verification box for better UX
        verifyHashInput.value = originalText;

        hashOutput.value = "✅ Copied & Auto-filled!";
        setTimeout(() => {
            hashOutput.value = originalText;
            isCopying = false;
        }, 1500);
    } catch (err) {
        console.error("Copy failed:", err);
        isCopying = false;
    }
});

// 3. Verify hash logic
verifyBtn.addEventListener("click", async () => {
    const password = verifyPasswordInput.value.trim();
    const hash = verifyHashInput.value.trim();

    if (!password || !hash) {
        showResult("Please enter both password and hash.", "error");
        return;
    }

    verifyBtn.textContent = "⏳ Verifying...";
    verifyBtn.disabled = true;
    verifyResult.classList.add("hidden");

    try {
        // Use bcryptjs for async comparison
        const isMatch = await dcodeIO.bcrypt.compare(password, hash);

        if (isMatch) {
            showResult("✅ MATCH: Password is correct!", "success");
        } else {
            showResult("❌ MISMATCH: Password does not match the hash.", "error");
        }
    } catch (error) {
        console.error("Verification error:", error);
        showResult("❌ ERROR: Invalid hash format.", "error");
    } finally {
        verifyBtn.textContent = "🔍 Verify Match";
        verifyBtn.disabled = false;
    }
});

// Helper function: display verification result
function showResult(message, type) {
    verifyResult.textContent = message;
    verifyResult.className = `result-box ${type}`;
}