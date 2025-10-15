// src/Microform.tsx
import React, { useEffect, useState } from "react";
import "./Microform.css"; // For styles

// ⚠️ IMPORTANT: REPLACE WITH YOUR LATEST HTTPS JWT for https://localhost:5173
const CAPTURE_CONTEXT_JWT =
  "eyJraWQiOiJ6dSIsImFsZyI6IlJTMjU2In0.eyJmbHgiOnsicGF0aCI6Ii9mbGV4L3YyL3Rva2VucyIsImRhdGEiOiJlM3JpcXIvTForQzFpaFFTN0V3L1ZoQUFFTk9TY0FvOVZwR0VVNXVtMTJET3FzM1ExYXE4Z3RTM1Y4MW5kL2JSOGk3dm1MaWlhRSszMEx5S2plYzBWb2NIbEVrT2xWNEdJcHo4eExRdENIVk1XVGlZS2xNNjdNSTVpbTJvakk4TXRNMWJ4UGx2SkdSRGlYUG1pUDdDdXB6cm5hQ3d5cVBMb1hva3FSMmcxV0paZU1xR0dadCsyOUNoQnV6VmxNVkxDU2pKMTh2QTZlNUpiUFFqdFFVRUE2alFvb1FMVjRTcW9UOSs4L1JnbTluSkpvSzRzdXplYjd1TDUwSFdMSHFya255bCIsIm9yaWdpbiI6Imh0dHBzOi8vdGVzdGZsZXguY3liZXJzb3VyY2UuY29tIiwiandrIjp7Imt0eSI6IlJTQSIsImUiOiJBUUFCIiwidXNlIjoiZW5jIiwibiI6InRzcEI2aElZdVFMUUVwYkEwSlZmRko1cnNEcUdYY283bXBickpzbWFoVl95MmdyVnJuc0p4SXczVEFOSFE0RDFJaUNpVDIxODJycDBUV3VxMHB5ZWtJdEgwSm5DZ0pINWxEOTQ1SHlBMDRvZF9MN1V3STVuYlVnZnNPN3YxSm1CeERCLVpNaEZ5SkRpcFRVVk9zZFQ4OUxfUk9fMHdCcFMwdUZpTlhjRWdUbWxEN1dXUExJY2ZrOGI4UjJmQ0Y0ekFpdE91eGhRWDdWYzROcGd4c1k3bkRMWlY5RVRXb2FqLWJzZlFhMDlnVERUWWdrVkpCams2RnRRNXRzcWZpYm5ETDM1LUZxRC1JR2k0cEtnUUptRkd1MnV5TmhVdWZla3R2UmQ4ZGplbWZON0lYd24xVkxuV0FkRzVtQ0FHZHhPNkprR0I0V2FOUWlYcHhqTVhfdUxvUSIsImtpZCI6IjA3MnN2Vm1kbkJkanpMVTQ1TVJBRnl2QmxJY0xjMGx0In19LCJjdHgiOlt7ImRhdGEiOnsiY2xpZW50TGlicmFyeSI6Imh0dHBzOi8vdGVzdGZsZXguY3liZXJzb3VyY2UuY29tL21pY3JvZm9ybS9idW5kbGUvdjEvZmxleC1taWNyb2Zvcm0ubWluLmpzIiwidGFyZ2V0T3JpZ2lucyI6WyJodHRwczovL2xvY2FsaG9zdDo1MTczIl0sIm1mT3JpZ2luIjoiaHR0cHM6Ly90ZXN0ZmxleC5jeWJlcnNvdXJjZS5jb20ifSwidHlwZSI6Im1mLTEuMC4wIn1dLCJpc3MiOiJGbGV4IEFQSSIsImV4cCI6MTc2MDUxMzUwMywiaWF0IjoxNzYwNTEyNjAzLCJqdGkiOiJ0Y2lFbDNxc1dyaWpRNDJXIn0.iPVm8KLtFF8oEK-wRIgvleQcKErd926f7ZWf8yqesrS9EBuqsVBFqq0eIsu_iishsoGZcFiR--5aVbrEaLNg_tXRBRrbeBMAGB5oQy-TaOGO4XqYGQlKHN9dzSh-EarSxbgy2IoDGw_Jot0OZx06yAkm8gSBIJuwAFBOmOCj6Ia6UelDyK_Yc4BhPN4F3EmDu_dHiWFslZpwq507_5qc6M3_QcGsJspzZaWZDFE9QVglp09FcmW8xo2n-nsAUUAW8oE3JE_cgqphY-PAXJzZuNhXSgFmGRInNyHTHLnXfK-9m48_vEttcyX4yUdWZXMb8uGBoXZCQ9lx0xobe3V07w";

