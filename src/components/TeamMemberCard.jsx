export default function TeamMemberCard({ member }) {
  return (
    <div className="card">
      <div className="member-name">{member.name}</div>
      <div className="member-role">{member.role}</div>
      <div className="member-task-count">
        Tasks Assigned: {member.tasks.length}
      </div>
    </div>
  );
}