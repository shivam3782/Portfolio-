import { useContent } from "../lib/content";
import { safeUrl } from "../lib/api";
import { Arrow } from "../folio/Marks";
export default function SocialLinks() {
  const { profile } = useContent();
  return (
    <div className="outposts">
      {[
        ["GitHub", profile.githubUrl],
        ["LinkedIn", profile.linkedinUrl],
      ].map(
        ([label, url]) =>
          safeUrl(url) && (
            <a key={label} href={url} target="_blank" rel="noopener noreferrer">
              {label}
              <Arrow />
            </a>
          ),
      )}
    </div>
  );
}