const Microform = () => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [tokenDisplay, setTokenDisplay] = useState(
    "Attempting secure script load..."
  );
  const microformRef = React.useRef<MicroformInstance | null>(null);

  useEffect(() => {
    // 1. Check if the library is already loaded (e.g., during hot reload)
    if (window.CyberSource) {
      handleScriptLoad();
      return;
    }

    // 2. Dynamically create and load the script
    const script = document.createElement("script");
    script.src =
      "https://testflex.cybersource.com/microform/bundle/v1/flex-microform.min.js";
    script.async = true;

    // 3. Define the action to take after the script SUCCESSFULLY loads
    const handleScriptLoad = () => {
      // 4. Initialization Logic (Only runs if window.CyberSource is defined)
      if (window.CyberSource) {
        try {
          const flex = new window.CyberSource.Flex(CAPTURE_CONTEXT_JWT);
          const microform = flex.microform({});
          microformRef.current = microform;

          // ... (Field creation and loading logic remains the same)
          const numberField = microform.createField("number", {
            placeholder: "•••• •••• •••• ••••",
          });
          const securityCodeField = microform.createField("securityCode", {
            placeholder: "CVV",
          });
          numberField.load("#card-number-container");
          securityCodeField.load("#card-security-code-container");

          setIsInitialized(true);
          setTokenDisplay("Secure Microform fields successfully initialized.");
        } catch (e) {
          console.error("Initialization Error:", e);
          setTokenDisplay(
            "❌ ERROR: Failed to initialize Microform. Check JWT."
          );
        }
      } else {
        // This confirms the execution block is still active.
        setTokenDisplay(
          "❌ FATAL ERROR: Script downloaded but EXECUTION blocked (Firewall/Antivirus)."
        );
      }
    };

    script.onload = handleScriptLoad;

    // 5. Append the script to the document body to start the download
    document.body.appendChild(script);

    // 6. Cleanup function (optional, but good practice for React)
    return () => {
      script.onload = null;
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);
  // --- Tokenization Request ---
  const handleFormSubmission = (event: React.FormEvent) => {
    event.preventDefault();

    if (!microformRef.current) {
      setTokenDisplay("Error: Microform not ready.");
      return;
    }

    setTokenDisplay("Requesting Transient Token...");

    const cardholderName = (
      document.getElementById("cardholderName") as HTMLInputElement
    ).value;
    const expMonth = (document.getElementById("expMonth") as HTMLSelectElement)
      .value;
    const expYear = (document.getElementById("expYear") as HTMLSelectElement)
      .value;

    microformRef.current.createToken(
      {
        expirationMonth: expMonth,
        expirationYear: expYear,
        cardholderName: cardholderName,
      },
      (err, token) => {
        if (err) {
          console.error("Tokenization Error:", err);
          setTokenDisplay(`❌ Tokenization Failed: ${err.reason}`);
        } else {
          // SUCCESS: Transient Token Received!
          console.log("[SUCCESS] Transient Token:", token);
          setTokenDisplay(
            `✅ Token Received! Token: ${token.substring(0, 30)}...`
          );
          // In a real app, you would send this token to your backend here
          // sendTokenToServer(token, amount);
        }
      }
    );
  };

  return (
    <div className="payment-container">
      <h2>Abyssinia Remittance Payment (React)</h2>

      <p style={{ color: isInitialized ? "green" : "red" }}>
        {isInitialized
          ? "Status: Secure fields loaded."
          : `Status: ${tokenDisplay}`}
      </p>

      <form
        onSubmit={handleFormSubmission}
        style={{ display: isInitialized ? "block" : "none" }}
      >
        <label>Cardholder Name:</label>
        <input id="cardholderName" placeholder="Name on the card" required />
        <br />
        <br />

        <label>Card Number:</label>
        {/* Secure Field Placeholder */}
        <div
          id="card-number-container"
          className="secure-field-container"
        ></div>

        <label>Security Code (CVV):</label>
        {/* Secure Field Placeholder */}
        <div
          id="card-security-code-container"
          className="secure-field-container"
        ></div>

        <div className="form-row">
          <label>Exp. Month/Year:</label>
          <select id="expMonth">{/* ... Months ... */}</select>
          <select id="expYear">{/* ... Years ... */}</select>
        </div>

        <button type="submit" disabled={!isInitialized}>
          Get Transient Token
        </button>
      </form>
    </div>
  );
};

export default Microform;
