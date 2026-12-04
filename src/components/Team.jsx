import { team } from "../data.js";

export default function Team() {
  return (
    <section id="team" className="section">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow">Our team</p>
          <h2>
            A small team with a <span className="gold">big passion.</span>
          </h2>
        </div>

        <div className="team">
          {team.map((member) => (
            <article className="member reveal" key={member.name}>
              <div className="member-avatar">
                {member.photo ? (
                  <img src={member.photo} alt={member.name} />
                ) : (
                  <span aria-hidden="true">{member.name.charAt(0)}</span>
                )}
              </div>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
