import { useState, useRef } from "react";

const FIELDS = {
  action: "",
  whatFor: "",
  whoSees: "",
  theme: "",
  style: "",
  colors: "",
  avoid: "",
  mustInclude: "",
  format: "",
};

const PREFILLED = {
  action: "Design a logo",
  whatFor: "The 2026 Bureau of Labor Statistics (BLS) Consumer Expenditure Surveys (CE) Annual Meeting, held June 10–11, 2026 in Suitland, Maryland",
  whoSees: "Government employees, researchers, and data analysts who work on consumer spending data",
  theme: "Opening Silos and Building Connections",
  style: "",
  colors: "",
  avoid: "",
  mustInclude: "",
  format: "",
};

const HINTS = {
  action: "e.g. 'Create a logo' or 'Write a paragraph about...'",
  whatFor: "e.g. 'A work meeting in June 2026 in Maryland'",
  whoSees: "e.g. 'Government researchers and data analysts'",
  theme: "e.g. 'Teamwork, collaboration, breaking down barriers'",
  style: "e.g. 'Professional, modern, clean — not too colorful'",
  colors: "e.g. 'Navy blue, white, and gold'",
  avoid: "e.g. 'No cartoons. No clip art.'",
  mustInclude: "e.g. 'The meeting name and the dates June 10–11, 2026'",
  format: "e.g. 'A square image for a printed program cover'",
};

const LABELS = {
  action: "What do you want the AI to DO?",
  whatFor: "What is it FOR?",
  whoSees: "Who will see it?",
  theme: "What THEME or TOPIC?",
  style: "What STYLE or MOOD?",
  colors: "Any specific COLORS?",
  avoid: "Anything to AVOID?",
  mustInclude: "What MUST be included?",
  format: "What FORMAT do you need?",
};

const SECTIONS = [
  {
    id: "s1",
    step: "01",
    title: "What do you want the AI to do?",
    desc: "Start with a clear action word. For example: Create, Write, Design, Summarize, Explain, Make a list of...",
    fields: ["action"],
  },
  {
    id: "s2",
    step: "02",
    title: "What is it for?",
    desc: "Give the AI context. Who will see this? Where will it be used? The more background, the better the result.",
    fields: ["whatFor", "whoSees"],
  },
  {
    id: "s3",
    step: "03",
    title: "What theme or topic should it cover?",
    desc: "If there is a specific theme, title, or idea the AI should focus on, write it here.",
    fields: ["theme"],
  },
  {
    id: "s4",
    step: "04",
    title: "What style or look do you want?",
    desc: "Describe the tone and feel. You can use feelings, examples, color names, or words like 'modern,' 'warm,' 'bold.'",
    fields: ["style", "colors", "avoid"],
  },
  {
    id: "s5",
    step: "05",
    title: "Any other details or requirements?",
    desc: "Anything else the AI must know. Specific words to include, sizes, formats, or hard requirements.",
    fields: ["mustInclude", "format"],
  },
];

function buildPrompt(values) {
  const v = values;
  const lines = [];
  if (v.action) lines.push(`Please ${v.action.toLowerCase().replace(/^please\s*/i, "")}.`);
  if (v.whatFor) lines.push(`This is for: ${v.whatFor}.`);
  if (v.whoSees) lines.push(`The audience is: ${v.whoSees}.`);
  if (v.theme) lines.push(`The theme or topic is: ${v.theme}.`);
  if (v.style) lines.push(`Style and mood: ${v.style}.`);
  if (v.colors) lines.push(`Colors to use: ${v.colors}.`);
  if (v.avoid) lines.push(`Please avoid: ${v.avoid}.`);
  if (v.mustInclude) lines.push(`Must include: ${v.mustInclude}.`);
  if (v.format) lines.push(`Format needed: ${v.format}.`);
  return lines.join("\n");
}

