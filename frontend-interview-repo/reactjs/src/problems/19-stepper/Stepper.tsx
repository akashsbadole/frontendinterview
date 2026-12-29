import { useState } from "react";

const steps = ["Account", "Profile", "Review"];

export function Stepper() {
  const [step, setStep] = useState(0);

  return (
    <section className="panel">
      <ol className="row" aria-label="Progress">
        {steps.map((label, index) => (
          <li key={label} aria-current={index === step ? "step" : undefined}>
            {index + 1}. {label}
          </li>
        ))}
      </ol>
      <h3>{steps[step]}</h3>
      <div className="row">
        <button disabled={step === 0} onClick={() => setStep((value) => value - 1)}>Previous</button>
        <button disabled={step === steps.length - 1} onClick={() => setStep((value) => value + 1)}>Next</button>
      </div>
      {step === steps.length - 1 && <p role="status">Ready to submit.</p>}
    </section>
  );
}
