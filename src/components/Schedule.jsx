import { Clock3 } from "lucide-react";
import "../styles/schedule.css";

const schedule = [
  { name: "Inauguration", time: "9:00 AM – 10:00 AM", featured: true },
  { name: "Paper Presentation", time: "10:15 AM – 11:45 AM", number: "01" },
  { name: "Title Event", time: "12:00 PM – 1:30 PM", number: "02" },
  { name: "Dual Adaptune", time: "2:00 PM – 3:30 PM", number: "03" },
  { name: "Treasure Hunt", time: "11:30 AM – 2:00 PM", number: "04" },
  { name: "Start Music", time: "11:00 AM – 1:30 PM", number: "05" },
  { name: "Prompt Image", time: "2:00 PM – 3:30 PM", number: "06" },
  { name: "Code Switch", time: "10:30 AM – 12:00 PM", number: "07" },
  { name: "Tech Chareds", time: "11:30 AM – 1:00 PM", number: "08" },
  { name: "Valedictory & Prize Distribution", time: "3:45 PM – 4:45 PM", featured: true }
];

export default function Schedule() {
  return (
    <section className="schedule-section content-section section-shell" id="schedule">
      <div className="section-heading">
        <div>
          <p className="eyebrow">PLAN YOUR DAY</p>
          <h2>Event <span>schedule.</span></h2>
        </div>
        <p className="section-intro">A full day of ideas, challenges and celebration. Find your event and be there on time.</p>
      </div>

      <div className="schedule-list">
        {schedule.map((item) => (
          <article className={`schedule-row${item.featured ? " schedule-featured" : ""}`} key={item.name}>
            <div className="schedule-event">
              {item.number && <span className="schedule-number">{item.number}</span>}
              <h3>{item.name}</h3>
            </div>
            <div className="schedule-time"><Clock3 size={16} /><span>{item.time}</span></div>
          </article>
        ))}
      </div>
    </section>
  );
}
