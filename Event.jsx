import { useState } from "react";

function Event() {
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([
    { text: "Hi Malavika! 👋", me: false },
    { text: "Hi Santa! Merry Christmas 🎄", me: true },
   { text: "Gift ready ah irukku 🎁", me: false },
   
  ]);

  const send = () => {
    if (msg === "") return;
    setChat([...chat, { text: msg, me: true }]);
    setMsg("");
    setTimeout(() => {
      setChat(prev => [...prev, { text: "Merry Christmas! 🎅🎁", me: false }]);
    }, 1000);
  };

  // Join Event Click
  const joinEvent = () => {
    setChat(prev => [...prev, 
      { text: "I Joined Christmas Event 🎄", me: true }
    ]);
    setTimeout(() => {
      setChat(prev => [...prev, { text: "Welcome Malavika! Seat confirm ✅🎅", me: false }]);
    }, 1000);
    document.getElementById("whatsapp").scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      <style>{`
        @keyframes bounceSanta {
          0%,100% { transform: translateY(0) rotate(-5deg); }
          50% { transform: translateY(-12px) rotate(5deg); }
        }
        @keyframes popMsg {
          from { transform: scale(0.5); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .santa-anim { animation: bounceSanta 1s infinite; }
        .msg-anim { animation: popMsg 0.3s ease; }
      `}</style>

      <div className="text-center text-white p-4" style={{backgroundColor:'#d63333'}}>
        <h1>🎄 Merry Christmas 🎅</h1>
        <p>Christmas Event - 25th December | 5 PM Onwards</p>

        <div id="myCarousel" className="carousel slide mx-auto" data-bs-ride="carousel" style={{maxWidth:'600px'}}>
          <div className="carousel-inner rounded">
            <div className="carousel-item active">
              <img src="https://images.unsplash.com/photo-1512389142860-9c449e58a543" className="d-block w-100" style={{height:'300px', objectFit:'cover'}} />
              <div className="carousel-caption"><h3>🎄 Christmas Tree</h3></div>
            </div>
            <div className="carousel-item" style={{background:'linear-gradient(#aee9ff, white)', height:'300px'}}>
              <div className="d-flex flex-column align-items-center justify-content-center h-100">
                <div style={{fontSize:'25px'}}>❄️ ⛄ ❄️ ☃️ ❄️</div>
                <img src="https://images.unsplash.com/photo-1545048702-79362596cdc9" className="rounded-circle my-2 santa-anim" style={{width:'160px', height:'160px', objectFit:'cover', border:'5px solid #0dcaf0'}} />
                <h3 style={{color:'#055160'}}>⛄ Snowman Theme 🎅 Santa</h3>
              </div>
            </div>
            <div className="carousel-item">
              <img src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f" className="d-block w-100" style={{height:'300px', objectFit:'cover'}} />
              <div className="carousel-caption"><h3>🎁 Gifts</h3></div>
            </div>
          </div>
          <button className="carousel-control-prev" data-bs-target="#myCarousel" data-bs-slide="prev"><span className="carousel-control-prev-icon"></span></button>
          <button className="carousel-control-next" data-bs-target="#myCarousel" data-bs-slide="next"><span className="carousel-control-next-icon"></span></button>
        </div>

        {/* Join Event Button - Click Work */}
        <button className="btn btn-success btn-lg mt-3" onClick={joinEvent}>Join Event 🎄</button>
      </div>

      <div className="container p-4" id="whatsapp">
        <h2 className="text-center mb-3">💬 WhatsApp Clone</h2>
        <div className="card mx-auto" style={{maxWidth:'450px'}}>
          <div className="card-header text-white d-flex align-items-center" style={{backgroundColor:'#075e54'}}>
            <img src="https://images.unsplash.com/photo-1545048702-79362596cdc9" className="rounded-circle me-2 santa-anim" style={{width:'45px', height:'45px', objectFit:'cover', border:'2px solid white'}} />
            <div><b>Santa Claus 🎅</b><br/><small>online</small></div>
          </div>

          {/* Normal WhatsApp Message Box */}
          <div className="card-body" style={{backgroundColor:'#ece5dd', height:'300px', overflowY:'auto'}}>
            {chat.map((c, i) => (
              <div key={i} className="d-flex mb-2 msg-anim" style={{justifyContent: c.me ? 'flex-end' : 'flex-start'}}>
                {!c.me && (
                  <img src="https://images.unsplash.com/photo-1545048702-79362596cdc9" className="rounded-circle me-1 santa-anim" style={{width:'30px', height:'30px', objectFit:'cover'}} />
                )}
                <div className="p-2 rounded shadow-sm" style={{maxWidth:'70%', backgroundColor: c.me ? '#dcf8c6' : 'white', color:'black'}}>
                  {c.text} {c.me && <small className="text-primary">✓✓</small>}
                </div>
              </div>
            ))}
          </div>

          <div className="card-footer d-flex">
            <input className="form-control me-2" placeholder="Type a message" value={msg}
                   onChange={(e) => setMsg(e.target.value)}
                   onKeyDown={(e) => e.key === "Enter" && send()} />
            <button className="btn text-white" style={{backgroundColor:'#25d366'}} onClick={send}>➤</button>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Event;