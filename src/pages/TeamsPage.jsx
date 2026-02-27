import { useStore } from "../store";
import TeamMemberCard from "../components/TeamMemberCard";
import AddMemberForm from "../components/AddMemberForm";

export default function TeamsPage() {
  const members = useStore((state) => state.members);

  return (
    <div>
      <h2 className="section-title">Team Overview</h2>

<AddMemberForm />

<div className="grid grid-2">
  {members.map((member) => (
    <TeamMemberCard key={member.id} member={member} />
  ))}
</div>
    </div>
  );
}