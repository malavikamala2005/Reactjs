import React, { useState } from "react";

function Instagram() {
  const [page, setPage] = useState("home"); // home / reels

  const stories = [
    { name: "mala", img: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800" },
    { name: "priya", img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800" },
    { name: "arun", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800" },
    { name: "divya", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800" },
    { name: "karthik", img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800" },
    { name: "sneha", img: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800" },
    { name: "vijay", img: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800" },
  ];

  const [posts, setPosts] = useState([
    { id: 1, user: "mala_chettu", profile: stories[0].img, img: stories[2].img, likes: 1250, liked: false, caption: "Mountain vibes 🏔️🌿" },
    { id: 2, user: "priya.sharma", profile: stories[1].img, img: stories[3].img, likes: 890, liked: false, caption: "Beach day 🏖️🌊" },
    { id: 3, user: "arun_kumar", profile: stories[4].img, img: stories[1].img, likes: 2100, liked: false, caption: "Forest walk 🌲🍃" },
  ]);

  const [reels, setReels] = useState([
    { id: 1, user: "mala_chettu", profile: stories[0].img, poster: stories[3].img,
      video: "https://cdn.pixabay.com/video/2019/04/20/22908-332105831_large.mp4",
      likes: 12500, liked: false, caption: "Ocean waves 🌊 #nature #reels" },
    { id: 2, user: "priya.sharma", profile: stories[1].img, poster: stories[1].img,
      video: "https://cdn.pixabay.com/video/2023/07/28/173530-849610807_large.mp4",
      likes: 8900, liked: false, caption: "Forest rain 🌲🌧️ #peace" },
    { id: 3, user: "arun_kumar", profile: stories[2].img, poster: stories[2].img,
      video: "https://cdn.pixabay.com/video/2020/05/25/40130-424930032_large.mp4",
      likes: 21000, liked: false, caption: "Mountain view 🏔️✨ #travel" },
    { id: 4, user: "divya_r", profile: stories[3].img, poster: stories[0].img,
      video: "https://cdn.pixabay.com/video/2022/10/16/135163-761273437_large.mp4",
      likes: 34000, liked: false, caption: "Flower garden 🌸 #beautiful" },
  ]);

  const [storyIndex, setStoryIndex] = useState(null);
  const [seen, setSeen] = useState([]);
  const [muted, setMuted] = useState(true);

  const openStory = (index) => {
    setStoryIndex(index);
    if (!seen.includes(index)) setSeen([...seen, index]);
  };
  const nextStory = () => storyIndex < stories.length - 1 ? openStory(storyIndex + 1) : setStoryIndex(null);
  const prevStory = () => storyIndex > 0 && openStory(storyIndex - 1);

  const toggleLike = (id) => setPosts(posts.map(p =>
    p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p));

  const toggleReelLike = (id) => setReels(reels.map(r =>
    r.id === id ? { ...r, liked: !r.liked, likes: r.liked ? r.likes - 1 : r.likes + 1 } : r));

  return (
    <div className="bg-light min-vh-100">

      {/* Navbar */}
      <nav className="navbar navbar-light bg-white border-bottom sticky-top px-3">
        <span className="navbar-brand fw-bold fs-3" style={{ fontFamily: "cursive", cursor: "pointer" }}
          onClick={() => setPage("home")}>Instagram</span>
        <input className="form-control w-25 d-none d-md-block" placeholder="🔍 Search" />
        <div className="fs-4 d-flex gap-3 align-items-center">
          <span style={{ cursor: "pointer" }} onClick={() => setPage("home")}>🏠</span>
          <span style={{ cursor: "pointer" }} onClick={() => setPage("reels")} title="Reels">🎬</span>
          <span>✈️</span><span>➕</span><span>❤️</span>
          <img src={stories[0].img} className="rounded-circle" width="32" height="32" alt="" style={{ objectFit: "cover" }} />
        </div>
      </nav>

      {/* ============ REELS PAGE ============ */}
      {page === "reels" && (
        <div style={{ height: "calc(100vh - 65px)", overflowY: "scroll", scrollSnapType: "y mandatory", background: "#000" }}>
          {reels.map((reel) => (
            <div key={reel.id} className="d-flex justify-content-center align-items-center"
              style={{ height: "calc(100vh - 65px)", scrollSnapAlign: "start" }}>
              <div className="position-relative" style={{ width: "400px", maxWidth: "100vw", height: "100%" }}>

                <video src={reel.video} poster={reel.poster} autoPlay muted={muted} loop playsInline
                  className="w-100 h-100" style={{ objectFit: "cover" }}
                  onClick={() => setMuted(!muted)}
                  onDoubleClick={() => !reel.liked && toggleReelLike(reel.id)} />

                <span className="position-absolute top-0 end-0 m-3 fs-4" style={{ cursor: "pointer" }}
                  onClick={() => setMuted(!muted)}>{muted ? "🔇" : "🔊"}</span>
                <b className="position-absolute top-0 start-0 m-3 text-white fs-5">Reels</b>

                {/* Right Side Buttons */}
                <div className="position-absolute text-center text-white"
                  style={{ right: "10px", bottom: "90px" }}>
                  <div style={{ cursor: "pointer" }} onClick={() => toggleReelLike(reel.id)}>
                    <div className="fs-2">{reel.liked ? "❤️" : "🤍"}</div>
                    <small>{(reel.likes / 1000).toFixed(1)}K</small>
                  </div>
                  <div className="mt-3"><div className="fs-2">💬</div><small>1,240</small></div>
                  <div className="mt-3"><div className="fs-2">✈️</div><small>Share</small></div>
                  <div className="mt-3 fs-2">🔖</div>
                </div>

                {/* Bottom Caption */}
                <div className="position-absolute bottom-0 start-0 p-3 text-white w-75">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <img src={reel.profile} className="rounded-circle" width="35" height="35" alt="" style={{ objectFit: "cover" }} />
                    <b>{reel.user}</b>
                    <button className="btn btn-outline-light btn-sm rounded-pill">Follow</button>
                  </div>
                  <p className="mb-1">{reel.caption}</p>
                  <small>🎵 Original audio • {reel.user}</small>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}

      {/* ============ HOME PAGE ============ */}
      {page === "home" && (
        <div className="container mt-4">
          <div className="row justify-content-center">
            <div className="col-md-6">

              <div className="d-flex gap-3 overflow-auto bg-white border rounded p-3 mb-4">
                {stories.map((story, index) => (
                  <div key={story.name} className="text-center" onClick={() => openStory(index)} style={{ cursor: "pointer" }}>
                    <img src={story.img} alt=""
                      className={`rounded-circle border border-3 p-1 ${seen.includes(index) ? "border-secondary" : "border-danger"}`}
                      width="65" height="65" style={{ objectFit: "cover" }} />
                    <p className="small mb-0">{story.name}</p>
                  </div>
                ))}
              </div>

              {posts.map((post) => (
                <div key={post.id} className="card mb-4 shadow-sm">
                  <div className="card-header bg-white d-flex align-items-center gap-2">
                    <img src={post.profile} alt="" className="rounded-circle" width="40" height="40" style={{ objectFit: "cover" }} />
                    <b>{post.user}</b><span className="ms-auto">•••</span>
                  </div>
                  <img src={post.img} alt="" className="card-img-top"
                    style={{ height: "400px", objectFit: "cover", cursor: "pointer" }}
                    onDoubleClick={() => !post.liked && toggleLike(post.id)} />
                  <div className="card-body">
                    <div className="fs-4 d-flex gap-3">
                      <span style={{ cursor: "pointer" }} onClick={() => toggleLike(post.id)}>{post.liked ? "❤️" : "🤍"}</span>
                      <span>💬</span><span>✈️</span><span className="ms-auto">🔖</span>
                    </div>
                    <b>{post.likes.toLocaleString()} likes</b>
                    <p className="mb-1"><b>{post.user}</b> {post.caption}</p>
                    <input className="form-control border-0 px-0" placeholder="Add a comment..." />
                  </div>
                </div>
              ))}
            </div>

            <div className="col-md-4 d-none d-md-block">
              <div className="d-flex align-items-center gap-2 mb-3">
                <img src={stories[0].img} className="rounded-circle" width="50" height="50" alt="" style={{ objectFit: "cover" }} />
                <div><b>mala_chettu</b><p className="text-muted small mb-0">Malavika 🌸</p></div>
                <a href="#" className="ms-auto text-decoration-none fw-bold small">Switch</a>
              </div>
              <p className="text-muted fw-bold">Suggested for you</p>
              {stories.slice(3).map((item) => (
                <div key={item.name} className="d-flex align-items-center gap-2 mb-3">
                  <img src={item.img} className="rounded-circle" width="40" height="40" alt="" style={{ objectFit: "cover" }} />
                  <b className="small">{item.name}</b>
                  <a href="#" className="ms-auto text-decoration-none fw-bold small">Follow</a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Story Viewer */}
      {storyIndex !== null && (
        <div className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ background: "rgba(0,0,0,0.9)", zIndex: 9999 }} onClick={() => setStoryIndex(null)}>
          <button className="btn btn-light rounded-circle me-2"
            onClick={(e) => { e.stopPropagation(); prevStory(); }}>◀</button>
          <div className="position-relative" onClick={(e) => e.stopPropagation()} style={{ width: "360px", maxWidth: "90vw" }}>
            <div className="d-flex gap-1 position-absolute top-0 start-0 w-100 p-2" style={{ zIndex: 2 }}>
              {stories.map((_, i) => (
                <div key={i} className="flex-fill rounded"
                  style={{ height: "3px", background: i <= storyIndex ? "white" : "rgba(255,255,255,0.4)" }} />
              ))}
            </div>
            <div className="position-absolute d-flex align-items-center gap-2 p-3 w-100" style={{ top: "10px", zIndex: 2 }}>
              <img src={stories[storyIndex].img} className="rounded-circle" width="35" height="35" alt="" style={{ objectFit: "cover" }} />
              <b className="text-white">{stories[storyIndex].name}</b>
              <span className="text-white ms-auto fs-4" style={{ cursor: "pointer" }} onClick={() => setStoryIndex(null)}>✕</span>
            </div>
            <img src={stories[storyIndex].img} alt="" className="w-100 rounded"
              style={{ height: "600px", maxHeight: "85vh", objectFit: "cover" }} />
          </div>
          <button className="btn btn-light rounded-circle ms-2"
            onClick={(e) => { e.stopPropagation(); nextStory(); }}>▶</button>
        </div>
      )}

    </div>
  );
}

export default Instagram;