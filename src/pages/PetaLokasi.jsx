import { useMemo, useState } from "react";
import { Clock, ExternalLink, MapPin, Navigation, Phone, Search } from "lucide-react";

import { mapLocations } from "../data/bankSampah";

function buildMapUrl(query) {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

function buildDirectionUrl(query) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

export default function PetaLokasi() {
  const [selectedLocation, setSelectedLocation] = useState(mapLocations[0]);
  const [query, setQuery] = useState("");

  const filteredLocations = useMemo(() => {
    const keyword = query.toLowerCase();

    return mapLocations.filter((item) =>
      [item.name, item.type, item.address].join(" ").toLowerCase().includes(keyword),
    );
  }, [query]);

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <p className="eyebrow">Google Maps</p>
          <h1>Peta Lokasi Bank Sampah</h1>
        </div>
      </div>

      <section className="map-layout">
        <div className="map-sidebar">
          <label className="search-box map-search">
            <Search size={18} />
            <input
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari lokasi"
              value={query}
            />
          </label>

          <div className="location-list">
            {filteredLocations.map((item) => (
              <button
                className={`location-item${selectedLocation.id === item.id ? " active" : ""}`}
                key={item.id}
                onClick={() => setSelectedLocation(item)}
                type="button"
              >
                <span className="location-pin">
                  <MapPin size={18} />
                </span>
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.address}</small>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="map-panel">
          <iframe
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={buildMapUrl(selectedLocation.query)}
            title={`Google Maps ${selectedLocation.name}`}
          />
        </div>
      </section>

      <section className="content-panel">
        <div className="section-header">
          <div>
            <h2>{selectedLocation.name}</h2>
            <p>{selectedLocation.type}</p>
          </div>
          <a
            className="primary-link"
            href={buildDirectionUrl(selectedLocation.query)}
            rel="noreferrer"
            target="_blank"
          >
            <Navigation size={18} />
            Rute
          </a>
        </div>

        <div className="map-detail-grid">
          <div>
            <MapPin size={18} />
            <span>{selectedLocation.address}</span>
          </div>
          <div>
            <Clock size={18} />
            <span>{selectedLocation.hours}</span>
          </div>
          <div>
            <Phone size={18} />
            <span>{selectedLocation.phone}</span>
          </div>
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedLocation.query)}`} rel="noreferrer" target="_blank">
            <ExternalLink size={18} />
            <span>Buka di Google Maps</span>
          </a>
        </div>
      </section>
    </div>
  );
}
