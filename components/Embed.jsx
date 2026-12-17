// Drop anything embeddable into a slide: a video, a form, a map, a dashboard.
//
//   <Embed src="https://www.youtube.com/embed/VIDEO_ID" title="Ad preview" />
//   <Embed src="https://form.jotform.com/123456789" title="Quote form" height={560} />
//
// Or pass raw HTML from a provider's "embed code" box:
//   <Embed html={`<iframe src="..." ...></iframe>`} />
export default function Embed({ src, html, title = "Embedded content", height = 480, style }) {
  if (html) {
    return <div className="embed" style={{ height, ...style }} dangerouslySetInnerHTML={{ __html: html }} />;
  }
  return (
    <div className="embed" style={{ height, ...style }}>
      <iframe
        src={src}
        title={title}
        loading="lazy"
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture; clipboard-write"
        allowFullScreen
      />
    </div>
  );
}
