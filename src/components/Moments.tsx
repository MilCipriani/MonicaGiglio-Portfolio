import { useEffect, useState } from "react";
import corner from "../assets/icons/PolaroidGalleryCorner.svg";

// Public GitHub repo holding momenti.json and the Storage folder with the photos.
const STORAGE_URL = "https://raw.githubusercontent.com/MilCipriani/MonicaGiglio-Storage/main";

type Moment = { image: string; description: string; alt: string };
type Polaroid = Moment & { tilt: number };

export default function Moments() {
  const [polaroids, setPolaroids] = useState<Polaroid[]>([]);

  // Fetched once on mount. Each polaroid gets a random tilt (-2deg to 2deg) here, not
  // during render, so it stays put on re-renders. Newest (last in the JSON) first.
  useEffect(() => {
    const controller = new AbortController();
    fetch(`${STORAGE_URL}/momenti.json`, { signal: controller.signal })
      .then((response) => response.json())
      .then((moments: Moment[]) =>
        setPolaroids(
          moments.map((moment) => ({ ...moment, tilt: Math.random() * 4 - 2 })).reverse(),
        ),
      )
      .catch(() => {}); // aborted or failed: the section stays hidden
    return () => controller.abort();
  }, []);

  // Nothing to show (loading or error): no section, so no empty heading.
  if (polaroids.length === 0) return null;

  return (
    <section className="site-container moments">
      <div className="moments-heading">
        <h2>Momenti</h2>
        <p>Luoghi, incontri e piccoli ricordi che fanno parte del mio percorso.</p>
      </div>
      <div className="moments-gallery">
        <img src={corner} alt="" className="moments-corner moments-corner--top" />
        {polaroids.map((polaroid) => (
          <figure
            key={polaroid.image}
            className="moments-polaroid"
            style={{ rotate: `${polaroid.tilt}deg` }}
          >
            <img src={`${STORAGE_URL}${polaroid.image}`} alt={polaroid.alt} className="moments-img" />
            <figcaption>{polaroid.description}</figcaption>
          </figure>
        ))}
        <img src={corner} alt="" className="moments-corner moments-corner--bottom" />
      </div>
    </section>
  );
}
