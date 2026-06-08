"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const images = [
  "/images/hero-1.jpg",
  "/images/hero-2.jpg",
  "/images/hero-3.jpg",
];

export default function HomePage() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="page">
      {/* HERO */}
      <section className="hero">
        <div className="hero-text">
          <h1 className="hero-title">
            Studio Legale <span className="gradient">Obliquo</span>
          </h1>
          <p className="hero-subtitle">
            Strategia, tutela e visione per il tuo futuro legale.
          </p>

          <div className="buttons">
            <button className="btn-3d primary">Prenota una consulenza</button>
            <button className="btn-3d ghost">Scopri i servizi</button>
          </div>
        </div>

        <div className="carousel">
          <div className="carousel-frame">
            <Image
              src={images[index]}
              alt="Carosello"
              fill
              className="carousel-img"
            />
          </div>

          <div className="dots">
            {images.map((_, i) => (
              <button
                key={i}
                className={`dot ${i === index ? "active" : ""}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Parliamo del tuo caso</h2>
        <form
          className="contact-form"
          onSubmit={async (e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);

            await fetch("/api/contact", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                name: data.get("name"),
                email: data.get("email"),
                message: data.get("message"),
              }),
            });

            alert("Messaggio inviato!");
            e.target.reset();
          }}
        >
          <input name="name" placeholder="Nome" required />
          <input name="email" type="email" placeholder="Email" required />
          <textarea name="message" placeholder="Messaggio" />
          <button className="btn-3d primary">Invia</button>
        </form>
      </section>
    </div>
  );
}
