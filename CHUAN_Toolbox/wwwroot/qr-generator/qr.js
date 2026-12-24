const themeToggleBtn = document.getElementById("themeToggle");

const tabText = document.getElementById("tabText");
const tabWifi = document.getElementById("tabWifi");
const textGroup = document.getElementById("textGroup");
const wifiGroup = document.getElementById("wifiGroup");

const contentInput = document.getElementById("content");
const wifiSsidInput = document.getElementById("wifiSsid");
const wifiPasswordInput = document.getElementById("wifiPassword");
const wifiEncryptionSelect = document.getElementById("wifiEncryption");
const logoInput = document.getElementById("logoInput");

const errorCorrectionSelect = document.getElementById("errorCorrection");
const widthInput = document.getElementById("width");
const heightInput = document.getElementById("height");
const fgColorInput = document.getElementById("fgColor");
const bgColorInput = document.getElementById("bgColor");
const qrcodeContainer = document.getElementById("qrcode");
const downloadBtn = document.getElementById("downloadBtn");
const copyBtn = document.getElementById("copyBtn");
const messageBox = document.getElementById("message");
const qrForm = document.getElementById("qrForm");

const ALLOWED_LOGO_TYPES = ["image/png", "image/jpeg", "image/webp"];
const MAX_LOGO_BYTES = 2 * 1024 * 1024;
const MAX_PAYLOAD_BYTES = 2900;
const MIN_SIZE = 100;
const MAX_SIZE = 2000;

let currentMode = "text";
let debounceTimer = null;
let logoTimerId = null;
let uploadedLogo = null;

function applyTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);
    themeToggleBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
}

function escapeWifiString(str) {
    if (!str) return "";
    return str.replace(/([\\;:,"])/g, "\\$1");
}

function getPayload() {
    if (currentMode === "text") {
        return contentInput.value.trim();
    } else {
        const ssid = wifiSsidInput.value.trim();
        const password = wifiPasswordInput.value.trim();
        const encryption = wifiEncryptionSelect.value;

        if (!ssid) {
            return "";
        }

        const escapedSsid = escapeWifiString(ssid);
        const escapedPassword = escapeWifiString(password);

        if (encryption === "nopass") {
            return `WIFI:S:${escapedSsid};T:nopass;;`;
        }
        return `WIFI:S:${escapedSsid};T:${encryption};P:${escapedPassword};;`;
    }
}

function generateQRCode() {
    // Cancel any pending logo overlay from a previous render to avoid stale overlays.
    if (logoTimerId) {
        clearTimeout(logoTimerId);
        logoTimerId = null;
    }

    const payload = getPayload();
    let errorCorrection = errorCorrectionSelect.value;
    const width = parseInt(widthInput.value, 10);
    const height = parseInt(heightInput.value, 10);
    const fgColor = fgColorInput.value || "#000000";
    const bgColor = bgColorInput.value || "#ffffff";

    if (uploadedLogo) {
        errorCorrection = "H";
        errorCorrectionSelect.value = "H";
    }

    if (!payload) {
        qrcodeContainer.innerHTML = "";
        if (currentMode === "wifi") {
            showMessage("Please enter Wi-Fi network name (SSID)", "error");
        } else {
            showMessage("Please enter content", "error");
        }
        return;
    }

    // Block dangerous URL schemes (case-insensitive, ignoring leading spaces).
    if (/^(javascript:|data:|file:)/i.test(payload.trimStart())) {
        qrcodeContainer.innerHTML = "";
        showMessage(
            "This URL scheme is not allowed for security reasons. Use http://, https://, or plain text.",
            "error",
        );
        return;
    }

    if (
        isNaN(width) ||
        isNaN(height) ||
        width < MIN_SIZE ||
        width > MAX_SIZE ||
        height < MIN_SIZE ||
        height > MAX_SIZE
    ) {
        qrcodeContainer.innerHTML = "";
        showMessage(
            `Width and height must be whole numbers between ${MIN_SIZE} and ${MAX_SIZE} px`,
            "error",
        );
        return;
    }

    if (fgColor.toLowerCase() === bgColor.toLowerCase()) {
        qrcodeContainer.innerHTML = "";
        showMessage(
            "Pattern color and background must differ, otherwise the QR code cannot be scanned",
            "error",
        );
        return;
    }

    if (new TextEncoder().encode(payload).length > MAX_PAYLOAD_BYTES) {
        qrcodeContainer.innerHTML = "";
        showMessage(
            `Content is too long for a QR code (max ${MAX_PAYLOAD_BYTES} bytes)`,
            "error",
        );
        return;
    }

    qrcodeContainer.innerHTML = "";

    try {
        new QRCode(qrcodeContainer, {
            text: payload,
            width: width,
            height: height,
            colorDark: fgColor,
            colorLight: bgColor,
            correctLevel: QRCode.CorrectLevel[errorCorrection],
        });

        if (uploadedLogo) {
            logoTimerId = setTimeout(() => {
                attachLogoToCanvas(width, height, bgColor);
            }, 50);
        }

        // Expose a readable description of the generated QR for screen readers.
        const generatedImg = qrcodeContainer.querySelector("img");
        if (generatedImg) {
            generatedImg.alt =
                currentMode === "wifi"
                    ? "Generated Wi-Fi login QR code"
                    : "Generated QR code";
        }
        qrcodeContainer.setAttribute(
            "aria-label",
            currentMode === "wifi"
                ? "Generated Wi-Fi login QR code"
                : "Generated QR code preview",
        );

        showMessage("✅ QR code updated live", "success");
    } catch (error) {
        console.error(error);
        showMessage(
            "Failed to generate the QR code. Please check your input and try again.",
            "error",
        );
    }
}

function attachLogoToCanvas(width, height, bgColor) {
    const canvas = qrcodeContainer.querySelector("canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const logoSize = Math.min(width, height) * 0.22;
    const x = (width - logoSize) / 2;
    const y = (height - logoSize) / 2;
    const padding = 6;

    ctx.fillStyle = bgColor;
    ctx.fillRect(
        x - padding / 2,
        y - padding / 2,
        logoSize + padding,
        logoSize + padding,
    );

    ctx.strokeStyle = "#e0e0e0";
    ctx.lineWidth = 1;
    ctx.strokeRect(
        x - padding / 2,
        y - padding / 2,
        logoSize + padding,
        logoSize + padding,
    );

    ctx.drawImage(uploadedLogo, x, y, logoSize, logoSize);

    const img = qrcodeContainer.querySelector("img");
    if (img) {
        img.src = canvas.toDataURL("image/png");
    }
}

function handleInput() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
        generateQRCode();
    }, 300);
}

function showMessage(text, type = "info") {
    messageBox.textContent = text;
    messageBox.className = "info-box " + type;
    if (type === "success") {
        setTimeout(() => {
            if (messageBox.textContent === "✅ QR code updated live") {
                messageBox.textContent = "";
                messageBox.className = "info-box";
            }
        }, 2000);
    }
}

themeToggleBtn.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark-mode");
    applyTheme(isDark);
    localStorage.setItem("qr-theme", isDark ? "dark" : "light");
});

logoInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
        if (!ALLOWED_LOGO_TYPES.includes(file.type)) {
            logoInput.value = "";
            uploadedLogo = null;
            generateQRCode();
            showMessage("Logo must be a PNG, JPEG, or WebP image", "error");
            return;
        }
        if (file.size > MAX_LOGO_BYTES) {
            logoInput.value = "";
            uploadedLogo = null;
            generateQRCode();
            showMessage("Logo file must not exceed 2 MB", "error");
            return;
        }
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                uploadedLogo = img;
                generateQRCode();
            };
            img.src = event.target.result;
        };
        reader.readAsDataURL(file);
    } else {
        uploadedLogo = null;
        generateQRCode();
    }
});

qrForm.addEventListener("submit", (e) => {
    e.preventDefault();
    generateQRCode();
});

tabText.addEventListener("click", () => {
    currentMode = "text";
    tabText.classList.add("active");
    tabWifi.classList.remove("active");
    tabText.setAttribute("aria-selected", "true");
    tabWifi.setAttribute("aria-selected", "false");
    textGroup.classList.remove("hidden");
    wifiGroup.classList.add("hidden");
    generateQRCode();
});

tabWifi.addEventListener("click", () => {
    currentMode = "wifi";
    tabWifi.classList.add("active");
    tabText.classList.remove("active");
    tabWifi.setAttribute("aria-selected", "true");
    tabText.setAttribute("aria-selected", "false");
    wifiGroup.classList.remove("hidden");
    textGroup.classList.add("hidden");
    generateQRCode();
});

[
    contentInput,
    wifiSsidInput,
    wifiPasswordInput,
    widthInput,
    heightInput,
].forEach((input) => {
    input.addEventListener("input", handleInput);
});

[
    errorCorrectionSelect,
    wifiEncryptionSelect,
    fgColorInput,
    bgColorInput,
].forEach((select) => {
    select.addEventListener("change", generateQRCode);
});

downloadBtn.addEventListener("click", () => {
    const img = qrcodeContainer.querySelector("img");
    const canvas = qrcodeContainer.querySelector("canvas");
    const src =
        img && img.src ? img.src : canvas ? canvas.toDataURL("image/png") : null;

    if (!src) {
        showMessage("Download failed, image not found", "error");
        return;
    }

    const link = document.createElement("a");
    link.href = src;
    link.download = "qrcode_" + new Date().getTime() + ".png";
    link.click();
    showMessage("✅ Download successful!", "success");
});

copyBtn.addEventListener("click", async () => {
    const canvas = qrcodeContainer.querySelector("canvas");
    if (!canvas) {
        showMessage("Copy failed: canvas element missing", "error");
        return;
    }

    try {
        canvas.toBlob((blob) => {
            if (!blob) {
                showMessage("Copy failed", "error");
                return;
            }
            navigator.clipboard
                .write([new ClipboardItem({"image/png": blob})])
                .then(() => {
                    showMessage("✅ Copied to clipboard!", "success");
                })
                .catch(() => {
                    showMessage("Copy failed, try downloading", "error");
                });
        });
    } catch (error) {
        console.error(error);
        showMessage("Unable to copy the image, please try downloading", "error");
    }
});

// Restore saved theme on load (default to dark mode to match the toolbox)
const savedTheme = localStorage.getItem("qr-theme");
applyTheme(savedTheme ? savedTheme === "dark" : true);

window.addEventListener("load", () => {
    generateQRCode();
});