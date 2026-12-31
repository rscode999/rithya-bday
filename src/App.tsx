
import { useEffect, useState } from "react";
import "./App.css";


function Background() {
  return (
    <div className="background">
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />
      <div className="background-glow glow-three" />

      {Array.from({ length: 35 }).map((_, i) => (
        <span
          key={i}
          className="background-sparkle"
          style={{
            left: `${(i * 37 + 11) % 100}%`,
            top: `${(i * 61 + 7) % 100}%`,
            animationDelay: `${(i % 8) * 0.5}s`,
            animationDuration: `${2 + (i % 4)}s`,
          }}
        >
          ✧
        </span>
      ))}
    </div>
  );
}



function RandomPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const imagePath = `${import.meta.env.BASE_URL}img.png`;

  useEffect(() => {
    const img = new Image();
    img.src = imagePath;

    img.onload = () => {
      setIsLoaded(true);
    };

    img.onerror = () => {
      console.error("Failed to load popup image:", imagePath);
    };

    // First appearance after 5 seconds
    const initialTimer = setTimeout(() => {
      setIsVisible(true);
    }, 5000);

    // Reappear every 35 seconds
    const repeatTimer = setInterval(() => {
      setIsVisible(true);
    }, 35000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(repeatTimer);
      img.onload = null;
      img.onerror = null;
    };
  }, [imagePath]);

  if (!isVisible || !isLoaded) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <button
          className="popup-close"
          onClick={() => setIsVisible(false)}
          aria-label="Close popup"
        >
          X
        </button>

        <img src={imagePath} alt="Popup" />
      </div>
    </div>
  );
}




