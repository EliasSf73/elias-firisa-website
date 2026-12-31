import { contactLinks } from "@/data/site";

export default function Footer() {
  return <footer className="endline">
    <span>© {new Date().getFullYear()} Elias Firisa</span>
    <a href={contactLinks[0].href}>{contactLinks[0].value}</a>
  </footer>;
}
