import TeamCard from "../cards/TeamCard";

export default function Team() {
  return (
    <section className="team_section">
      <div className="container">
        <div className="heading_box">
          <h2 className="jb_heading">Team Member</h2>
          <div className="rte jb_paragraph">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Varius
              sed pharetra dictum neque massa congue
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-[10px] md:gap-[20px]">
          <TeamCard />
          <TeamCard />
          <TeamCard />
          <TeamCard />
        </div>
      </div>
    </section>
  );
}
