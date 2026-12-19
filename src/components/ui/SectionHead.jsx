import { Link } from "react-router-dom";

/** Section title with intro text and an optional text link on the right. */
export default function SectionHead({ id, title, intro, link, as: Tag = "h2" }) {
  return (
    <div className="head" data-reveal>
      <div>
        <Tag id={id} className="h2">{title}</Tag>
        {intro && <p>{intro}</p>}
      </div>
      {link && <Link className="tlink" to={link.to}>{link.label}</Link>}
    </div>
  );
}
