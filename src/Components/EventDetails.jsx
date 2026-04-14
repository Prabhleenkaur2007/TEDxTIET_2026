import React, { useEffect } from "react";
import "./EventDetails.css";

const events = [
  { date: "March 2026", title: "Theme Reveal", description: "We announce the official theme for TEDxTIET 2026." },
  { date: "April 2026", title: "Speaker Lineup", description: "Introducing our inspiring speakers from diverse fields." },
  { date: "May 2026", title: "Workshops", description: "Interactive sessions to engage participants before the main event." },
  { date: "June 2026", title: "Main Event", description: "The grand TEDxTIET 2026 conference with talks, performances, and networking." }
];

const EventDetails = () => {
  useEffect(() => {
    const cursor = document.querySelector(".cursor-circle");
    const section = document.querySelector(".event-details");

    if (!cursor || !section) return;

    let mouseX = 0, mouseY = 0;
    let currentX = 0, currentY = 0;

    const moveCursor = (e) => {
      const rect = section.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    const animate = () => {
      currentX += (mouseX - currentX) * 0.15;
      currentY += (mouseY - currentY) * 0.15;
      cursor.style.transform = `translate(${currentX - 110}px, ${currentY - 160}px)`;
      requestAnimationFrame(animate);
    };

    section.addEventListener("mousemove", moveCursor);
    animate();

    return () => {
      section.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <section className="event-details" id="event">
      <div className="cursor-circle"></div>

      <h2 className="event-title">Event Details</h2>
      <p className="event-tagline">Milestones leading to TEDxTIET 2026</p>

      <div className="timeline">
        {events.map((event, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-date">{event.date}</div>
            <div className="timeline-content">
              <h3>{event.title}</h3>
              <p>{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EventDetails;