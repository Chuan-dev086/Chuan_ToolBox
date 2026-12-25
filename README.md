# CHUAN's Toolbox

A lightweight Windows desktop toolbox built with **C# (WPF) + WebView2**, combining everyday offline utilities into one unified dark-mode interface.

## Included Tools

- **QR Code Generator** — Generate customizable QR codes locally with offline `qrcode.min.js`.
- **Password Hasher** — Generate and verify bcrypt hashes client-side with offline `bcrypt.min.js` (Salt Rounds: 10).
- **Scientific Calculator** — Powered by a C# scientific compute engine via WebView2 message bridging (`sin`, `cos`, `tan`, `log`, `ln`, `π`, `e`, `x^y`, `√`, `∛`, `n!`, `1/x`, `10^x`, `e^x`, `DEG/RAD` toggle, collapsible history panel, and full keyboard shortcuts).

## Tech Stack

- **Shell & Backend Engine:** C# / WPF / .NET / WebView2
- **Frontend Modules:** HTML, CSS, JavaScript (100% offline-capable)

## Getting Started

1. Clone the repository:
   
   ```bash
   git clone [https://github.com/Chuan-dev086/Chuan_ToolBox.git](https://github.com/Chuan-dev086/Chuan_ToolBox.git)
   ```

Open CHUAN_Toolbox.slnx in JetBrains Rider or Visual Studio.

Build and run the project on Windows (requires Microsoft Edge WebView2 Runtime).

License
MIT
   
