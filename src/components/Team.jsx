import { team } from "../data.js";

export default function Team() {
  return (
    <section id="team" className="section team-section">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow eyebrow-line">The team</p>
          <h2>
            A small team with a <em>big passion</em> for creating.
          </h2>
        </div>

        <div className="team">
          {team.map((member, index) => (
            <article className="member reveal" key={member.name} style={{ transitionDelay: `${index * 100}ms` }}>
              <div className="portrait">
                {member.photo ? (
                  <img src={member.photo} alt={member.name} />
                ) : (
                  <span className="portrait-initial" aria-hidden="true">{member.name.charAt(0)}</span>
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
