import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Audio,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';
import { WEDDING_DETAILS } from '../weddingData';

// Scene Durations in Frames (30 fps)
// Total: 9 * 120 + 180 = 1260 frames (42 seconds)
const SCENE_DURATIONS = [
  120, // 1: Envelope (4.0s)
  120, // 2: Envelope opens (4.0s)
  120, // 3: Card reveal (4.0s)
  120, // 4: Flowers (4.0s)
  120, // 5: Rings (4.0s)
  120, // 6: Venue (4.0s)
  120, // 7: Ceremony (4.0s)
  120, // 8: Reception (4.0s)
  120, // 9: Grand reveal (4.0s)
  180, // 10: Final card (6.0s)
];

const SCENE_VIDEOS = [
  'videos/scene-01-envelope.mp4',
  'videos/scene-02-envelope-opening.mp4',
  'videos/scene-03-card-reveal.mp4',
  'videos/scene-04-floral-transition.mp4',
  'videos/scene-05-wedding-rings.mp4',
  'videos/scene-06-venue-reveal.mp4',
  'videos/scene-07-ceremony-aisle.mp4',
  'videos/scene-08-reception-atmosphere.mp4',
  'videos/scene-09-grand-reveal.mp4',
  'videos/scene-10-final-invitation.mp4',
];

