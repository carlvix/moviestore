import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Search, Play, Download, Crown, Menu, X, ChevronRight, Star,
  Clock3, Film, Bookmark, ArrowDownToLine, Sparkles
} from "lucide-react";
import "./styles.css";

const movies = [
  { id: 1, title: "The Last Horizon", genre: "Adventure", year: 2025, rating: "8.7", duration: "2h 08m", access: "premium", description: "A fearless pilot crosses an unknown frontier to bring a stranded community home. A sweeping adventure about courage, sacrifice and the places we call home.", image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1200&q=85", tag: "NEW RELEASE" },
  { id: 2, title: "Midnight Signal", genre: "Thriller", year: 2024, rating: "8.2", duration: "1h 54m", access: "free", description: "A late-night radio host receives a call that seems to predict events before they happen. One broadcast changes everything.", image: "https://images.unsplash.com/photo-1489599849927-2ee91b4c7c7d?auto=format&fit=crop&w=900&q=85", tag: "TRENDING" },
  { id: 3, title: "Blue Summer", genre: "Romance", year: 2025, rating: "7.9", duration: "1h 46m", access: "free", description: "Two old friends return to their lakeside hometown and discover that some stories deserve a second beginning.", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85" },
  { id: 4, title: "The Quiet Kingdom", genre: "Drama", year: 2023, rating: "8.5", duration: "2h 01m", access: "premium", description: "When a family business is put at risk, three generations must decide what is worth preserving and what must change.", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85", tag: "EDITOR'S PICK" },
  { id: 5, title: "Neon Run", genre: "Action", year: 2025, rating: "8.1", duration: "1h 58m", access: "premium", description: "A courier with one night to deliver a mysterious package races through a city that never sleeps.", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85" },
  { id: 6, title: "Wild Earth", genre: "Documentary", year: 2024, rating: "9.1", duration: "1h 32m", access: "free", description: "An intimate journey through extraordinary landscapes and the wildlife that depends on them.", image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=85", tag: "TOP RATED" },
  { id: 7, title: "Laugh Track", genre: "Comedy", year: 2024, rating: "7.7", duration: "1h 39m", access: "free", description: "A struggling comic accidentally becomes the voice of a generation after a set goes unexpectedly viral.", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=85" },
  { id: 8, title: "Red Planet", genre: "Sci-Fi", year: 2025, rating: "8.4", duration: "2h 12m", access: "premium", description: "The first crewed mission to a distant planet discovers a signal that challenges everything they know.", image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=900&q=85", tag: "COMING SOON" }
];

const genres = ["All", "Action", "Adventure", "Comedy", "Documentary", "Drama", "Romance", "Sci-Fi", "Thriller"];

function App() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");
  const [active, setActive] = useState(null);
  const [saved, setSaved] = useState([]);
  const [notice, setNotice] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const filtered = useMemo(() => movies.filter(movie => {
    const matchesGenre = genre === "All" || movie.genre === genre;
    const matchesQuery = `${movie.title} ${movie.genre} ${movie.year}`.toLowerCase().includes(query.toLowerCase());
    return matchesGenre && matchesQuery;
  }), [genre, query]);

  const notify = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3200);
  };

  const toggleSaved = (id) => setSaved(current =>
    current.includes(id) ? current.filter(item => item !== id) : [...current, id]
  );

  const handleDownload = (movie) => {
    notify(`"${movie.title}" needs an authorized download file before downloads can be enabled.`);
  };

  const hero = movies[0];

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="MovieStore home"><span className="brand-mark">M</span><span>movie<span className="brand-accent">store</span></span></a>
        <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
          <a className="nav-active" href="#home" onClick={() => setMobileMenu(false)}>Home</a>
          <a href="#browse" onClick={() => setMobileMenu(false)}>Discover</a>
          <a href="#premium" onClick={() => setMobileMenu(false)}>Premium</a>
          <a href="#library" onClick={() => setMobileMenu(false)}>My Library</a>
        </nav>
        <div className="top-actions">
          <label className="search-box"><Search size={17}/><input aria-label="Search movies" placeholder="Search movies..." value={query} onChange={e => setQuery(e.target.value)} /></label>
          <button className="avatar" aria-label="Profile">A</button>
          <button className="mobile-menu" aria-label="Toggle menu" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main>
        <section className="hero" id="home" style={{backgroundImage: `linear-gradient(90deg, rgba(7,9,14,.98) 0%, rgba(7,9,14,.82) 42%, rgba(7,9,14,.12) 100%), linear-gradient(0deg, #090b10 0%, transparent 40%), url(${hero.image})`}}>
          <div className="hero-content">
            <div className="eyebrow"><span className="eyebrow-line"/> MOVIESTORE ORIGINALS</div>
            <div className="hero-tag">{hero.tag}</div>
            <h1>{hero.title}</h1>
            <div className="hero-meta"><span className="rating"><Star size={15} fill="currentColor"/> {hero.rating}</span><span>{hero.year}</span><span>{hero.duration}</span><span className="quality">HD</span><span className="premium-pill"><Crown size={12}/> PREMIUM</span></div>
            <p>{hero.description}</p>
            <div className="hero-buttons">
              <button className="primary-btn" onClick={() => setActive(hero)}><Play size={17} fill="currentColor"/> Explore movie</button>
              <button className="secondary-btn" onClick={() => toggleSaved(hero.id)}><Bookmark size={17} fill={saved.includes(hero.id) ? "currentColor" : "none"}/> {saved.includes(hero.id) ? "Saved" : "Add to list"}</button>
            </div>
          </div>
          <div className="hero-counter"><span>01</span><i/> 04</div>
        </section>

        <section className="content-section" id="browse">
          <div className="section-heading">
            <div><div className="eyebrow small">FIND YOUR NEXT FAVORITE</div><h2>Explore movies</h2></div>
            <span className="result-count">{filtered.length} titles</span>
          </div>
          <div className="genre-row">{genres.map(item => <button key={item} className={genre === item ? "genre-chip selected" : "genre-chip"} onClick={() => setGenre(item)}>{item}</button>)}</div>
          <div className="movie-grid">
            {filtered.map(movie => <MovieCard key={movie.id} movie={movie} saved={saved.includes(movie.id)} onOpen={() => setActive(movie)} onSave={() => toggleSaved(movie.id)} />)}
          </div>
          {filtered.length === 0 && <div className="empty-state"><Film size={30}/><h3>No movies found</h3><p>Try another title or category.</p><button className="text-btn" onClick={() => {setQuery(""); setGenre("All");}}>Clear filters</button></div>}
        </section>

        <section className="premium-banner" id="premium">
          <div className="premium-icon"><Crown size={25}/></div>
          <div><div className="eyebrow small">TAKE YOUR MOVIE NIGHTS FURTHER</div><h2>Make room for more stories.</h2><p>Unlock the premium collection with one membership. Pricing and secure checkout will be added before launch.</p></div>
          <button className="premium-btn" onClick={() => notify("Premium checkout is not connected yet. Add a payment provider before launch.")}>Explore Premium <ChevronRight size={17}/></button>
        </section>

        <section className="library-section" id="library">
          <div className="section-heading"><div><div className="eyebrow small">YOUR PERSONAL COLLECTION</div><h2>My watchlist</h2></div><span className="result-count">{saved.length} saved</span></div>
          {saved.length ? <div className="movie-grid">{movies.filter(m => saved.includes(m.id)).map(movie => <MovieCard key={movie.id} movie={movie} saved onOpen={() => setActive(movie)} onSave={() => toggleSaved(movie.id)}/>)}</div> : <div className="library-empty"><Bookmark size={22}/><span>Your watchlist is waiting. Save movies to find them here.</span></div>}
        </section>
      </main>

      <footer><a className="brand footer-brand" href="#"><span className="brand-mark">M</span><span>movie<span className="brand-accent">store</span></span></a><span>Discover something worth watching.</span><span>© 2025 MovieStore</span></footer>

      {active && <div className="modal-backdrop" role="presentation" onClick={() => setActive(null)}><div className="movie-modal" role="dialog" aria-modal="true" aria-label={`${active.title} details`} onClick={e => e.stopPropagation()}>
        <button className="modal-close" aria-label="Close details" onClick={() => setActive(null)}><X/></button>
        <div className="modal-art" style={{backgroundImage: `linear-gradient(0deg, #11141c 0%, transparent 80%), url(${active.image})`}}/>
        <div className="modal-body"><div className="modal-label">{active.access === "premium" ? <><Crown size={13}/> PREMIUM TITLE</> : "FREE TO WATCH"}</div><h2>{active.title}</h2><div className="hero-meta"><span className="rating"><Star size={14} fill="currentColor"/> {active.rating}</span><span>{active.year}</span><span>{active.duration}</span><span>{active.genre}</span></div><p>{active.description}</p><div className="modal-actions"><button className="primary-btn" onClick={() => handleDownload(active)}><Download size={17}/> Download</button><button className="secondary-btn" onClick={() => toggleSaved(active.id)}><Bookmark size={16}/> {saved.includes(active.id) ? "Remove from list" : "Add to list"}</button></div><p className="fine-print">Downloads will be enabled for licensed titles once the secure media library is connected.</p></div>
      </div></div>}
      {notice && <div className="toast"><Sparkles size={16}/>{notice}</div>}
    </div>
  );
}

function MovieCard({ movie, saved, onOpen, onSave }) {
  return <article className="movie-card">
    <button className="poster-button" onClick={onOpen} aria-label={`View ${movie.title} details`}>
      <div className="poster" style={{backgroundImage: `url(${movie.image})`}}>
        {movie.tag && <span className="poster-tag">{movie.tag}</span>}
        <span className={movie.access === "premium" ? "access-badge premium-access" : "access-badge"}>{movie.access === "premium" ? <><Crown size={11}/> PREMIUM</> : "FREE"}</span>
        <span className="poster-play"><Play size={19} fill="currentColor"/></span>
      </div>
    </button>
    <div className="card-info"><div><h3>{movie.title}</h3><p>{movie.year} <span>·</span> {movie.genre}</p></div><button className={saved ? "save-btn saved" : "save-btn"} aria-label={saved ? "Remove from watchlist" : "Save to watchlist"} onClick={onSave}><Bookmark size={17} fill={saved ? "currentColor" : "none"}/></button></div>
    <div className="card-rating"><span><Star size={13} fill="currentColor"/> {movie.rating}</span><span><Clock3 size={12}/> {movie.duration}</span></div>
  </article>;
}

createRoot(document.getElementById("root")).render(<App />);
