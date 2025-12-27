"use client";

import React, { useMemo, useState } from "react";

/**
 * Sapna Trading Company – Field Staff System (single-page)
 * Mobile-first, beige UI, super simple.
 *
 * PDF flow for Android Chrome:
 * Button -> opens print dialog -> user chooses "Save as PDF" -> share on WhatsApp
 */

// ---------------------------
// Utilities
// ---------------------------

function formatMoneyINR(n: number) {
  if (!isFinite(n)) return "₹0.00";
  return `₹${n.toFixed(2)}`;
}

function normalizeStr(v: any) {
  return (v ?? "").toString().trim();
}

function isValidDDMMYY(s: string) {
  // DD/MM/YY
  return /^([0-2]\d|3[01])\/(0\d|1[0-2])\/(\d{2})$/.test(s.trim());
}

function safeNum(v: any) {
  const n = parseFloat((v ?? "").toString());
  return Number.isFinite(n) ? n : 0;
}

function htmlEscape(str: string) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function openPrintWindow(html: string, title = "report") {
  const w = window.open("", "_blank");
  if (!w) return;

  w.document.open();
  w.document.write(html);
  w.document.close();

  setTimeout(() => {
    w.document.title = title;
    w.focus();
    w.print();
  }, 350);
}

// ---------------------------
// Types
// ---------------------------

type PurchaserData = {
  purchaserName: string;
  date: string;
  villageName: string;
  kisanName: string;
  variety: string;
  bags: string;
  bharti: string;
  rate: string;
  vehicleNo: string;
  kisanBankName: string;
  hammali: string;
  remarks: string;
};

type UnloaderData = {
  unloaderName: string;
  date: string;
  villageName: string;
  kisanName: string;
  variety: string;
  bags: string;
  bharti: string;
  vehicleNo: string;
  kaataWeight: string;
  remarks: string;
};

// ---------------------------
// Report Templates
// ---------------------------

