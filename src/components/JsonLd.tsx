// Emits a schema.org JSON-LD block. Uses dangerouslySetInnerHTML because
// React escapes text children (" -> &quot;), which would corrupt the JSON
// inside a <script>; "<" is escaped so content can never close the tag.
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}
