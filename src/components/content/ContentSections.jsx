export function ContentSections({ sections }) {
  if (!Array.isArray(sections) || sections.length === 0) return null

  return (
    <div className="prose prose-slate mt-8 max-w-none dark:prose-invert">
      {sections.map((section) => (
        <section key={section.title} className="mb-8">
          {section.title && <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{section.title}</h2>}
          {Array.isArray(section.paragraphs) &&
            section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-slate-600 dark:text-slate-300">
                {paragraph}
              </p>
            ))}
          {Array.isArray(section.bullets) && (
            <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-600 dark:text-slate-300">
              {section.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  )
}