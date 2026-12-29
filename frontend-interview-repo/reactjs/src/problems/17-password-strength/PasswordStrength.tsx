import { useMemo, useState } from "react";

export function PasswordStrength() {
  const [password, setPassword] = useState("");

  const strength = useMemo(() => {
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
    if (/\d/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    return score;
  }, [password]);

  const labels = ["Empty", "Weak", "Fair", "Good", "Strong"];

  return (
    <section className="panel grid">
      <label htmlFor="password-strength">Password</label>
      <input
        id="password-strength"
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        aria-describedby="password-strength-status"
      />
      <div
        id="password-strength-status"
        role="progressbar"
        aria-label="Password strength"
        aria-valuemin={0}
        aria-valuemax={4}
        aria-valuenow={strength}
      >
        {labels[strength]}
      </div>
    </section>
  );
}
