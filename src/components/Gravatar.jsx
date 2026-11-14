import { useEffect, useState } from "react";

const sha256 = async (text) => {
  const data = new TextEncoder().encode(text.trim().toLowerCase());
  const buffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

export default function Gravatar({ email, size = 40, className = "", alt = "" }) {
  const [hash, setHash] = useState("");

  useEffect(() => {
    let active = true;
    sha256(email).then((value) => {
      if (active) setHash(value);
    });
    return () => {
      active = false;
    };
  }, [email]);

  if (!hash) return <span className={`inline-block bg-[#E8E8E8] ${className}`} />;

  return <img src={`https://www.gravatar.com/avatar/${hash}?s=${size * 2}&d=identicon`} alt={alt} className={className} />;
}