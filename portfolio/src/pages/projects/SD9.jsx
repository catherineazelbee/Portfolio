import { useEffect, useState } from 'react'
import Navbar from '../../components/Navbar'
import '../../styles/shared.css'
import '../../styles/showcase.css'

// Character Images
import maxImg from '../../assets/sd9/individual-max.png'
import blairImg from '../../assets/sd9/individual-blair.png'
import kiImg from '../../assets/sd9/individual-ki.png'
import mariImg from '../../assets/sd9/individual-mari.png'
import lewisImg from '../../assets/sd9/individual-lewis.png'

const PASSWORD_HASH = '7a3eef356dd3e8afc45d96ea4a28d514408dcb4a13369e2ef294e8bcf98cb6d1'
const STORAGE_KEY = 'sd9-unlocked'

async function sha256(text) {
  const bytes = new TextEncoder().encode(text)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

function PasswordGate({ onUnlock }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const [checking, setChecking] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setChecking(true)
    const hash = await sha256(password)
    setChecking(false)

    if (hash === PASSWORD_HASH) {
      sessionStorage.setItem(STORAGE_KEY, 'true')
      onUnlock()
    } else {
      setError(true)
      setPassword('')
    }
  }

  return (
    <div className="password-gate">
      <form className="password-form" onSubmit={handleSubmit}>
        <h1>Protected Project</h1>
        <p>Enter the password to view this page.</p>

        <input
          type="password"
          className="password-input"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
            setError(false)
          }}
          placeholder="Password"
          aria-label="Password"
          aria-invalid={error}
          autoComplete="off"
          autoFocus
        />

        {error && (
          <p className="password-error" role="alert">
            Incorrect password. Please try again.
          </p>
        )}

        <button type="submit" className="password-submit" disabled={checking || !password}>
          Enter
        </button>
      </form>
    </div>
  )
}

const OUTLINE_RADIUS = 2
const OUTLINE_ANGLES = Array.from({ length: 16 }, (_, i) => (i * 2 * Math.PI) / 16)

function OutlineFilter() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <filter id="sd9-outline" x="-4%" y="-4%" width="108%" height="108%" colorInterpolationFilters="sRGB">
        <feFlood floodColor="#cdcdcd" result="white" />
        <feComposite in="white" in2="SourceAlpha" operator="in" result="silhouette" />
        {OUTLINE_ANGLES.map((a, i) => (
          <feOffset
            key={i}
            in="silhouette"
            dx={(Math.cos(a) * OUTLINE_RADIUS).toFixed(3)}
            dy={(Math.sin(a) * OUTLINE_RADIUS).toFixed(3)}
            result={`o${i}`}
          />
        ))}
        <feMerge>
          {OUTLINE_ANGLES.map((a, i) => (
            <feMergeNode key={i} in={`o${i}`} />
          ))}
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </svg>
  )
}

