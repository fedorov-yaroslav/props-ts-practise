interface UserProfileCardProps {
  name: string;
  email: string;
  avatarUrl?: string;
  role: "admin" | "user" | "guest";
  isOnline: boolean;
  bio?: string;
  age?: number;
  skills?: string[];
}

export const UserProfileCard = ({
  name,
  email,
  avatarUrl = "https://uxwing.com/wp-content/themes/uxwing/download/peoples-avatars/no-profile-picture-icon.png",
  role,
  isOnline,
  bio,
  age,
  skills,
}: UserProfileCardProps) => {
  const displayRoleColor = (role: "admin" | "user" | "guest") => {
    if (role === "admin") {
      return "red";
    } else if (role === "user") {
      return "blue";
    } else {
      return "gray";
    }
  };

  return (
    <div style={{ border: "1px solid black", padding: "1rem", width: "400px" }}>
      <img
        src={avatarUrl}
        alt="avatar"
        style={{ borderRadius: "50%" }}
        width="140px"
      />
      <h4>
        {name}
        {age && `, ${age}`}
      </h4>
      <p>{email}</p>
      <p style={{ color: displayRoleColor(role) }}>{role}</p>
      {isOnline && "🟢"}
      {bio && <p>{bio}</p>}
      {skills && skills.length > 0 && (
        <ul>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      )}
    </div>
  );
};
