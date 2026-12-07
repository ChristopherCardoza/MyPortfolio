import { profile } from "@/data/site";

export function Footer() {
  return (
    <footer>
      <div className="container">
        <span>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </span>
      </div>
    </footer>
  );
}