function SD9() {
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem(STORAGE_KEY) === 'true'
  )

  // Red/black theme + serif font apply only once unlocked (see body.sd9-theme in showcase.css);
  // the password screen keeps the site's normal look
  useEffect(() => {
    if (!unlocked) return
    document.body.classList.add('sd9-theme')
    return () => document.body.classList.remove('sd9-theme')
  }, [unlocked])

  // Keep this page out of search engines
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => document.head.removeChild(meta)
  }, [])

  return (
    <>
      <Navbar />

      {!unlocked ? (
        <PasswordGate onUnlock={() => setUnlocked(true)} />
      ) : (
        <>
          <OutlineFilter />
          <div className="title">
            <h1>Semihuman Division 9</h1>
            <h5 className="pitch-byline">Original Series Pitch by Catherine Azelby</h5>
          </div>

          <div className="container pitch">
            {/* Content Container */}
            <div className="content-container">
              <div className="project-info-container pitch-section">
                <div className="project-info-text pitch-body pitch-italic">
                  <p>The arrival of a dangerous assassin threatens to uproot the work of semihuman bounty hunters working to save their underground community.</p>
                </div>
              </div>
              <div className="project-info-container pitch-section">
                <h2>Premise</h2>
                <div className="project-info-text pitch-body">
                  <p> Looking almost completely human aside from their black blood, beings known as SEMIHUMANS possess unnatural abilities believed to threaten human social order. Now kept captive by humans deep underground, the remaining semihumans of the DIVISION 9 FACILITY are weak, old, and running low on resources from their human captors. However, a band of amateur semihuman bounty hunters works to improve their community’s underground life.</p>
                  <p> KI, the face of the underground, leads the bounty hunters to complete questionable jobs for a mysterious aboveground benefactor in exchange for resources. Accompanied by LEWIS, the team mechanic and expert fighter, and communications lead MAX, with backup from MARI, these semihumans repeatedly sneak out of the facility to take violent, shady, and morally questionable jobs from the aboveground in exchange for essential resources from their aboveground benefactor.</p>
                  <p> Tensions rise as not every semihuman in the underground supports the work of the bounty hunters. This tension comes to a head with the arrival of BLAIR, a semihuman and freelance assassin who willingly turns herself in to the containment facility to assist in the group’s upcoming jobs. With undeniable skill but ulterior motives, will BLAIR tear apart the facility's last hope for change? </p>
                </div>
              </div>
              <div className="project-info-container pitch-section">
                <h2>Tone & Style</h2>
                <div className="project-info-text pitch-body">
                  <p> SEMIHUMAN: DIVISION 9 is a 12-episode, 20-minute action-mystery with a touch of dark comedy. Think The Suicide Squad meets Arcane, as extreme violence is balanced with the unique politics and morality of the show’s world. Our main characters, with their opposing values, must learn to come together through their shared struggle. Through their missions, the characters reveal more about themselves, and different aspects of their identities, abilities, and backstories clue the audience into the mysteries the show presents. The show would focus on an ensemble of characters, shifting focus throughout seasons with no set ‘main character.’ For Season 1, for example, the main character would be Ki. </p>
                  <p> Stylistically, SEMIHUMAN: DIVISION 9 is a 3D-animated series with stylized 2D elements. The graphic character designs lead the way for explorations of blending 2D stylization and overlays with 3D characters and environments. (The Fairly OddParents: A New Wish, The Mitchells vs. the Machines, Into the Spider-Verse). The show will aim to employ these new techniques to create high-quality television animation while staying cost-effective for production using non-licensed DCCs (Blender, Unreal Engine) for 3D production. </p>
                </div>
              </div>
              <div className="project-info-text pitch-body pitch-italic pitch-centered">
                <p>3D Development to begin in 2027</p>
              </div>
            </div>
            <div className="project-info-container pitch-section">
              <h2>Is This a Superhero Story?</h2>
              <div className="project-info-text pitch-body">
                <p> SEMIHUMAN: DIVISION 9 separates itself from other superhuman narratives through its unique approach to the abilities of its characters. The characters' abilities are extremely limited and are often overshadowed by the characters’ other trained abilities; often, semihumans don’t let their biology determine their fighting styles. KI, for example, can only start small fires in the palms of her hands, not set entire buildings up in flames like a traditional fire-powered superhero. She grapples with this through her fighting skills and physical strength, making up for what she sees as her lackluster semihuman ability. Seeing how KI and the rest of the bounty hunters work around their abilities' limitations will lead to exciting and dynamic fight sequences that showcase the characters' fighting skills along with their ability to think up new ways to use their powers. </p>
              </div>
            </div>
            <div className="title">
              <h1>The World</h1>
            </div>
            <div className="project-info-container pitch-section">
              <h2>THE DIVISION 9 SEMIHUMAN FACILITY</h2>
              <div className="project-info-text pitch-body">
                <p> THE DIVISION 9 SEMIHUMAN FACILITY is the last remaining containment center for the declining population of semihumans made up of captured escapees from the revolution of Division 7, relocated from the terminated Division 8, or those who have lived in Division 9 for the entirety of their lives. Under the remains of an abandoned fracking well in a rural, deserted area of the Northeastern American countryside, the dilapidated facility isn’t the ideal living situation for its semihuman residents. However, the underground semihumans have begun to develop a tight-knit community and culture completely separate from the human world. </p>
                <p> Although there is physical peace between the semihumans and their human captors, the support is extremely limited. The semihumans are given the bare minimum when it comes to food and medicine, only given enough to sustain their community at the bare minimum. Our bounty hunters take it upon themselves to make Division 9 not only more livable, but to strengthen their independence by bringing in more abundant, long-term means of sustainability for their community. As conditions improve with the securing of more food, medicine, and other non-negotiables, the bounty hunters take pieces of the human world to incorporate into their community. Through what they’ve learned aboveground, the semihumans have built a greenhouse, a community center, and a makeshift doctor’s office. By recreating and incorporating human medicine, electronics, and other advancements into their community, the semihumans are pulling away from needing the lackluster support of their human captors.  </p>
              </div>
            </div>
            <div className="project-info-container pitch-section">
              <h2>THE ABOVEGROUND</h2>
              <div className="project-info-text pitch-body">
                <p> THE ABOVEGROUND, as it’s known to semihumans, is anywhere above their underground containment facility. Only the young semihuman bounty hunters get to experience the outside, often leaving the facility for extended periods of time for distant missions. The dwindling semihuman population is well-known to humans above, with their plight being seen as a looming threat of uprising or met with callous indifference and misunderstanding. The bounty hunters are sure to try and blend in above, though having lived most of their lives completely separated from human social norms, they’ll have to hide more than just their blood color to stay unnoticed. </p>
                <p> While the nature of the work is often obscured, the bounty hunters have begun to catch on to the fact that their jobs mostly involve finding, suppressing, or outright expelling the existence of other semihumans in the aboveground. It’s not uncommon for jobs to involve sabotaging pro-semihuman movements or even capturing any semihumans living aboveground. Learning how the aboveground treats semihuman existence will be a journey just as much for our main characters as it is for the audience, and will force the main characters to grapple with their fight for their underground survival over their own principles. </p>
                <p> For real-world reference, the human world will roughly be in the Northeast area, with urban missions taking place in an approximation of Philadelphia and more rural and suburban areas taking inspiration from the rural Pennsylvania area. </p>
              </div>
            </div>
            <div className="title">
              <h1>The Bounty Hunters</h1>
            </div>
            <div className="project-info-container pitch-section">
              <h2>MAX</h2>
              <div className="character-row">
                <div className="character-frame">
                  <img className="character-img" src={maxImg} alt="MAX" />
                </div>
                <div className="project-info-text pitch-body">
                  <p>MAX is a bit aloof but an overall well-meaning guy. His speakerphone eyeball doesn’t offer much for combat, but you can trust he will use it at any chance to record voices, play music, or just do a bad lip-sync act. On the bounty hunter team, Max serves as the team’s communication lead, staying close but off-site and making sure everything goes according to Ki’s plans.</p>
                  <p>Max’s indulgence in the excitement of the aboveground bounty work far outweighs any will he has to make positive change for the Division 9 community. While he’s reserved about his past, Max avoids challenging the status quo of the bounty work due to his time escaping Division 7 and struggling to live aboveground. Since entering Division 9, Max has been able to find solace in his newfound relationships with the other bounty hunters. However, the rising tension of the underground will force Max to confront his role as a bounty hunter and his complicity in what he sees as a comfortable life. </p>
                </div>
              </div>
            </div>
            <div className="project-info-container pitch-section">
              <h2>BLAIR</h2>
              <div className="character-row character-row-reverse">
                <div className="character-frame">
                  <img className="character-img" src={blairImg} alt="BLAIR" />
                </div>
                <div className="project-info-text pitch-body">
                  <p>BLAIR is aggressive, deceptive, competitive, and the newest member of the Semihuman Division 9 bounty team. Despite her self-serving attitude, she is incredibly charming and an expert at getting her way. Since willingly admitting herself to the Division 9 Facility, Blair simply states her motive as ‘joining the team to do what’s right’. Though Blair seemed to relish her life above ground and refusal to cooperate with underground norms, including refusing to divulge her semihuman ability, Blair’s quick lifestyle change is far from well-meaning. With direct orders to accept her into the team from the job provider, Blair’s addition to the team is controversially sudden and hints at her shady connections to the job provider and obscured motives. </p>
                  <p>Having lived among humans her entire life, she is most in tune with the human world and its practices. Whether it’s her extensive beauty routine, knowledge of human social norms, or lack of empathy for the semihuman cause, Blair’s attitude brings the conflicts of the human world underground with her. </p>
                </div>
              </div>
            </div>
            <div className="project-info-container pitch-section">
              <h2>KI</h2>
              <div className="character-row">
                <div className="character-frame">
                  <img className="character-img" src={kiImg} alt="KI" />
                </div>
                <div className="project-info-text pitch-body">
                  <p>KI (KISAKYE) comes from a family of semihumans known for their semihuman activism and powerful fire abilities, and as the last one left in her lineage, the facility looks to her for leadership. Choosing to lead the bounty hunter group, she’s adopted the rational and unfaltering attitude needed to get through the difficult tasks of the job. </p>
                  <p>Ki forces herself to quell any reservations about the bounty work, seeing it as the last remaining hope for the struggling underground. She’s adopted a cold exterior to get through these reservations, as she believes both the expectations of her family name and the struggling semihuman population are up to her to solve. She’s also inherited a lackluster ability, only able to start small fires in the palms of her hands, often instead relying on her trained physique and hand-to-hand combat skills to get through missions. Through the mounting tension of the underground and her own morals, Ki’s tough exterior falters as she learns to grow out of making compromises for perceived comfort and instead make difficult decisions for the good of herself, others, and the semihuman cause.</p>
                </div>
              </div>
            </div>
            <div className="project-info-container pitch-section">
              <h2>MARI</h2>
              <div className="character-row character-row-reverse">
                <div className="character-frame">
                  <img className="character-img" src={mariImg} alt="MARI" />
                </div>
                <div className="project-info-text pitch-body">
                  <p>MARI is a timid and quiet girl, often slipping into the background of any conflict. Staying back with Max on missions, it’s initially unclear what Mari contributes to the team, but Ki is adamant about keeping her around. The secrecy of her semihuman ability is a difficult compromise for Mari, already insecure about her own place in the group. Mari’s passivity keeps her at bay from addressing others’ decisions she takes issue with, but is still working up the confidence to confront them.</p>
                  <p>Mari is most curious about the human world, and tries to learn as much as possible through her collection of DVDs, mostly consisting of 2000s chick flicks, which she’s swiped from the aboveground. These movies give her a warped but somewhat better understanding of the human world as compared to her peers. Mari’s awkward but genuine attempts to mirror what she sees in human media serve as a reflection of both the norms of the human world and the lack of those norms in the underground.</p>
                </div>
              </div>
            </div>
            <div className="project-info-container pitch-section">
              <h2>LEWIS</h2>
              <div className="character-row">
                <div className="character-frame">
                  <img className="character-img" src={lewisImg} alt="LEWIS" />
                </div>
                <div className="project-info-text pitch-body">
                  <p>LEWIS has a never-ending desire to learn how everything around him works, making him our team’s outgoing inventor and mechanic. On top of that, his semihuman ability is extremely combat-effective, allowing him to change his individual gravitational pull: he can stick to impossible surfaces and break the laws of physics with ease. </p>
                  <p>Having lived in underground facilities his entire life and being the main person attempting to replicate human technology underground, Lewie has the closest relationships with the underground community. He’s more in tune with the opposition to the current semihuman reliance on bounty work, but often avoids these discrepancies between his role as a bounty hunter and the discretion of the underground semihumans. Lewis also gets personal satisfaction through the work of discovering the aboveground for himself, as his passion for invention is able to come to fruition through what he’s able to acquire aboveground from the bounty work.</p>
                </div>
              </div>
            </div>
            {/* End of pitch */}
            <div className="pitch-footer">
              <h5 className="pitch-byline">Original Series Pitch by Catherine Azelby</h5>
              <p className="pitch-footer-note">The rest of the 18-page pitch document is a work-in-progress. If you are interested in reading or learning more, please email me at azelbycatherine@gmail.com! </p>
            </div>
          </div>
        </>
      )}
    </>
  )
}

export default SD9