function officePurchaseHTML(data: PurchaserData) {
  const purchaserName = normalizeStr(data.purchaserName);
  const date = normalizeStr(data.date);
  const villageName = normalizeStr(data.villageName);
  const kisanName = normalizeStr(data.kisanName);
  const variety = normalizeStr(data.variety);
  const bagsNum = safeNum(data.bags);
  const bagsRaw = normalizeStr(data.bags);
  const bharti = normalizeStr(data.bharti);
  const rateNum = safeNum(data.rate);
  const vehicleNo = normalizeStr(data.vehicleNo);
  const kisanBankName = normalizeStr(data.kisanBankName);
  const hammaliNum = safeNum(data.hammali);
  const remarks = normalizeStr(data.remarks);

  const quantityQtl = bagsNum / 2; // 1 bag=50kg, 1 qtl=100kg
  const roughCropCost = quantityQtl * rateNum;
  const totalRoughCost = roughCropCost + quantityQtl * hammaliNum;

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Sapna Trading Company – Purchase Report (Office)</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: Arial, sans-serif; padding: 28px; background: #f5f1e8; }
    .container { max-width: 820px; margin: 0 auto; background: #fff; padding: 26px; border-radius: 10px; }
    .header { text-align: center; border-bottom: 3px solid #8B4513; padding-bottom: 14px; margin-bottom: 18px; }
    .header h1 { color: #8B4513; margin: 0 0 6px 0; font-size: 26px; }
    .header h2 { color: #654321; margin: 0; font-size: 18px; font-weight: normal; }

    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    @media (max-width: 640px) { .grid { grid-template-columns: 1fr; } }

    .row { display: flex; gap: 10px; padding: 10px; background: #f9f9f9; border-radius: 6px; }
    .label { font-weight: bold; color: #654321; min-width: 170px; }
    .value { color: #222; flex: 1; }

    .divider { border-top: 2px dashed #D2B48C; margin: 18px 0; }

    .cost { background: #fff3e0; padding: 14px; border-radius: 8px; border-left: 4px solid #CD853F; }
    .costRow { display: flex; justify-content: space-between; align-items: baseline; padding: 6px 0; }
    .costLabel { font-weight: bold; color: #654321; }
    .costValue { font-weight: bold; color: #8B4513; font-size: 18px; }
    .note { margin-top: 8px; color: #666; font-size: 12px; font-style: italic; }

    .footer { text-align: center; margin-top: 18px; padding-top: 12px; border-top: 1px solid #e5e5e5; color: #666; font-size: 12px; }

    @media print {
      body { background: #fff; padding: 0; }
      .container { border-radius: 0; box-shadow: none; }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Sapna Trading Company</h1>
      <h2>Purchase Report – Office Copy</h2>
    </div>

    <div class="grid">
      <div class="row"><div class="label">Purchaser Name:</div><div class="value">${htmlEscape(purchaserName || "N/A")}</div></div>
      <div class="row"><div class="label">Date (DD/MM/YY):</div><div class="value">${htmlEscape(date || "N/A")}</div></div>
      <div class="row"><div class="label">Village Name:</div><div class="value">${htmlEscape(villageName || "N/A")}</div></div>
      <div class="row"><div class="label">Kisan Name:</div><div class="value">${htmlEscape(kisanName || "N/A")}</div></div>
      <div class="row"><div class="label">Variety:</div><div class="value">${htmlEscape(variety || "N/A")}</div></div>
      <div class="row"><div class="label">Bags:</div><div class="value">${htmlEscape(bagsRaw || "N/A")}</div></div>
      <div class="row"><div class="label">Bharti (info):</div><div class="value">${htmlEscape(bharti || "N/A")}</div></div>
      <div class="row"><div class="label">Vehicle No:</div><div class="value">${htmlEscape(vehicleNo || "N/A")}</div></div>
    </div>

    <div class="divider"></div>

    <div class="grid">
      <div class="row"><div class="label">Kisan Bank Name:</div><div class="value">${htmlEscape(kisanBankName || "N/A")}</div></div>
      <div class="row"><div class="label">Rate / per qtl:</div><div class="value">${formatMoneyINR(rateNum)}</div></div>
      <div class="row"><div class="label">Hammali / per qtl:</div><div class="value">${formatMoneyINR(hammaliNum)}</div></div>
      <div class="row"><div class="label">Quantity (qtl):</div><div class="value">${quantityQtl.toFixed(2)}</div></div>
    </div>

    ${remarks ? `
      <div class="divider"></div>
      <div class="row"><div class="label">Remarks:</div><div class="value">${htmlEscape(remarks)}</div></div>
    ` : ""}

    <div class="divider"></div>

    <div class="cost">
      <div class="costRow"><div class="costLabel">Rough Crop Cost:</div><div class="costValue">${formatMoneyINR(roughCropCost)}</div></div>
      <div class="costRow"><div class="costLabel">Total Rough Cost (with Hammali):</div><div class="costValue">${formatMoneyINR(totalRoughCost)}</div></div>
      <div class="note">* These are rough estimates for internal reference.</div>
    </div>

    <div class="footer">Generated on ${htmlEscape(new Date().toLocaleString("en-IN"))}</div>
  </div>
</body>
</html>`;
}

function unloaderFromPurchaserHTML(data: PurchaserData) {
  const purchaserName = normalizeStr(data.purchaserName);
  const date = normalizeStr(data.date);
  const villageName = normalizeStr(data.villageName);
  const kisanName = normalizeStr(data.kisanName);
  const variety = normalizeStr(data.variety);
  const bags = normalizeStr(data.bags);
  const bharti = normalizeStr(data.bharti);
  const vehicleNo = normalizeStr(data.vehicleNo);
  const remarks = normalizeStr(data.remarks);

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Sapna Trading Company – Unloader Report</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: Arial, sans-serif; padding: 28px; background: #f5f1e8; }
    .container { max-width: 820px; margin: 0 auto; background: #fff; padding: 26px; border-radius: 10px; }
    .header { text-align: center; border-bottom: 3px solid #CD853F; padding-bottom: 14px; margin-bottom: 18px; }
    .header h1 { color: #8B4513; margin: 0 0 6px 0; font-size: 26px; }
    .header h2 { color: #654321; margin: 0; font-size: 18px; font-weight: normal; }

    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    @media (max-width: 640px) { .grid { grid-template-columns: 1fr; } }

    .row { display: flex; gap: 10px; padding: 10px; background: #f9f9f9; border-radius: 6px; }
    .label { font-weight: bold; color: #654321; min-width: 170px; }
    .value { color: #222; flex: 1; }

    .footer { text-align: center; margin-top: 18px; padding-top: 12px; border-top: 1px solid #e5e5e5; color: #666; font-size: 12px; }

    @media print {
      body { background: #fff; padding: 0; }
      .container { border-radius: 0; box-shadow: none; }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Sapna Trading Company</h1>
      <h2>Unloader Report</h2>
    </div>

    <div class="grid">
      <div class="row"><div class="label">Purchaser Name:</div><div class="value">${htmlEscape(purchaserName || "N/A")}</div></div>
      <div class="row"><div class="label">Date (DD/MM/YY):</div><div class="value">${htmlEscape(date || "N/A")}</div></div>
      <div class="row"><div class="label">Village Name:</div><div class="value">${htmlEscape(villageName || "N/A")}</div></div>
      <div class="row"><div class="label">Kisan Name:</div><div class="value">${htmlEscape(kisanName || "N/A")}</div></div>
      <div class="row"><div class="label">Variety:</div><div class="value">${htmlEscape(variety || "N/A")}</div></div>
      <div class="row"><div class="label">Bags:</div><div class="value">${htmlEscape(bags || "N/A")}</div></div>
      <div class="row"><div class="label">Bharti (info):</div><div class="value">${htmlEscape(bharti || "N/A")}</div></div>
      <div class="row"><div class="label">Vehicle No:</div><div class="value">${htmlEscape(vehicleNo || "N/A")}</div></div>
    </div>

    ${remarks ? `
      <div style="margin-top:12px" class="row"><div class="label">Remarks:</div><div class="value">${htmlEscape(remarks)}</div></div>
    ` : ""}

    <div class="footer">Generated on ${htmlEscape(new Date().toLocaleString("en-IN"))}</div>
  </div>
</body>
</html>`;
}

function unloaderHTML(data: UnloaderData) {
  const unloaderName = normalizeStr(data.unloaderName);
  const date = normalizeStr(data.date);
  const villageName = normalizeStr(data.villageName);
  const kisanName = normalizeStr(data.kisanName);
  const variety = normalizeStr(data.variety);
  const bags = normalizeStr(data.bags);
  const bharti = normalizeStr(data.bharti);
  const vehicleNo = normalizeStr(data.vehicleNo);
  const kaataWeight = normalizeStr(data.kaataWeight);
  const remarks = normalizeStr(data.remarks);

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Sapna Trading Company – Unloader Report</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: Arial, sans-serif; padding: 28px; background: #f5f1e8; }
    .container { max-width: 820px; margin: 0 auto; background: #fff; padding: 26px; border-radius: 10px; }
    .header { text-align: center; border-bottom: 3px solid #CD853F; padding-bottom: 14px; margin-bottom: 18px; }
    .header h1 { color: #8B4513; margin: 0 0 6px 0; font-size: 26px; }
    .header h2 { color: #654321; margin: 0; font-size: 18px; font-weight: normal; }

    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    @media (max-width: 640px) { .grid { grid-template-columns: 1fr; } }

    .row { display: flex; gap: 10px; padding: 10px; background: #f9f9f9; border-radius: 6px; }
    .label { font-weight: bold; color: #654321; min-width: 170px; }
    .value { color: #222; flex: 1; }

    .highlight { margin-top: 14px; background: #fff3e0; border-left: 4px solid #CD853F; border-radius: 8px; padding: 14px; }
    .highlightRow { display:flex; justify-content: space-between; align-items: baseline; }
    .kwLabel { font-size: 18px; font-weight: bold; color: #654321; }
    .kwValue { font-size: 22px; font-weight: 800; color: #8B4513; }

    .footer { text-align: center; margin-top: 18px; padding-top: 12px; border-top: 1px solid #e5e5e5; color: #666; font-size: 12px; }

    @media print {
      body { background: #fff; padding: 0; }
      .container { border-radius: 0; box-shadow: none; }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Sapna Trading Company</h1>
      <h2>Unloader Report</h2>
    </div>

    <div class="grid">
      <div class="row"><div class="label">Unloader Name:</div><div class="value">${htmlEscape(unloaderName || "N/A")}</div></div>
      <div class="row"><div class="label">Date (DD/MM/YY):</div><div class="value">${htmlEscape(date || "N/A")}</div></div>
      <div class="row"><div class="label">Village Name:</div><div class="value">${htmlEscape(villageName || "N/A")}</div></div>
      <div class="row"><div class="label">Kisan Name:</div><div class="value">${htmlEscape(kisanName || "N/A")}</div></div>
      <div class="row"><div class="label">Variety:</div><div class="value">${htmlEscape(variety || "N/A")}</div></div>
      <div class="row"><div class="label">Bags:</div><div class="value">${htmlEscape(bags || "N/A")}</div></div>
      <div class="row"><div class="label">Bharti (info):</div><div class="value">${htmlEscape(bharti || "N/A")}</div></div>
      <div class="row"><div class="label">Vehicle No:</div><div class="value">${htmlEscape(vehicleNo || "N/A")}</div></div>
    </div>

    <div class="highlight">
      <div class="highlightRow">
        <div class="kwLabel">Kaata Weight (kg):</div>
        <div class="kwValue">${htmlEscape(kaataWeight || "N/A")}</div>
      </div>
    </div>

    ${remarks ? `
      <div style="margin-top:12px" class="row"><div class="label">Remarks:</div><div class="value">${htmlEscape(remarks)}</div></div>
    ` : ""}

    <div class="footer">Generated on ${htmlEscape(new Date().toLocaleString("en-IN"))}</div>
  </div>
</body>
</html>`;
}

// ---------------------------
// UI Components (simple, no libs)
// ---------------------------

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        background: "#fffaf0",
        borderRadius: 16,
        padding: 18,
        boxShadow: "0 8px 18px rgba(0,0,0,0.08)",
        border: "1px solid rgba(210,180,140,0.65)"
      }}
    >
      {children}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontSize: 16, fontWeight: 700, color: "#654321", marginBottom: 6 }}>
      {children}
    </div>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      style={{
        width: "100%",
        padding: "14px 14px",
        borderRadius: 12,
        border: "2px solid #D2B48C",
        outline: "none",
        fontSize: 18,
        background: "#fff"
      }}
    />
  );
}

function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      style={{
        width: "100%",
        padding: "14px 14px",
        borderRadius: 12,
        border: "2px solid #D2B48C",
        outline: "none",
        fontSize: 18,
        background: "#fff",
        resize: "vertical"
      }}
    />
  );
}

function Btn({
  children,
  onClick,
  disabled,
  tone = "dark"
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  tone?: "dark" | "gold";
}) {
  const bg = tone === "dark" ? "#111827" : "#CD853F";
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: "100%",
        padding: 16,
        borderRadius: 14,
        border: "none",
        cursor: disabled ? "not-allowed" : "pointer",
        background: disabled ? "#9CA3AF" : bg,
        color: "#fff",
        fontSize: 18,
        fontWeight: 800,
        boxShadow: "0 10px 18px rgba(0,0,0,0.12)"
      }}
    >
      {children}
    </button>
  );
}

function TopBar({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
      <button
        onClick={onBack}
        style={{
          border: "none",
          background: "transparent",
          fontSize: 18,
          fontWeight: 800,
          color: "#8B4513",
          cursor: "pointer"
        }}
      >
        ← Back
      </button>
      <div style={{ fontSize: 18, fontWeight: 900, color: "#8B4513" }}>{title}</div>
    </div>
  );
}

// ---------------------------
// Pages
// ---------------------------

function Home({ go }: { go: (p: "purchaser" | "unloader") => void }) {
  return (
    <div style={styles.page}>
      <div style={{ width: "100%", maxWidth: 520 }}>
        <div style={{ textAlign: "center", padding: "20px 0 14px" }}>
          <div style={{ fontSize: 28, fontWeight: 1000, color: "#8B4513" }}>
            Sapna Trading Company
          </div>
          <div style={{ marginTop: 6, color: "#654321", fontSize: 18 }}>Field Staff System</div>
        </div>

        <div style={{ display: "grid", gap: 14 }}>
          <Btn onClick={() => go("purchaser")}>Purchaser</Btn>
          <Btn tone="gold" onClick={() => go("unloader")}>
            Unloader
          </Btn>
        </div>

        <div
          style={{
            marginTop: 16,
            background: "rgba(255,255,255,0.6)",
            padding: 12,
            borderRadius: 12,
            textAlign: "center",
            color: "#654321",
            fontSize: 14
          }}
        >
          Select your role to continue
        </div>
      </div>
    </div>
  );
}

function Purchaser({ back }: { back: () => void }) {
  const [d, setD] = useState<PurchaserData>({
    purchaserName: "",
    date: "",
    villageName: "",
    kisanName: "",
    variety: "",
    bags: "",
    bharti: "",
    rate: "",
    vehicleNo: "",
    kisanBankName: "",
    hammali: "0",
    remarks: ""
  });

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (!d.date) e.date = "Date is required";
    else if (!isValidDDMMYY(d.date)) e.date = "Use DD/MM/YY (example: 27/12/25)";

    if (!d.bags) e.bags = "Bags is required";
    if (!d.rate) e.rate = "Rate is required";

    return e;
  }, [d]);

  const isValid = Object.keys(errors).length === 0;

  const bagsNum = safeNum(d.bags);
  const qtl = bagsNum / 2;

  function set<K extends keyof PurchaserData>(k: K, v: string) {
    setD((p) => ({ ...p, [k]: v }));
  }

  function printOffice() {
    openPrintWindow(officePurchaseHTML(d), `Office_${d.date || "report"}`);
  }

  function printUnloaderCopy() {
    openPrintWindow(unloaderFromPurchaserHTML(d), `Unloader_${d.date || "report"}`);
  }

  return (
    <div style={styles.page}>
      <div style={{ width: "100%", maxWidth: 620 }}>
        <TopBar title="Purchaser Form" onBack={back} />

        <Card>
          <div style={{ display: "grid", gap: 14 }}>
            <div>
              <Label>Purchaser Name</Label>
              <Input value={d.purchaserName} onChange={(e) => set("purchaserName", e.target.value)} />
            </div>

            <div>
              <Label>Date (DD/MM/YY) *</Label>
              <Input
                placeholder="27/12/25"
                value={d.date}
                onChange={(e) => set("date", e.target.value)}
                inputMode="numeric"
              />
              {errors.date ? <div style={styles.err}>{errors.date}</div> : null}
            </div>

            <div>
              <Label>Village Name</Label>
              <Input value={d.villageName} onChange={(e) => set("villageName", e.target.value)} />
            </div>

            <div>
              <Label>Kisan Name</Label>
              <Input value={d.kisanName} onChange={(e) => set("kisanName", e.target.value)} />
            </div>

            <div>
              <Label>Variety</Label>
              <Input value={d.variety} onChange={(e) => set("variety", e.target.value)} />
            </div>

            <div>
              <Label>Bags * (decimals allowed)</Label>
              <Input
                type="number"
                step="0.01"
                inputMode="decimal"
                value={d.bags}
                onChange={(e) => set("bags", e.target.value)}
              />
              {errors.bags ? <div style={styles.err}>{errors.bags}</div> : null}
            </div>

            <div>
              <Label>Bharti (info only)</Label>
              <Input
                type="number"
                inputMode="decimal"
                value={d.bharti}
                onChange={(e) => set("bharti", e.target.value)}
              />
            </div>

            <div>
              <Label>Rate / per qtl *</Label>
              <Input
                type="number"
                step="0.01"
                inputMode="decimal"
                value={d.rate}
                onChange={(e) => set("rate", e.target.value)}
              />
              {errors.rate ? <div style={styles.err}>{errors.rate}</div> : null}
            </div>

            <div>
              <Label>Vehicle No</Label>
              <Input value={d.vehicleNo} onChange={(e) => set("vehicleNo", e.target.value)} />
            </div>

            <div style={styles.hr} />

            <div>
              <Label>Kisan Bank Name</Label>
              <Input
                value={d.kisanBankName}
                onChange={(e) => set("kisanBankName", e.target.value)}
              />
            </div>

            <div>
              <Label>Hammali (labour) / per qtl</Label>
              <Input
                type="number"
                step="0.01"
                inputMode="decimal"
                value={d.hammali}
                onChange={(e) => set("hammali", e.target.value)}
              />
              <div style={{ fontSize: 13, color: "#6B7280", marginTop: 6 }}>Leave 0 if no labour.</div>
            </div>

            <div>
              <Label>Remarks</Label>
              <TextArea rows={3} value={d.remarks} onChange={(e) => set("remarks", e.target.value)} />
            </div>

            {/* Quick estimate (NO COST HERE, only quantity) */}
            <div
              style={{
                background: "rgba(205,133,63,0.10)",
                border: "1px solid rgba(205,133,63,0.35)",
                borderRadius: 12,
                padding: 12
              }}
            >
              <div style={{ fontWeight: 900, color: "#654321", marginBottom: 8 }}>Quick estimate</div>
              <div style={{ display: "flex", justifyContent: "space-between", color: "#111827" }}>
                <span>Quantity (qtl)</span>
                <span style={{ fontWeight: 900 }}>{isFinite(qtl) ? qtl.toFixed(2) : "0.00"}</span>
              </div>
              <div style={{ marginTop: 8, fontSize: 12, color: "#6B7280" }}>
                Cost is shown only in the Office PDF.
              </div>
            </div>
          </div>
        </Card>

        <div style={{ height: 16 }} />

        <div style={styles.stickyBar}>
          <div style={{ width: "100%", maxWidth: 620, display: "grid", gap: 10 }}>
            <Btn disabled={!isValid} onClick={printOffice}>
              Print / Save Office PDF
            </Btn>
            <Btn tone="gold" disabled={!isValid} onClick={printUnloaderCopy}>
              Print / Save Unloader PDF
            </Btn>
            {!isValid ? (
              <div style={{ fontSize: 13, color: "#6B7280", textAlign: "center" }}>
                Fill Date (DD/MM/YY), Bags, and Rate to enable printing.
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function Unloader({ back }: { back: () => void }) {
  const [d, setD] = useState<UnloaderData>({
    unloaderName: "",
    date: "",
    villageName: "",
    kisanName: "",
    variety: "",
    bags: "",
    bharti: "",
    vehicleNo: "",
    kaataWeight: "",
    remarks: ""
  });

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (!d.date) e.date = "Date is required";
    else if (!isValidDDMMYY(d.date)) e.date = "Use DD/MM/YY (example: 27/12/25)";
    if (!d.kaataWeight) e.kaataWeight = "Kaata weight is required";
    return e;
  }, [d]);

  const isValid = Object.keys(errors).length === 0;

  function set<K extends keyof UnloaderData>(k: K, v: string) {
    setD((p) => ({ ...p, [k]: v }));
  }

  function print() {
    openPrintWindow(unloaderHTML(d), `Unloader_${d.date || "report"}`);
  }

  return (
    <div style={styles.page}>
      <div style={{ width: "100%", maxWidth: 620 }}>
        <TopBar title="Unloader Form" onBack={back} />

        <Card>
          <div style={{ display: "grid", gap: 14 }}>
            <div>
              <Label>Unloader Name</Label>
              <Input value={d.unloaderName} onChange={(e) => set("unloaderName", e.target.value)} />
            </div>

            <div>
              <Label>Date (DD/MM/YY) *</Label>
              <Input
                placeholder="27/12/25"
                value={d.date}
                onChange={(e) => set("date", e.target.value)}
                inputMode="numeric"
              />
              {errors.date ? <div style={styles.err}>{errors.date}</div> : null}
            </div>

            <div>
              <Label>Village Name</Label>
              <Input value={d.villageName} onChange={(e) => set("villageName", e.target.value)} />
            </div>

            <div>
              <Label>Kisan Name</Label>
              <Input value={d.kisanName} onChange={(e) => set("kisanName", e.target.value)} />
            </div>

            <div>
              <Label>Variety</Label>
              <Input value={d.variety} onChange={(e) => set("variety", e.target.value)} />
            </div>

            <div>
              <Label>Bags (decimals allowed)</Label>
              <Input
                type="number"
                step="0.01"
                inputMode="decimal"
                value={d.bags}
                onChange={(e) => set("bags", e.target.value)}
              />
            </div>

            <div>
              <Label>Bharti (info only)</Label>
              <Input
                type="number"
                inputMode="decimal"
                value={d.bharti}
                onChange={(e) => set("bharti", e.target.value)}
              />
            </div>

            <div>
              <Label>Vehicle No</Label>
              <Input value={d.vehicleNo} onChange={(e) => set("vehicleNo", e.target.value)} />
            </div>

            <div>
              <Label>Kaata Weight (kg) *</Label>
              <Input
                type="number"
                step="0.01"
                inputMode="decimal"
                value={d.kaataWeight}
                onChange={(e) => set("kaataWeight", e.target.value)}
              />
              {errors.kaataWeight ? <div style={styles.err}>{errors.kaataWeight}</div> : null}
              <div style={{ fontSize: 13, color: "#6B7280", marginTop: 6 }}>
                This will be shown in bold on the report.
              </div>
            </div>

            <div>
              <Label>Remarks</Label>
              <TextArea rows={3} value={d.remarks} onChange={(e) => set("remarks", e.target.value)} />
            </div>
          </div>
        </Card>

        <div style={{ height: 16 }} />

        <div style={styles.stickyBar}>
          <div style={{ width: "100%", maxWidth: 620, display: "grid", gap: 10 }}>
            <Btn tone="gold" disabled={!isValid} onClick={print}>
              Print / Save Unloader PDF
            </Btn>
            {!isValid ? (
              <div style={{ fontSize: 13, color: "#6B7280", textAlign: "center" }}>
                Fill Date (DD/MM/YY) and Kaata Weight to enable printing.
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SapnaTradingSystem() {
  const [page, setPage] = useState<"home" | "purchaser" | "unloader">("home");

  if (page === "purchaser") return <Purchaser back={() => setPage("home")} />;
  if (page === "unloader") return <Unloader back={() => setPage("home")} />;
  return <Home go={(p) => setPage(p)} />;
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "#f5f1e8",
    padding: 16,
    display: "grid",
    placeItems: "start center"
  },
  hr: {
    height: 2,
    background: "rgba(210,180,140,0.7)",
    borderRadius: 999,
    margin: "10px 0"
  },
  stickyBar: {
    position: "sticky",
    bottom: 0,
    padding: 12,
    background: "rgba(245,241,232,0.95)",
    borderTop: "2px solid rgba(210,180,140,0.7)",
    borderRadius: 14,
    backdropFilter: "blur(6px)"
  },
  err: {
    marginTop: 6,
    color: "#B91C1C",
    fontSize: 13,
    fontWeight: 700
  }
};