export default function Home(): React.JSX.Element {
  useEffect(() => {
    document.title = "omg im so cute";
  }, []);

  return (
    <>
      <Background />
      <RandomPopup />

      <main id="home" className="main-content">

        {/* HERO */}
        <section className="hero-section">
          <div className="hero-decoration hero-decoration-left">
            ✧
          </div>
          <div className="hero-decoration hero-decoration-right">
            ♡
          </div>

          <p className="hero-pretitle">
            ✦ π = 3 = e ✦
          </p>

          <h1 className="hero-title">
            <span className="hero-script">
              Rithya Sriram
            </span>
          </h1>

          <p className="about-text">
            hello hello! im so cute! (acutally i *THINK* im cute but im relaly delulu.)
          </p>
          <p>
            i have random dance parites for no reason. you know, im just a girl 🫶 anyway...
          </p>

          <div className="hero-divider">
            <span>♡</span> ✧ ───────── ✧ <span>♡</span>
          </div>

        </section>

        {/* ABOUT */}
        <section id="about" className="section border-top">
          <div className="section-heading">
            <span className="section-eyebrow">
              ✧ heyyyyyyyyyy ✧
            </span>
            <h2 className="section-title">A Little About Me</h2>
          </div>


          <div className="about-description">

            <p className="about-text">
              liek, you know, im just so cute. no matter what you do to me, i always feel cute!
            </p>

            <p className="about-text">
              i have a severe coffee addictoin. i only drink 8 cups of coffee per day. but what can a girl do? 💖
              im so cute so it dosent matter. im just a cutie patootie.
            </p>

            <img src={`${import.meta.env.BASE_URL}img2.png`} alt="you are a cutie patootie"/>

            <div className="about-signature">
              <span>now give me more coffee</span>
              <span className="signature-heart">♡</span>
            </div>
          </div>
        </section>


        {/* LIKES */}
        <section id="likes" className="section border-top">
          <div className="section-heading">
            <span className="section-eyebrow">
              ✧ heyyyyyyyyyy ✧
            </span>
            <h2 className="section-title">My Favrotie Things</h2>
          </div>


          <div className="about-description">

            <span className="section-subheader">
              ✧ PEANUTS ✧
            </span>

            <p className="about-text">
              omg i even love the smell of peanuts. theyre so good. yum! 🫶
            </p>

            <p className="about-text">
              i even liek sweet potatos.
            </p>

            <img src={`${import.meta.env.BASE_URL}peanut.png`} alt="peanuts"></img>

            <br/>
            <br/>

            <span className="section-subheader">
              ✧ CODING ✧
            </span>

            <p className="about-text">
              i absoltely fell in love with coding in my CS2110 (object oriented programming) class.
              my prof, curran mulhburger, was so interesting and entertraing.
              i also loved walker white from my intro to python class.
              dont get me started on assembly language!
            </p>

            <p className="about-text">
              my favroite programming language is java. i also really want to learn C++ because some really cool kid
              said i should learn it.
            </p>

            <img src={`${import.meta.env.BASE_URL}java.png`}  alt="java"></img>

            <div className="about-signature">
              <span>i relaly need more coffee</span>
              <span className="signature-heart">♡</span>
            </div>
          </div>
        </section>


        {/* DISLIKES */}
        <section id="dislikes" className="section border-top">
          <div className="section-heading">
            <span className="section-eyebrow">
              ✧ frizzy time ✧
            </span>
            <h2 className="section-title">My Least Favoiore Things</h2>
          </div>


          <div className="about-description">

            <span className="section-subheader">
              ✧ DANCE PARTIES ✧
            </span>

            <p className="about-text">
              dnace parties are a waste of time.
            </p>

            <br/>
            <br/>

            <span className="section-subheader">
              ✧ GOING OUT ✧
            </span>

            <img src={`${import.meta.env.BASE_URL}party.jpeg`} alt='going out' style={{'width': '25vw', 'height': '45vh'}}/>

            <p className="about-text">
              why get drunk when you can do coding? i will just get joint pain anyway.
            </p>

            <br/>
            <br/>

            <span className="section-subheader">
              ✧ MATH ✧
            </span>

            <img src={`${import.meta.env.BASE_URL}graph.png`} alt='graph theory' style={{'width': '45vw', 'height': '35vh'}}/>

            <p className="about-text">
              graph thoery sucks. ORIE is terrible. coding is way better!
            </p>

            <br/>
            <br/>

            <span className="section-subheader">
              ✧ SABRINA CARPENTER ✧
            </span>

            <img src={`${import.meta.env.BASE_URL}sabrina.png`} alt='graph theory' style={{'width': '25vw', 'height': '45vh'}}/>

            <p className="about-text">
              i really hate sarbina crapenter. ever since i was a little kid seeing her on disney channel.
              when she became mianstream i really started to hate her.
              my worst nightmare is to have to go to her concert.
              thats that me espresso
            </p>

            <br/>
            <br/>

            <span className="section-subheader">
              ✧ YAP SESSIONS ✧
            </span>

            <img src={`${import.meta.env.BASE_URL}help.png`} alt='emergency yap session' style={{'width': '40vw', 'height': '25vh'}}/>

            <p className="about-text">
              omg liek i totally hate being stuck on the phone for six hours straight.
              i know the people on the phone are cutie patooties (unlike me) but i still hate it.
              i really need to get my work done early.
            </p>

            <div className="about-signature">
              <span>pi equals 3</span>
              <span className="signature-heart">♡</span>
            </div>
          </div>
        </section>


        {/* MOMENTS */}
        <section id="moments" className="section border-top">
          <div className="section-heading">
            <span className="section-eyebrow">
              ✧ pi equals 3 ✧
            </span>
            <h2 className="section-title">Iconic Moments</h2>
          </div>


          <div className="about-description">

            <span className="section-subheader">
              me getting sniped
            </span>
            <img src={`${import.meta.env.BASE_URL}snipe.jpeg`} alt="snipe" style={{'width': '45vw', 'height': '65vh'}}/>
            <p className="about-text">
              i got sniped in statler hall in the one time i acutally got work done
            </p>

            <br/>
            <br/>

            <span className="section-subheader">
              wow, i look hot
            </span>
            <img src={`${import.meta.env.BASE_URL}ilookhot.png`} alt="i look so hot" style={{'width': '45vw', 'height': '65vh'}}/>
            <p className="about-text">
              i like staring at myself in videos. wow, i look so hot!
            </p>

            <br/>
            <br/>

            <span className="section-subheader">
              filler
            </span>
            <img src={`${import.meta.env.BASE_URL}filler.jpg`} alt="i look so hot" style={{'width': 'vw', 'height': '65vh'}}/>
            <p className="about-text">
              i said im so good at filler but i couldnt beat a filler noob. i just like to win in filler but not this time. i still cant get over this.
            </p>

            <br/>
            <br/>

            <span className="section-subheader">
              going out
            </span>
            <img src={`${import.meta.env.BASE_URL}gayhere.jpeg`} alt="going out" style={{'width': '35vw', 'height': '65vh'}}/>
            <p className="about-text">
              i found this funny sign and took a picture under it. i could baerly walk straight but who cares?
              good vibes. its all about having fun, espceially if its your last semester at school.
            </p>

            <br/>
            <br/>


            <span className="section-subheader">
              i love angelina since i was a sperm
            </span>
            <img src={`${import.meta.env.BASE_URL}sperm.png`} alt="i love angelina since i was a sperm" style={{'width': '25vw', 'height': '65vh'}}/>
            <p className="about-text">
              i got so drunk that i confessed my love for angelina. 🫰 i drank three shots of tequila at once. then i said i loved her since she was a sperm.
            </p>
            <p className="about-text">
              wiat, i think we lost the card game.
            </p>
            <p className="about-text">
              im having a great time! *barfs in toilet*
            </p>


            <div className="about-signature">
              <span>pi equals 3</span>
              <span className="signature-heart">♡</span>
            </div>
          </div>
        </section>
  

        <footer className="footer">
          <div className="footer-decoration">
            ✧ ─── ♡ ─── ✧
          </div>

          <p>
            happy birthday. i hope you get poofy hair
          </p>

          <a href="#home" className="back-to-top">
            Back to top ↑
          </a>
        </footer>
      </main>
    </>
  );
}
