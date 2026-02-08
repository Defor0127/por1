export default function Contact() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
      <div>
        <p className="font-sans text-sm text-current/70 mb-2">
          함께 작업해보고 싶으시다면
        </p>
        <a
          href="mailto:hello@example.com"
          className="font-display font-bold text-2xl sm:text-3xl md:text-4xl hover:opacity-70 transition-opacity"
        >
          hello@example.com
        </a>
      </div>
      <ul className="font-sans text-sm text-current/70 flex flex-wrap gap-6 sm:gap-8">
        <li><a href="#" className="hover:opacity-100 transition-opacity">Instagram</a></li>
        <li><a href="#" className="hover:opacity-100 transition-opacity">Behance</a></li>
        <li><a href="#" className="hover:opacity-100 transition-opacity">LinkedIn</a></li>
      </ul>
    </div>
  )
}
