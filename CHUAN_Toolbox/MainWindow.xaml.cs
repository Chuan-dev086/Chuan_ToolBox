using Microsoft.Web.WebView2.Core;
using System;
using System.Data;
using System.Globalization;
using System.IO;
using System.Text.Json;
using System.Threading.Tasks;
using System.Windows;

namespace CHUAN_Toolbox;

public partial class MainWindow : Window
{
    public MainWindow()
    {
        InitializeComponent();
        this.Loaded += async (s, e) => await InitializeWebViewAsync();
    }

    private async Task InitializeWebViewAsync()
    {
        try
        {
            await webView.EnsureCoreWebView2Async(null);

            string webRootPath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "wwwroot");
            if (!Directory.Exists(webRootPath))
            {
                MessageBox.Show($"Web root folder not found:\n{webRootPath}", "Error", MessageBoxButton.OK,
                    MessageBoxImage.Error);
                return;
            }

            // Listen for messages from JavaScript (calculator requests)
            webView.CoreWebView2.WebMessageReceived += OnWebMessageReceived;

            webView.CoreWebView2.SetVirtualHostNameToFolderMapping(
                "app.local",
                webRootPath,
                CoreWebView2HostResourceAccessKind.Allow
            );

            webView.CoreWebView2.Navigate("https://app.local/index.html");
        }
        catch (Exception ex)
        {
            MessageBox.Show($"Initialize Failed: {ex.Message}", "Error", MessageBoxButton.OK, MessageBoxImage.Error);
        }
    }

    private void OnWebMessageReceived(object? sender, CoreWebView2WebMessageReceivedEventArgs e)
    {
        try
        {
            using var doc = JsonDocument.Parse(e.WebMessageAsJson);
            var root = doc.RootElement;

            if (!root.TryGetProperty("action", out var actionProp) || actionProp.GetString() != "calc")
                return;

            string op = root.GetProperty("op").GetString() ?? "=";
            string expr = root.GetProperty("expr").GetString() ?? "";
            bool isDeg = !root.TryGetProperty("deg", out var degProp) || degProp.GetBoolean();

            if (string.IsNullOrWhiteSpace(expr))
                return;

            // Replace visual constants and power symbol before computing
            string normalizedExpr = expr
                .Replace("π", Math.PI.ToString(CultureInfo.InvariantCulture))
                .Replace("e", Math.E.ToString(CultureInfo.InvariantCulture));

            var table = new DataTable();
            string resultStr;
            string historyItem = "";

            if (op == "=")
            {
                // Support basic x^y binary power inside expression if present
                double val = EvaluateExpression(table, normalizedExpr);
                resultStr = FormatNumber(val);
                historyItem = $"{expr} = {resultStr}";
            }
            else
            {
                double val = EvaluateExpression(table, normalizedExpr);
                double angle = isDeg ? val * Math.PI / 180.0 : val;
                string label = op;

                switch (op)
                {
                    case "sqrt":
                        if (val < 0) throw new ArgumentException("Negative sqrt");
                        val = Math.Sqrt(val);
                        label = $"√({expr})";
                        break;
                    case "cbrt":
                        val = Math.Cbrt(val);
                        label = $"∛({expr})";
                        break;
                    case "sq":
                        val = Math.Pow(val, 2);
                        label = $"({expr})²";
                        break;
                    case "inv":
                        if (val == 0) throw new DivideByZeroException();
                        val = 1.0 / val;
                        label = $"1/({expr})";
                        break;
                    case "neg":
                        val = -val;
                        label = "";
                        break;
                    case "pct":
                        val = val / 100.0;
                        label = "";
                        break;
                    case "sin":
                        val = Math.Sin(angle);
                        label = $"sin({expr})";
                        break;
                    case "cos":
                        val = Math.Cos(angle);
                        label = $"cos({expr})";
                        break;
                    case "tan":
                        val = Math.Tan(angle);
                        label = $"tan({expr})";
                        break;
                    case "log":
                        if (val <= 0) throw new ArgumentException("Invalid log");
                        val = Math.Log10(val);
                        label = $"log({expr})";
                        break;
                    case "ln":
                        if (val <= 0) throw new ArgumentException("Invalid ln");
                        val = Math.Log(val);
                        label = $"ln({expr})";
                        break;
                    case "exp":
                        val = Math.Exp(val);
                        label = $"e^({expr})";
                        break;
                    case "pow10":
                        val = Math.Pow(10, val);
                        label = $"10^({expr})";
                        break;
                    case "fact":
                        val = Factorial(val);
                        label = $"({expr})!";
                        break;
                    default:
                        label = "";
                        break;
                }

                if (double.IsNaN(val) || double.IsInfinity(val))
                    throw new ArithmeticException("Result is undefined");

                resultStr = FormatNumber(val);
                if (!string.IsNullOrEmpty(label))
                    historyItem = $"{label} = {resultStr}";
            }

            var response = JsonSerializer.Serialize(new
            {
                action = "calcResult",
                ok = true,
                result = resultStr,
                history = historyItem
            });
            webView.CoreWebView2.PostWebMessageAsJson(response);
        }
        catch
        {
            var response = JsonSerializer.Serialize(new
            {
                action = "calcResult",
                ok = false,
                result = "Error",
                history = ""
            });
            webView.CoreWebView2.PostWebMessageAsJson(response);
        }
    }

    private static double EvaluateExpression(DataTable table, string expr)
    {
        // Handle simple "a^b" power expressions right-to-left before DataTable.Compute
        while (expr.Contains('^'))
        {
            int idx = expr.LastIndexOf('^');
            string leftPart = expr[..idx];
            string rightPart = expr[(idx + 1)..];
            double baseVal = Convert.ToDouble(table.Compute(leftPart, null), CultureInfo.InvariantCulture);
            double expVal = Convert.ToDouble(table.Compute(rightPart, null), CultureInfo.InvariantCulture);
            return Math.Pow(baseVal, expVal);
        }

        return Convert.ToDouble(table.Compute(expr, null), CultureInfo.InvariantCulture);
    }

    private static double Factorial(double n)
    {
        if (n < 0 || Math.Floor(n) != n || n > 170)
            throw new ArgumentException("Factorial requires integer between 0 and 170");

        double acc = 1;
        for (int i = 2; i <= (int)n; i++)
            acc *= i;
        return acc;
    }

    private static string FormatNumber(double value)
    {
        // Avoid floating point noise like sin(30°) = 0.49999999999999994
        double rounded = Math.Round(value, 12);
        return rounded.ToString("G12", CultureInfo.InvariantCulture);
    }
}