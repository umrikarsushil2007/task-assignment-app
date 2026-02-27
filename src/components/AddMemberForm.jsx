import { useState } from "react";
import { useStore } from "../store";

export default function AddMemberForm() {
  const addMember = useStore((state) => state.addMember);

  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !role.trim()) return;

    addMember(name, role);

    setName("");
    setRole("");
  };

  return (
    <form className="assignment-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Member Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <button className="primary">Add Member</button>
    </form>
  );
}