import { useRef, useState } from "react";
import "./App.css";

export default function App() {
  const [userName, setUserName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const [gender, setGender] = useState("male"); // default male like photo
  const [hobbie, setHobbies] = useState([]);
  const [role, setRole] = useState("general staff");

  // ✅ toggle view (form vs submit)
  const [isSubmitted, setIsSubmitted] = useState(false);

  // ✅ hobbies list + ref mapping (as hint)
  const hobbiesList = [
    { value: "music", label: "Music" },
    { value: "movies", label: "Movies" },
    { value: "plastic models", label: "Plastic Models" },
  ];
  const hobbyRef = useRef([]);

  function onHobbieChange(e) {
    const value = e.target.value;
    const checked = e.target.checked;

    if (checked) setHobbies((prev) => [...prev, value]);
    else setHobbies((prev) => prev.filter((h) => h !== value));
  }

  function onSubmit(e) {
    e.preventDefault();
    setIsSubmitted(true);
  }

  function onBack() {
    setIsSubmitted(false);
  }

  return (
    <div className="page">
      <div className="card">
        {!isSubmitted ? (
          <form onSubmit={onSubmit}>
            {/* Username */}
            <div className="field">
              <label>Username</label>
              <div className="inputWrap">
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                />
                <span className="redBox">...</span>
              </div>
            </div>

            {/* Firstname */}
            <div className="field">
              <label>Firstname</label>
              <div className="inputWrap">
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
                <span className="redBox">...</span>
              </div>
            </div>

            {/* Lastname */}
            <div className="field">
              <label>Lastname</label>
              <div className="inputWrap">
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
                <span className="redBox">...</span>
              </div>
            </div>

            {/* Gender */}
            <div className="field">
              <div className="sectionTitle">Gender</div>
              <label className="option">
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={gender === "male"}
                  onChange={(e) => setGender(e.target.value)}
                />
                Male
              </label>
              <label className="option">
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={gender === "female"}
                  onChange={(e) => setGender(e.target.value)}
                />
                Female
              </label>
              <label className="option">
                <input
                  type="radio"
                  name="gender"
                  value="other"
                  checked={gender === "other"}
                  onChange={(e) => setGender(e.target.value)}
                />
                Other
              </label>
            </div>

            {/* Hobbies */}
            <div className="field">
              <div className="sectionTitle">Hobbies</div>

              {hobbiesList.map((item, index) => (
                <label className="option" key={item.value}>
                  <input
                    type="checkbox"
                    id={item.value}
                    name="hobbies"
                    value={item.value}
                    checked={hobbie.includes(item.value)}
                    onChange={onHobbieChange}
                    ref={(el) => (hobbyRef.current[index] = el)}
                  />
                  {item.label}
                </label>
              ))}
            </div>

            {/* Role */}
            <div className="field">
              <div className="sectionTitle">Role</div>
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="general staff">General Staff</option>
                <option value="developer">Developer</option>
                <option value="system analyst">System Analyst</option>
              </select>
            </div>

            {/* Submit button under form */}
            <button className="btn" type="submit">
              Submit
            </button>
          </form>
        ) : (
          <div>
            <div className="submitTitle">Submit Data</div>

            <div className="submitText">
              <div>
                Username: <span className="red">{userName || "-"}</span>
              </div>
              <div>
                Firstname: <span className="red">{firstName || "-"}</span>
              </div>
              <div>
                Lastname: <span className="red">{lastName || "-"}</span>
              </div>
              <div>
                Gender: <span className="red">{gender || "-"}</span>
              </div>
              <div>
                Hobbies:{" "}
                <span className="red">
                  {hobbie.length ? hobbie.join(", ") : "-"}
                </span>
              </div>
              <div>
                Role: <span className="red">{role || "-"}</span>
              </div>
            </div>

            <button className="btn" type="button" onClick={onBack}>
              Back to form
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