export const WeddingInvitationComp: React.FC = () => {
  let accumulatedFrames = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#090807', fontFamily: "'Montserrat', sans-serif" }}>
      {/* Background Soundtrack with gentle fade in and out */}
      <Audio
        src={staticFile('audio/soundtrack.mp3')}
        volume={(frame) =>
          interpolate(frame, [0, 45, 1200, 1260], [0, 0.9, 0.9, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        }
      />

      {/* 10 Choreographed Scenes */}
      {SCENE_DURATIONS.map((duration, index) => {
        const from = accumulatedFrames;
        accumulatedFrames += duration;

        return (
          <Sequence key={index} from={from} durationInFrames={duration}>
            <SceneRenderer
              sceneIndex={index}
              duration={duration}
              videoSrc={SCENE_VIDEOS[index]}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

interface SceneRendererProps {
  sceneIndex: number;
  duration: number;
  videoSrc: string;
}

const SceneRenderer: React.FC<SceneRendererProps> = ({ sceneIndex, duration, videoSrc }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle cinematic zoom
  const scale = interpolate(frame, [0, duration], [1, 1.05], {
    extrapolateRight: 'clamp',
  });

  // Smooth crossfade transitions between scenes
  const opacity = interpolate(
    frame,
    [0, 15, duration - 15, duration],
    [0, 1, 1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Text animation timing
  const textEnter = spring({
    frame: frame - 10,
    fps,
    config: { damping: 200, mass: 0.8 },
  });

  const textY = interpolate(textEnter, [0, 1], [30, 0]);
  const textOpacity = interpolate(frame, [10, 25], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ opacity }}>
      {/* Video Background */}
      <AbsoluteFill style={{ transform: `scale(${scale})` }}>
        <OffthreadVideo
          src={staticFile(videoSrc)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </AbsoluteFill>

      {/* Cinematic Vignette */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at center, transparent 40%, rgba(10, 9, 8, 0.75) 100%), linear-gradient(to bottom, rgba(10,9,8,0.7) 0%, transparent 20%, transparent 80%, rgba(10,9,8,0.85) 100%)',
        }}
      />

      {/* Luxury Border Outline (1080x1920 scale) */}
      <div
        style={{
          position: 'absolute',
          inset: 40,
          border: '1px solid rgba(197, 160, 89, 0.25)',
          borderRadius: 30,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 52,
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 24,
          pointerEvents: 'none',
        }}
      />

      {/* Top Header Badge */}
      <div
        style={{
          position: 'absolute',
          top: 100,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            background: 'rgba(253, 252, 247, 0.1)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(197, 160, 89, 0.4)',
            padding: '12px 32px',
            borderRadius: 999,
            color: '#D5BA86',
            fontSize: 22,
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            fontWeight: 500,
          }}
        >
          ADAM &amp; JAMIE • 20.06.2027
        </div>
      </div>

      {/* Center Choreographed Typography */}
      <AbsoluteFill
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 80px',
        }}
      >
        <div
          style={{
            transform: `translateY(${textY}px)`,
            opacity: textOpacity,
            width: '100%',
            maxWidth: 920,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          {/* SCENE 1: OPENING */}
          {sceneIndex === 0 && (
            <div
              style={{
                background: 'rgba(18, 16, 14, 0.72)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(197, 160, 89, 0.35)',
                borderRadius: 40,
                padding: '60px 50px',
                textAlign: 'center',
                boxShadow: '0 30px 80px rgba(0,0,0,0.8)',
                width: '100%',
              }}
            >
              <p
                style={{
                  color: '#D5BA86',
                  fontSize: 26,
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  fontWeight: 500,
                  marginBottom: 20,
                }}
              >
                An Invitation to Celebrate
              </p>
              <div
                style={{
                  width: 140,
                  height: 2,
                  background: 'linear-gradient(to right, transparent, #C5A059, transparent)',
                  margin: '0 auto 24px',
                }}
              />
              <h1
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 68,
                  color: '#FAF8EE',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  letterSpacing: '0.04em',
                  margin: 0,
                }}
              >
                A Beautiful Beginning
              </h1>
              <p
                style={{
                  fontFamily: "'Pinyon Script', cursive",
                  fontSize: 54,
                  color: '#E6C875',
                  marginTop: 24,
                  marginBottom: 0,
                }}
              >
                Adam &amp; Jamie
              </p>
            </div>
          )}

          {/* SCENE 2: THE ENVELOPE OPENS */}
          {sceneIndex === 1 && (
            <div
              style={{
                background: 'rgba(18, 16, 14, 0.72)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(197, 160, 89, 0.35)',
                borderRadius: 40,
                padding: '70px 50px',
                textAlign: 'center',
                boxShadow: '0 30px 80px rgba(0,0,0,0.8)',
                width: '100%',
              }}
            >
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: 'italic',
                  fontSize: 50,
                  color: '#FAF8EE',
                  fontWeight: 300,
                  lineHeight: 1.5,
                  margin: 0,
                }}
              >
                &ldquo;Some moments are meant to be treasured forever.&rdquo;
              </p>
              <div
                style={{
                  width: 160,
                  height: 2,
                  background: 'linear-gradient(to right, transparent, #D4AF37, transparent)',
                  margin: '30px auto 0',
                }}
              />
            </div>
          )}

          {/* SCENE 3: THE INVITATION REVEAL */}
          {sceneIndex === 2 && (
            <div
              style={{
                background: 'rgba(18, 16, 14, 0.75)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(197, 160, 89, 0.45)',
                borderRadius: 40,
                padding: '70px 50px',
                textAlign: 'center',
                boxShadow: '0 30px 80px rgba(0,0,0,0.8)',
                width: '100%',
              }}
            >
              <p
                style={{
                  color: '#D5BA86',
                  fontSize: 26,
                  letterSpacing: '0.28em',
                  textTransform: 'uppercase',
                  fontWeight: 500,
                  marginBottom: 20,
                }}
              >
                Together with their families
              </p>
              <h1
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 84,
                  letterSpacing: '0.14em',
                  color: '#FAF8EE',
                  fontWeight: 300,
                  margin: '20px 0',
                }}
              >
                ADAM <span style={{ color: '#C5A059', fontStyle: 'italic' }}>&amp;</span> JAMIE
              </h1>
              <div
                style={{
                  width: 200,
                  height: 2,
                  background: 'linear-gradient(to right, transparent, #D4AF37, transparent)',
                  margin: '24px auto',
                }}
              />
              <p
                style={{
                  color: 'rgba(250, 248, 238, 0.85)',
                  fontSize: 24,
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  margin: 0,
                }}
              >
                Request the pleasure of your company
              </p>
            </div>
          )}

          {/* SCENE 4: FLORAL TRANSITION */}
          {sceneIndex === 3 && (
            <div
              style={{
                background: 'rgba(18, 16, 14, 0.72)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(197, 160, 89, 0.35)',
                borderRadius: 40,
                padding: '60px 50px',
                textAlign: 'center',
                boxShadow: '0 30px 80px rgba(0,0,0,0.8)',
                width: '100%',
              }}
            >
              <p
                style={{
                  fontFamily: "'Pinyon Script', cursive",
                  fontSize: 54,
                  color: '#E6C875',
                  margin: '0 0 14px',
                }}
              >
                Love in Bloom
              </p>
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 56,
                  color: '#FAF8EE',
                  fontStyle: 'italic',
                  fontWeight: 400,
                  letterSpacing: '0.04em',
                  margin: 0,
                }}
              >
                Two hearts. One beautiful journey.
              </h2>
              <div
                style={{
                  width: 140,
                  height: 2,
                  background: 'linear-gradient(to right, transparent, #C5A059, transparent)',
                  margin: '24px auto 0',
                }}
              />
            </div>
          )}

          {/* SCENE 5: WEDDING RINGS */}
          {sceneIndex === 4 && (
            <div
              style={{
                background: 'rgba(18, 16, 14, 0.72)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(197, 160, 89, 0.4)',
                borderRadius: 40,
                padding: '65px 50px',
                textAlign: 'center',
                boxShadow: '0 30px 80px rgba(0,0,0,0.8)',
                width: '100%',
              }}
            >
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 66,
                  letterSpacing: '0.14em',
                  color: '#FAF8EE',
                  fontWeight: 300,
                  textTransform: 'uppercase',
                  margin: 0,
                }}
              >
                Together Forever
              </h2>
              <div
                style={{
                  width: 160,
                  height: 2,
                  background: 'linear-gradient(to right, transparent, #C5A059, transparent)',
                  margin: '24px auto',
                }}
              />
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: 'italic',
                  fontSize: 44,
                  color: '#EFE4CD',
                  fontWeight: 300,
                  lineHeight: 1.4,
                  margin: 0,
                }}
              >
                Two lives, one love, one unforgettable day.
              </p>
            </div>
          )}

          {/* SCENE 6: VENUE REVEAL */}
          {sceneIndex === 5 && (
            <div
              style={{
                background: 'rgba(18, 16, 14, 0.75)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(197, 160, 89, 0.45)',
                borderRadius: 40,
                padding: '65px 50px',
                textAlign: 'center',
                boxShadow: '0 30px 80px rgba(0,0,0,0.8)',
                width: '100%',
              }}
            >
              <p
                style={{
                  color: '#D5BA86',
                  fontSize: 24,
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  fontWeight: 500,
                  marginBottom: 16,
                }}
              >
                The Estate &amp; Grounds
              </p>
              <h1
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 64,
                  letterSpacing: '0.15em',
                  color: '#FAF8EE',
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  lineHeight: 1.25,
                  margin: 0,
                }}
              >
                THE GRAND ROSE ESTATE
              </h1>
              <div
                style={{
                  width: 180,
                  height: 2,
                  background: 'linear-gradient(to right, transparent, #D4AF37, transparent)',
                  margin: '24px auto',
                }}
              />
              <p
                style={{
                  fontSize: 28,
                  letterSpacing: '0.24em',
                  color: '#FAF8EE',
                  textTransform: 'uppercase',
                  margin: 0,
                }}
              >
                Beverly Hills, California
              </p>
            </div>
          )}

          {/* SCENE 7: THE CEREMONY */}
          {sceneIndex === 6 && (
            <div
              style={{
                background: 'rgba(18, 16, 14, 0.78)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(197, 160, 89, 0.4)',
                borderRadius: 40,
                padding: '50px 60px',
                boxShadow: '0 30px 80px rgba(0,0,0,0.8)',
                width: '100%',
              }}
            >
              <div style={{ textAlign: 'center', marginBottom: 28 }}>
                <p style={{ color: '#D5BA86', fontSize: 20, letterSpacing: '0.3em', textTransform: 'uppercase', margin: 0 }}>
                  PART I
                </p>
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 56,
                    letterSpacing: '0.14em',
                    color: '#FAF8EE',
                    fontWeight: 300,
                    textTransform: 'uppercase',
                    margin: '8px 0',
                  }}
                >
                  THE WEDDING CEREMONY
                </h2>
                <div style={{ width: 120, height: 2, background: '#C5A059', margin: '0 auto' }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 14 }}>
                  <p style={{ color: '#D5BA86', fontSize: 18, letterSpacing: '0.2em', textTransform: 'uppercase', margin: '0 0 4px' }}>
                    Date &amp; Time
                  </p>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, color: '#FAF8EE', margin: 0 }}>
                    Saturday, 20 June 2027 • 4:30 PM
                  </p>
                </div>

                <div>
                  <p style={{ color: '#D5BA86', fontSize: 18, letterSpacing: '0.2em', textTransform: 'uppercase', margin: '0 0 4px' }}>
                    Venue &amp; Address
                  </p>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, color: '#FAF8EE', margin: 0 }}>
                    The Grand Rose Estate
                  </p>
                  <p style={{ fontSize: 22, color: 'rgba(250,248,238,0.75)', margin: '4px 0 0' }}>
                    1200 Rosewood Avenue, Beverly Hills, California
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SCENE 8: THE RECEPTION */}
          {sceneIndex === 7 && (
            <div
              style={{
                background: 'rgba(18, 16, 14, 0.78)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(197, 160, 89, 0.4)',
                borderRadius: 40,
                padding: '50px 60px',
                boxShadow: '0 30px 80px rgba(0,0,0,0.8)',
                width: '100%',
              }}
            >
              <div style={{ textAlign: 'center', marginBottom: 28 }}>
                <p style={{ color: '#D5BA86', fontSize: 20, letterSpacing: '0.3em', textTransform: 'uppercase', margin: 0 }}>
                  PART II
                </p>
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 54,
                    letterSpacing: '0.14em',
                    color: '#FAF8EE',
                    fontWeight: 300,
                    textTransform: 'uppercase',
                    margin: '8px 0',
                  }}
                >
                  THE CELEBRATION CONTINUES
                </h2>
                <div style={{ width: 120, height: 2, background: '#C5A059', margin: '0 auto' }} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 14 }}>
                  <p style={{ color: '#D5BA86', fontSize: 18, letterSpacing: '0.2em', textTransform: 'uppercase', margin: '0 0 4px' }}>
                    Evening Reception
                  </p>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, color: '#FAF8EE', margin: 0 }}>
                    Reception at 7:00 PM
                  </p>
                </div>

                <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 14 }}>
                  <p style={{ color: '#D5BA86', fontSize: 18, letterSpacing: '0.2em', textTransform: 'uppercase', margin: '0 0 4px' }}>
                    Ballroom
                  </p>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, color: '#FAF8EE', margin: 0 }}>
                    The Grand Rose Ballroom
                  </p>
                </div>

                <div>
                  <p style={{ color: '#D5BA86', fontSize: 18, letterSpacing: '0.2em', textTransform: 'uppercase', margin: '0 0 4px' }}>
                    Attire
                  </p>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, color: '#FAF8EE', margin: 0 }}>
                    Black Tie Dress Code
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SCENE 9: THE GRAND INVITATION */}
          {sceneIndex === 8 && (
            <div
              style={{
                background: 'rgba(18, 16, 14, 0.78)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(197, 160, 89, 0.45)',
                borderRadius: 40,
                padding: '65px 50px',
                textAlign: 'center',
                boxShadow: '0 30px 80px rgba(0,0,0,0.8)',
                width: '100%',
              }}
            >
              <p
                style={{
                  color: '#D5BA86',
                  fontSize: 24,
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  fontWeight: 500,
                  marginBottom: 20,
                }}
              >
                Our Cordial Invitation
              </p>
              <blockquote
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: 'italic',
                  fontSize: 42,
                  color: '#FAF8EE',
                  lineHeight: 1.5,
                  fontWeight: 300,
                  margin: '20px 0',
                }}
              >
                &ldquo;{WEDDING_DETAILS.invitationMessage}&rdquo;
              </blockquote>
              <div
                style={{
                  width: 180,
                  height: 2,
                  background: 'linear-gradient(to right, transparent, #D4AF37, transparent)',
                  margin: '24px auto',
                }}
              />
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 72,
                  letterSpacing: '0.15em',
                  color: '#FAF8EE',
                  fontWeight: 300,
                  margin: '16px 0 0',
                }}
              >
                ADAM <span style={{ color: '#C5A059' }}>&amp;</span> JAMIE
              </h2>
            </div>
          )}

          {/* SCENE 10: THE FINAL INVITATION CARD (COMPLETE INFORMATION) */}
          {sceneIndex === 9 && (
            <div
              style={{
                background: 'rgba(18, 16, 14, 0.85)',
                backdropFilter: 'blur(24px)',
                border: '1px solid rgba(197, 160, 89, 0.55)',
                borderRadius: 45,
                padding: '50px 50px',
                textAlign: 'center',
                boxShadow: '0 35px 90px rgba(0,0,0,0.9)',
                width: '100%',
              }}
            >
              <h1
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 66,
                  letterSpacing: '0.16em',
                  color: '#FAF8EE',
                  fontWeight: 300,
                  margin: 0,
                }}
              >
                ADAM &amp; JAMIE
              </h1>

              <p
                style={{
                  color: '#D5BA86',
                  fontSize: 20,
                  letterSpacing: '0.26em',
                  textTransform: 'uppercase',
                  fontWeight: 500,
                  margin: '12px 0',
                }}
              >
                JOYFULLY INVITE YOU TO CELEBRATE THEIR WEDDING
              </p>

              <div
                style={{
                  width: 200,
                  height: 2,
                  background: 'linear-gradient(to right, transparent, #C5A059, transparent)',
                  margin: '16px auto',
                }}
              />

              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 38,
                  color: '#FAF8EE',
                  letterSpacing: '0.08em',
                  fontWeight: 500,
                  margin: '10px 0',
                }}
              >
                SATURDAY, 20 JUNE 2027
              </p>

              <div
                style={{
                  margin: '20px 0',
                  padding: '16px 0',
                  borderTop: '1px solid rgba(255,255,255,0.12)',
                  borderBottom: '1px solid rgba(255,255,255,0.12)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                }}
              >
                <div>
                  <span style={{ color: '#D5BA86', fontSize: 18, letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 600 }}>
                    CEREMONY —{' '}
                  </span>
                  <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, color: '#FAF8EE', fontWeight: 500 }}>
                    4:30 PM
                  </span>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, color: '#FAF8EE', margin: '4px 0 0' }}>
                    THE GRAND ROSE ESTATE
                  </p>
                  <p style={{ fontSize: 20, color: 'rgba(250,248,238,0.7)', margin: '2px 0 0' }}>
                    1200 Rosewood Avenue, Beverly Hills, California
                  </p>
                </div>

                <div>
                  <span style={{ color: '#D5BA86', fontSize: 18, letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 600 }}>
                    RECEPTION —{' '}
                  </span>
                  <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, color: '#FAF8EE', fontWeight: 500 }}>
                    7:00 PM
                  </span>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, color: '#FAF8EE', margin: '4px 0 0' }}>
                    THE GRAND ROSE BALLROOM
                  </p>
                  <p style={{ fontSize: 20, color: 'rgba(250,248,238,0.7)', margin: '2px 0 0' }}>
                    DRESS CODE — BLACK TIE
                  </p>
                </div>
              </div>

              {/* RSVP Box */}
              <div
                style={{
                  background: 'rgba(250, 248, 238, 0.06)',
                  borderRadius: 24,
                  padding: '16px 24px',
                  border: '1px solid rgba(197, 160, 89, 0.35)',
                  marginBottom: 20,
                }}
              >
                <p style={{ color: '#D5BA86', fontSize: 18, letterSpacing: '0.24em', textTransform: 'uppercase', fontWeight: 600, margin: '0 0 6px' }}>
                  RSVP BY 1 JUNE 2027
                </p>
                <p style={{ color: 'rgba(250,248,238,0.9)', fontSize: 22, margin: '0 0 4px' }}>
                  CONTACT — OLIVIA WILLIAMS
                </p>
                <p style={{ color: '#E6C875', fontSize: 22, textDecoration: 'underline', margin: 0 }}>
                  rsvp@adamandjamie.example
                </p>
              </div>

              <p
                style={{
                  fontFamily: "'Pinyon Script', cursive",
                  fontSize: 44,
                  color: '#E6C875',
                  lineHeight: 1.3,
                  margin: 0,
                }}
              >
                &ldquo;{WEDDING_DETAILS.closingMessage}&rdquo;
              </p>
            </div>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
