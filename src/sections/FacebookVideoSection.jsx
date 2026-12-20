import "../App.css";

const videos = [
  {
    id: "1498467585532513",
    title: "SMEC Video 1",
    src: "https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1498467585532513%2F&show_text=false&width=560&t=0",
  },

  {
    id: "2041573136548378",
    title: "SMEC Video 2",
    src: "https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F864665536357760%2F&show_text=false&width=560&t=0",
  },
];

export default function FacebookVideosSection() {
  return (
    <section className="smec-videos-section">
      <div className="smec-videos-container">
        <div className="smec-videos-grid">
          {videos.map((video) => (
            <div className="smec-video-card" key={video.id}>
              <iframe
                src={video.src}
                title={video.title}
                scrolling="no"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
