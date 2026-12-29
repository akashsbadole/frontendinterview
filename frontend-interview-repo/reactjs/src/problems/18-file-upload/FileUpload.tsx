import { ChangeEvent, useState } from "react";

export function FileUpload() {
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");

  function selectFiles(event: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files ?? []);
    const validFiles = selected.filter((file) => file.type.startsWith("image/"));
    setError(selected.length === validFiles.length ? "" : "Only image files are allowed.");
    setFiles(validFiles);
  }

  return (
    <section className="panel grid">
      <label htmlFor="file-upload">Upload images</label>
      <input
        id="file-upload"
        type="file"
        accept="image/*"
        multiple
        onChange={selectFiles}
      />
      {error && <p role="alert">{error}</p>}
      <ul>{files.map((file) => <li key={`${file.name}-${file.size}`}>{file.name} ({Math.ceil(file.size / 1024)} KB)</li>)}</ul>
    </section>
  );
}