export default function PromptGuide() {
  const [tab, setTab] = useState("general");
  const [values, setValues] = useState({ ...PREFILLED });
  const [copied, setCopied] = useState(false);
  const promptRef = useRef(null);

  const prompt = buildPrompt(values);
  const filledCount = Object.values(values).filter(Boolean).length;
  const totalCount = Object.keys(values).length;

  function handleChange(field, val) {
    setValues((prev) => ({ ...prev, [field]: val }));
  }

  function handleCopy() {
    navigator.clipboard.writeText(prompt).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  async function handleDownloadPDF() {
    const content = `HOW TO WRITE A GREAT AI PROMPT
A guide for ChatGPT, Claude, and Gemini
${"=".repeat(60)}

WHAT IS A PROMPT?
A prompt is the message you type to an AI tool (also called a Large Language Model, or LLM). Think of it like giving directions to a very capable assistant who knows nothing about your situation. The more detail you include, the better the result.

${"=".repeat(60)}
YOUR COMPLETED PROMPT FIELDS
${"=".repeat(60)}

${SECTIONS.map((s) =>
  `STEP ${s.step}: ${s.title.toUpperCase()}\n${"-".repeat(40)}\n${s.fields.map((f) =>
    `${LABELS[f]}\n${values[f] ? values[f] : "(not filled in yet)"}\n`
  ).join("\n")}`
).join("\n")}

${"=".repeat(60)}
YOUR FINAL PROMPT (copy and paste into the AI)
${"=".repeat(60)}

${prompt || "(Fill in the fields above to generate your prompt.)"}
`;

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "my-ai-prompt.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif", background: "#0D0F18", minHeight: "100vh", color: "#E8E4DC" }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: #2E5E8E40; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0D0F18; }
        ::-webkit-scrollbar-thumb { background: #2A3050; border-radius: 3px; }

        .tab-btn {
          padding: 10px 24px;
          border: 1px solid #2A3050;
          background: transparent;
          color: #8896AA;
          font-family: 'Georgia', serif;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }
        .tab-btn:first-child { border-radius: 6px 0 0 6px; }
        .tab-btn:last-child { border-radius: 0 6px 6px 0; }
        .tab-btn.active { background: #1C2540; color: #A8C4E8; border-color: #3A5080; }
        .tab-btn:hover:not(.active) { color: #C8D8E8; border-color: #3A5080; }

        .field-group { margin-bottom: 20px; }
        .field-label {
          display: block;
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #6878A0;
          margin-bottom: 8px;
          font-family: 'Georgia', serif;
        }
        .field-input {
          width: 100%;
          background: #131625;
          border: 1px solid #1E2840;
          color: #D8D4CC;
          padding: 12px 14px;
          font-family: 'Georgia', serif;
          font-size: 14px;
          border-radius: 6px;
          resize: vertical;
          transition: border-color 0.2s;
          line-height: 1.5;
        }
        .field-input:focus {
          outline: none;
          border-color: #3A5888;
          background: #161828;
        }
        .field-input.prefilled { border-color: #2A4830; background: #111F18; color: #C8D8C0; }
        .field-input.prefilled:focus { border-color: #3A6840; }
        .field-input::placeholder { color: #3A4060; font-style: italic; }

        .step-card {
          background: #111420;
          border: 1px solid #1A2040;
          border-radius: 10px;
          padding: 28px 30px;
          margin-bottom: 20px;
          transition: border-color 0.2s;
        }
        .step-card:hover { border-color: #2A3560; }

        .copy-btn {
          background: #1C3A6C;
          border: 1px solid #2A5090;
          color: #A8C4E8;
          padding: 12px 24px;
          font-family: 'Georgia', serif;
          font-size: 13px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          cursor: pointer;
          border-radius: 6px;
          transition: all 0.2s;
        }
        .copy-btn:hover { background: #244888; color: #C8DCFF; }
        .copy-btn.success { background: #1A4030; border-color: #2A6040; color: #8CD8A0; }

        .dl-btn {
          background: transparent;
          border: 1px solid #2A3050;
          color: #6878A0;
          padding: 12px 24px;
          font-family: 'Georgia', serif;
          font-size: 13px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          cursor: pointer;
          border-radius: 6px;
          transition: all 0.2s;
        }
        .dl-btn:hover { border-color: #3A4870; color: #8898B8; }

        .prompt-output {
          background: #0A0C14;
          border: 1px solid #1A2040;
          border-radius: 8px;
          padding: 20px;
          font-family: 'Georgia', serif;
          font-size: 14px;
          line-height: 1.8;
          color: #C8C4BC;
          white-space: pre-wrap;
          min-height: 160px;
        }

        .progress-bar {
          height: 3px;
          background: #1A2040;
          border-radius: 2px;
          overflow: hidden;
          margin-bottom: 32px;
        }
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #2E5888, #4E88C8);
          border-radius: 2px;
          transition: width 0.4s ease;
        }

        .tip-box {
          background: #0E1820;
          border-left: 3px solid #2A5888;
          padding: 14px 18px;
          border-radius: 0 6px 6px 0;
          margin: 16px 0;
          font-size: 13px;
          color: #8898B8;
          line-height: 1.6;
        }
        .tip-box strong { color: #6888A8; }
      `}</style>

      {/* Header */}
      <div style={{ borderBottom: "1px solid #1A2040", padding: "32px 0 28px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ fontSize: 11, letterSpacing: "0.16em", color: "#3A5080", textTransform: "uppercase", marginBottom: 12 }}>
            AI Prompt Builder
          </div>
          <h1 style={{ fontSize: 32, fontWeight: "normal", color: "#D8D4CC", lineHeight: 1.2, marginBottom: 10 }}>
            How to Write a Great&nbsp;<span style={{ color: "#7AAAD8", fontStyle: "italic" }}>AI Prompt</span>
          </h1>
          <p style={{ fontSize: 14, color: "#5868A0", lineHeight: 1.6 }}>
            A fill-in guide for ChatGPT, Claude, and Gemini &mdash; no experience needed.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "36px 24px 80px" }}>

        {/* Tabs */}
        <div style={{ display: "flex", marginBottom: 32 }}>
          <button className={`tab-btn ${tab === "general" ? "active" : ""}`} onClick={() => setTab("general")}>
            Learn the basics
          </button>
          <button className={`tab-btn ${tab === "bls" ? "active" : ""}`} onClick={() => setTab("bls")}>
            BLS logo prompt
          </button>
        </div>

        {tab === "general" && (
          <div>
            {/* What is a prompt */}
            <div className="step-card">
              <h2 style={{ fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", color: "#4A6890", marginBottom: 14 }}>
                What is a prompt?
              </h2>
              <p style={{ fontSize: 15, lineHeight: 1.75, color: "#B8B4AC" }}>
                A <strong style={{ color: "#C8D4E4" }}>prompt</strong> is simply the message you type to an AI tool (also called a{" "}
                <strong style={{ color: "#C8D4E4" }}>Large Language Model, or LLM</strong>). Think of it like giving directions to a very
                capable assistant who has never met you and knows nothing about your situation. The more detail you give it,
                the better the result.
              </p>
              <div className="tip-box" style={{ marginTop: 18, marginBottom: 0 }}>
                <strong>The key insight:</strong> An AI is not a mind reader. It will do exactly what you ask, so the more clearly
                you describe what you want, the closer the result will be to what you had in mind.
              </div>
            </div>

            {/* The 5 steps */}
            {SECTIONS.map((s) => (
              <div className="step-card" key={s.id}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 14 }}>
                  <span style={{ fontSize: 28, color: "#1E2A48", fontStyle: "italic", lineHeight: 1 }}>{s.step}</span>
                  <h2 style={{ fontSize: 17, color: "#C8C4BC", fontWeight: "normal" }}>{s.title}</h2>
                </div>
                <p style={{ fontSize: 14, color: "#6878A0", lineHeight: 1.65, marginBottom: 18 }}>{s.desc}</p>
                {s.id === "s1" && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
                    {["Create a logo for...", "Write a paragraph about...", "Summarize this document...", "Make a list of ideas for...", "Explain in simple terms..."].map((ex) => (
                      <span key={ex} style={{ fontSize: 12, background: "#111828", border: "1px solid #1E2A40", padding: "5px 12px", borderRadius: 20, color: "#5878A0" }}>
                        {ex}
                      </span>
                    ))}
                  </div>
                )}
                {s.fields.map((f) => (
                  <div className="field-group" key={f}>
                    <label className="field-label">{LABELS[f]}</label>
                    <textarea
                      className="field-input"
                      rows={2}
                      placeholder={HINTS[f]}
                      disabled
                      style={{ opacity: 0.5, cursor: "not-allowed" }}
                    />
                    <div style={{ fontSize: 11, color: "#2A3850", marginTop: 6, fontStyle: "italic" }}>
                      Fill this in on the "BLS logo prompt" tab to practice.
                    </div>
                  </div>
                ))}
              </div>
            ))}

            <div className="tip-box">
              <strong>Remember:</strong> After the AI responds, you can always follow up. Try: "Can you make it darker?" or
              "Show me a version with more blue." You are always in control of the direction.
            </div>
          </div>
        )}

        {tab === "bls" && (
          <div>
            <p style={{ fontSize: 14, color: "#6878A0", lineHeight: 1.7, marginBottom: 10 }}>
              The fields below are pre-filled with details from your meeting. Edit any of them, then scroll down to see your
              finished prompt ready to copy and paste into the AI.
            </p>
            <div className="tip-box" style={{ marginBottom: 28 }}>
              <strong>Fields in green</strong> are already filled in. <strong>Fields left blank</strong> are things only you
              can answer &mdash; add your preferences there.
            </div>

            {/* Progress */}
            <div style={{ fontSize: 11, color: "#3A4870", marginBottom: 8, letterSpacing: "0.06em", textTransform: "uppercase" }}>
              {filledCount} of {totalCount} fields completed
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${(filledCount / totalCount) * 100}%` }} />
            </div>

            {SECTIONS.map((s) => (
              <div className="step-card" key={s.id}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 10 }}>
                  <span style={{ fontSize: 26, color: "#1E2A48", fontStyle: "italic", lineHeight: 1 }}>{s.step}</span>
                  <h2 style={{ fontSize: 17, color: "#C8C4BC", fontWeight: "normal" }}>{s.title}</h2>
                </div>
                <p style={{ fontSize: 13, color: "#5868A0", lineHeight: 1.6, marginBottom: 18 }}>{s.desc}</p>
                {s.fields.map((f) => (
                  <div className="field-group" key={f}>
                    <label className="field-label">
                      {LABELS[f]}{" "}
                      {PREFILLED[f] ? (
                        <span style={{ color: "#3A6840", marginLeft: 6 }}>&#10003; pre-filled</span>
                      ) : (
                        <span style={{ color: "#886040", marginLeft: 6 }}>&#9650; your input needed</span>
                      )}
                    </label>
                    <textarea
                      className={`field-input ${PREFILLED[f] && values[f] === PREFILLED[f] ? "prefilled" : ""}`}
                      rows={f === "whatFor" ? 3 : 2}
                      placeholder={HINTS[f]}
                      value={values[f]}
                      onChange={(e) => handleChange(f, e.target.value)}
                    />
                  </div>
                ))}
              </div>
            ))}

            {/* Output */}
            <div className="step-card">
              <h2 style={{ fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", color: "#4A6890", marginBottom: 6 }}>
                Your finished prompt
              </h2>
              <p style={{ fontSize: 13, color: "#5868A0", marginBottom: 18, lineHeight: 1.6 }}>
                This is built automatically from your answers above. Copy it and paste it directly into ChatGPT, Claude, or Gemini.
              </p>
              <div className="prompt-output" ref={promptRef}>
                {prompt || (
                  <span style={{ color: "#2A3450", fontStyle: "italic" }}>
                    Fill in at least one field above and your prompt will appear here...
                  </span>
                )}
              </div>

              <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
                <button
                  className={`copy-btn ${copied ? "success" : ""}`}
                  onClick={handleCopy}
                  disabled={!prompt}
                >
                  {copied ? "Copied!" : "Copy prompt"}
                </button>
                <button className="dl-btn" onClick={handleDownloadPDF}>
                  Download as text file
                </button>
              </div>

              <div className="tip-box" style={{ marginTop: 20, marginBottom: 0 }}>
                <strong>What to do next:</strong> Click "Copy prompt" above, then open ChatGPT, Claude, or Gemini, paste it into
                the chat box, and press Enter. The AI will respond with a logo concept. You can then ask it to change anything
                you do not like.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
