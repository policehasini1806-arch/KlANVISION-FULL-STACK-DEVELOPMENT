import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [f, setF] = useState({ title: "", skill: "", company: "", location: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => { e.preventDefault(); onSearch(f); };
  const clear = () => { const empty = { title: "", skill: "", company: "", location: "" }; setF(empty); onSearch(empty); };

  return (
    <form className="card searchbar" onSubmit={submit}>
      <input placeholder="Job title" value={f.title} onChange={set("title")} />
      <input placeholder="Skill (e.g. Java)" value={f.skill} onChange={set("skill")} />
      <input placeholder="Company" value={f.company} onChange={set("company")} />
      <input placeholder="Location" value={f.location} onChange={set("location")} />
      <button className="btn">Search</button>
      <button type="button" className="btn grey" onClick={clear}>Clear</button>
    </form>
  );
}
