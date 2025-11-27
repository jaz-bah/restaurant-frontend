import React from "react";

export default function TeamCard() {
  return (
    <div className="team_card">
      <div className="head">
        <div className="imgbox">
          <img src="/image/team.png" alt="" />
        </div>
      </div>
      <div className="body">
        <h2 className="title">Mark Henry</h2>
        <h3 className="role">Owner</h3>
      </div>
    </div>
  );
}
