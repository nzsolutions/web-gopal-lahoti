"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { Volume2, VolumeX, ChevronRight, ChevronLeft, X, Compass, Info, Layers, MapPin, Maximize2, DoorClosed, Sparkles, Phone, ArrowRight, ShieldCheck, Award, ArrowUpRight, CheckCircle2, MessageSquare } from "lucide-react";
import * as BufferGeometryUtils from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { EXHIBITION_CATALOG, type ExhibitionArtwork } from "./exhibitionData";

interface ChamberInfo {
  id: string;
  chapterNum: string;
  title1: string;
  title2: string;
  timelineTitle: string;
  subtitle: string;
  location: string;
  sqft: string;
  heroProgress: number;
  specs: {
    description: string;
    materials: string[];
    details: string[];
  };
}

const CHAMBER_DATA: ChamberInfo[] = [
  {
    id: "grand",
    chapterNum: "CHAMBER I/VI",
    title1: "GRAND",
    title2: "LIVING",
    timelineTitle: "Grand Living",
    subtitle: "Italian Black Marble & Double-Height Ambient Lounges",
    location: "Koregaon Park Estate, Pune",
    sqft: "5,400 SQ. FT.",
    heroProgress: 0.15,
    specs: {
      description:
        "A double-height living sanctuary defined by continuous Italian Nero Marquina black marble floors, monolithic coffee tables, bespoke beige modular sofa lounges, and layered sheer drapery.",
      materials: ["Italian Nero Marquina Marble", "Fluted Oak Millwork", "Italian Full-Grain Leather"],
      details: ["Circadian 2700K Cove Lighting", "Concealed HVAC Diffusers", "Acoustic Wall Panels"],
    },
  },
  {
    id: "versace",
    chapterNum: "CHAMBER II/VI",
    title1: "VERSACE",
    title2: "SUITE",
    timelineTitle: "Versace Suite",
    subtitle: "Acoustic Oak Paneling & Tailored Leather Headboard",
    location: "Worli Sea Face, Mumbai",
    sqft: "850 SQ. FT.",
    heroProgress: 0.32,
    specs: {
      description:
        "An opulent master chamber clad in acoustic vertical fluted natural oak paneling with continuous Italian Nero Marquina black marble floors, an upholstered burgundy leather headboard, and designer drop pendant spotlights.",
      materials: ["Italian Nero Marquina Marble", "European White Oak", "Burgundy Italian Leather"],
      details: ["Integrated Bedside Dimmers", "Sound-Absorbing Backing", "Versace Silk Textiles"],
    },
  },
  {
    id: "sacred",
    chapterNum: "CHAMBER III/VI",
    title1: "SACRED",
    title2: "SANCTUM",
    timelineTitle: "Sacred Sanctum",
    subtitle: "Illuminated Onyx Halo & Gayatri Mantra Wall Art",
    location: "Amanora Park Town, Pune",
    sqft: "450 SQ. FT.",
    heroProgress: 0.49,
    specs: {
      description:
        "A contemporary spiritual sanctum featuring continuous Italian Nero Marquina black marble floors, laser-etched Sanskrit Gayatri Mantra wall typography, a glowing backlit halo deity backdrop, and fluted timber ceilings.",
      materials: ["Italian Nero Marquina Marble", "Translucent Acrylic Onyx", "Fluted Teakwood Ceiling"],
      details: ["Celestial Ambient Backlighting", "Floating Coral Cabinetry", "Mandala Wall Relief"],
    },
  },
  {
    id: "corporate",
    chapterNum: "CHAMBER IV/VI",
    title1: "EXECUTIVE",
    title2: "BOARDROOM",
    timelineTitle: "Executive Boardroom",
    subtitle: "Italian Black Marble & Presidential Executive Suites",
    location: "BKC Commercial Hub, Mumbai",
    sqft: "3,800 SQ. FT.",
    heroProgress: 0.66,
    specs: {
      description:
        "A commanding corporate executive boardroom and managing director suite defined by monolithic Italian Nero Marquina black marble floors, book-matched walnut millwork, ergonomic executive seating, and architectural lighting grids.",
      materials: ["Italian Nero Marquina Marble", "Book-matched Walnut", "Cognac Saddle Leather"],
      details: ["Sculptural Conference Tables", "Integrated Linear Diffusers", "Acoustic Glass Partitions"],
    },
  },
  {
    id: "royal_living",
    chapterNum: "CHAMBER V/VI",
    title1: "ROYAL",
    title2: "SALON",
    timelineTitle: "Royal Living",
    subtitle: "Backlit Marble Media Wall & Cantilevered Floating Staircase",
    location: "Koregaon Park Estate, Pune",
    sqft: "4,600 SQ. FT.",
    heroProgress: 0.83,
    specs: {
      description:
        "A dramatic second living salon highlighting a monumental backlit Statuario marble media wall, cantilevered floating steps with warm riser illumination, emerald and ruby velvet lounges, and floor-to-ceiling double-height glazing.",
      materials: ["Backlit Italian Marble", "Smoked Oak Millwork", "Belgian Emerald Velvet"],
      details: ["Floating Cantilever Staircase", "Recessed Riser Lighting", "Architectural Cocktail Tables"],
    },
  },
  {
    id: "corporate_lobby",
    chapterNum: "CHAMBER VI/VI",
    title1: "CORPORATE",
    title2: "RECEPTION",
    timelineTitle: "Corporate Lobby",
    subtitle: "Sculptural Brass Concierge & Chevron Timber Foyer",
    location: "BKC Commercial Hub, Mumbai",
    sqft: "3,200 SQ. FT.",
    heroProgress: 0.94,
    specs: {
      description:
        "An opulent corporate reception and hospitality lobby defined by a custom sculptural brushed brass concierge desk, illuminated backlit corporate insignia on handcrafted chevron timber walls, and executive visitor waiting salons.",
      materials: ["Brushed Brass Concierge Counter", "Chevron Oak Paneling", "Fluted Architectural Glass"],
      details: ["Backlit Metallic Insignia", "Integrated Toe-Kick Wash", "Acoustic Meeting Portals"],
    },
  },
  {
    id: "founder",
    chapterNum: "THE FOUNDER",
    title1: "GOPAL",
    title2: "LAHOTI",
    timelineTitle: "Gopal Lahoti",
    subtitle: "Gopal Lahoti • Principal Interior Architect",
    location: "House of Interiors HQ, Pune & Mumbai",
    sqft: "SANCTUARY",
    heroProgress: 1.00,
    specs: {
      description:
        "The private creative studio of Gopal Lahoti. A masterclass in haute interior architecture fusing rare Italian marbles, custom fluted timber millwork, sculpted brass detailing, and curated art.",
      materials: ["Italian Nero Marquina Marble", "Hand-Forged Antique Brass", "Smoked Walnut Millwork", "Backlit Honey Onyx"],
      details: ["Private Architectural Drawing Suite", "Haute Material Library", "Curated Classical Antiquities"],
    },
  },
];

export default function ThreeMansionEngine() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);
  const progressTextRef = useRef<HTMLSpanElement | null>(null);
  const progressMobileTextRef = useRef<HTMLSpanElement | null>(null);
  const hudRef = useRef<HTMLDivElement | null>(null);
  const currentChamberIdRef = useRef<string | null>(null);

  const [activeChamber, setActiveChamber] = useState<ChamberInfo | null>(null);
  const [nearbyChamber, setNearbyChamber] = useState<ChamberInfo | null>(null);
  const [enteredRoomId, setEnteredRoomId] = useState<string | null>(null);
  const nearbyChamberIdRef = useRef<string | null>(null);
  const roomVisitRef = useRef<{
    active: boolean;
    chamberId: string | null;
    localT: number;
    targetLocalT: number;
    blend: number;
    returnCorridorT: number;
    isTransitioning: boolean;
  }>({
    active: false,
    chamberId: null,
    localT: 0,
    targetLocalT: 0,
    blend: 0,
    returnCorridorT: 0,
    isTransitioning: false,
  });
  const enterChamberRoomRef = useRef<(ch: ChamberInfo) => void>(() => {});
  const exitChamberRoomRef = useRef<() => void>(() => {});
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const isMobileViewportRef = useRef(false);
  const mobileYawRef = useRef<{ current: number; target: number; velocity: number }>({
    current: 0,
    target: 0,
    velocity: 0,
  });
  const mobileZoomRef = useRef<{ current: number; target: number }>({
    current: 1.0,
    target: 1.0,
  });
  const [showSpecs, setShowSpecs] = useState(false);
  const [showExhibition, setShowExhibition] = useState(false);
  const [showMobileGallery, setShowMobileGallery] = useState(false);
  const [inspectedArtwork, setInspectedArtwork] = useState<ExhibitionArtwork | null>(null);
  const [activeArtworks, setActiveArtworks] = useState<Record<string, string>>({
    grand: "ch1_living",
    versace: "ch2_woodbed",
    sacred: "ch3_mandir_classic",
    corporate: "ch4_boardroom",
    royal_living: "ch5_living",
    corporate_lobby: "ch6_reception",
  });
  const [isMuted, setIsMuted] = useState(true);
  const isMutedRef = useRef(true);
  const isMusicPendingUnlockRef = useRef(false);
  const [isLoading, setIsLoading] = useState(true);
  const [preloaderFading, setPreloaderFading] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  // Founder's Atelier states & refs
  const [showFounderModal, setShowFounderModal] = useState(false);
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0 });
  const isFounderOpenRef = useRef(false);
  const founderCTAButtonRef = useRef<HTMLDivElement | null>(null);
  const founderWalkInRef = useRef({
    blend: 0,
    active: false,
    startPos: new THREE.Vector3(),
    startLook: new THREE.Vector3(),
    insidePos: new THREE.Vector3(0, 2.32, -172.5),
    insideLook: new THREE.Vector3(0, 2.38, -188.0),
  });
  const founderDoorRef = useRef<{
    leftPivot: THREE.Group | null;
    rightPivot: THREE.Group | null;
    floorSpillMat: THREE.MeshBasicMaterial | null;
    focalLightSpill: THREE.SpotLight | null;
  }>({
    leftPivot: null,
    rightPivot: null,
    floorSpillMat: null,
    focalLightSpill: null,
  });
  const triggerOpenFounderRef = useRef<() => void>(() => {});
  const triggerCloseFounderRef = useRef<() => void>(() => {});

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setCardTilt({ rx: -y * 10, ry: x * 10 });
  };

  const handleCardMouseLeave = () => {
    setCardTilt({ rx: 0, ry: 0 });
  };

  // Logo assembly preloader refs & state
  const logoWrapperRef = useRef<HTMLDivElement>(null);
  const glowFlashRef = useRef<HTMLDivElement>(null);
  const pieceTLRef = useRef<HTMLDivElement>(null);
  const pieceTRRef = useRef<HTMLDivElement>(null);
  const pieceBLRef = useRef<HTMLDivElement>(null);
  const pieceBRRef = useRef<HTMLDivElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const progressBlockRef = useRef<HTMLDivElement>(null);
  const logoTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const assetsLoadedRef = useRef(false);
  const animFinishedRef = useRef(false);
  const tryDismissPreloaderRef = useRef<() => void>(() => {});

  // References for live 3D wall hero canvas meshes & materials
  const heroArtRefs = useRef<
    Record<
      string,
      {
        group: THREE.Group;
        canvasMesh: THREE.Mesh;
        canvasMat: THREE.MeshStandardMaterial;
        plaqueMesh: THREE.Mesh;
      }
    >
  >({});
  const chamberArtworkTexturesRef = useRef<Record<string, THREE.Texture>>({});

  // Grand Entrance Door Opening Sequence State
  const [doorState, setDoorState] = useState<"loading" | "ready" | "opening" | "opened">("loading");
  const [isDoorOpen, setIsDoorOpen] = useState(false);
  const [isLightingSequence, setIsLightingSequence] = useState(false);
  const [doorUIFading, setDoorUIFading] = useState(false);
  const [doorUIHidden, setDoorUIHidden] = useState(false);

  // Corridor wall mural inspect mode state
  const [inspectedCorridorMural, setInspectedCorridorMural] = useState<{
    title: string;
    side: string;
  } | null>(null);
  const exitInspectModeRef = useRef<() => void>(() => {});
  const inspectStateRef = useRef({
    active: false,
    blend: 0,
    targetPos: new THREE.Vector3(),
    targetLook: new THREE.Vector3(),
    muralMesh: null as THREE.Mesh | null,
    title: null as string | null,
    side: null as string | null,
    tween: null as gsap.core.Tween | null,
    lastExitTime: 0,
    lastInspectProgress: 0,
  });

  const doorAnimationRef = useRef<{
    leftPivot: THREE.Group | null;
    rightPivot: THREE.Group | null;
    leftHandle: THREE.Group | null;
    rightHandle: THREE.Group | null;
    lightFlood: THREE.Mesh | null;
    crackSlit: THREE.Mesh | null;
    crackGlow: THREE.Mesh | null;
    floorSpill: THREE.Mesh | null;
    doorBacker: THREE.Mesh | null;
    doorGroup: THREE.Group | null;
    doorKeyLight: THREE.SpotLight | null;
    doorUplight: THREE.PointLight | null;
    porticoFill: THREE.SpotLight | null;
    cameraPos: THREE.Vector3;
    cameraLook: THREE.Vector3;
  }>({
    leftPivot: null,
    rightPivot: null,
    leftHandle: null,
    rightHandle: null,
    lightFlood: null,
    crackSlit: null,
    crackGlow: null,
    floorSpill: null,
    doorBacker: null,
    doorGroup: null,
    doorKeyLight: null,
    doorUplight: null,
    porticoFill: null,
    cameraPos: new THREE.Vector3(0, 2.85, 14.5),
    cameraLook: new THREE.Vector3(0, 3.10, 8.2),
  });

  const triggerOpenDoorRef = useRef<() => void>(() => {});
  const triggerSkipDoorRef = useRef<() => void>(() => {});
  const doorTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const lightingTimelineRef = useRef<gsap.core.Timeline | null>(null);

  // Mobile-only viewport detection (desktop path remains 100% untouched)
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => {
      isMobileViewportRef.current = mq.matches;
      setIsMobileViewport(mq.matches);
      if (!mq.matches) {
        mobileYawRef.current.current = 0;
        mobileYawRef.current.target = 0;
        mobileYawRef.current.velocity = 0;
        mobileZoomRef.current.current = 1.0;
        mobileZoomRef.current.target = 1.0;
      }
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handleSelectArtwork = (chamberId: string, artwork: ExhibitionArtwork) => {
    setActiveArtworks((prev) => ({ ...prev, [chamberId]: artwork.id }));
    playSound(380);

    const hero = heroArtRefs.current[chamberId];
    const newTex = chamberArtworkTexturesRef.current[artwork.id];
    if (hero && newTex) {
      gsap.killTweensOf(hero.canvasMat);
      gsap.to(hero.canvasMat, {
        opacity: 0.15,
        duration: 0.14,
        ease: "power2.in",
        onComplete: () => {
          hero.canvasMat.map = newTex;
          hero.canvasMat.emissiveMap = newTex;
          gsap.to(hero.canvasMat, {
            opacity: 1.0,
            duration: 0.22,
            ease: "power2.out",
          });
        },
      });

      if (hero.group) {
        gsap.fromTo(
          hero.group.scale,
          { x: 0.992, y: 0.992, z: 0.992 },
          { x: 1.0, y: 1.0, z: 1.0, duration: 0.35, ease: "back.out(2)" }
        );
      }
    }
  };

  const sceneStateRef = useRef<{
    targetProgress: number;
    currentProgress: number;
    scrollVelocity: number;
    targetVelocity: number;
    lastScrollTime: number;
    isSnapping: boolean;
    tilt: { x: number; y: number };
    targetTilt: { x: number; y: number };
    doorState: "loading" | "ready" | "opening" | "opened";
    isLightingSequence: boolean;
    introComplete: boolean;
  }>({
    targetProgress: 0,
    currentProgress: 0,
    scrollVelocity: 0,
    targetVelocity: 0,
    lastScrollTime: 0,
    isSnapping: false,
    tilt: { x: 0, y: 0 },
    targetTilt: { x: 0, y: 0 },
    doorState: "loading",
    isLightingSequence: false,
    introComplete: false,
  });

  const audioCtxRef = useRef<AudioContext | null>(null);
  const ambientDroneGainRef = useRef<GainNode | null>(null);
  const musicAudioRef = useRef<HTMLAudioElement | null>(null);
  const audioFadeTimerRef = useRef<NodeJS.Timeout | number | null>(null);

  const getAudioContext = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  };

  const audioFadeProxyRef = useRef<{ v: number }>({ v: 0.2 });

  const fadeAudioTo = (targetVol: number, durationSec: number, onComplete?: () => void) => {
    const audio = musicAudioRef.current;
    if (!audio) return;
    if (audioFadeTimerRef.current) {
      clearInterval(audioFadeTimerRef.current as any);
      audioFadeTimerRef.current = null;
    }
    const clampedTarget = Math.max(0, Math.min(1, targetVol));
    let startVol = 0.2;
    try {
      startVol = typeof audio.volume === "number" ? audio.volume : 0.2;
    } catch (_) {}
    const proxy = audioFadeProxyRef.current;
    proxy.v = startVol;
    gsap.killTweensOf(proxy);
    gsap.to(proxy, {
      v: clampedTarget,
      duration: Math.max(0.05, durationSec),
      ease: "sine.inOut",
      onUpdate: () => {
        try {
          audio.volume = Math.max(0, Math.min(1, proxy.v));
        } catch (_) {}
      },
      onComplete: () => {
        try {
          audio.volume = clampedTarget;
        } catch (_) {}
        if (onComplete) onComplete();
      },
    });
  };

  // Pre-buffer luxury ambient track on mount so playback begins instantaneously on user tap/click
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!musicAudioRef.current) {
      const audio = new Audio("/assets/audio/luxury_ambient.mp3");
      audio.loop = true;
      audio.volume = 0.2;
      audio.preload = "auto";
      audio.setAttribute("playsinline", "true");
      musicAudioRef.current = audio;
    }
  }, []);

  const playInstrumentalMusic = () => {
    try {
      if (typeof window === "undefined") return;
      if (!musicAudioRef.current) {
        const audio = new Audio("/assets/audio/luxury_ambient.mp3");
        audio.loop = true;
        audio.volume = 0.2;
        audio.preload = "auto";
        audio.setAttribute("playsinline", "true");
        musicAudioRef.current = audio;
      }
      const audio = musicAudioRef.current;
      if (!audio) return;

      if (audio.paused) {
        try {
          if (audio.volume < 0.15) audio.volume = 0.2;
        } catch (_) {}
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              isMusicPendingUnlockRef.current = false;
              if (!isMutedRef.current) {
                fadeAudioTo(0.45, 1.4);
              }
            })
            .catch((err) => {
              isMusicPendingUnlockRef.current = true;
              console.warn("Audio autoplay deferred until gesture:", err);
            });
        } else {
          isMusicPendingUnlockRef.current = false;
          if (!isMutedRef.current) {
            fadeAudioTo(0.45, 1.4);
          }
        }
      } else if (!isMutedRef.current) {
        fadeAudioTo(0.45, 1.2);
      }
    } catch (err) {
      console.warn("Instrumental audio init error:", err);
    }
  };

  // Synchronize mute/unmute state with continuous instrumental music & ambient drone
  useEffect(() => {
    isMutedRef.current = isMuted;
    const audio = musicAudioRef.current;
    if (audio) {
      if (isMuted) {
        isMusicPendingUnlockRef.current = false;
        fadeAudioTo(0, 0.25, () => {
          if (isMutedRef.current) {
            audio.pause();
          }
        });
      } else if (audio.paused) {
        if (audio.volume === 0) audio.volume = 0.05;
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              isMusicPendingUnlockRef.current = false;
              if (!isMutedRef.current) {
                fadeAudioTo(0.42, 1.5);
              }
            })
            .catch(() => {
              isMusicPendingUnlockRef.current = true;
            });
        } else {
          fadeAudioTo(0.42, 1.5);
        }
      }
    }

    if (ambientDroneGainRef.current && audioCtxRef.current) {
      const ctx = audioCtxRef.current;
      const t = ctx.currentTime;
      ambientDroneGainRef.current.gain.cancelScheduledValues(t);
      ambientDroneGainRef.current.gain.linearRampToValueAtTime(isMuted ? 0.0001 : 0.025, t + 1.2);
    }
  }, [isMuted]);

  // Pause music if user switches tab, smoothly resume when user returns
  useEffect(() => {
    const handleVisibility = () => {
      const audio = musicAudioRef.current;
      if (!audio) return;
      if (document.hidden) {
        if (!isMutedRef.current) {
          audio.pause();
        }
      } else {
        if (!isMutedRef.current && (sceneStateRef.current.doorState === "opening" || sceneStateRef.current.doorState === "opened")) {
          audio.play().catch(() => {
            isMusicPendingUnlockRef.current = true;
          });
        }
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  // Mobile/Desktop autoplay unlock fallback: if music was deferred by strict mobile policy, unlock on next tap/click
  useEffect(() => {
    const unlockIfPending = () => {
      if (isMutedRef.current) return;
      if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume().catch(() => {});
      }
      const audio = musicAudioRef.current;
      if (audio && audio.paused && (isMusicPendingUnlockRef.current || sceneStateRef.current.doorState === "opening" || sceneStateRef.current.doorState === "opened")) {
        playInstrumentalMusic();
      }
    };
    window.addEventListener("touchend", unlockIfPending, { passive: true });
    window.addEventListener("click", unlockIfPending, { passive: true });
    return () => {
      window.removeEventListener("touchend", unlockIfPending);
      window.removeEventListener("click", unlockIfPending);
    };
  }, []);

  const startAmbientDrone = () => {
    try {
      if (ambientDroneGainRef.current) return;
      const ctx = getAudioContext();
      const t = ctx.currentTime;

      // Sub-harmonic resonant room tone (55Hz + 73.4Hz warm binaural fifth)
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc1.type = "sine";
      osc1.frequency.setValueAtTime(55, t); // deep resonant 55Hz room tone
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(73.42, t); // warm 73.4Hz fifth harmonic

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(140, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(isMutedRef.current ? 0.0001 : 0.025, t + 2.0);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc1.start();
      osc2.start();
      ambientDroneGainRef.current = gain;
    } catch (_) {}
  };

  const playDoorLatchClick = () => {
    if (isMutedRef.current) return;
    try {
      const ctx = getAudioContext();
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(540, t);
      osc.frequency.exponentialRampToValueAtTime(80, t + 0.08);

      filter.type = "highpass";
      filter.frequency.setValueAtTime(280, t);

      gain.gain.setValueAtTime(0.20, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      osc.stop(t + 0.09);
    } catch (e) {
      console.warn("Latch sound failed", e);
    }
  };

  const playDoorOpeningGroan = () => {
    if (isMutedRef.current) return;
    try {
      const ctx = getAudioContext();
      const t = ctx.currentTime;

      // 1. Heavy resonant antique wood timber groan / creak
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const groanFilter = ctx.createBiquadFilter();
      const groanGain = ctx.createGain();

      osc1.type = "sawtooth";
      osc2.type = "sawtooth";
      osc1.frequency.setValueAtTime(72, t);
      osc2.frequency.setValueAtTime(76.5, t);
      osc1.frequency.linearRampToValueAtTime(84, t + 1.1);
      osc1.frequency.linearRampToValueAtTime(58, t + 2.0);

      groanFilter.type = "bandpass";
      groanFilter.frequency.setValueAtTime(240, t);
      groanFilter.frequency.exponentialRampToValueAtTime(420, t + 0.8);
      groanFilter.frequency.exponentialRampToValueAtTime(150, t + 2.0);
      groanFilter.Q.setValueAtTime(3.8, t);

      groanGain.gain.setValueAtTime(0.001, t);
      groanGain.gain.linearRampToValueAtTime(0.16, t + 0.35);
      groanGain.gain.exponentialRampToValueAtTime(0.001, t + 2.2);

      osc1.connect(groanFilter);
      osc2.connect(groanFilter);
      groanFilter.connect(groanGain);
      groanGain.connect(ctx.destination);

      osc1.start(t);
      osc2.start(t);
      osc1.stop(t + 2.2);
      osc2.stop(t + 2.2);

      // 2. Cinematic Golden Orchestral Swell (Warm F-maj9 / C-maj9 luxury chord)
      // Notes: C3 (130.81Hz), G3 (196.00Hz), B3 (246.94Hz), E4 (329.63Hz), G4 (392.00Hz)
      const chordFrequencies = [130.81, 196.00, 246.94, 329.63, 392.00];
      const swellFilter = ctx.createBiquadFilter();
      swellFilter.type = "lowpass";
      swellFilter.frequency.setValueAtTime(260, t + 0.2);
      swellFilter.frequency.exponentialRampToValueAtTime(2600, t + 1.8);
      swellFilter.Q.setValueAtTime(1.1, t);

      const swellGain = ctx.createGain();
      swellGain.gain.setValueAtTime(0.001, t + 0.2);
      swellGain.gain.linearRampToValueAtTime(0.12, t + 1.5);
      swellGain.gain.exponentialRampToValueAtTime(0.001, t + 3.2);

      swellFilter.connect(swellGain);
      swellGain.connect(ctx.destination);

      chordFrequencies.forEach((freq, idx) => {
        const o = ctx.createOscillator();
        o.type = idx % 2 === 0 ? "sine" : "triangle";
        o.frequency.setValueAtTime(freq, t + 0.2);
        o.detune.setValueAtTime((idx - 2) * 5, t + 0.2);
        o.connect(swellFilter);
        o.start(t + 0.2);
        o.stop(t + 3.2);
      });

      // 3. Reveal Chime at peak reveal (t + 1.6s)
      const chimeTimes = [1.6, 1.78];
      const chimeFreqs = [1046.5, 1567.98];
      chimeTimes.forEach((ct, i) => {
        const chimeOsc = ctx.createOscillator();
        const chimeGain = ctx.createGain();
        chimeOsc.type = "sine";
        chimeOsc.frequency.setValueAtTime(chimeFreqs[i], t + ct);
        chimeGain.gain.setValueAtTime(0.08, t + ct);
        chimeGain.gain.exponentialRampToValueAtTime(0.001, t + ct + 2.0);
        chimeOsc.connect(chimeGain);
        chimeGain.connect(ctx.destination);
        chimeOsc.start(t + ct);
        chimeOsc.stop(t + ct + 2.0);
      });
    } catch (e) {
      console.warn("Door sound failed", e);
    }
  };

  // --- ARCHITECTURAL LIGHTING SEQUENCE SYNTHESIZERS ---
  const playRelayClick = (pitch = 1.0, volume = 0.04) => {
    if (isMutedRef.current) return;
    try {
      const ctx = getAudioContext();
      const t = ctx.currentTime;

      // 1. High crisp armature contact tick (ultra-short 12ms impulse)
      const tickOsc = ctx.createOscillator();
      const tickGain = ctx.createGain();
      const tickFilter = ctx.createBiquadFilter();

      tickOsc.type = "sine";
      tickOsc.frequency.setValueAtTime(2200 * pitch, t);
      tickOsc.frequency.exponentialRampToValueAtTime(450 * pitch, t + 0.012);

      tickFilter.type = "highpass";
      tickFilter.frequency.setValueAtTime(800, t);

      tickGain.gain.setValueAtTime(volume * 0.7, t);
      tickGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.012);

      tickOsc.connect(tickFilter);
      tickFilter.connect(tickGain);
      tickGain.connect(ctx.destination);

      tickOsc.start(t);
      tickOsc.stop(t + 0.014);

      // 2. Warm magnetic solenoid coil thud (35ms pulse)
      const coilOsc = ctx.createOscillator();
      const coilGain = ctx.createGain();
      const coilFilter = ctx.createBiquadFilter();

      coilOsc.type = "triangle";
      coilOsc.frequency.setValueAtTime(190 * pitch, t + 0.003);
      coilOsc.frequency.exponentialRampToValueAtTime(65 * pitch, t + 0.038);

      coilFilter.type = "lowpass";
      coilFilter.frequency.setValueAtTime(320 * pitch, t + 0.003);

      coilGain.gain.setValueAtTime(volume, t + 0.003);
      coilGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.038);

      coilOsc.connect(coilFilter);
      coilFilter.connect(coilGain);
      coilGain.connect(ctx.destination);

      coilOsc.start(t + 0.003);
      coilOsc.stop(t + 0.040);
    } catch (_) {}
  };

  const startElectricHum = () => {
    if (isMutedRef.current) return { stop: () => {} };
    try {
      const ctx = getAudioContext();
      const t = ctx.currentTime;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc1.type = "sine";
      osc1.frequency.setValueAtTime(58, t); // 58Hz transformer fundamental

      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(116, t); // 116Hz second harmonic

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(160, t);

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.024, t + 1.1); // subtle swell matching faster sequence

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(t);
      osc2.start(t);

      return {
        stop: () => {
          try {
            const stopT = ctx.currentTime;
            gain.gain.linearRampToValueAtTime(0.0001, stopT + 0.25);
            setTimeout(() => {
              try {
                osc1.stop();
                osc2.stop();
              } catch (_) {}
            }, 280);
          } catch (_) {}
        },
      };
    } catch (_) {
      return { stop: () => {} };
    }
  };

  const playFullResonanceChime = () => {
    if (isMutedRef.current) return;
    try {
      const ctx = getAudioContext();
      const t = ctx.currentTime;

      // Luxurious 5-note architectural resonance chord (C-maj9 / E-maj9)
      // Notes: C5 (523.25Hz), E5 (659.25Hz), G5 (783.99Hz), B5 (987.77Hz), D6 (1174.66Hz)
      const freqs = [523.25, 659.25, 783.99, 987.77, 1174.66];

      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, t + idx * 0.035);
        osc.detune.setValueAtTime((idx - 2) * 4, t);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(2800, t);

        gain.gain.setValueAtTime(0.0001, t + idx * 0.035);
        gain.gain.linearRampToValueAtTime(0.065 - idx * 0.006, t + idx * 0.035 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + idx * 0.035 + 3.2);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(t + idx * 0.035);
        osc.stop(t + idx * 0.035 + 3.3);
      });
    } catch (_) {}
  };

  const playSound = (freq = 110) => {
    if (isMutedRef.current) return;
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.75, ctx.currentTime + 0.9);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.9);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.9);
    } catch (e) {
      console.warn("Audio unavailable", e);
    }
  };

  const flyToChamber = (targetP: number) => {
    if (sceneStateRef.current.isLightingSequence) return;
    if (roomVisitRef.current.active && !(isMobileViewportRef.current || window.innerWidth < 768)) {
      exitChamberRoomRef.current();
    }
    sceneStateRef.current.isSnapping = true;
    if (isMobileViewportRef.current) {
      mobileYawRef.current.velocity = 0;
      mobileZoomRef.current.target = 1.0;
      gsap.to(mobileYawRef.current, {
        target: 0,
        current: 0,
        duration: 0.7,
        ease: "power2.out",
      });
    }
    playSound(180);
    gsap.to(sceneStateRef.current, {
      targetProgress: targetP,
      duration: 1.8,
      ease: "power2.inOut",
      onComplete: () => {
        sceneStateRef.current.isSnapping = false;
      },
    });
  };

  const playLogoAssemblyChime = () => {
    if (isMutedRef.current) return;
    try {
      const ctx = getAudioContext();
      const t = ctx.currentTime;

      // Crystalline luxury dual chime (880Hz + 1320Hz harmonic shimmer)
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const click = ctx.createOscillator();
      const gain1 = ctx.createGain();
      const gain2 = ctx.createGain();
      const clickGain = ctx.createGain();

      osc1.type = "sine";
      osc1.frequency.setValueAtTime(880, t);
      osc1.frequency.exponentialRampToValueAtTime(876, t + 0.6);
      gain1.gain.setValueAtTime(0.08, t);
      gain1.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);

      osc2.type = "sine";
      osc2.frequency.setValueAtTime(1320, t);
      osc2.frequency.exponentialRampToValueAtTime(1315, t + 0.5);
      gain2.gain.setValueAtTime(0.04, t);
      gain2.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);

      // Micro click transient (clockwork precision latch)
      click.type = "triangle";
      click.frequency.setValueAtTime(440, t);
      click.frequency.exponentialRampToValueAtTime(80, t + 0.03);
      clickGain.gain.setValueAtTime(0.12, t);
      clickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.03);

      osc1.connect(gain1);
      osc2.connect(gain2);
      click.connect(clickGain);
      gain1.connect(ctx.destination);
      gain2.connect(ctx.destination);
      clickGain.connect(ctx.destination);

      osc1.start(t);
      osc2.start(t);
      click.start(t);
      osc1.stop(t + 0.65);
      osc2.stop(t + 0.55);
      click.stop(t + 0.04);
    } catch (_) {}
  };

  // 4-Quadrant Logo Assembly Sequence Animation
  useEffect(() => {
    animFinishedRef.current = false;

    // Preload quadrant images into browser memory immediately
    ["tl", "tr", "bl", "br"].forEach((q) => {
      const img = new Image();
      img.src = `/assets/mark_gold_${q}.png`;
    });

    if (!logoWrapperRef.current || !pieceTLRef.current) return;

    const tl = gsap.timeline();
    logoTimelineRef.current = tl;

    // 1. Initial scattered positions & rotations
    gsap.set(pieceTLRef.current, { x: -75, y: -65, rotation: -24, opacity: 0, scale: 0.8 });
    gsap.set(pieceTRRef.current, { x: 75, y: -65, rotation: 24, opacity: 0, scale: 0.8 });
    gsap.set(pieceBLRef.current, { x: -75, y: 65, rotation: 20, opacity: 0, scale: 0.8 });
    gsap.set(pieceBRRef.current, { x: 75, y: 65, rotation: -20, opacity: 0, scale: 0.8 });

    // Fade in while airborne
    tl.to(
      [pieceTLRef.current, pieceTRRef.current, pieceBLRef.current, pieceBRRef.current],
      {
        opacity: 1,
        duration: 0.3,
        ease: "power1.out",
      },
      0.1
    );

    // Converge inward simultaneously to lock in center
    tl.to(
      [pieceTLRef.current, pieceTRRef.current, pieceBLRef.current, pieceBRRef.current],
      {
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        duration: 1.25,
        ease: "back.out(1.4)",
        stagger: 0.03,
      },
      0.1
    );

    // 2. Exact moment of convergence -> glow flash burst, punch & chime
    tl.call(() => {
      playLogoAssemblyChime();
    }, undefined, 1.35);

    if (glowFlashRef.current) {
      tl.to(
        glowFlashRef.current,
        {
          opacity: 0.95,
          scale: 1.4,
          duration: 0.15,
          ease: "power2.out",
        },
        1.35
      ).to(
        glowFlashRef.current,
        {
          opacity: 0,
          scale: 2.2,
          duration: 0.55,
          ease: "power2.out",
        },
        1.5
      );
    }

    tl.to(
      logoWrapperRef.current,
      {
        scale: 1.06,
        duration: 0.12,
        yoyo: true,
        repeat: 1,
        ease: "power1.inOut",
      },
      1.35
    );

    // 3. Hold beat (~0.35s), then reveal wordmark
    if (textBlockRef.current) {
      tl.to(
        textBlockRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
        },
        1.75
      );
    }

    // 4. Reveal progress indicator
    if (progressBlockRef.current) {
      tl.to(
        progressBlockRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
        },
        1.95
      );
    }

    // 5. Completion callback at 2.45s: marks animation finished & starts idle breathing
    tl.call(() => {
      animFinishedRef.current = true;
      tryDismissPreloaderRef.current();

      if (logoWrapperRef.current) {
        gsap.to(logoWrapperRef.current, {
          filter: "drop-shadow(0 0 14px rgba(184,151,90,0.5))",
          duration: 1.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    }, undefined, 2.45);

    return () => {
      tl.kill();
    };
  }, []);

  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // --- 1. THREE.JS SCENE, CAMERA & RENDERER ---
    const scene = new THREE.Scene();
    // Warm champagne ivory ambient sky / background
    scene.background = new THREE.Color("#ede5d9");
    // Soft, luminous sunlit atmospheric mist (starts at 85m, preserving crystal clarity down the 120m corridor)
    scene.fog = new THREE.Fog("#e4d8c8", 85, 185);

    // Dynamic responsive FOV: keeps horizontal view wide (~72°) on mobile/tablet portrait
    const computeResponsiveFov = (aspect: number) => {
      if (aspect >= 1.0) {
        return 54;
      }
      const targetHFov = (72 * Math.PI) / 180;
      const vFovRad = 2 * Math.atan(Math.tan(targetHFov / 2) / aspect);
      const vFovDeg = (vFovRad * 180) / Math.PI;
      return Math.min(82, Math.max(54, vFovDeg));
    };

    const initialAspect = width / height;
    const camera = new THREE.PerspectiveCamera(computeResponsiveFov(initialAspect), initialAspect, 0.1, 200);
    camera.position.set(0, 2.85, 14.5);
    camera.lookAt(0, 3.10, 8.2);

    // Temporarily route Three.js internal WebGL error spam to console.warn
    // so Next.js Turbopack dev overlay does not trigger modal popups
    const origConsoleError = console.error;
    console.error = (...args: any[]) => {
      const msg = typeof args[0] === "string" ? args[0] : "";
      if (msg.includes("THREE.WebGLRenderer") || msg.includes("WebGL")) {
        console.warn(...args);
        return;
      }
      origConsoleError.apply(console, args);
    };

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
        stencil: false,
        depth: true,
        failIfMajorPerformanceCaveat: false,
      });
    } catch (errHighPerf) {
      console.warn("Primary high-performance WebGL init failed, falling back to default...", errHighPerf);
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: false,
          powerPreference: "default",
          stencil: false,
          depth: true,
          failIfMajorPerformanceCaveat: false,
        });
      } catch (errFallback) {
        console.warn("Fallback WebGL init failed, creating minimal canvas renderer...", errFallback);
        renderer = new THREE.WebGLRenderer({
          antialias: false,
          failIfMajorPerformanceCaveat: false,
        });
      }
    } finally {
      console.error = origConsoleError;
    }

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      console.warn("WebGL context lost - allowing browser recovery...");
    };
    const handleContextRestored = () => {
      console.info("WebGL context restored successfully.");
    };
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost, false);
    renderer.domElement.addEventListener("webglcontextrestored", handleContextRestored, false);

    renderer.setSize(width, height);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.0);
    renderer.setPixelRatio(dpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.10; // perfectly calibrated to prevent white blowout on marble floor
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.touchAction = "none";
    container.appendChild(renderer.domElement);
    // Crucial for 60FPS: disable synchronous shader validation stalls (eliminates getProgramInfoLog halts)
    renderer.debug.checkShaderErrors = false;

    // --- 2. TEXTURE LOADING MANAGER ---
    assetsLoadedRef.current = false;
    let triggerWarmUpGPU = () => {};
    const tryDismissPreloader = () => {
      if (assetsLoadedRef.current && animFinishedRef.current) {
        setPreloaderFading(true);
        triggerWarmUpGPU();
        setTimeout(() => {
          setIsLoading(false);
          if (sceneStateRef.current.doorState === "loading") {
            sceneStateRef.current.doorState = "ready";
            setDoorState("ready");
          }
        }, 700);
      }
    };
    tryDismissPreloaderRef.current = tryDismissPreloader;

    const loadingManager = new THREE.LoadingManager();
    loadingManager.onProgress = (url, itemsLoaded, itemsTotal) => {
      setLoadProgress(Math.round((itemsLoaded / itemsTotal) * 100));
    };
    loadingManager.onLoad = () => {
      assetsLoadedRef.current = true;
      tryDismissPreloader();
    };
    loadingManager.onError = (url) => {
      console.warn("Texture load failed, continuing:", url);
      assetsLoadedRef.current = true;
      tryDismissPreloader();
    };
    // Fallback safety: ensure preloader is dismissed within 4s under all network conditions
    const safetyTimer = setTimeout(() => {
      assetsLoadedRef.current = true;
      animFinishedRef.current = true;
      setPreloaderFading(true);
      triggerWarmUpGPU();
      setTimeout(() => {
        setIsLoading(false);
        if (sceneStateRef.current.doorState === "loading") {
          sceneStateRef.current.doorState = "ready";
          setDoorState("ready");
        }
      }, 500);
    }, 4000);

    const textureLoader = new THREE.TextureLoader(loadingManager);

    // Warm luxury architectural textures
    const calacattaMarbleTex = textureLoader.load("/assets/textures/calacatta_gold_marble.jpg");
    calacattaMarbleTex.wrapS = THREE.RepeatWrapping;
    calacattaMarbleTex.wrapT = THREE.RepeatWrapping;
    calacattaMarbleTex.repeat.set(4, 28);
    calacattaMarbleTex.colorSpace = THREE.SRGBColorSpace;

    // Pure Italian Black Marble (Nero Marquina / Portoro) Texture for Corridor Floor
    const italianBlackMarbleTex = textureLoader.load("/assets/textures/italian_black_marble.jpg");
    italianBlackMarbleTex.wrapS = THREE.MirroredRepeatWrapping;
    italianBlackMarbleTex.wrapT = THREE.MirroredRepeatWrapping;
    italianBlackMarbleTex.repeat.set(4, 34);
    italianBlackMarbleTex.colorSpace = THREE.SRGBColorSpace;

    // Pure Italian Black Marble Texture for All Chambers (Seamlessly Connecting with Hallway Floor)
    const chamberBlackMarbleTex = textureLoader.load("/assets/textures/italian_black_marble.jpg");
    chamberBlackMarbleTex.wrapS = THREE.MirroredRepeatWrapping;
    chamberBlackMarbleTex.wrapT = THREE.MirroredRepeatWrapping;
    chamberBlackMarbleTex.repeat.set(5, 5); // 16m x 16m room = 3.2m bookmatched mega-slabs
    chamberBlackMarbleTex.colorSpace = THREE.SRGBColorSpace;

    const honeyMarbleFloorTex = textureLoader.load("/assets/textures/honey_marble_floor.jpg");
    honeyMarbleFloorTex.wrapS = THREE.RepeatWrapping;
    honeyMarbleFloorTex.wrapT = THREE.RepeatWrapping;
    honeyMarbleFloorTex.repeat.set(5, 5);
    honeyMarbleFloorTex.colorSpace = THREE.SRGBColorSpace;

    const runnerRugTex = textureLoader.load("/assets/textures/runner_rug.jpg");
    runnerRugTex.wrapS = THREE.ClampToEdgeWrapping;
    runnerRugTex.wrapT = THREE.RepeatWrapping;
    runnerRugTex.repeat.set(1, 20); // Stately Persian palmette medallions
    runnerRugTex.colorSpace = THREE.SRGBColorSpace;

    const fineLimestoneTex = textureLoader.load("/assets/textures/fine_limestone.jpg");
    fineLimestoneTex.wrapS = THREE.RepeatWrapping;
    fineLimestoneTex.wrapT = THREE.RepeatWrapping;
    fineLimestoneTex.repeat.set(6, 3);
    fineLimestoneTex.colorSpace = THREE.SRGBColorSpace;

    const honeyFlutedOakTex = textureLoader.load("/assets/textures/honey_fluted_oak.jpg");
    honeyFlutedOakTex.wrapS = THREE.RepeatWrapping;
    honeyFlutedOakTex.wrapT = THREE.RepeatWrapping;
    honeyFlutedOakTex.repeat.set(6, 4);
    honeyFlutedOakTex.colorSpace = THREE.SRGBColorSpace;

    const brassTex = textureLoader.load("/assets/textures/brushed_brass.jpg");
    brassTex.colorSpace = THREE.SRGBColorSpace;

    // Five-Star Hotel Lobby Coffered Ceiling Quilted / Brushed Champagne Gold Textures
    const cofferDiffTex = textureLoader.load("/assets/textures/champagne_gold_coffer.jpg");
    cofferDiffTex.colorSpace = THREE.SRGBColorSpace;
    const cofferNormTex = textureLoader.load("/assets/textures/champagne_gold_coffer_normal.jpg");

    const lazyTextureLoader = new THREE.TextureLoader();

    const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
    const loadMural = (src: string, isPriority = false) => {
      const loader = isPriority ? textureLoader : lazyTextureLoader;
      const t = loader.load(src, (loaded) => {
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.minFilter = THREE.LinearMipmapLinearFilter;
        loaded.magFilter = THREE.LinearFilter;
        loaded.anisotropy = maxAniso;
        loaded.generateMipmaps = true;
        loaded.needsUpdate = true;
        try {
          renderer.initTexture(loaded);
        } catch (_) {}
      });
      t.colorSpace = THREE.SRGBColorSpace;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.magFilter = THREE.LinearFilter;
      t.anisotropy = maxAniso;
      t.generateMipmaps = true;
      return t;
    };

    // First 4 entrance murals load with priority to unblock entrance instantly; rest load via background queue
    const muralTex1 = loadMural("/assets/hallway_murals/mural_01.jpg", true);
    const muralTex2 = loadMural("/assets/hallway_murals/mural_02.jpg", true);
    const muralTex3 = loadMural("/assets/hallway_murals/mural_03.jpg", true);
    const muralTex4 = loadMural("/assets/hallway_murals/mural_04.jpg", true);
    const muralTex5 = loadMural("/assets/hallway_murals/mural_05.jpg", false);
    const muralTex6 = loadMural("/assets/hallway_murals/mural_06.jpg", false);
    const muralTex7 = loadMural("/assets/hallway_murals/mural_07.jpg", false);
    const muralTex8 = loadMural("/assets/hallway_murals/mural_08.jpg", false);
    const muralTex9 = loadMural("/assets/hallway_murals/mural_09.jpg", false);
    const muralTex10 = loadMural("/assets/hallway_murals/mural_10.jpg", false);
    const muralTex11 = loadMural("/assets/hallway_murals/mural_11.jpg", false);
    const muralTex12 = loadMural("/assets/hallway_murals/mural_12.jpg", false);
    const muralTex13 = loadMural("/assets/hallway_murals/mural_13.jpg", false);
    const muralTex14 = loadMural("/assets/hallway_murals/mural_14.jpg", false);
    const muralTex15 = loadMural("/assets/hallway_murals/mural_15.jpg", false);
    const muralTex16 = loadMural("/assets/hallway_murals/mural_16.jpg", false);
    const muralTex17 = loadMural("/assets/hallway_murals/mural_17.jpg", false);
    const muralTex18 = loadMural("/assets/hallway_murals/mural_18.jpg", false);
    const muralTex19 = loadMural("/assets/hallway_murals/mural_19.jpg", false);
    const muralTex20 = loadMural("/assets/hallway_murals/mural_20.jpg", false);
    const muralTex21 = loadMural("/assets/hallway_murals/mural_21.jpg", false);
    const muralTex22 = loadMural("/assets/hallway_murals/mural_22.jpg", false);
    const muralTex23 = loadMural("/assets/hallway_murals/mural_23.jpg", false);
    const muralTex24 = loadMural("/assets/hallway_murals/mural_24.jpg", false);
    const muralTex25 = loadMural("/assets/hallway_murals/mural_25.jpg", false);
    const muralTex26 = loadMural("/assets/hallway_murals/mural_26.jpg", false);
    const muralTex27 = loadMural("/assets/hallway_murals/mural_27.jpg", false);
    const muralTex28 = loadMural("/assets/hallway_murals/mural_28.jpg", false);
    const muralTex29 = loadMural("/assets/hallway_murals/mural_29.jpg", false);
    const muralTex30 = loadMural("/assets/hallway_murals/mural_30.jpg", false);
    const muralTex31 = loadMural("/assets/hallway_murals/mural_31.jpg", false);
    const muralTex32 = loadMural("/assets/hallway_murals/mural_32.jpg", false);
    const muralTex33 = loadMural("/assets/hallway_murals/mural_33.jpg", false);
    const muralTex34 = loadMural("/assets/hallway_murals/mural_34.jpg", false);
    const muralTex35 = loadMural("/assets/hallway_murals/mural_35.jpg", false);
    const muralTex36 = loadMural("/assets/hallway_murals/mural_36.jpg", false);
    const muralTex37 = loadMural("/assets/hallway_murals/mural_37.jpg", false);
    const muralTex38 = loadMural("/assets/hallway_murals/mural_38.jpg", false);
    const muralTex39 = loadMural("/assets/hallway_murals/mural_39.jpg", false);
    const muralTex40 = loadMural("/assets/hallway_murals/mural_40.jpg", false);
    const muralTex41 = loadMural("/assets/hallway_murals/mural_41.jpg", false);

    const allMuralTextures = [
      muralTex1, muralTex2, muralTex3, muralTex4,
      muralTex5, muralTex6, muralTex7, muralTex8,
      muralTex9, muralTex10, muralTex11, muralTex12,
      muralTex13, muralTex14, muralTex15, muralTex16,
      muralTex17, muralTex18, muralTex19, muralTex20,
      muralTex21, muralTex22, muralTex23, muralTex24,
      muralTex25, muralTex26, muralTex27, muralTex28,
      muralTex29, muralTex30, muralTex31, muralTex32,
      muralTex33, muralTex34, muralTex35, muralTex36,
      muralTex37, muralTex38, muralTex39, muralTex40,
      muralTex41,
    ];

    // --- HIGH-PERFORMANCE PROGRESSIVE CHAMBER ARTWORK ARCHITECTURE ---
    const loadChamberArt = (src: string, isPriority = false) => {
      const loader = isPriority ? textureLoader : lazyTextureLoader;
      const t = loader.load(src, (loaded) => {
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.generateMipmaps = false;
        loaded.minFilter = THREE.LinearFilter;
        loaded.magFilter = THREE.LinearFilter;
        loaded.needsUpdate = true;
        try {
          renderer.initTexture(loaded);
        } catch (_) {}
      });
      t.colorSpace = THREE.SRGBColorSpace;
      t.generateMipmaps = false;
      t.minFilter = THREE.LinearFilter;
      t.magFilter = THREE.LinearFilter;
      return t;
    };

    // Chamber 1: Grand Living (Hero work is priority, variations load in background)
    const texCh1Living = loadChamberArt("/assets/exhibition/ch1_living.jpg", true);
    const texCh1Dining = loadChamberArt("/assets/exhibition/ch1_dining.jpg", false);
    const texCh1Parlour = loadChamberArt("/assets/exhibition/ch1_parlour.jpg", false);
    const texCh1Lounge = loadChamberArt("/assets/exhibition/ch1_lounge.jpg", false);
    const texCh1Media = loadChamberArt("/assets/exhibition/ch1_media.jpg", false);

    // Chamber 2: Versace Suite
    const texCh2WoodBed = loadChamberArt("/assets/exhibition/ch2_woodbed.jpg", false);
    const texCh2Bed1 = loadChamberArt("/assets/exhibition/ch2_bed1.jpg", false);
    const texCh2Vanity = loadChamberArt("/assets/exhibition/ch2_vanity.jpg", false);
    const texCh2Emerald = loadChamberArt("/assets/exhibition/ch2_emerald.jpg", false);
    const texCh2Linear = loadChamberArt("/assets/exhibition/ch2_linear.jpg", false);

    // Chamber 3: Sacred Sanctum
    const texCh3Classic = loadChamberArt("/assets/exhibition/ch3_mandir_classic.jpg", false);
    const texCh3Stone = loadChamberArt("/assets/exhibition/ch3_stone_altar.jpg", false);
    const texCh3Courtyard = loadChamberArt("/assets/exhibition/ch3_courtyard.jpg", false);
    const texCh3Foyer = loadChamberArt("/assets/exhibition/ch3_foyer.jpg", false);
    const texCh3Portal = loadChamberArt("/assets/exhibition/ch3_portal.jpg", false);

    // Chamber 4: Executive Boardroom
    const texCh4Boardroom = loadChamberArt("/assets/exhibition/ch4_boardroom.jpg", false);
    const texCh4SkyLounge = loadChamberArt("/assets/exhibition/ch4_skylounge.jpg", false);
    const texCh4Dining = loadChamberArt("/assets/exhibition/ch4_dining.jpg", false);
    const texCh4Vip = loadChamberArt("/assets/exhibition/ch4_vip.jpg", false);
    const texCh4Terrace = loadChamberArt("/assets/exhibition/ch4_terrace.jpg", false);

    // Chamber 5: Royal Salon
    const texCh5Living = loadChamberArt("/assets/exhibition/ch5_living.jpg", false);
    const texCh5Lounge = loadChamberArt("/assets/exhibition/ch5_lounge.jpg", false);
    const texCh5Staircase = loadChamberArt("/assets/exhibition/ch5_staircase.jpg", false);
    const texCh5Minimalist = loadChamberArt("/assets/exhibition/ch5_minimalist.jpg", false);
    const texCh5Velvet = loadChamberArt("/assets/exhibition/ch5_velvet.jpg", false);

    // Chamber 6: Corporate Reception
    const texCh6Reception = loadChamberArt("/assets/exhibition/ch6_reception.jpg", false);
    const texCh6Chevron = loadChamberArt("/assets/exhibition/ch6_chevron.jpg", false);
    const texCh6Foyer = loadChamberArt("/assets/exhibition/ch6_foyer.jpg", false);
    const texCh6Lobby = loadChamberArt("/assets/exhibition/ch6_lobby.jpg", false);
    const texCh6Workstation = loadChamberArt("/assets/exhibition/ch6_workstation.jpg", false);

    const allExhibitionArtTextures = [
      texCh1Living, texCh1Dining, texCh1Parlour, texCh1Lounge, texCh1Media,
      texCh2WoodBed, texCh2Bed1, texCh2Vanity, texCh2Emerald, texCh2Linear,
      texCh3Classic, texCh3Stone, texCh3Courtyard, texCh3Foyer, texCh3Portal,
      texCh4Boardroom, texCh4SkyLounge, texCh4Dining, texCh4Vip, texCh4Terrace,
      texCh5Living, texCh5Lounge, texCh5Staircase, texCh5Minimalist, texCh5Velvet,
      texCh6Reception, texCh6Chevron, texCh6Foyer, texCh6Lobby, texCh6Workstation,
    ];

    // Live texture lookup dictionary for real-time dynamic wall artwork switching
    chamberArtworkTexturesRef.current = {
      ch1_living: texCh1Living,
      ch1_dining: texCh1Dining,
      ch1_parlour: texCh1Parlour,
      ch1_lounge: texCh1Lounge,
      ch1_media: texCh1Media,

      ch2_woodbed: texCh2WoodBed,
      ch2_bed1: texCh2Bed1,
      ch2_vanity: texCh2Vanity,
      ch2_emerald: texCh2Emerald,
      ch2_linear: texCh2Linear,

      ch3_mandir_classic: texCh3Classic,
      ch3_stone_altar: texCh3Stone,
      ch3_courtyard: texCh3Courtyard,
      ch3_foyer: texCh3Foyer,
      ch3_portal: texCh3Portal,

      ch4_boardroom: texCh4Boardroom,
      ch4_skylounge: texCh4SkyLounge,
      ch4_dining: texCh4Dining,
      ch4_vip: texCh4Vip,
      ch4_terrace: texCh4Terrace,

      ch5_living: texCh5Living,
      ch5_lounge: texCh5Lounge,
      ch5_staircase: texCh5Staircase,
      ch5_minimalist: texCh5Minimalist,
      ch5_velvet: texCh5Velvet,

      ch6_reception: texCh6Reception,
      ch6_chevron: texCh6Chevron,
      ch6_foyer: texCh6Foyer,
      ch6_lobby: texCh6Lobby,
      ch6_workstation: texCh6Workstation,
    };

    // Bespoke Chamber PBR Materials & Textures
    const boucleDiffTex = textureLoader.load("/assets/textures/boucle_fabric.jpg");
    boucleDiffTex.wrapS = THREE.RepeatWrapping;
    boucleDiffTex.wrapT = THREE.RepeatWrapping;
    boucleDiffTex.repeat.set(4, 4);

    const boucleNormTex = textureLoader.load("/assets/textures/boucle_fabric_normal.jpg");
    boucleNormTex.wrapS = THREE.RepeatWrapping;
    boucleNormTex.wrapT = THREE.RepeatWrapping;
    boucleNormTex.repeat.set(4, 4);

    const cognacLeatherDiffTex = textureLoader.load("/assets/textures/cognac_saddle_leather.jpg");
    cognacLeatherDiffTex.wrapS = THREE.RepeatWrapping;
    cognacLeatherDiffTex.wrapT = THREE.RepeatWrapping;
    cognacLeatherDiffTex.repeat.set(3, 3);

    const cognacLeatherNormTex = textureLoader.load("/assets/textures/cognac_saddle_leather_normal.jpg");
    cognacLeatherNormTex.wrapS = THREE.RepeatWrapping;
    cognacLeatherNormTex.wrapT = THREE.RepeatWrapping;
    cognacLeatherNormTex.repeat.set(3, 3);

    const neroMarquinaTex = textureLoader.load("/assets/textures/nero_marquina_marble.jpg");
    neroMarquinaTex.wrapS = THREE.RepeatWrapping;
    neroMarquinaTex.wrapT = THREE.RepeatWrapping;
    neroMarquinaTex.repeat.set(1.5, 1.5);

    const woolRugTex = textureLoader.load("/assets/textures/wool_boucle_rug.jpg");
    woolRugTex.wrapS = THREE.ClampToEdgeWrapping;
    woolRugTex.wrapT = THREE.ClampToEdgeWrapping;

    // Chamber II: Versace Suite Custom Textures
    const cordovanLeatherDiffTex = textureLoader.load("/assets/textures/cordovan_leather.jpg");
    cordovanLeatherDiffTex.wrapS = THREE.RepeatWrapping;
    cordovanLeatherDiffTex.wrapT = THREE.RepeatWrapping;
    cordovanLeatherDiffTex.repeat.set(2, 2);

    const cordovanLeatherNormTex = textureLoader.load("/assets/textures/cordovan_leather_normal.jpg");
    cordovanLeatherNormTex.wrapS = THREE.RepeatWrapping;
    cordovanLeatherNormTex.wrapT = THREE.RepeatWrapping;
    cordovanLeatherNormTex.repeat.set(2, 2);

    const versaceRunnerDiffTex = textureLoader.load("/assets/textures/versace_silk_runner.jpg");
    versaceRunnerDiffTex.wrapS = THREE.ClampToEdgeWrapping;
    versaceRunnerDiffTex.wrapT = THREE.ClampToEdgeWrapping;

    const versaceRunnerNormTex = textureLoader.load("/assets/textures/versace_silk_runner_normal.jpg");
    versaceRunnerNormTex.wrapS = THREE.ClampToEdgeWrapping;
    versaceRunnerNormTex.wrapT = THREE.ClampToEdgeWrapping;

    const versaceRugDiffTex = textureLoader.load("/assets/textures/versace_suite_rug.jpg");
    versaceRugDiffTex.wrapS = THREE.ClampToEdgeWrapping;
    versaceRugDiffTex.wrapT = THREE.ClampToEdgeWrapping;

    // Chamber III: Sacred Sanctum Bespoke Textures
    const gayatriMantraTex = textureLoader.load("/assets/textures/gayatri_mantra_wall.jpg");
    gayatriMantraTex.wrapS = THREE.ClampToEdgeWrapping;
    gayatriMantraTex.wrapT = THREE.ClampToEdgeWrapping;

    const sacredHaloTex = textureLoader.load("/assets/textures/sacred_venkateswara_halo.png");
    sacredHaloTex.wrapS = THREE.ClampToEdgeWrapping;
    sacredHaloTex.wrapT = THREE.ClampToEdgeWrapping;

    const mandirDoorDiffTex = textureLoader.load("/assets/textures/mandir_coral_door.jpg");
    mandirDoorDiffTex.wrapS = THREE.ClampToEdgeWrapping;
    mandirDoorDiffTex.wrapT = THREE.ClampToEdgeWrapping;

    const mandirDoorNormTex = textureLoader.load("/assets/textures/mandir_coral_door_normal.jpg");
    mandirDoorNormTex.wrapS = THREE.ClampToEdgeWrapping;
    mandirDoorNormTex.wrapT = THREE.ClampToEdgeWrapping;

    const sanctumPrayerRugTex = textureLoader.load("/assets/textures/sanctum_prayer_rug.jpg");
    sanctumPrayerRugTex.wrapS = THREE.ClampToEdgeWrapping;
    sanctumPrayerRugTex.wrapT = THREE.ClampToEdgeWrapping;

    const sanctumMarbleFloorTex = textureLoader.load("/assets/textures/sanctum_marble_floor.jpg");
    sanctumMarbleFloorTex.wrapS = THREE.RepeatWrapping;
    sanctumMarbleFloorTex.wrapT = THREE.RepeatWrapping;
    sanctumMarbleFloorTex.repeat.set(3, 3);
    sanctumMarbleFloorTex.colorSpace = THREE.SRGBColorSpace;

    const sanctumPlasterTex = textureLoader.load("/assets/textures/sanctum_plaster_wall.jpg");
    sanctumPlasterTex.wrapS = THREE.RepeatWrapping;
    sanctumPlasterTex.wrapT = THREE.RepeatWrapping;
    sanctumPlasterTex.repeat.set(2, 2);
    sanctumPlasterTex.colorSpace = THREE.SRGBColorSpace;

    // Chamber IV: Corporate Reception Bespoke Textures
    const terracottaHerringboneTex = textureLoader.load("/assets/textures/terracotta_herringbone.jpg");
    terracottaHerringboneTex.wrapS = THREE.RepeatWrapping;
    terracottaHerringboneTex.wrapT = THREE.RepeatWrapping;
    terracottaHerringboneTex.repeat.set(2, 4);
    terracottaHerringboneTex.colorSpace = THREE.SRGBColorSpace;

    const terracottaHerringboneNormTex = textureLoader.load("/assets/textures/terracotta_herringbone_normal.jpg");
    terracottaHerringboneNormTex.wrapS = THREE.RepeatWrapping;
    terracottaHerringboneNormTex.wrapT = THREE.RepeatWrapping;
    terracottaHerringboneNormTex.repeat.set(2, 4);

    const corporateLaxmiInsigniaTex = textureLoader.load("/assets/textures/corporate_laxmi_insignia.png");
    corporateLaxmiInsigniaTex.wrapS = THREE.ClampToEdgeWrapping;
    corporateLaxmiInsigniaTex.wrapT = THREE.ClampToEdgeWrapping;

    const aubergineWallTex = textureLoader.load("/assets/textures/aubergine_fluted_wall.jpg");
    aubergineWallTex.wrapS = THREE.RepeatWrapping;
    aubergineWallTex.wrapT = THREE.RepeatWrapping;
    aubergineWallTex.repeat.set(3, 3);
    aubergineWallTex.colorSpace = THREE.SRGBColorSpace;

    const cognacLeatherTex = textureLoader.load("/assets/textures/cognac_leather_chair.jpg");
    cognacLeatherTex.wrapS = THREE.RepeatWrapping;
    cognacLeatherTex.wrapT = THREE.RepeatWrapping;
    cognacLeatherTex.repeat.set(2, 2);
    cognacLeatherTex.colorSpace = THREE.SRGBColorSpace;

    const plumVelvetRugTex = textureLoader.load("/assets/textures/plum_velvet_rug.jpg");
    plumVelvetRugTex.wrapS = THREE.ClampToEdgeWrapping;
    plumVelvetRugTex.wrapT = THREE.ClampToEdgeWrapping;

    const wengeTimberTex = textureLoader.load("/assets/textures/wenge_timber.jpg");
    wengeTimberTex.wrapS = THREE.RepeatWrapping;
    wengeTimberTex.wrapT = THREE.RepeatWrapping;
    wengeTimberTex.repeat.set(2, 2);
    wengeTimberTex.colorSpace = THREE.SRGBColorSpace;

    const allChamberTextures = [
      cofferDiffTex,
      boucleDiffTex,
      cognacLeatherDiffTex,
      neroMarquinaTex,
      woolRugTex,
      cordovanLeatherDiffTex,
      versaceRunnerDiffTex,
      versaceRugDiffTex,
      gayatriMantraTex,
      sacredHaloTex,
      mandirDoorDiffTex,
      sanctumPrayerRugTex,
    ];
    allChamberTextures.forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
    });

    // --- 3. WARM LUXURY ARCHITECTURAL MATERIALS ---
    // Baked Fake Glow Textures (100% shader-cost free, zero dynamic lights overhead)
    const createScallopGlowTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const grad = ctx.createRadialGradient(128, 30, 8, 128, 128, 120);
        grad.addColorStop(0, "rgba(255, 218, 145, 0.78)");
        grad.addColorStop(0.35, "rgba(255, 192, 102, 0.42)");
        grad.addColorStop(0.70, "rgba(235, 160, 70, 0.12)");
        grad.addColorStop(1, "rgba(200, 140, 50, 0.0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 256, 256);
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };
    const scallopGlowTex = createScallopGlowTexture();

    const createFloorSpillTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 125);
        grad.addColorStop(0, "rgba(255, 222, 155, 0.58)");
        grad.addColorStop(0.40, "rgba(255, 195, 110, 0.28)");
        grad.addColorStop(0.80, "rgba(230, 160, 70, 0.08)");
        grad.addColorStop(1, "rgba(200, 140, 50, 0.0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 256, 256);
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };
    const floorSpillTex = createFloorSpillTexture();

    // Floor: Pure Italian Black Marble (Nero Marquina / Portoro)
    // Deep obsidian-black mirror-polished stone with authentic white and golden calcite veining
    const corridorFloorMat = new THREE.MeshStandardMaterial({
      map: italianBlackMarbleTex,
      roughness: 0.08, // mirror-gloss polished Italian marble reflecting the coffers & sconce lights
      metalness: 0.18, // luxury specular sheen
      color: 0xffffff, // full white diffuse allows the black stone and crisp white/gold calcite veins to display at 100% photorealistic clarity
      fog: false, // preserves the pristine black marble reflection down the entire corridor
    });

    // Sculpted Calacatta Gold Marble Material for Console Table Slabs & Plinths
    const calacattaConsoleMat = new THREE.MeshStandardMaterial({
      map: calacattaMarbleTex,
      roughness: 0.14,
      metalness: 0.15,
      color: 0xf5eee2,
    });

    // Central Runner Rug: Woven velvet runner with Greek key gold embroidery
    const runnerRugMat = new THREE.MeshStandardMaterial({
      map: runnerRugTex,
      roughness: 0.88,
      metalness: 0.02,
    });

    // Walls: Fine seamless warm limestone plaster with authentic texture scale
    const corridorWallMat = new THREE.MeshStandardMaterial({
      map: fineLimestoneTex,
      roughness: 0.72,
      metalness: 0.04,
      color: 0xf3ebe0,
    });

    // Fluted architectural panels: Warm champagne honey oak
    const flutedOakMat = new THREE.MeshStandardMaterial({
      map: honeyFlutedOakTex,
      roughness: 0.42,
      metalness: 0.08,
      color: 0xd2c0a6,
    });

    // Ceiling: Light warm ivory stone with soft ambient lift
    const corridorCeilingMat = new THREE.MeshStandardMaterial({
      color: 0xfbf6ee,
      emissive: 0x2e2720,
      emissiveIntensity: sceneStateRef.current.introComplete ? 0.20 : 0.0,
      roughness: 0.60,
    });

    // Antique Gold & Brushed Brass Accents (#C9A961 - rich, luminous & warm champagne gold)
    const antiqueGoldMat = new THREE.MeshStandardMaterial({
      color: 0xc9a961,
      roughness: 0.30,
      metalness: 0.65,
    });

    // Five-Star Hotel Lobby Coffered Ceiling Material (Warm Champagne Gold, Quilted Satin Sheen)
    const luxuryCofferMat = new THREE.MeshStandardMaterial({
      map: cofferDiffTex,
      normalMap: cofferNormTex,
      normalScale: new THREE.Vector2(0.40, 0.40),
      color: 0xd4af55, // Warm champagne / brushed antique gold
      emissive: 0x48341a, // Soft cove indirect glow
      emissiveIntensity: sceneStateRef.current.introComplete ? 0.38 : 0.0,
      roughness: 0.42, // Soft satin sheen
      metalness: 0.12, // Refined metallic balance for rich diffuse
    });

    // Dark Architectural Shadow Reveal for coffer recesses
    const cofferShadowMat = new THREE.MeshStandardMaterial({
      color: 0x1a1510,
      roughness: 0.85,
    });

    // Dark Patinated Bronze for hardware and accents
    const darkBronzeMat = new THREE.MeshStandardMaterial({
      roughness: 0.38,
      metalness: 0.72,
      color: 0x423628,
    });

    // Mouldings & Stone Trims: Soft warm ivory limestone
    const stoneTrimMat = new THREE.MeshStandardMaterial({
      color: 0xdfd4c5,
      roughness: 0.55,
      metalness: 0.04,
    });

    // Continuous Cove Light Channels
    const warmEmissiveMat = new THREE.MeshBasicMaterial({
      color: 0xfff0cb,
    });

    // Grounding Contact Shadow Material
    const contactShadowMat = new THREE.MeshBasicMaterial({
      color: 0x140e08,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
    });

    // Mirror Glass Material for console table mirror
    const mirrorMat = new THREE.MeshStandardMaterial({
      color: 0xeeeeee,
      roughness: 0.05,
      metalness: 0.95,
    });

    // Chamber Floor Material: Pure Italian Black Marble (Nero Marquina / Portoro) matching hallway
    const grandFloorMat = new THREE.MeshStandardMaterial({
      map: chamberBlackMarbleTex,
      roughness: 0.08,
      metalness: 0.18,
      color: 0xffffff,
      fog: false,
    });

    // Chamber I: High-End Furniture PBR Materials (Crisp clarity with fog: false)
    const boucleMat = new THREE.MeshStandardMaterial({
      map: boucleDiffTex,
      normalMap: boucleNormTex,
      normalScale: new THREE.Vector2(0.85, 0.85),
      color: 0xc8bba9, // warm oat / cashmere luxury bouclé
      roughness: 0.80,
      metalness: 0.02,
      fog: false,
    });

    const cognacLeatherMat = new THREE.MeshStandardMaterial({
      map: cognacLeatherDiffTex,
      normalMap: cognacLeatherNormTex,
      normalScale: new THREE.Vector2(0.65, 0.65),
      color: 0xa85422, // rich Italian cognac saddle leather with warm pull-up undertones
      roughness: 0.36,
      metalness: 0.08,
      fog: false,
    });

    const neroMarquinaMat = new THREE.MeshStandardMaterial({
      map: neroMarquinaTex,
      roughness: 0.12,
      metalness: 0.20,
      color: 0xffffff,
      fog: false,
    });

    const woolBoucleRugMat = new THREE.MeshStandardMaterial({
      map: woolRugTex,
      color: 0xb4a48e, // warm sand / taupe woven wool contrasting with the marble floor
      roughness: 0.88,
      metalness: 0.01,
      fog: false,
    });

    const oliveVelvetMat = new THREE.MeshStandardMaterial({
      color: 0x3d462e,
      roughness: 0.85,
      metalness: 0.02,
      fog: false,
    });

    const cashmereThrowMat = new THREE.MeshStandardMaterial({
      color: 0xc2b4a0,
      roughness: 0.90,
      metalness: 0.01,
      fog: false,
    });

    const amberGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xd68028,
      roughness: 0.06,
      metalness: 0.12,
      transmission: 0.80,
      transparent: true,
      opacity: 0.88,
      ior: 1.52,
      fog: false,
    });

    const darkCeramicMat = new THREE.MeshStandardMaterial({
      color: 0x181716,
      roughness: 0.30,
      metalness: 0.04,
      fog: false,
    });

    const bookTerracottaMat = new THREE.MeshStandardMaterial({
      color: 0x943e2c,
      roughness: 0.65,
      fog: false,
    });

    const bookCharcoalMat = new THREE.MeshStandardMaterial({
      color: 0x1e1e20,
      roughness: 0.60,
      fog: false,
    });

    const bookIvoryMat = new THREE.MeshStandardMaterial({
      color: 0xf2ead6,
      roughness: 0.70,
      fog: false,
    });

    const bookPaperPagesMat = new THREE.MeshStandardMaterial({
      color: 0xfffbf2,
      roughness: 0.88,
      fog: false,
    });

    // Chamber II: Versace Suite Bespoke PBR Materials
    const cordovanLeatherMat = new THREE.MeshStandardMaterial({
      map: cordovanLeatherDiffTex,
      normalMap: cordovanLeatherNormTex,
      normalScale: new THREE.Vector2(0.65, 0.65),
      color: 0x6e2632, // rich Italian cordovan / oxblood leather with warm undertones
      roughness: 0.36,
      metalness: 0.10,
      fog: false,
    });

    const versaceRunnerMat = new THREE.MeshStandardMaterial({
      map: versaceRunnerDiffTex,
      normalMap: versaceRunnerNormTex,
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughness: 0.40,
      metalness: 0.16,
      fog: false,
    });

    const versaceRugMat = new THREE.MeshStandardMaterial({
      map: versaceRugDiffTex,
      roughness: 0.86,
      metalness: 0.02,
      fog: false,
    });

    const champagneSilkMat = new THREE.MeshStandardMaterial({
      color: 0xc4b7a4, // warm oyster / champagne luxury silk with anisotropic sheen
      roughness: 0.42,
      metalness: 0.16,
      fog: false,
    });

    const whiteLinenMat = new THREE.MeshStandardMaterial({
      color: 0xede6da, // soft Egyptian cotton hotel linen (prevents specular blowout)
      roughness: 0.85,
      metalness: 0.01,
      fog: false,
    });

    const emeraldVelvetMat = new THREE.MeshStandardMaterial({
      color: 0x184232, // rich peacock emerald velvet
      roughness: 0.80,
      metalness: 0.03,
      fog: false,
    });

    const smokedOakMat = new THREE.MeshStandardMaterial({
      color: 0x221c17, // deep espresso smoked oak
      roughness: 0.40,
      metalness: 0.06,
      fog: false,
    });

    const frostedGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xfffcf2,
      roughness: 0.25,
      transmission: 0.84,
      transparent: true,
      opacity: 0.92,
      fog: false,
    });

    const smokedCrystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x6e6862,
      roughness: 0.06,
      metalness: 0.08,
      transmission: 0.88,
      transparent: true,
      opacity: 0.85,
      ior: 1.54,
      fog: false,
    });

    // Chamber III: Sacred Sanctum Bespoke PBR Materials
    const gayatriWallMat = new THREE.MeshStandardMaterial({
      map: gayatriMantraTex,
      roughness: 0.72,
      metalness: 0.04,
      fog: false,
    });

    const sacredHaloMat = new THREE.MeshStandardMaterial({
      map: sacredHaloTex,
      emissiveMap: sacredHaloTex,
      emissive: 0xffd88e,
      emissiveIntensity: 0.35,
      transparent: true,
      roughness: 0.20,
      metalness: 0.06,
      fog: false,
    });

    const mandirCoralDoorMat = new THREE.MeshStandardMaterial({
      map: mandirDoorDiffTex,
      normalMap: mandirDoorNormTex,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughness: 0.36,
      metalness: 0.06,
      fog: false,
    });

    const sanctumPrayerRugMat = new THREE.MeshStandardMaterial({
      map: sanctumPrayerRugTex,
      roughness: 0.82,
      metalness: 0.03,
      fog: false,
    });

    const sanctumFloorMarbleMat = new THREE.MeshStandardMaterial({
      map: chamberBlackMarbleTex,
      roughness: 0.08,
      metalness: 0.18,
      color: 0xffffff,
      fog: false,
    });

    const sanctumPlasterMat = new THREE.MeshStandardMaterial({
      map: sanctumPlasterTex,
      roughness: 0.88,
      metalness: 0.02,
      fog: false,
    });

    const mandirCountertopMat = new THREE.MeshStandardMaterial({
      color: 0xfffcf7,
      roughness: 0.08,
      metalness: 0.12,
      fog: false,
    });

    const marigoldOrangeMat = new THREE.MeshStandardMaterial({
      color: 0xf57c00, // vibrant auspicious marigold orange
      roughness: 0.85,
      fog: false,
    });

    const marigoldYellowMat = new THREE.MeshStandardMaterial({
      color: 0xfbc02d, // radiant golden yellow marigold
      roughness: 0.85,
      fog: false,
    });

    // Chamber IV: Corporate Reception Bespoke PBR Materials
    const terracottaHerringboneMat = new THREE.MeshStandardMaterial({
      map: terracottaHerringboneTex,
      normalMap: terracottaHerringboneNormTex,
      normalScale: new THREE.Vector2(0.65, 0.65),
      roughness: 0.26, // glazed glossy tile finish
      metalness: 0.08,
      fog: false,
    });

    const laxmiInsigniaMat = new THREE.MeshStandardMaterial({
      map: corporateLaxmiInsigniaTex,
      transparent: true,
      roughness: 0.20,
      metalness: 0.65,
      emissive: 0xffd88e,
      emissiveMap: corporateLaxmiInsigniaTex,
      emissiveIntensity: 0.28,
      fog: false,
    });

    const aubergineWallMat = new THREE.MeshStandardMaterial({
      map: aubergineWallTex,
      roughness: 0.65,
      metalness: 0.04,
      fog: false,
    });

    const plumVelvetRugMat = new THREE.MeshStandardMaterial({
      map: plumVelvetRugTex,
      color: 0x30101e, // intense dark blackberry / royal plum velvet
      roughness: 0.88,
      metalness: 0.04,
      fog: false,
    });

    const wengeTimberMat = new THREE.MeshStandardMaterial({
      map: wengeTimberTex,
      roughness: 0.35,
      metalness: 0.04,
      fog: false,
    });

    const sculpturalBronzeDeskMat = new THREE.MeshStandardMaterial({
      color: 0x8a6e48, // rich luminous warm brushed antique bronze
      roughness: 0.24,
      metalness: 0.82,
    });

    const corporateCognacLeatherMat = new THREE.MeshStandardMaterial({
      map: cognacLeatherDiffTex,
      normalMap: cognacLeatherNormTex,
      normalScale: new THREE.Vector2(0.5, 0.5),
      color: 0xa67648, // refined authentic camel/cognac saddle leather
      roughness: 0.40,
      metalness: 0.04,
      fog: false,
    });

    const powderPinkLacquerMat = new THREE.MeshStandardMaterial({
      color: 0xdfb4ad,
      roughness: 0.28,
      metalness: 0.06,
      fog: false,
    });

    const bearbrickJadeMat = new THREE.MeshPhysicalMaterial({
      color: 0x073523,
      roughness: 0.10,
      metalness: 0.25,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      fog: false,
    });

    const boardroomGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.75,
      opacity: 0.88,
      transparent: true,
      roughness: 0.18,
      ior: 1.52,
      fog: false,
    });

    const frostedManifestationMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8f8f8,
      transmission: 0.45,
      opacity: 0.82,
      transparent: true,
      roughness: 0.48,
      ior: 1.45,
      fog: false,
    });

    const receptionGoldMat = new THREE.MeshStandardMaterial({
      color: 0xc9a961,
      roughness: 0.22,
      metalness: 0.82,
      fog: false,
    });

    const receptionBronzeMat = new THREE.MeshStandardMaterial({
      color: 0x423628,
      roughness: 0.35,
      metalness: 0.75,
      fog: false,
    });

    const neroMarquinaPedestalMat = new THREE.MeshStandardMaterial({
      color: 0x18181a,
      roughness: 0.14,
      metalness: 0.10,
      fog: false,
    });

    // --- 4. SCENE LIGHTING (SYMMETRICALLY BALANCED LUXURY DAYLIGHT) ---
    const hemiLight = new THREE.HemisphereLight(0xfffaee, 0xd8c8b2, 1.45);
    scene.add(hemiLight);

    // Symmetrical balanced sunlight (equal +X and -X angles for identical left/right wall illumination)
    const mainSun = new THREE.DirectionalLight(
      0xfff7e8,
      sceneStateRef.current.introComplete ? 1.10 : 0.0
    );
    mainSun.position.set(8.0, 22.0, -40.0);
    scene.add(mainSun);

    const fillSun = new THREE.DirectionalLight(
      0xfff7e8,
      sceneStateRef.current.introComplete ? 1.10 : 0.0
    );
    fillSun.position.set(-8.0, 22.0, -40.0);
    scene.add(fillSun);

    // Upward architectural fill light illuminating the coffered ceiling tray perfectly on corridor centerline
    const ceilingUpLight = new THREE.DirectionalLight(
      0xfff2da,
      sceneStateRef.current.introComplete ? 1.0 : 0.0
    );
    ceilingUpLight.position.set(0, 1.2, -75.0);
    ceilingUpLight.target.position.set(0, 7.0, -80.0);
    scene.add(ceilingUpLight);
    scene.add(ceilingUpLight.target);

    // --- 5. ENCLOSED CENTRAL CORRIDOR GEOMETRY ---
    const hallWidth = 10;
    const hallHeight = 7.0;
    const hallZStart = 8.0;
    const hallZEnd = -170;
    const hallLength = hallZStart - hallZEnd; // 178m
    const hallZCenter = (hallZStart + hallZEnd) / 2; // -81.0

    // Master Hallway Group (Fully isolated from Door Scene until doors open)
    const hallwayGroup = new THREE.Group();
    hallwayGroup.visible = false; // Isolated by default

    // Dynamic Travelling Wave Light for Progressive Hallway Reveal (Zero dynamic light cost during navigation)
    const waveLight = new THREE.PointLight(0xffe2a4, 0, 36, 1.4);
    waveLight.position.set(0, 5.5, 8.0);
    hallwayGroup.add(waveLight);

    interface BayLightingFixture {
      cz: number;
      lensMat: THREE.MeshStandardMaterial;
      haloMat: THREE.MeshBasicMaterial;
      coveMat: THREE.MeshStandardMaterial;
    }
    const bayLightingFixtures: BayLightingFixture[] = [];
    const archLightingFixtures: { z: number; lensMat: THREE.MeshStandardMaterial }[] = [];
    const sconceLightingFixtures: { z: number; shadeMat: THREE.MeshStandardMaterial; scallopMat: THREE.MeshBasicMaterial }[] = [];
    const muralLightingFixtures: { z: number; lampMat: THREE.MeshStandardMaterial; canvasMat: THREE.MeshStandardMaterial }[] = [];

    // 1. High-Performance Pure Italian Black Marble Floor (Nero Marquina / Portoro)
    const floorGeo = new THREE.PlaneGeometry(hallWidth, hallLength);
    const floorMesh = new THREE.Mesh(floorGeo, corridorFloorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.set(0, 0, hallZCenter);
    hallwayGroup.add(floorMesh);

    // 4. Grounding Contact Shadows along Baseboards
    const leftContactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(0.4, hallLength),
      contactShadowMat
    );
    leftContactShadow.rotation.x = -Math.PI / 2;
    leftContactShadow.position.set(-hallWidth / 2 + 0.2, 0.004, hallZCenter);

    const rightContactShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(0.4, hallLength),
      contactShadowMat
    );
    rightContactShadow.rotation.x = -Math.PI / 2;
    rightContactShadow.position.set(hallWidth / 2 - 0.2, 0.004, hallZCenter);
    hallwayGroup.add(leftContactShadow, rightContactShadow);

    // 5. Deep 3D Architectural Coffered Ceiling with Recessed Tray & Concealed Cove Lighting
    const ceilGeo = new THREE.PlaneGeometry(hallWidth, hallLength);
    const ceilMesh = new THREE.Mesh(ceilGeo, corridorCeilingMat);
    ceilMesh.rotation.x = Math.PI / 2;
    ceilMesh.position.set(0, hallHeight, hallZCenter);
    hallwayGroup.add(ceilMesh);

    // Deep longitudinal perimeter soffit beams creating recessed central tray
    const soffitWidth = 1.2;
    const soffitDepth = 0.38;
    const leftSoffit = new THREE.Mesh(
      new THREE.BoxGeometry(soffitWidth, soffitDepth, hallLength),
      stoneTrimMat
    );
    leftSoffit.position.set(-hallWidth / 2 + soffitWidth / 2, hallHeight - soffitDepth / 2, hallZCenter);

    const rightSoffit = new THREE.Mesh(
      new THREE.BoxGeometry(soffitWidth, soffitDepth, hallLength),
      stoneTrimMat
    );
    rightSoffit.position.set(hallWidth / 2 - soffitWidth / 2, hallHeight - soffitDepth / 2, hallZCenter);
    hallwayGroup.add(leftSoffit, rightSoffit);

    // Stepped gold reveal molding along inner edge of soffits
    const leftSoffitReveal = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.06, hallLength),
      antiqueGoldMat
    );
    leftSoffitReveal.position.set(-hallWidth / 2 + soffitWidth, hallHeight - soffitDepth, hallZCenter);

    const rightSoffitReveal = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.06, hallLength),
      antiqueGoldMat
    );
    rightSoffitReveal.position.set(hallWidth / 2 - soffitWidth, hallHeight - soffitDepth, hallZCenter);
    hallwayGroup.add(leftSoffitReveal, rightSoffitReveal);

    // --- 5-STAR HOTEL LUXURY COFFERED CEILING SYSTEM ---
    // The central ceiling tray (7.6m wide between soffits) is divided into 12m bays
    // In each bay, a 2 x 3 modular grid of refined coffered cassettes is built with:
    // - Deep stepped architectural moulding (30cm real recess)
    // - Dark shadow reveal perimeter rings creating crisp inner shadow edges
    // - Quilted champagne gold satin panels (#C9A961) with normal map & lighting interaction

    // 1. Primary Transverse Cross Beams every 12 meters
    const baySpanW = hallWidth - soffitWidth * 2; // 7.6m
    for (let cz = hallZStart - 6; cz >= hallZEnd + 6; cz -= 12) {
      // Main cross beam in Ivory Stone Moulding
      const mainBeam = new THREE.Mesh(
        new THREE.BoxGeometry(baySpanW, 0.32, 0.50),
        stoneTrimMat
      );
      mainBeam.position.set(0, hallHeight - 0.16, cz);

      // Fine antique gold reveal bead along center of beam underside
      const mainBeamGold = new THREE.Mesh(
        new THREE.BoxGeometry(baySpanW, 0.015, 0.05),
        antiqueGoldMat
      );
      mainBeamGold.position.set(0, hallHeight - 0.325, cz);
      hallwayGroup.add(mainBeam, mainBeamGold);
    }

    // Modular Coffered Cassettes in Each Bay (2 across X, 3 along Z)
    const numCols = 2; // 2 cassettes across hallway width
    const numRows = 3; // 3 cassettes along length of each 12m bay
    const cassetteW = 3.05; // refined width per cassette
    const cassetteL = 3.10; // refined length per cassette
    const colXPositions = [-1.80, 1.80]; // Left and right cassette centers in X
    const rowZOffsets = [-3.60, 0, 3.60]; // 3 cassette rows per bay

    // Shared geometries for performance
    const panelGeo = new THREE.PlaneGeometry(cassetteW, cassetteL);

    // Bevel frame moulding bars (4 perimeter borders around each cassette, leaving center HOLLOW)
    const borderThick = 0.10; // border moulding width
    const borderDepth = 0.14; // recess depth downward
    const bevelTopBottomGeo = new THREE.BoxGeometry(cassetteW + borderThick * 2, borderDepth, borderThick);
    const bevelLeftRightGeo = new THREE.BoxGeometry(borderThick, borderDepth, cassetteL);

    // Inner gold fillet moulding framing the recessed panel
    const goldFilletTopBottomGeo = new THREE.BoxGeometry(cassetteW, 0.02, 0.035);
    const goldFilletLeftRightGeo = new THREE.BoxGeometry(0.035, 0.02, cassetteL - 0.07);

    // Crisp inner shadow reveal ring
    const shadowTopBottomGeo = new THREE.BoxGeometry(cassetteW, 0.015, 0.02);
    const shadowLeftRightGeo = new THREE.BoxGeometry(0.02, 0.015, cassetteL - 0.04);

    const spineBeamGeo = new THREE.BoxGeometry(0.40, 0.26, 11.2);
    const spineGoldGeo = new THREE.BoxGeometry(0.05, 0.015, 11.2);
    const rowDividerGeo = new THREE.BoxGeometry(baySpanW, 0.22, 0.40);
    const rowDividerGoldGeo = new THREE.BoxGeometry(baySpanW, 0.015, 0.05);

    // Downlight Fixture Shared Geometries (in the center of each coffered square)
    // 1. Toroidal outer gold bezel framing the light
    const downlightOuterTorusGeo = new THREE.TorusGeometry(0.30, 0.038, 12, 24);
    // 2. Inner gold stepped trim ring
    const downlightInnerTorusGeo = new THREE.TorusGeometry(0.20, 0.022, 12, 24);
    // 3. Glowing convex crystal dome projecting downward into the hallway
    const downlightLensDomeGeo = new THREE.SphereGeometry(0.18, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.5);
    // 4. Center sparkling gold rosette jewel
    const downlightJewelGeo = new THREE.OctahedronGeometry(0.045, 0);
    // 5. Radial warm ambient halo wash on ceiling around fixture
    const downlightHaloGeo = new THREE.PlaneGeometry(2.0, 2.0);

    const stoneGeos: THREE.BufferGeometry[] = [];
    const goldGeos: THREE.BufferGeometry[] = [];
    const shadowGeos: THREE.BufferGeometry[] = [];
    const panelGeos: THREE.BufferGeometry[] = [];

    const appendTransformedGeo = (
      targetList: THREE.BufferGeometry[],
      sourceGeo: THREE.BufferGeometry,
      tx: number,
      ty: number,
      tz: number,
      rx = 0,
      ry = 0,
      rz = 0
    ) => {
      let g = sourceGeo.clone();
      if (g.index) {
        g = g.toNonIndexed();
      }
      if (rx !== 0 || ry !== 0 || rz !== 0) {
        g.rotateX(rx);
        g.rotateY(ry);
        g.rotateZ(rz);
      }
      g.translate(tx, ty, tz);
      targetList.push(g);
    };

    for (let cz = hallZStart - 6; cz >= hallZEnd + 6; cz -= 12) {
      appendTransformedGeo(stoneGeos, spineBeamGeo, 0, hallHeight - 0.13, cz);
      appendTransformedGeo(goldGeos, spineGoldGeo, 0, hallHeight - 0.265, cz);

      for (const divZ of [-1.80, 1.80]) {
        appendTransformedGeo(stoneGeos, rowDividerGeo, 0, hallHeight - 0.11, cz + divZ);
        appendTransformedGeo(goldGeos, rowDividerGoldGeo, 0, hallHeight - 0.225, cz + divZ);
      }

      const bayLensGeos: THREE.BufferGeometry[] = [];
      const bayHaloGeos: THREE.BufferGeometry[] = [];

      for (let c = 0; c < numCols; c++) {
        const cx = colXPositions[c];
        for (let r = 0; r < numRows; r++) {
          const rz = cz + rowZOffsets[r];

          // 1. Quilted Champagne Gold Satin Panel
          appendTransformedGeo(panelGeos, panelGeo, cx, hallHeight - 0.01, rz, Math.PI / 2, 0, 0);

          // 2. Stepped Ivory Moulding Border
          appendTransformedGeo(stoneGeos, bevelTopBottomGeo, cx, hallHeight - borderDepth / 2, rz + (cassetteL + borderThick) / 2);
          appendTransformedGeo(stoneGeos, bevelTopBottomGeo, cx, hallHeight - borderDepth / 2, rz - (cassetteL + borderThick) / 2);
          appendTransformedGeo(stoneGeos, bevelLeftRightGeo, cx - (cassetteW + borderThick) / 2, hallHeight - borderDepth / 2, rz);
          appendTransformedGeo(stoneGeos, bevelLeftRightGeo, cx + (cassetteW + borderThick) / 2, hallHeight - borderDepth / 2, rz);

          // 3. Inner Antique Gold Fillet Moulding
          appendTransformedGeo(goldGeos, goldFilletTopBottomGeo, cx, hallHeight - 0.025, rz + (cassetteL - 0.035) / 2);
          appendTransformedGeo(goldGeos, goldFilletTopBottomGeo, cx, hallHeight - 0.025, rz - (cassetteL - 0.035) / 2);
          appendTransformedGeo(goldGeos, goldFilletLeftRightGeo, cx - (cassetteW - 0.035) / 2, hallHeight - 0.025, rz);
          appendTransformedGeo(goldGeos, goldFilletLeftRightGeo, cx + (cassetteW - 0.035) / 2, hallHeight - 0.025, rz);

          // 4. Crisp Dark Shadow Reveal Ring
          appendTransformedGeo(shadowGeos, shadowTopBottomGeo, cx, hallHeight - 0.015, rz + (cassetteL - 0.02) / 2);
          appendTransformedGeo(shadowGeos, shadowTopBottomGeo, cx, hallHeight - 0.015, rz - (cassetteL - 0.02) / 2);
          appendTransformedGeo(shadowGeos, shadowLeftRightGeo, cx - (cassetteW - 0.02) / 2, hallHeight - 0.015, rz);
          appendTransformedGeo(shadowGeos, shadowLeftRightGeo, cx + (cassetteW - 0.02) / 2, hallHeight - 0.015, rz);

          // 5. ARCHITECTURAL DOWNLIGHT IN THE CENTER OF EACH COFFERED SQUARE
          // A. Soft luminous radial glow wash on ceiling around fixture
          appendTransformedGeo(bayHaloGeos, downlightHaloGeo, cx, hallHeight - 0.012, rz, Math.PI / 2, 0, 0);

          // B. Outer Antique Gold Stepped Flange Torus Ring
          appendTransformedGeo(goldGeos, downlightOuterTorusGeo, cx, hallHeight - 0.022, rz, Math.PI / 2, 0, 0);
          appendTransformedGeo(goldGeos, downlightInnerTorusGeo, cx, hallHeight - 0.028, rz, Math.PI / 2, 0, 0);

          // C. Center Sparkling Rosette Jewel
          appendTransformedGeo(goldGeos, downlightJewelGeo, cx, hallHeight - 0.09, rz);

          // D. Radiant Warm Glowing Downlight Lens Dome (faces downwards into room)
          appendTransformedGeo(bayLensGeos, downlightLensDomeGeo, cx, hallHeight - 0.015, rz, Math.PI, 0, 0);
        }
      }

      // Merge and instantiate this bay's downlights and cove lighting
      if (bayLensGeos.length > 0) {
        const mergedBayLenses = BufferGeometryUtils.mergeGeometries(bayLensGeos, false);
        const mergedBayHalos = BufferGeometryUtils.mergeGeometries(bayHaloGeos, false);
        bayLensGeos.forEach((g) => g.dispose());
        bayHaloGeos.forEach((g) => g.dispose());

        const bayLensMat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          emissive: 0xffe2a4,
          emissiveIntensity: sceneStateRef.current.introComplete ? 3.4 : 0.0,
          roughness: 0.08,
          metalness: 0.02,
          toneMapped: false,
        });

        const bayHaloMat = new THREE.MeshBasicMaterial({
          map: floorSpillTex,
          transparent: true,
          opacity: sceneStateRef.current.introComplete ? 0.70 : 0.0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });

        const bayCoveMat = new THREE.MeshStandardMaterial({
          color: 0xffe6c2,
          emissive: 0xffc472,
          emissiveIntensity: sceneStateRef.current.introComplete ? 1.5 : 0.0,
          roughness: 0.25,
          metalness: 0.0,
          toneMapped: true,
        });

        const bayLeftCove = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 0.06, 12),
          bayCoveMat
        );
        bayLeftCove.position.set(-hallWidth / 2 + soffitWidth - 0.06, hallHeight - 0.06, cz);

        const bayRightCove = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 0.06, 12),
          bayCoveMat
        );
        bayRightCove.position.set(hallWidth / 2 - soffitWidth + 0.06, hallHeight - 0.06, cz);

        hallwayGroup.add(
          new THREE.Mesh(mergedBayLenses, bayLensMat),
          new THREE.Mesh(mergedBayHalos, bayHaloMat),
          bayLeftCove,
          bayRightCove
        );

        bayLightingFixtures.push({
          cz,
          lensMat: bayLensMat,
          haloMat: bayHaloMat,
          coveMat: bayCoveMat,
        });
      }
    }

    if (stoneGeos.length > 0) {
      const mergedStone = BufferGeometryUtils.mergeGeometries(stoneGeos, false);
      const mergedGold = BufferGeometryUtils.mergeGeometries(goldGeos, false);
      const mergedShadow = BufferGeometryUtils.mergeGeometries(shadowGeos, false);
      const mergedPanels = BufferGeometryUtils.mergeGeometries(panelGeos, false);

      stoneGeos.forEach((g) => g.dispose());
      goldGeos.forEach((g) => g.dispose());
      shadowGeos.forEach((g) => g.dispose());
      panelGeos.forEach((g) => g.dispose());

      hallwayGroup.add(
        new THREE.Mesh(mergedStone, stoneTrimMat),
        new THREE.Mesh(mergedGold, antiqueGoldMat),
        new THREE.Mesh(mergedShadow, cofferShadowMat),
        new THREE.Mesh(mergedPanels, luxuryCofferMat)
      );
    }

    // --- 6 TRANSVERSE ARCHES ACROSS THE CORRIDOR (CURATED ARCHITECTURAL SPACING) ---
    const transverseArchZ = [-20, -45, -70, -95, -120, -145];
    const archBeamGeo = new THREE.BoxGeometry(hallWidth, 0.6, 0.8);
    const archRevealGeo = new THREE.BoxGeometry(hallWidth + 0.05, 0.06, 0.85);
    const archPilasterGeo = new THREE.BoxGeometry(0.5, hallHeight, 0.8);
    const archKeystoneGeo = new THREE.BoxGeometry(0.4, 0.75, 0.9);
    const archLensGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.03, 16);

    const archStoneGeos: THREE.BufferGeometry[] = [];
    const archGoldGeos: THREE.BufferGeometry[] = [];
    const archOakGeos: THREE.BufferGeometry[] = [];

    transverseArchZ.forEach((az, i) => {
      // Overhead transverse beam spanning the corridor
      appendTransformedGeo(archStoneGeos, archBeamGeo, 0, hallHeight - 0.3, az);

      // Gold reveal molding along lower beam edge
      appendTransformedGeo(archGoldGeos, archRevealGeo, 0, hallHeight - 0.6, az);

      // Wall pilasters are bracketed symmetrically at the door edges in the portal frame system below (zero entrance-bisecting columns)

      // Center Keystone with Roman Numeral Plaque in Antique Gold
      appendTransformedGeo(archGoldGeos, archKeystoneGeo, 0, hallHeight - 0.32, az);

      // Architectural Emissive Downlight Fixture (zero dynamic light cost)
      const archLensMat = new THREE.MeshStandardMaterial({
        color: 0xffe6c2,
        emissive: 0xffc472,
        emissiveIntensity: sceneStateRef.current.introComplete ? 1.5 : 0.0,
        roughness: 0.25,
        metalness: 0.0,
        toneMapped: true,
      });
      const archLens = new THREE.Mesh(archLensGeo, archLensMat);
      archLens.position.set(0, hallHeight - 0.52, az);
      archLightingFixtures.push({ z: az, lensMat: archLensMat });
      hallwayGroup.add(archLens);
    });

    if (archStoneGeos.length > 0) {
      const mergedArchStone = BufferGeometryUtils.mergeGeometries(archStoneGeos, false);
      archStoneGeos.forEach((g) => g.dispose());
      hallwayGroup.add(new THREE.Mesh(mergedArchStone, stoneTrimMat));
    }
    if (archGoldGeos.length > 0) {
      const mergedArchGold = BufferGeometryUtils.mergeGeometries(archGoldGeos, false);
      archGoldGeos.forEach((g) => g.dispose());
      hallwayGroup.add(new THREE.Mesh(mergedArchGold, antiqueGoldMat));
    }
    if (archOakGeos.length > 0) {
      const mergedArchOak = BufferGeometryUtils.mergeGeometries(archOakGeos, false);
      archOakGeos.forEach((g) => g.dispose());
      hallwayGroup.add(new THREE.Mesh(mergedArchOak, flutedOakMat));
    }

    // Corridor Start Wall at Z = +15
    const startWall = new THREE.Mesh(
      new THREE.PlaneGeometry(hallWidth, hallHeight),
      corridorWallMat
    );
    startWall.position.set(0, hallHeight / 2, hallZStart);
    startWall.rotation.y = Math.PI;
    hallwayGroup.add(startWall);

    // --- GRAND ENTRANCE DOOR OPENING GATE & ENCLOSURE AT Z = 8.2 ---
    const createLuxuryDoorWoodTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1024;
      canvas.height = 1024;
      const ctx = canvas.getContext("2d");
      if (!ctx) return new THREE.CanvasTexture(canvas);

      // Deep rich dark walnut / ebony stained timber background
      const baseGrad = ctx.createLinearGradient(0, 0, 1024, 0);
      baseGrad.addColorStop(0, "#19120c");
      baseGrad.addColorStop(0.25, "#261c14");
      baseGrad.addColorStop(0.5, "#1e150f");
      baseGrad.addColorStop(0.75, "#2a1e16");
      baseGrad.addColorStop(1, "#18110b");
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, 1024, 1024);

      // Vertical organic wood grain flows with undulating fibers
      for (let x = 0; x < 1024; x += 1.5) {
        ctx.beginPath();
        const baseAlpha = 0.05 + Math.random() * 0.12;
        const isWarmStrand = Math.random() > 0.52;
        ctx.strokeStyle = isWarmStrand
          ? `rgba(78, 50, 32, ${baseAlpha})`
          : `rgba(12, 8, 5, ${baseAlpha * 1.4})`;
        ctx.lineWidth = 0.8 + Math.random() * 1.8;

        let curX = x;
        ctx.moveTo(curX, 0);
        for (let y = 0; y < 1024; y += 32) {
          curX += Math.sin((y + x * 2) * 0.015) * 1.3 + (Math.random() - 0.5) * 0.9;
          ctx.lineTo(curX, y);
        }
        ctx.stroke();
      }

      // Rich burled grain pores and luxury satin lacquer sheen wash
      for (let i = 0; i < 70; i++) {
        const knotY = Math.random() * 1024;
        const knotX = Math.random() * 1024;
        const radX = 8 + Math.random() * 26;
        const radY = 40 + Math.random() * 120;
        const knotGrad = ctx.createRadialGradient(knotX, knotY, 2, knotX, knotY, radY);
        knotGrad.addColorStop(0, "rgba(46, 28, 18, 0.32)");
        knotGrad.addColorStop(0.6, "rgba(24, 15, 10, 0.14)");
        knotGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = knotGrad;
        ctx.beginPath();
        ctx.ellipse(knotX, knotY, radX, radY, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle fine micro-pores and satin luster speckles
      ctx.fillStyle = "rgba(235, 190, 125, 0.018)";
      for (let i = 0; i < 3500; i++) {
        ctx.fillRect(Math.random() * 1024, Math.random() * 1024, 1, 1);
      }

      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    const createDoorWoodNormalTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext("2d");
      if (!ctx) return new THREE.CanvasTexture(canvas);

      // Default tangent flat normal: RGB(128, 128, 255)
      ctx.fillStyle = "rgb(128, 128, 255)";
      ctx.fillRect(0, 0, 512, 512);

      // Fine vertical relief ripples
      for (let x = 0; x < 512; x += 2) {
        const delta = Math.floor((Math.random() - 0.5) * 32);
        const r = 128 + delta;
        const b = 255;
        const g = 128 + Math.floor(delta * 0.4);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.24)`;
        ctx.fillRect(x, 0, 1, 512);
      }

      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      return tex;
    };

    const createPlaqueTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1536;
      canvas.height = 384;
      const ctx = canvas.getContext("2d");
      if (!ctx) return new THREE.CanvasTexture(canvas);

      const w = 1536;
      const h = 384;

      // 1. Warm Brushed Champagne Gold & Honey Bronze Metallic Base (NO WHITE!)
      const bgGrad = ctx.createLinearGradient(0, 0, w, h);
      bgGrad.addColorStop(0, "#f2dfbc");
      bgGrad.addColorStop(0.2, "#e0be84");
      bgGrad.addColorStop(0.5, "#c9a463");
      bgGrad.addColorStop(0.8, "#b58b45");
      bgGrad.addColorStop(1, "#946c2b");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Fine horizontal metallic brushed grain
      ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
      for (let i = 0; i < 60; i++) {
        ctx.fillRect(0, Math.random() * h, w, 1 + Math.random() * 2);
      }
      ctx.fillStyle = "rgba(0, 0, 0, 0.06)";
      for (let i = 0; i < 40; i++) {
        ctx.fillRect(0, Math.random() * h, w, 1 + Math.random() * 2);
      }

      // Outer Heavy Cast Gold Bevel Rim
      ctx.strokeStyle = "#684a14";
      ctx.lineWidth = 14;
      ctx.strokeRect(7, 7, w - 14, h - 14);

      ctx.strokeStyle = "#ffe4a0";
      ctx.lineWidth = 5;
      ctx.strokeRect(16, 16, w - 32, h - 32);

      // Inner Stepped Gold Inlay Line
      ctx.strokeStyle = "#4e350b";
      ctx.lineWidth = 3.5;
      ctx.strokeRect(32, 32, w - 64, h - 64);
      ctx.strokeStyle = "#ffd882";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(36, 36, w - 72, h - 72);

      // Corner Rosettes
      const corners = [
        [34, 34],
        [w - 34, 34],
        [34, h - 34],
        [w - 34, h - 34],
      ];
      corners.forEach(([cx, cy]) => {
        ctx.fillStyle = "#ffe090";
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#5a3d0e";
        ctx.lineWidth = 3;
        ctx.stroke();
      });

      // 1. Top Ribbon: HOUSE OF INTERIORS
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const pillW = 600;
      const pillH = 46;
      const pillX = (w - pillW) / 2;
      const pillY = 48;
      ctx.fillStyle = "#2a1a08";
      ctx.beginPath();
      ctx.roundRect(pillX, pillY, pillW, pillH, 23);
      ctx.fill();
      ctx.strokeStyle = "#f3cf80";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      const displaySerif =
        (typeof window !== "undefined" &&
          getComputedStyle(document.documentElement).getPropertyValue("--font-fraunces").trim()) ||
        "Georgia, serif";
      const uiSans =
        (typeof window !== "undefined" &&
          getComputedStyle(document.documentElement).getPropertyValue("--font-tenor").trim()) ||
        "sans-serif";

      ctx.font = `600 24px ${uiSans}`;
      ctx.fillStyle = "#fbe7b8";
      ctx.fillText("◆   H O U S E   O F   I N T E R I O R S   ◆", w / 2, pillY + pillH / 2);

      // 2. HERO TITLE: "G O P A L   L A H O T I" (DEEP CHISELED OBSIDIAN BRONZE)
      ctx.font = `bold 88px ${displaySerif}`;

      // Gold bevel specular highlight
      ctx.fillStyle = "rgba(255, 248, 220, 0.70)";
      ctx.fillText("G O P A L   L A H O T I", w / 2 + 2, 176);

      // Deep chiseled obsidian bronze fill
      ctx.fillStyle = "#140c04";
      ctx.fillText("G O P A L   L A H O T I", w / 2, 173);

      // 3. Center Dividing Rule
      ctx.strokeStyle = "#55390e";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(w / 2 - 440, 246);
      ctx.lineTo(w / 2 - 45, 246);
      ctx.moveTo(w / 2 + 45, 246);
      ctx.lineTo(w / 2 + 440, 246);
      ctx.stroke();

      ctx.strokeStyle = "#ffe5a0";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(w / 2 - 440, 248);
      ctx.lineTo(w / 2 - 45, 248);
      ctx.moveTo(w / 2 + 45, 248);
      ctx.lineTo(w / 2 + 440, 248);
      ctx.stroke();

      ctx.fillStyle = "#ffe090";
      ctx.beginPath();
      ctx.moveTo(w / 2, 236);
      ctx.lineTo(w / 2 + 10, 246);
      ctx.lineTo(w / 2, 256);
      ctx.lineTo(w / 2 - 10, 246);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#4e330a";
      ctx.lineWidth = 2;
      ctx.stroke();

      // 4. Subtitle Discipline
      ctx.font = `600 26px ${uiSans}`;
      ctx.fillStyle = "#2c1c0a";
      ctx.fillText("✦   P R I N C I P A L   I N T E R I O R   A R C H I T E C T   ✦", w / 2, 308);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 16;
      tex.generateMipmaps = true;
      return tex;
    };

    const buildGrandEntranceDoor = () => {
      const doorGroup = new THREE.Group();
      doorGroup.position.set(0, 0, 8.2);

      // 1. Massive Outer Stone Portal Arch & Jambs
      const leftJamb = new THREE.Mesh(
        new THREE.BoxGeometry(0.74, 4.8, 0.45),
        stoneTrimMat
      );
      leftJamb.position.set(-2.15, 2.4, 0);

      const rightJamb = new THREE.Mesh(
        new THREE.BoxGeometry(0.74, 4.8, 0.45),
        stoneTrimMat
      );
      rightJamb.position.set(2.15, 2.4, 0);

      const plinthGeo = new THREE.BoxGeometry(0.85, 0.25, 0.55);
      const leftPlinth = new THREE.Mesh(plinthGeo, antiqueGoldMat);
      leftPlinth.position.set(-2.15, 0.125, 0);
      const rightPlinth = new THREE.Mesh(plinthGeo, antiqueGoldMat);
      rightPlinth.position.set(2.15, 0.125, 0);

      const capGeo = new THREE.BoxGeometry(0.85, 0.22, 0.55);
      const leftCap = new THREE.Mesh(capGeo, antiqueGoldMat);
      leftCap.position.set(-2.15, 4.8, 0);
      const rightCap = new THREE.Mesh(capGeo, antiqueGoldMat);
      rightCap.position.set(2.15, 4.8, 0);

      // Stepped Stone Lintel Header
      const lintel = new THREE.Mesh(
        new THREE.BoxGeometry(5.2, 0.85, 0.52),
        stoneTrimMat
      );
      lintel.position.set(0, 5.25, 0);

      // Thickened Substantial Gilded Arch Molding Trims (3-tier stepped gold profile framing doors)
      const leftGoldReveal = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 4.7, 0.52),
        antiqueGoldMat
      );
      leftGoldReveal.position.set(-1.80, 2.35, 0);

      const rightGoldReveal = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 4.7, 0.52),
        antiqueGoldMat
      );
      rightGoldReveal.position.set(1.80, 2.35, 0);

      const topGoldReveal = new THREE.Mesh(
        new THREE.BoxGeometry(3.72, 0.12, 0.52),
        antiqueGoldMat
      );
      topGoldReveal.position.set(0, 4.75, 0);

      // Center Keystone crowning the arch lintel header
      const keystone = new THREE.Mesh(
        new THREE.BoxGeometry(0.48, 0.28, 0.25),
        antiqueGoldMat
      );
      keystone.position.set(0, 5.80, 0.20);

      // 2. GOPAL LAHOTI — HOUSE OF INTERIORS Architectural Plaque with Radiant Emissive Illumination
      const plaqueTex = createPlaqueTexture();
      const plaqueMat = new THREE.MeshStandardMaterial({
        map: plaqueTex,
        emissive: 0xd4af37,
        emissiveMap: plaqueTex,
        emissiveIntensity: 0.18,
        roughness: 0.28,
        metalness: 0.68,
        fog: false,
      });
      const plaqueMesh = new THREE.Mesh(
        new THREE.BoxGeometry(3.6, 0.72, 0.04),
        plaqueMat
      );
      plaqueMesh.position.set(0, 5.25, 0.28);

      const plaqueGoldFrame = new THREE.Mesh(
        new THREE.BoxGeometry(3.68, 0.80, 0.02),
        antiqueGoldMat
      );
      plaqueGoldFrame.position.set(0, 5.25, 0.27);

      const plaqueShadow = new THREE.Mesh(
        new THREE.PlaneGeometry(3.76, 0.88),
        contactShadowMat
      );
      plaqueShadow.position.set(0, 5.24, 0.255);

      // 2.5 MONUMENTAL GOPAL LAHOTI MONOGRAM CREST MEDALLION ABOVE DOOR
      const logoMarkTex = textureLoader.load("/assets/gopal_mark_gold.png");
      logoMarkTex.colorSpace = THREE.SRGBColorSpace;
      logoMarkTex.anisotropy = 16;

      const crestGroup = new THREE.Group();
      // Centered cleanly between plaque top (5.61m) and cornice (6.20m)
      crestGroup.position.set(0, 5.86, 0.32);

      // Outer Stepped Gilded Gold Ring
      const crestOuterRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.25, 0.020, 16, 48),
        antiqueGoldMat
      );
      crestGroup.add(crestOuterRing);

      // Inner Fluted Gold Bezel Ring
      const crestInnerRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.22, 0.012, 12, 40),
        antiqueGoldMat
      );
      crestGroup.add(crestInnerRing);

      // Backing Plaque Disc (Rich Midnight Obsidian for gold mark pop)
      const crestBacking = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, 0.02, 36),
        new THREE.MeshStandardMaterial({
          color: 0x120e0a,
          roughness: 0.18,
          metalness: 0.65,
        })
      );
      crestBacking.rotation.x = Math.PI / 2;
      crestGroup.add(crestBacking);

      // The Official Gopal Lahoti "g" Monogram Mark Plane (Self-Illuminating Gold)
      const logoAspect = 570 / 828; // ~0.688
      const logoH = 0.36;
      const logoW = logoH * logoAspect;
      const logoPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(logoW, logoH),
        new THREE.MeshStandardMaterial({
          map: logoMarkTex,
          transparent: true,
          emissive: 0xffe8ba,
          emissiveMap: logoMarkTex,
          emissiveIntensity: 0.90,
          roughness: 0.15,
          metalness: 0.85,
          fog: false,
        })
      );
      logoPlane.position.set(0, 0, 0.022);
      crestGroup.add(logoPlane);

      // Decorative Finial Crest Crown atop Medallion
      const crestTopCrown = new THREE.Mesh(
        new THREE.ConeGeometry(0.030, 0.07, 16),
        antiqueGoldMat
      );
      crestTopCrown.position.set(0, 0.29, 0);
      crestGroup.add(crestTopCrown);

      const crestSphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.028, 16, 12),
        antiqueGoldMat
      );
      crestSphere.position.set(0, 0.25, 0);
      crestGroup.add(crestSphere);

      doorGroup.add(crestGroup);

      // Dedicated Gallery Picture Lamp washing down directly over plaque & logo crest
      const doorLampArm = new THREE.Mesh(
        new THREE.CylinderGeometry(0.018, 0.018, 1.4, 16),
        antiqueGoldMat
      );
      doorLampArm.rotation.z = Math.PI / 2;
      doorLampArm.position.set(0, 6.26, 0.45);
      doorGroup.add(doorLampArm);

      const doorLampHood = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.035, 1.2, 16),
        antiqueGoldMat
      );
      doorLampHood.rotation.z = Math.PI / 2;
      doorLampHood.position.set(0, 6.24, 0.48);
      doorGroup.add(doorLampHood);

      const doorLampGlow = new THREE.Mesh(
        new THREE.CylinderGeometry(0.015, 0.015, 1.1, 12),
        new THREE.MeshBasicMaterial({ color: 0xfff6e5 })
      );
      doorLampGlow.rotation.z = Math.PI / 2;
      doorLampGlow.position.set(0, 6.22, 0.48);
      doorGroup.add(doorLampGlow);

      // Dedicated Warm Spotlight washing the plaque and monogram
      const doorGalleryLight = new THREE.PointLight(0xfff3de, 4.2, 8.0, 1.8);
      doorGalleryLight.position.set(0, 6.16, 0.65);
      doorGroup.add(doorGalleryLight);

      // 3. Monumental 60m Palace Portico Facade & Exterior Architecture (100% full-span isolation across all viewports)
      const facadeLeft = new THREE.Mesh(
        new THREE.BoxGeometry(28.2, 18.0, 0.45),
        corridorWallMat
      );
      facadeLeft.position.set(-15.9, 9.0, 0);

      const facadeRight = new THREE.Mesh(
        new THREE.BoxGeometry(28.2, 18.0, 0.45),
        corridorWallMat
      );
      facadeRight.position.set(15.9, 9.0, 0);

      const facadeTop = new THREE.Mesh(
        new THREE.BoxGeometry(3.6, 13.3, 0.45),
        corridorWallMat
      );
      facadeTop.position.set(0, 11.35, 0);

      // Classical Entablature & Cornice Banding across entire 60m facade
      const facadeArchitrave = new THREE.Mesh(
        new THREE.BoxGeometry(60.0, 0.35, 0.30),
        stoneTrimMat
      );
      facadeArchitrave.position.set(0, 6.20, 0.20);

      const facadeFriezeGold = new THREE.Mesh(
        new THREE.BoxGeometry(60.0, 0.06, 0.34),
        antiqueGoldMat
      );
      facadeFriezeGold.position.set(0, 6.40, 0.20);

      const facadeCornice = new THREE.Mesh(
        new THREE.BoxGeometry(60.0, 0.45, 0.42),
        stoneTrimMat
      );
      facadeCornice.position.set(0, 6.65, 0.22);

      const facadeTopCornice = new THREE.Mesh(
        new THREE.BoxGeometry(60.0, 0.60, 0.50),
        stoneTrimMat
      );
      facadeTopCornice.position.set(0, 17.7, 0.25);

      // Classical Facade Baseboards
      const facadeBaseLeft = new THREE.Mesh(
        new THREE.BoxGeometry(28.2, 0.35, 0.12),
        stoneTrimMat
      );
      facadeBaseLeft.position.set(-15.9, 0.175, 0.25);

      const facadeBaseRight = new THREE.Mesh(
        new THREE.BoxGeometry(28.2, 0.35, 0.12),
        stoneTrimMat
      );
      facadeBaseRight.position.set(15.9, 0.175, 0.25);

      const facadeBaseGoldLeft = new THREE.Mesh(
        new THREE.BoxGeometry(28.2, 0.04, 0.14),
        antiqueGoldMat
      );
      facadeBaseGoldLeft.position.set(-15.9, 0.37, 0.25);

      const facadeBaseGoldRight = new THREE.Mesh(
        new THREE.BoxGeometry(28.2, 0.04, 0.14),
        antiqueGoldMat
      );
      facadeBaseGoldRight.position.set(15.9, 0.37, 0.25);

      // Flanking Architectural Pilasters & Exterior Bronze Sconces
      const pilasterGroup = new THREE.Group();
      const pilasterXs = [-3.8, 3.8, -8.5, 8.5, -14.5, 14.5, -21.0, 21.0];
      pilasterXs.forEach((px, pIdx) => {
        const pShaft = new THREE.Mesh(
          new THREE.BoxGeometry(0.70, 5.8, 0.18),
          stoneTrimMat
        );
        pShaft.position.set(px, 2.9, 0.28);

        const pBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.82, 0.30, 0.22),
          antiqueGoldMat
        );
        pBase.position.set(px, 0.15, 0.30);

        const pCap = new THREE.Mesh(
          new THREE.BoxGeometry(0.85, 0.28, 0.24),
          antiqueGoldMat
        );
        pCap.position.set(px, 5.95, 0.30);

        pilasterGroup.add(pShaft, pBase, pCap);

        // Exterior Bronze Wall Lanterns on primary flanking pilasters
        if (Math.abs(px) === 3.8 || Math.abs(px) === 8.5) {
          const lanternGroup = new THREE.Group();
          lanternGroup.position.set(px, 3.6, 0.40);

          const lPlate = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.55, 0.04), darkBronzeMat);
          const lArm = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.22), darkBronzeMat);
          lArm.position.set(0, 0, 0.11);

          const lLantern = new THREE.Mesh(
            new THREE.CylinderGeometry(0.07, 0.05, 0.32, 8),
            new THREE.MeshStandardMaterial({
              color: 0xffedd0,
              emissive: 0xffcb70,
              emissiveIntensity: 1.8,
              roughness: 0.2,
            })
          );
          lLantern.position.set(0, 0, 0.22);

          const lCap = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.10, 8), darkBronzeMat);
          lCap.position.set(0, 0.21, 0.22);

          const lScallop = new THREE.Mesh(
            new THREE.PlaneGeometry(1.4, 2.0),
            new THREE.MeshBasicMaterial({
              map: scallopGlowTex,
              transparent: true,
              opacity: 0.55,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
            })
          );
          lScallop.position.set(0, -0.9, 0.01);

          lanternGroup.add(lPlate, lArm, lLantern, lCap, lScallop);
          pilasterGroup.add(lanternGroup);
        }
      });

      // Honed Portico Floor, Coffered Ceiling, and Side Return Walls
      const porticoFloor = new THREE.Mesh(
        new THREE.PlaneGeometry(60.0, 32.0),
        corridorFloorMat
      );
      porticoFloor.rotation.x = -Math.PI / 2;
      porticoFloor.position.set(0, -0.005, 16.0);

      const porticoCeilingMat = new THREE.MeshStandardMaterial({
        color: 0xfbf6ee,
        roughness: 0.60,
      });

      const porticoCeiling = new THREE.Mesh(
        new THREE.PlaneGeometry(60.0, 32.0),
        porticoCeilingMat
      );
      porticoCeiling.rotation.x = Math.PI / 2;
      porticoCeiling.position.set(0, 18.0, 16.0);

      const porticoWallLeft = new THREE.Mesh(
        new THREE.PlaneGeometry(32.0, 18.0),
        corridorWallMat
      );
      porticoWallLeft.rotation.y = Math.PI / 2;
      porticoWallLeft.position.set(-30.0, 9.0, 16.0);

      const porticoWallRight = new THREE.Mesh(
        new THREE.PlaneGeometry(32.0, 18.0),
        corridorWallMat
      );
      porticoWallRight.rotation.y = -Math.PI / 2;
      porticoWallRight.position.set(30.0, 9.0, 16.0);

      // Portico Ambient Fill Key Light (illuminates portico & columns, bounded to exterior)
      const porticoFill = new THREE.SpotLight(0xffecd4, 1.45, 26.0, Math.PI / 3.0, 0.45, 1.2);
      porticoFill.position.set(0, 12.0, 18.0);
      porticoFill.target.position.set(0, 3.0, 0);

      // 4. Bespoke Luxury Dark Walnut Timber Materials & Carved Boiserie
      const doorWoodTex = createLuxuryDoorWoodTexture();
      const doorWoodNormTex = createDoorWoodNormalTexture();

      const doorWoodMat = new THREE.MeshStandardMaterial({
        map: doorWoodTex,
        normalMap: doorWoodNormTex,
        normalScale: new THREE.Vector2(0.35, 0.35),
        color: 0xffffff,
        roughness: 0.24, // satin lacquer polished sheen
        metalness: 0.10, // rich specular response
        fog: false,
      });

      const doorFieldPanelMat = new THREE.MeshStandardMaterial({
        map: doorWoodTex,
        normalMap: doorWoodNormTex,
        normalScale: new THREE.Vector2(0.55, 0.55),
        color: 0xf5ebe0,
        roughness: 0.20,
        metalness: 0.12,
        fog: false,
      });

      const doorBrassHardwareMat = new THREE.MeshStandardMaterial({
        color: 0xe8c488,
        roughness: 0.20, // highly polished cast brass
        metalness: 0.88, // strong metallic highlights
        fog: false,
      });

      const doorRosetteMat = new THREE.MeshStandardMaterial({
        color: 0xf5d398,
        roughness: 0.18,
        metalness: 0.92,
        fog: false,
      });

      const doorShadowBedMat = new THREE.MeshStandardMaterial({
        color: 0x0a0705,
        roughness: 0.95,
        metalness: 0.0,
        fog: false,
      });

      // Helper to build raised boiserie panels, rosettes and gold fillets on a door leaf
      const buildLeafPanels = (parent: THREE.Object3D, leafCenterX: number, isRightLeaf: boolean) => {
        // 1. Structural Stile & Rail Outer Door Core Slab
        const slab = new THREE.Mesh(
          new THREE.BoxGeometry(1.74, 4.65, 0.12),
          doorWoodMat
        );
        slab.position.set(leafCenterX, 2.325, 0);
        parent.add(slab);

        // 2. Heavy Architectural Cast Brass Butt Hinges (3 hinges per leaf mounted on outer edge)
        const hingeX = isRightLeaf ? leafCenterX + 0.87 : leafCenterX - 0.87;
        const hingeFacing = isRightLeaf ? 1 : -1;
        const hingeYs = [0.90, 2.35, 3.90];

        hingeYs.forEach((hy) => {
          const hingeGroup = new THREE.Group();
          hingeGroup.position.set(hingeX, hy, 0.05);

          // Brass Hinge Leaf Plate
          const leafPlate = new THREE.Mesh(
            new THREE.BoxGeometry(0.06, 0.22, 0.015),
            doorBrassHardwareMat
          );
          leafPlate.position.set(-hingeFacing * 0.025, 0, 0);

          // Cylindrical Hinge Barrel / Knuckle
          const barrel = new THREE.Mesh(
            new THREE.CylinderGeometry(0.022, 0.022, 0.24, 16),
            doorBrassHardwareMat
          );
          barrel.position.set(0, 0, 0.01);

          // Top & Bottom Acorn Finials
          const acornTop = new THREE.Mesh(
            new THREE.SphereGeometry(0.022, 12, 12),
            doorBrassHardwareMat
          );
          acornTop.position.set(0, 0.13, 0.01);
          const acornBottom = new THREE.Mesh(
            new THREE.SphereGeometry(0.022, 12, 12),
            doorBrassHardwareMat
          );
          acornBottom.position.set(0, -0.13, 0.01);

          hingeGroup.add(leafPlate, barrel, acornTop, acornBottom);
          parent.add(hingeGroup);
        });

        // 3. 4 Tiers of Real 3D Raised & Recessed Joinery Panels on Front Face (+Z)
        const panelConfigs = [
          { y: 0.55, h: 0.68 },  // Tier 1: Heavy lower kick panel
          { y: 1.62, h: 1.12 },  // Tier 2: Lower grand field panel
          { y: 2.98, h: 1.12 },  // Tier 3: Upper grand field panel
          { y: 4.10, h: 0.62 },  // Tier 4: Classical upper header panel
        ];

        panelConfigs.forEach((cfg) => {
          const pW = 1.34;
          const pH = cfg.h;

          // Layer A: Recessed Dark Shadow Bed (creates deep carved reveal pocket)
          const shadowBed = new THREE.Mesh(
            new THREE.BoxGeometry(pW + 0.06, pH + 0.06, 0.02),
            doorShadowBedMat
          );
          shadowBed.position.set(leafCenterX, cfg.y, 0.062);

          // Layer B: Substantial Outer Antique Gold Stepped Bevel Frame (width 0.045m, depth 0.035m)
          const outerFrameTop = new THREE.Mesh(new THREE.BoxGeometry(pW + 0.06, 0.045, 0.035), antiqueGoldMat);
          outerFrameTop.position.set(leafCenterX, cfg.y + pH / 2, 0.075);
          const outerFrameBottom = new THREE.Mesh(new THREE.BoxGeometry(pW + 0.06, 0.045, 0.035), antiqueGoldMat);
          outerFrameBottom.position.set(leafCenterX, cfg.y - pH / 2, 0.075);
          const outerFrameLeft = new THREE.Mesh(new THREE.BoxGeometry(0.045, pH - 0.04, 0.035), antiqueGoldMat);
          outerFrameLeft.position.set(leafCenterX - pW / 2, cfg.y, 0.075);
          const outerFrameRight = new THREE.Mesh(new THREE.BoxGeometry(0.045, pH - 0.04, 0.035), antiqueGoldMat);
          outerFrameRight.position.set(leafCenterX + pW / 2, cfg.y, 0.075);

          // Layer C: Raised Solid Timber Field Panel (beveled center with prominent tactile relief)
          const raisedField = new THREE.Mesh(
            new THREE.BoxGeometry(pW - 0.06, pH - 0.06, 0.035),
            doorFieldPanelMat
          );
          raisedField.position.set(leafCenterX, cfg.y, 0.082);

          // Layer D: Inner Gilded Fillet Bead
          const innerFilletTop = new THREE.Mesh(new THREE.BoxGeometry(pW - 0.12, 0.022, 0.02), antiqueGoldMat);
          innerFilletTop.position.set(leafCenterX, cfg.y + (pH - 0.16) / 2, 0.098);
          const innerFilletBottom = new THREE.Mesh(new THREE.BoxGeometry(pW - 0.12, 0.022, 0.02), antiqueGoldMat);
          innerFilletBottom.position.set(leafCenterX, cfg.y - (pH - 0.16) / 2, 0.098);
          const innerFilletLeft = new THREE.Mesh(new THREE.BoxGeometry(0.022, pH - 0.18, 0.02), antiqueGoldMat);
          innerFilletLeft.position.set(leafCenterX - (pW - 0.16) / 2, cfg.y, 0.098);
          const innerFilletRight = new THREE.Mesh(new THREE.BoxGeometry(0.022, pH - 0.18, 0.02), antiqueGoldMat);
          innerFilletRight.position.set(leafCenterX + (pW - 0.16) / 2, cfg.y, 0.098);

          // Layer E: 4 Cast Antique Brass Corner Rosettes / Medallions
          const rosetGeo = new THREE.CylinderGeometry(0.028, 0.032, 0.015, 16);
          rosetGeo.rotateX(Math.PI / 2);
          const rosetOffsets = [
            [- (pW - 0.16) / 2, (pH - 0.16) / 2],
            [(pW - 0.16) / 2, (pH - 0.16) / 2],
            [- (pW - 0.16) / 2, - (pH - 0.16) / 2],
            [(pW - 0.16) / 2, - (pH - 0.16) / 2],
          ];
          rosetOffsets.forEach(([rx, ry]) => {
            const roset = new THREE.Mesh(rosetGeo, doorRosetteMat);
            roset.position.set(leafCenterX + rx, cfg.y + ry, 0.105);
            parent.add(roset);
          });

          parent.add(
            shadowBed,
            outerFrameTop, outerFrameBottom, outerFrameLeft, outerFrameRight,
            raisedField,
            innerFilletTop, innerFilletBottom, innerFilletLeft, innerFilletRight
          );
        });
      };

      // Helper to build vertical sculpted heavy brass pull handle
      const buildHandle = (parent: THREE.Object3D, posX: number) => {
        const handleGroup = new THREE.Group();
        handleGroup.position.set(posX, 2.30, 0.07);

        // 1. Heavy Cast Brass Escutcheon Backplate (1.10m tall with beveled profile)
        const escutcheon = new THREE.Mesh(
          new THREE.BoxGeometry(0.15, 1.10, 0.03),
          doorBrassHardwareMat
        );
        escutcheon.position.set(0, 0, 0.015);

        // Stepped backplate gold trim
        const escutcheonTrim = new THREE.Mesh(
          new THREE.BoxGeometry(0.165, 1.115, 0.015),
          antiqueGoldMat
        );
        escutcheonTrim.position.set(0, 0, 0.007);

        // 2. Sculptural Top & Bottom Mounting Posts
        const postTop = new THREE.Mesh(
          new THREE.CylinderGeometry(0.026, 0.034, 0.07, 16),
          doorBrassHardwareMat
        );
        postTop.rotation.x = Math.PI / 2;
        postTop.position.set(0, 0.38, 0.055);

        const postBottom = new THREE.Mesh(
          new THREE.CylinderGeometry(0.026, 0.034, 0.07, 16),
          doorBrassHardwareMat
        );
        postBottom.rotation.x = Math.PI / 2;
        postBottom.position.set(0, -0.38, 0.055);

        // 3. Fluted Cylindrical Pull Bar
        const pullBar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.032, 0.032, 0.92, 24),
          doorBrassHardwareMat
        );
        pullBar.position.set(0, 0, 0.09);

        // Top & Bottom Turned Acorn Finials
        const finialTop = new THREE.Mesh(
          new THREE.ConeGeometry(0.032, 0.08, 16),
          doorBrassHardwareMat
        );
        finialTop.position.set(0, 0.50, 0.09);

        const finialBottom = new THREE.Mesh(
          new THREE.ConeGeometry(0.032, 0.08, 16),
          doorBrassHardwareMat
        );
        finialBottom.rotation.x = Math.PI;
        finialBottom.position.set(0, -0.50, 0.09);

        // 4. Classical Sculpted Lion Head / Gilded Knocker Ring Medallion
        const knockerPlate = new THREE.Mesh(
          new THREE.CylinderGeometry(0.055, 0.055, 0.025, 24),
          doorBrassHardwareMat
        );
        knockerPlate.rotation.x = Math.PI / 2;
        knockerPlate.position.set(0, 0.12, 0.035);

        const knockerRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.075, 0.016, 16, 32),
          doorBrassHardwareMat
        );
        knockerRing.position.set(0, 0.07, 0.06);

        handleGroup.add(
          escutcheonTrim, escutcheon,
          postTop, postBottom,
          pullBar, finialTop, finialBottom,
          knockerPlate, knockerRing
        );
        parent.add(handleGroup);
        return handleGroup;
      };

      // Left Door Pivot (hinge at X = -1.78)
      const leftPivot = new THREE.Group();
      leftPivot.position.set(-1.78, 0, 0);
      buildLeafPanels(leftPivot, 0.87, false);
      const leftHandle = buildHandle(leftPivot, 1.54);

      // Right Door Pivot (hinge at X = +1.78)
      const rightPivot = new THREE.Group();
      rightPivot.position.set(1.78, 0, 0);
      buildLeafPanels(rightPivot, -0.87, true);
      const rightHandle = buildHandle(rightPivot, -1.54);

      // Central Gold Astragal Lip (overlap bead along inner edge of right leaf)
      const astragal = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 4.65, 0.045),
        antiqueGoldMat
      );
      astragal.position.set(-0.025, 2.325, 0.07);
      rightPivot.add(astragal);

      // 5. Ambient Light Slit & Floor Spill (pulsing warm glow hinting at grandeur inside)
      // Core bright light slit
      const crackMat = new THREE.MeshBasicMaterial({
        color: 0xfff4d2,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
      });
      const crackSlit = new THREE.Mesh(
        new THREE.PlaneGeometry(0.03, 4.65),
        crackMat
      );
      crackSlit.position.set(0, 2.325, 0.12);

      // Soft ambient bloom halo bleed along the seam
      const crackGlowMat = new THREE.MeshBasicMaterial({
        color: 0xffb040,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const crackGlow = new THREE.Mesh(
        new THREE.PlaneGeometry(0.24, 4.65),
        crackGlowMat
      );
      crackGlow.position.set(0, 2.325, 0.11);

      // Floor spill fanning outward
      const floorCrackMat = new THREE.MeshBasicMaterial({
        map: floorSpillTex,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const floorSpill = new THREE.Mesh(
        new THREE.PlaneGeometry(3.6, 2.4),
        floorCrackMat
      );
      floorSpill.rotation.x = -Math.PI / 2;
      floorSpill.position.set(0, 0.006, 1.2);

      // 6. Volumetric Golden Light Flood Quad (bursts into full radiance on opening)
      const floodMat = new THREE.MeshBasicMaterial({
        color: 0xffe2a4,
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const lightFlood = new THREE.Mesh(
        new THREE.PlaneGeometry(3.6, 4.7),
        floodMat
      );
      lightFlood.position.set(0, 2.325, -0.1);

      // 7. Dark Interior Occluder (prevents hallway interior daylight leaking before doors open)
      const doorBackerMat = new THREE.MeshBasicMaterial({
        color: 0x140e0b,
        transparent: true,
        opacity: 1.0,
        depthWrite: false,
      });
      const doorBacker = new THREE.Mesh(
        new THREE.PlaneGeometry(3.56, 4.65),
        doorBackerMat
      );
      doorBacker.position.set(0, 2.325, -0.04);

      // 8. Ground Brass Threshold Plate
      const thresholdPlate = new THREE.Mesh(
        new THREE.BoxGeometry(3.6, 0.015, 0.35),
        antiqueGoldMat
      );
      thresholdPlate.position.set(0, 0.008, 0);

      // 9. DEDICATED ARCHITECTURAL DOOR LIGHTING SYSTEM
      // A. Directional Golden Key Spotlight (angled high-right to rake across panels, bevels and brass, bounded to exterior)
      const doorKeyLight = new THREE.SpotLight(0xffeed2, 3.2, 9.0, Math.PI / 3.0, 0.45, 1.2);
      doorKeyLight.position.set(3.5, 5.2, 5.2);
      doorKeyLight.target.position.set(0, 2.4, 0);
      doorGroup.add(doorKeyLight, doorKeyLight.target);

      // B. Warm Golden Ground Grazing Uplight from Threshold
      const doorUplight = new THREE.PointLight(0xffb84d, 1.8, 6.5, 1.2);
      doorUplight.position.set(0, 0.12, 1.2);
      doorGroup.add(doorUplight);

      // Assembly
      doorGroup.add(
        leftJamb,
        rightJamb,
        leftPlinth,
        rightPlinth,
        leftCap,
        rightCap,
        lintel,
        leftGoldReveal,
        rightGoldReveal,
        topGoldReveal,
        keystone,
        plaqueShadow,
        plaqueMesh,
        plaqueGoldFrame,
        facadeLeft,
        facadeRight,
        facadeTop,
        facadeArchitrave,
        facadeFriezeGold,
        facadeCornice,
        facadeTopCornice,
        facadeBaseLeft,
        facadeBaseRight,
        facadeBaseGoldLeft,
        facadeBaseGoldRight,
        pilasterGroup,
        porticoFloor,
        porticoCeiling,
        porticoWallLeft,
        porticoWallRight,
        porticoFill,
        porticoFill.target,
        leftPivot,
        rightPivot,
        crackGlow,
        crackSlit,
        floorSpill,
        doorBacker,
        lightFlood,
        thresholdPlate
      );
      scene.add(doorGroup);

      return {
        doorGroup,
        leftPivot,
        rightPivot,
        leftHandle,
        rightHandle,
        crackSlit,
        crackGlow,
        floorSpill,
        doorBacker,
        lightFlood,
        doorKeyLight,
        doorUplight,
        porticoFill,
      };
    };

    const entranceDoor = buildGrandEntranceDoor();
    doorAnimationRef.current.doorGroup = entranceDoor.doorGroup;
    doorAnimationRef.current.leftPivot = entranceDoor.leftPivot;
    doorAnimationRef.current.rightPivot = entranceDoor.rightPivot;
    doorAnimationRef.current.leftHandle = entranceDoor.leftHandle;
    doorAnimationRef.current.rightHandle = entranceDoor.rightHandle;
    doorAnimationRef.current.crackSlit = entranceDoor.crackSlit;
    doorAnimationRef.current.crackGlow = entranceDoor.crackGlow;
    doorAnimationRef.current.floorSpill = entranceDoor.floorSpill;
    doorAnimationRef.current.doorBacker = entranceDoor.doorBacker;
    doorAnimationRef.current.lightFlood = entranceDoor.lightFlood;
    doorAnimationRef.current.doorKeyLight = entranceDoor.doorKeyLight;
    doorAnimationRef.current.doorUplight = entranceDoor.doorUplight;
    doorAnimationRef.current.porticoFill = entranceDoor.porticoFill;

    // Corridor Terminus Return Walls framing the Archway Portal (Aperture: 4.7m wide x 6.0m high)
    const endWallW = (hallWidth - 4.7) / 2; // 2.65m on left, 2.65m on right
    const endWallLeft = new THREE.Mesh(
      new THREE.PlaneGeometry(endWallW, hallHeight),
      corridorWallMat
    );
    endWallLeft.position.set(-hallWidth / 2 + endWallW / 2, hallHeight / 2, hallZEnd);

    const endWallRight = new THREE.Mesh(
      new THREE.PlaneGeometry(endWallW, hallHeight),
      corridorWallMat
    );
    endWallRight.position.set(hallWidth / 2 - endWallW / 2, hallHeight / 2, hallZEnd);

    const endWallTop = new THREE.Mesh(
      new THREE.PlaneGeometry(4.7, hallHeight - 6.0),
      corridorWallMat
    );
    endWallTop.position.set(0, 6.0 + (hallHeight - 6.0) / 2, hallZEnd);
    hallwayGroup.add(endWallLeft, endWallRight, endWallTop);

    // --- FAR-END GRAND ARCHITECTURAL FOCAL POINT (TERMINUS OF THE MANSION) ---
    const focalGroup = new THREE.Group();
    focalGroup.position.set(0, 0, hallZEnd + 1.5);

    // 1. Soaring Palladian Archway Outer Portal Frame (Open aperture with stone jambs & header)
    const archLeftPost = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 6.4, 0.45),
      stoneTrimMat
    );
    archLeftPost.position.set(-2.8, 3.2, 0.1);

    const archRightPost = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 6.4, 0.45),
      stoneTrimMat
    );
    archRightPost.position.set(2.8, 3.2, 0.1);

    const archHeader = new THREE.Mesh(
      new THREE.BoxGeometry(6.4, 0.8, 0.45),
      stoneTrimMat
    );
    archHeader.position.set(0, 6.4, 0.1);

    // Stepped gold inner arch reveal
    const goldLeftTrim = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 6.0, 0.48),
      antiqueGoldMat
    );
    goldLeftTrim.position.set(-2.35, 3.0, 0.12);

    const goldRightTrim = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 6.0, 0.48),
      antiqueGoldMat
    );
    goldRightTrim.position.set(2.35, 3.0, 0.12);

    const goldTopTrim = new THREE.Mesh(
      new THREE.BoxGeometry(4.8, 0.12, 0.48),
      antiqueGoldMat
    );
    goldTopTrim.position.set(0, 6.0, 0.12);

    // Flanking Grand Fluted Columns (Left & Right)
    const columnGeo = new THREE.CylinderGeometry(0.36, 0.40, 6.6, 32);
    const leftCol = new THREE.Mesh(columnGeo, stoneTrimMat);
    leftCol.position.set(-3.2, 3.3, 0.25);
    const rightCol = new THREE.Mesh(columnGeo, stoneTrimMat);
    rightCol.position.set(3.2, 3.3, 0.25);

    const colCapGeo = new THREE.BoxGeometry(0.95, 0.26, 0.95);
    const leftCap = new THREE.Mesh(colCapGeo, antiqueGoldMat);
    leftCap.position.set(-3.2, 6.5, 0.25);
    const rightCap = new THREE.Mesh(colCapGeo, antiqueGoldMat);
    rightCap.position.set(3.2, 6.5, 0.25);

    const leftBase = new THREE.Mesh(colCapGeo, antiqueGoldMat);
    leftBase.position.set(-3.2, 0.13, 0.25);
    const rightBase = new THREE.Mesh(colCapGeo, antiqueGoldMat);
    rightBase.position.set(3.2, 0.13, 0.25);

    // Archway Crown Keystone with Gilded Royal Cartouche
    const keystone = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.85, 0.75),
      antiqueGoldMat
    );
    keystone.position.set(0, 6.4, 0.25);

    // 2. Glowing Honey Onyx / Alabaster Arched Window Screen (Backlit Sanctuary Vista)
    const backlitWindowMat = new THREE.MeshStandardMaterial({
      color: 0xc49a55,
      emissive: 0x9e6822,
      emissiveIntensity: sceneStateRef.current.introComplete ? 0.70 : 0.0,
      roughness: 0.25,
      metalness: 0.05,
    });

    // Flanking Monumental Arch & Atelier Sconces using torchereGlowMat (for lighting reveal compatibility)
    const torchereGlowMat = new THREE.MeshStandardMaterial({
      color: 0xffecc4,
      emissive: 0xffcb6e,
      emissiveIntensity: sceneStateRef.current.introComplete ? 2.2 : 0.0,
      roughness: 0.15,
      metalness: 0.05,
    });

    // --- FOUNDER'S PRIVATE ATELIER SANCTUARY CHAMBER (EXPANSIVE INTERIOR BEYOND DOUBLE DOORS) ---
    const atelierGroup = new THREE.Group();
    const atelierZStart = hallZEnd + 1.5; // -168.5
    const atelierZEnd = -188.0;
    const atelierDepth = Math.abs(atelierZEnd - atelierZStart); // 19.5m
    const atelierZCenter = (atelierZStart + atelierZEnd) / 2; // -178.25
    const atelierW = 6.8;

    // 1. Polished Nero Marquina Marble / Parquet Floor with warm amber reflectivity
    const atelierFloorMat = new THREE.MeshStandardMaterial({
      color: 0x110f0d,
      roughness: 0.18,
      metalness: 0.22,
    });
    const atelierFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(atelierW, atelierDepth),
      atelierFloorMat
    );
    atelierFloor.rotation.x = -Math.PI / 2;
    atelierFloor.position.set(0, 0.008, atelierZCenter);
    atelierGroup.add(atelierFloor);

    // 2. Coffered Architectural Ceiling
    const atelierCeilingMat = new THREE.MeshStandardMaterial({
      color: 0x1c1714,
      roughness: 0.45,
      metalness: 0.10,
    });
    const atelierCeiling = new THREE.Mesh(
      new THREE.PlaneGeometry(atelierW, atelierDepth),
      atelierCeilingMat
    );
    atelierCeiling.rotation.x = Math.PI / 2;
    atelierCeiling.position.set(0, 6.2, atelierZCenter);
    atelierGroup.add(atelierCeiling);

    // Ceiling gold coffered spine beam
    const atelierSpineBeam = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 0.16, atelierDepth),
      antiqueGoldMat
    );
    atelierSpineBeam.position.set(0, 6.12, atelierZCenter);
    atelierGroup.add(atelierSpineBeam);

    // 3. Fluted Dark Walnut Millwork Side Walls (Left & Right)
    const atelierWallMat = new THREE.MeshStandardMaterial({
      color: 0x181411,
      roughness: 0.36,
      metalness: 0.08,
    });
    const leftAtelierWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 6.2, atelierDepth),
      atelierWallMat
    );
    leftAtelierWall.position.set(-atelierW / 2, 3.1, atelierZCenter);

    const rightAtelierWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 6.2, atelierDepth),
      atelierWallMat
    );
    rightAtelierWall.position.set(atelierW / 2, 3.1, atelierZCenter);
    atelierGroup.add(leftAtelierWall, rightAtelierWall);

    // Vertical Gilded Wall Inlays and Sconces
    for (let wz = atelierZStart - 3.2; wz >= atelierZEnd + 3.0; wz -= 3.6) {
      [-atelierW / 2 + 0.10, atelierW / 2 - 0.10].forEach((wx) => {
        const wallTrim = new THREE.Mesh(
          new THREE.BoxGeometry(0.04, 6.0, 0.06),
          antiqueGoldMat
        );
        wallTrim.position.set(wx, 3.0, wz);
        atelierGroup.add(wallTrim);

        const sconceGlow = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.08, 0.45, 16),
          torchereGlowMat
        );
        sconceGlow.position.set(wx > 0 ? wx - 0.06 : wx + 0.06, 3.2, wz);
        atelierGroup.add(sconceGlow);
      });
    }

    // 4. Grand Back Feature Wall: Glowing Honey Onyx Screen at z = atelierZEnd
    const onyxScreenGeo = new THREE.PlaneGeometry(5.8, 5.8);
    const backlitWindow = new THREE.Mesh(onyxScreenGeo, backlitWindowMat);
    backlitWindow.position.set(0, 3.0, atelierZEnd + 0.05);
    atelierGroup.add(backlitWindow);

    // Backlit Onyx Frame in Antique Gold
    const onyxFrame = new THREE.Mesh(
      new THREE.BoxGeometry(6.0, 6.0, 0.12),
      antiqueGoldMat
    );
    onyxFrame.position.set(0, 3.0, atelierZEnd);
    atelierGroup.add(onyxFrame);

    // 5. Minimalist Nero Marquina Sculptural Pedestal & Bronze Architectural Artifact
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x12100f,
      roughness: 0.18,
      metalness: 0.35,
    });
    const pedestal = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 0.85, 0.9),
      pedestalMat
    );
    pedestal.position.set(0, 0.425, atelierZEnd + 4.5);
    
    // Golden Geometric Sculpture on Pedestal
    const artifactGeo = new THREE.TorusGeometry(0.35, 0.08, 16, 32);
    const artifact = new THREE.Mesh(artifactGeo, antiqueGoldMat);
    artifact.rotation.y = Math.PI / 4;
    artifact.position.set(0, 1.15, atelierZEnd + 4.5);
    atelierGroup.add(pedestal, artifact);

    // 6. Atelier Interior Overhead Amber Chandelier Spot
    const atelierCeilingSpot = new THREE.SpotLight(0xffe6be, 3.6, 32, Math.PI / 3.0, 0.5, 1.2);
    atelierCeilingSpot.position.set(0, 5.8, atelierZCenter);
    const atelierSpotTarget = new THREE.Object3D();
    atelierSpotTarget.position.set(0, 1.0, atelierZEnd + 3.0);
    atelierGroup.add(atelierSpotTarget);
    atelierCeilingSpot.target = atelierSpotTarget;
    atelierGroup.add(atelierCeilingSpot);

    hallwayGroup.add(atelierGroup);

    // Array of interactive meshes (chamber wall murals + founder door) for raycasting click
    const inspectableMuralMeshes: THREE.Mesh[] = [];

    // --- MONUMENTAL FOUNDER'S DOUBLE DOORS (TERMINUS ATELIER PORTAL) ---
    const founderDoorGroup = new THREE.Group();
    founderDoorGroup.position.set(0, 0, 0.06);

    // Luxury Door Finishes
    const founderWoodMat = new THREE.MeshStandardMaterial({
      color: 0x181412,
      roughness: 0.32,
      metalness: 0.08,
    });

    const founderGoldBevelMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.22,
      metalness: 0.85,
    });

    const founderBrassHardwareMat = new THREE.MeshStandardMaterial({
      color: 0xe6bf6a,
      roughness: 0.18,
      metalness: 0.92,
    });

    // Outer Door Jamb Casings
    const doorJambGeo = new THREE.BoxGeometry(0.08, 5.88, 0.22);
    const leftDoorJamb = new THREE.Mesh(doorJambGeo, founderGoldBevelMat);
    leftDoorJamb.position.set(-2.35, 2.94, 0.06);
    const rightDoorJamb = new THREE.Mesh(doorJambGeo, founderGoldBevelMat);
    rightDoorJamb.position.set(2.35, 2.94, 0.06);

    // Threshold Brass Sill Plate
    const doorSillPlate = new THREE.Mesh(
      new THREE.BoxGeometry(4.74, 0.02, 0.45),
      founderGoldBevelMat
    );
    doorSillPlate.position.set(0, 0.01, 0.12);
    founderDoorGroup.add(leftDoorJamb, rightDoorJamb, doorSillPlate);

    // Left and Right Pivot Groups for realistic inward door swing
    const founderLeftPivot = new THREE.Group();
    founderLeftPivot.position.set(-2.31, 0, 0.10);

    const founderRightPivot = new THREE.Group();
    founderRightPivot.position.set(2.31, 0, 0.10);

    const doorLeafW = 2.29;
    const doorLeafH = 5.82;
    const doorLeafD = 0.12;

    const buildFounderDoorLeaf = (isLeft: boolean, pivot: THREE.Group) => {
      const leafGroup = new THREE.Group();
      const sign = isLeft ? 1 : -1;
      const leafCenterOffset = sign * (doorLeafW / 2);

      // 1. Solid Dark Walnut Core Slab
      const slabGeo = new THREE.BoxGeometry(doorLeafW, doorLeafH, doorLeafD);
      const slabMesh = new THREE.Mesh(slabGeo, founderWoodMat);
      slabMesh.position.set(leafCenterOffset, doorLeafH / 2, 0);
      slabMesh.userData = { isFounderDoor: true, isLeftDoor: isLeft };
      leafGroup.add(slabMesh);
      inspectableMuralMeshes.push(slabMesh);

      // 2. Gilded Brass Perimeter Trim Framing
      const frameThick = 0.055;
      const frameDepth = 0.035;
      const horizTrimGeo = new THREE.BoxGeometry(doorLeafW, frameThick, frameDepth);
      const topTrim = new THREE.Mesh(horizTrimGeo, founderGoldBevelMat);
      topTrim.position.set(leafCenterOffset, doorLeafH - frameThick / 2, doorLeafD / 2 + frameDepth / 2);
      const botTrim = new THREE.Mesh(horizTrimGeo, founderGoldBevelMat);
      botTrim.position.set(leafCenterOffset, frameThick / 2, doorLeafD / 2 + frameDepth / 2);

      const vertTrimGeo = new THREE.BoxGeometry(frameThick, doorLeafH, frameDepth);
      const leftStile = new THREE.Mesh(vertTrimGeo, founderGoldBevelMat);
      leftStile.position.set(leafCenterOffset - (doorLeafW / 2 - frameThick / 2), doorLeafH / 2, doorLeafD / 2 + frameDepth / 2);
      const rightStile = new THREE.Mesh(vertTrimGeo, founderGoldBevelMat);
      rightStile.position.set(leafCenterOffset + (doorLeafW / 2 - frameThick / 2), doorLeafH / 2, doorLeafD / 2 + frameDepth / 2);
      leafGroup.add(topTrim, botTrim, leftStile, rightStile);

      // 3. Three Classical Coffered Panels with Molded Bevels
      const panels = [
        { yCenter: 0.82, pHeight: 1.15 },
        { yCenter: 2.22, pHeight: 1.10 },
        { yCenter: 4.38, pHeight: 2.50 },
      ];

      const panelW = doorLeafW - 0.28;
      panels.forEach((p) => {
        const pBack = new THREE.Mesh(
          new THREE.BoxGeometry(panelW, p.pHeight, 0.03),
          founderWoodMat
        );
        pBack.position.set(leafCenterOffset, p.yCenter, doorLeafD / 2 + 0.015);
        pBack.userData = { isFounderDoor: true };
        leafGroup.add(pBack);
        inspectableMuralMeshes.push(pBack);

        const borderMat = founderGoldBevelMat;
        const bThick = 0.035;
        const bDepth = 0.03;
        const pHT = new THREE.Mesh(new THREE.BoxGeometry(panelW, bThick, bDepth), borderMat);
        pHT.position.set(leafCenterOffset, p.yCenter + p.pHeight / 2 - bThick / 2, doorLeafD / 2 + 0.03);
        const pHB = new THREE.Mesh(new THREE.BoxGeometry(panelW, bThick, bDepth), borderMat);
        pHB.position.set(leafCenterOffset, p.yCenter - p.pHeight / 2 + bThick / 2, doorLeafD / 2 + 0.03);
        const pVL = new THREE.Mesh(new THREE.BoxGeometry(bThick, p.pHeight, bDepth), borderMat);
        pVL.position.set(leafCenterOffset - (panelW / 2 - bThick / 2), p.yCenter, doorLeafD / 2 + 0.03);
        const pVR = new THREE.Mesh(new THREE.BoxGeometry(bThick, p.pHeight, bDepth), borderMat);
        pVR.position.set(leafCenterOffset + (panelW / 2 - bThick / 2), p.yCenter, doorLeafD / 2 + 0.03);
        leafGroup.add(pHT, pHB, pVL, pVR);

        // Center Diamond Brass Boss
        const boss = new THREE.Mesh(
          new THREE.BoxGeometry(0.22, 0.22, 0.04),
          founderBrassHardwareMat
        );
        boss.rotation.z = Math.PI / 4;
        boss.position.set(leafCenterOffset, p.yCenter, doorLeafD / 2 + 0.035);
        leafGroup.add(boss);
      });

      // 4. Monumental Fluted Brass Pull Handle (Vertical Bar near meeting edge)
      const handleX = isLeft
        ? leafCenterOffset + (doorLeafW / 2 - 0.20)
        : leafCenterOffset - (doorLeafW / 2 - 0.20);
      const handleY = 2.35;
      const handleZ = doorLeafD / 2 + 0.12;

      const pullBar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.035, 2.2, 24),
        founderBrassHardwareMat
      );
      pullBar.position.set(handleX, handleY, handleZ);
      pullBar.userData = { isFounderDoor: true };
      leafGroup.add(pullBar);
      inspectableMuralMeshes.push(pullBar);

      // Stanchion Brackets
      [-0.95, 0, 0.95].forEach((offsetY) => {
        const standoff = new THREE.Mesh(
          new THREE.CylinderGeometry(0.045, 0.045, 0.09, 20),
          founderBrassHardwareMat
        );
        standoff.rotation.x = Math.PI / 2;
        standoff.position.set(handleX, handleY + offsetY, doorLeafD / 2 + 0.05);
        leafGroup.add(standoff);
      });

      // 5. Half Medallion Royal Escutcheon at Center Edge
      const escutcheonX = isLeft
        ? leafCenterOffset + doorLeafW / 2
        : leafCenterOffset - doorLeafW / 2;
      const escutcheonGeo = new THREE.CylinderGeometry(
        0.36,
        0.36,
        0.04,
        32,
        1,
        false,
        isLeft ? Math.PI / 2 : -Math.PI / 2,
        Math.PI
      );
      const escutcheon = new THREE.Mesh(escutcheonGeo, founderBrassHardwareMat);
      escutcheon.rotation.x = Math.PI / 2;
      escutcheon.position.set(escutcheonX, handleY, doorLeafD / 2 + 0.03);
      escutcheon.userData = { isFounderDoor: true };
      leafGroup.add(escutcheon);
      inspectableMuralMeshes.push(escutcheon);

      pivot.add(leafGroup);
    };

    buildFounderDoorLeaf(true, founderLeftPivot);
    buildFounderDoorLeaf(false, founderRightPivot);
    founderDoorGroup.add(founderLeftPivot, founderRightPivot);

    founderDoorRef.current.leftPivot = founderLeftPivot;
    founderDoorRef.current.rightPivot = founderRightPivot;

    // 6. Arch Lintel Plaque ("ATELIER GOPAL LAHOTI")
    const createFounderLintelTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1024;
      canvas.height = 256;
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;

      const grad = ctx.createLinearGradient(0, 0, 1024, 256);
      grad.addColorStop(0, "#161210");
      grad.addColorStop(0.5, "#251d18");
      grad.addColorStop(1, "#161210");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 256);

      ctx.strokeStyle = "#d4af37";
      ctx.lineWidth = 6;
      ctx.strokeRect(16, 16, 992, 224);

      ctx.strokeStyle = "#8c6d32";
      ctx.lineWidth = 2;
      ctx.strokeRect(26, 26, 972, 204);

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const displaySerif =
        (typeof window !== "undefined" &&
          getComputedStyle(document.documentElement).getPropertyValue("--font-fraunces").trim()) ||
        "Georgia, serif";
      const uiSans =
        (typeof window !== "undefined" &&
          getComputedStyle(document.documentElement).getPropertyValue("--font-tenor").trim()) ||
        "sans-serif";

      ctx.font = `bold 60px ${displaySerif}`;
      ctx.fillStyle = "#f5d59a";
      ctx.shadowColor = "rgba(0,0,0,0.85)";
      ctx.shadowBlur = 8;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 2;
      ctx.fillText("GOPAL LAHOTI DESIGNS", 512, 102);

      ctx.font = `500 22px ${uiSans}`;
      ctx.fillStyle = "#dfb76c";
      ctx.fillText("FOUNDER & PRINCIPAL INTERIOR ARCHITECT", 512, 168);

      const tex = new THREE.CanvasTexture(canvas);
      tex.needsUpdate = true;
      return tex;
    };

    const lintelTex = createFounderLintelTexture();
    const lintelMat = new THREE.MeshStandardMaterial({
      map: lintelTex,
      roughness: 0.35,
      metalness: 0.5,
    });
    const lintelPlaque = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 0.72, 0.08),
      lintelMat
    );
    lintelPlaque.position.set(0, 6.38, 0.35);
    founderDoorGroup.add(lintelPlaque);


    [-2.8, 2.8].forEach((sx) => {
      const sconceArm = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 0.65, 16),
        founderGoldBevelMat
      );
      sconceArm.rotation.x = Math.PI / 3;
      sconceArm.position.set(sx, 3.4, 0.38);

      const sconceLantern = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.12, 0.42, 20),
        torchereGlowMat
      );
      sconceLantern.position.set(sx, 3.75, 0.55);
      founderDoorGroup.add(sconceArm, sconceLantern);
    });

    // Standalone empty sculpture group for compatibility
    const focalSculptureGroup = new THREE.Group();

    // Dedicated Door Key Spotlight
    const founderDoorSpot = new THREE.SpotLight(0xffeed6, 3.6, 18, Math.PI / 3.2, 0.45, 1.2);
    founderDoorSpot.position.set(0, 6.4, hallZEnd + 6.5);
    const founderDoorTarget = new THREE.Object3D();
    founderDoorTarget.position.set(0, 2.8, hallZEnd + 1.5);
    hallwayGroup.add(founderDoorTarget);
    founderDoorSpot.target = founderDoorTarget;
    hallwayGroup.add(founderDoorSpot);

    // 6. SINGLE HERO DYNAMIC SPOTLIGHT (Light Spill through Archway across marble floor)
    const focalLightSpill = new THREE.SpotLight(
      0xffe2a4,
      sceneStateRef.current.introComplete ? 4.2 : 0.0,
      52,
      Math.PI / 3.4,
      0.65,
      1.2
    );
    focalLightSpill.position.set(0, 5.8, hallZEnd + 1.5);
    const focalTarget = new THREE.Object3D();
    focalTarget.position.set(0, 0, hallZEnd + 32); // points forward toward Chamber VI
    hallwayGroup.add(focalTarget);
    focalLightSpill.target = focalTarget;
    hallwayGroup.add(focalLightSpill);

    // 7. Ground Light Spill Plane (Additive radial glow carpet leading out from portal)
    const floorSpillMat = new THREE.MeshBasicMaterial({
      map: floorSpillTex,
      transparent: true,
      opacity: sceneStateRef.current.introComplete ? 0.42 : 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const floorSpillMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(6.8, 28),
      floorSpillMat
    );
    floorSpillMesh.rotation.x = -Math.PI / 2;
    floorSpillMesh.position.set(0, 0.009, hallZEnd + 16);
    hallwayGroup.add(floorSpillMesh);

    founderDoorRef.current.floorSpillMat = floorSpillMat;
    founderDoorRef.current.focalLightSpill = focalLightSpill;

    focalGroup.add(
      archLeftPost,
      archRightPost,
      archHeader,
      goldLeftTrim,
      goldRightTrim,
      goldTopTrim,
      leftCol,
      rightCol,
      leftCap,
      rightCap,
      leftBase,
      rightBase,
      keystone,
      founderDoorGroup
    );
    hallwayGroup.add(focalGroup);

    // --- 3D LUXURY WALL SCONCE GENERATOR (BAKED SCALLOP GLOW FOR ZERO DYNAMIC LIGHT OVERHEAD) ---
    const sconceDownScallopGeo = new THREE.PlaneGeometry(1.6, 2.4);
    const sconceUpScallopGeo = new THREE.PlaneGeometry(1.2, 1.4);
    const sconceScallopMat = new THREE.MeshBasicMaterial({
      map: scallopGlowTex,
      transparent: true,
      opacity: 0.70,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const sconceBackplateGeo = new THREE.BoxGeometry(0.04, 1.1, 0.18);
    const sconceAoShadowGeo = new THREE.PlaneGeometry(0.32, 1.25);
    const sconceArmGeo = new THREE.BoxGeometry(0.28, 0.045, 0.045);
    const sconceCapGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.08, 20);
    const sconceFinialGeo = new THREE.ConeGeometry(0.05, 0.22, 16);
    const sconceShadeGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.72, 24);

    const sconceGoldGeos: THREE.BufferGeometry[] = [];
    const sconceShadowGeos: THREE.BufferGeometry[] = [];

    const createLuxurySconce = (
      x: number,
      y: number,
      z: number,
      facingDir: number
    ) => {
      // 1. Slim Brushed Antique Brass Backplate mounted flush against wall
      appendTransformedGeo(sconceGoldGeos, sconceBackplateGeo, x + facingDir * 0.02, y, z);

      // Ambient Occlusion Shadow on wall behind backplate
      appendTransformedGeo(sconceShadowGeos, sconceAoShadowGeo, x + facingDir * 0.005, y, z, 0, facingDir * (Math.PI / 2), 0);

      // 2. Horizontal Curved Brass Bracket Arm extending outward into hallway
      appendTransformedGeo(sconceGoldGeos, sconceArmGeo, x + facingDir * 0.16, y, z);

      // 3. Top & Bottom Brass Caps & Decorative Finial
      appendTransformedGeo(sconceGoldGeos, sconceCapGeo, x + facingDir * 0.28, y + 0.38, z);
      appendTransformedGeo(sconceGoldGeos, sconceCapGeo, x + facingDir * 0.28, y - 0.38, z);
      appendTransformedGeo(sconceGoldGeos, sconceFinialGeo, x + facingDir * 0.28, y - 0.52, z, Math.PI, 0, 0);

      // 4. Real 3D Elongated Frosted Alabaster Glass Cylinder Shade (Emissive glow without forward light cost)
      const shadeMat = new THREE.MeshStandardMaterial({
        color: 0xfffaea,
        emissive: 0xffe1aa,
        emissiveIntensity: sceneStateRef.current.introComplete ? 1.8 : 0.0,
        roughness: 0.14,
        metalness: 0.04,
        transparent: true,
        opacity: 0.96,
      });
      const shade = new THREE.Mesh(sconceShadeGeo, shadeMat);
      shade.position.set(x + facingDir * 0.28, y, z);
      hallwayGroup.add(shade);

      // 5. Baked Soft Wall Scallop Glow Wash (Downward & Upward pools combined into single mesh)
      const scallopMat = sconceScallopMat.clone();
      scallopMat.opacity = sceneStateRef.current.introComplete ? 0.70 : 0.0;

      const singleSconceScallopGeos: THREE.BufferGeometry[] = [];
      appendTransformedGeo(singleSconceScallopGeos, sconceDownScallopGeo, x + facingDir * 0.008, y - 1.25, z, 0, facingDir * (Math.PI / 2), 0);
      appendTransformedGeo(singleSconceScallopGeos, sconceUpScallopGeo, x + facingDir * 0.008, y + 1.05, z, 0, facingDir * (Math.PI / 2), Math.PI);
      const mergedScallopGeo = BufferGeometryUtils.mergeGeometries(singleSconceScallopGeos, false);
      singleSconceScallopGeos.forEach((g) => g.dispose());
      const scallopMesh = new THREE.Mesh(mergedScallopGeo, scallopMat);
      hallwayGroup.add(scallopMesh);

      sconceLightingFixtures.push({ z, shadeMat, scallopMat });
    };

    // Instantiate Curated Luxury 3D Sconces at Architectural Piers & Non-Overlapping Bay Gaps
    createLuxurySconce(-hallWidth / 2, 3.8, -0.2, 1);
    createLuxurySconce(hallWidth / 2, 3.8, -0.2, -1);
    createLuxurySconce(-hallWidth / 2, 3.8, -8.2, 1);
    createLuxurySconce(hallWidth / 2, 3.8, -8.2, -1);
    // Chamber 1 flanking sconces (Z = -20, left)
    createLuxurySconce(-hallWidth / 2, 3.8, -16.5, 1);
    createLuxurySconce(-hallWidth / 2, 3.8, -23.5, 1);
    // Chamber 2 flanking sconces (Z = -45, right)
    createLuxurySconce(hallWidth / 2, 3.8, -41.5, -1);
    createLuxurySconce(hallWidth / 2, 3.8, -48.5, -1);
    // Chamber 3 flanking sconces (Z = -70, left)
    createLuxurySconce(-hallWidth / 2, 3.8, -66.5, 1);
    createLuxurySconce(-hallWidth / 2, 3.8, -73.5, 1);
    // Chamber 4 flanking sconces (Z = -95, right)
    createLuxurySconce(hallWidth / 2, 3.8, -91.5, -1);
    createLuxurySconce(hallWidth / 2, 3.8, -98.5, -1);
    // Chamber 5 flanking sconces (Z = -120, left)
    createLuxurySconce(-hallWidth / 2, 3.8, -116.5, 1);
    createLuxurySconce(-hallWidth / 2, 3.8, -123.5, 1);
    // Chamber 6 flanking sconces (Z = -145, right)
    createLuxurySconce(hallWidth / 2, 3.8, -141.5, -1);
    createLuxurySconce(hallWidth / 2, 3.8, -148.5, -1);
    createLuxurySconce(-hallWidth / 2, 3.8, -162.0, 1);
    createLuxurySconce(hallWidth / 2, 3.8, -162.0, -1);

    if (sconceGoldGeos.length > 0) {
      const mergedSconceGold = BufferGeometryUtils.mergeGeometries(sconceGoldGeos, false);
      sconceGoldGeos.forEach((g) => g.dispose());
      hallwayGroup.add(new THREE.Mesh(mergedSconceGold, antiqueGoldMat));
    }
    if (sconceShadowGeos.length > 0) {
      const mergedSconceShadow = BufferGeometryUtils.mergeGeometries(sconceShadowGeos, false);
      sconceShadowGeos.forEach((g) => g.dispose());
      hallwayGroup.add(new THREE.Mesh(mergedSconceShadow, contactShadowMat));
    }

    // --- 3D MONUMENTAL 2-BLOCK WIDE EXHIBITION MURALS & TRIPLE PICTURE LIGHTS ---
    const museumGlassMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.08,
      roughness: 0.04,
      metalness: 0.22,
      depthWrite: false,
    });

    // 2-Block Wide Monumental Dimensions (Spans across 2 whole wall blocks/bays, Extended Full-Height Down to Floor)
    const muralCanvasW = 6.80; // 6.8m wide (2 full wall bays)
    const muralCanvasH = 4.40; // 4.4m high (extends vertically from near skirting Y=0.59 to ceiling Y=5.25)
    const muralRailDepth = 0.12;
    const muralRailWidth = 0.08;
    const muralMatBorder = 0.05;
    const muralOuterWidth = muralCanvasW + muralMatBorder * 2 + muralRailWidth * 2; // 7.06m
    const muralOuterHeight = muralCanvasH + muralMatBorder * 2 + muralRailWidth * 2; // 4.66m
    const muralInnerW = muralOuterWidth - muralRailWidth * 2; // 6.90m
    const muralInnerH = muralOuterHeight - muralRailWidth * 2; // 4.50m
    const muralFilletDepth = 0.04;
    const muralFilletWidth = 0.025;

    const sharedMuralDropShadowGeo = new THREE.PlaneGeometry(muralOuterWidth + 0.40, muralOuterHeight + 0.40);
    const sharedMuralTopBottomRailGeo = new THREE.BoxGeometry(muralRailDepth, muralRailWidth, muralOuterWidth);
    const sharedMuralLeftRightRailGeo = new THREE.BoxGeometry(muralRailDepth, muralOuterHeight - muralRailWidth * 2, muralRailWidth);
    const sharedMuralFrontMoldingGeo = new THREE.BoxGeometry(0.015, muralRailWidth - 0.02, muralOuterWidth);
    const sharedMuralFilletTopBottomGeo = new THREE.BoxGeometry(muralFilletDepth, muralFilletWidth, muralInnerW);
    const sharedMuralFilletLeftRightGeo = new THREE.BoxGeometry(muralFilletDepth, muralInnerH - muralFilletWidth * 2, muralFilletWidth);
    const sharedMuralMatGeo = new THREE.PlaneGeometry(muralInnerW, muralInnerH);
    const sharedMuralCanvasGeo = new THREE.PlaneGeometry(muralCanvasW, muralCanvasH);
    const sharedMuralGlassGeo = new THREE.PlaneGeometry(muralInnerW - 0.01, muralInnerH - 0.01);
    const sharedMuralArmGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.44);
    const sharedMuralHoodGeo = new THREE.CylinderGeometry(0.045, 0.045, 1.80, 20);

    const artLinenMat = new THREE.MeshStandardMaterial({
      color: 0xf3ede3,
      roughness: 0.92,
      metalness: 0.02,
    });
    const artLampHoodMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      emissive: 0xffdf96,
      emissiveIntensity: sceneStateRef.current.introComplete ? 0.75 : 0.0,
      roughness: 0.28,
      metalness: 0.55,
    });

    const muralGoldGeos: THREE.BufferGeometry[] = [];
    const muralBronzeGeos: THREE.BufferGeometry[] = [];
    const muralLinenGeos: THREE.BufferGeometry[] = [];
    const muralGlassGeos: THREE.BufferGeometry[] = [];
    const muralShadowGeos: THREE.BufferGeometry[] = [];
    const corridorMuralMeshes: THREE.Mesh[] = [];

    const createMonumental2BlockMural = (
      x: number,
      y: number,
      z: number,
      facingDir: number,
      tex: THREE.Texture,
      title = "Curated Interior Masterpiece"
    ) => {
      // 1. Drop shadow behind monumental frame
      appendTransformedGeo(muralShadowGeos, sharedMuralDropShadowGeo, x + facingDir * 0.002, y, z, 0, facingDir * (Math.PI / 2), 0);

      // 2. Outer Gilded Museum Rails (Antique Gold Bevel Frame)
      appendTransformedGeo(muralGoldGeos, sharedMuralTopBottomRailGeo, x + facingDir * (muralRailDepth / 2), y + (muralOuterHeight - muralRailWidth) / 2, z);
      appendTransformedGeo(muralGoldGeos, sharedMuralTopBottomRailGeo, x + facingDir * (muralRailDepth / 2), y - (muralOuterHeight - muralRailWidth) / 2, z);
      appendTransformedGeo(muralGoldGeos, sharedMuralLeftRightRailGeo, x + facingDir * (muralRailDepth / 2), y, z - (muralOuterWidth - muralRailWidth) / 2);
      appendTransformedGeo(muralGoldGeos, sharedMuralLeftRightRailGeo, x + facingDir * (muralRailDepth / 2), y, z + (muralOuterWidth - muralRailWidth) / 2);

      // Front stepped gold reveal moldings
      appendTransformedGeo(muralGoldGeos, sharedMuralFrontMoldingGeo, x + facingDir * (muralRailDepth + 0.007), y + (muralOuterHeight - muralRailWidth) / 2, z);
      appendTransformedGeo(muralGoldGeos, sharedMuralFrontMoldingGeo, x + facingDir * (muralRailDepth + 0.007), y - (muralOuterHeight - muralRailWidth) / 2, z);

      // 3. Dark Bronze Inner Shadow Fillet
      appendTransformedGeo(muralBronzeGeos, sharedMuralFilletTopBottomGeo, x + facingDir * (muralRailDepth - muralFilletDepth / 2), y + (muralInnerH - muralFilletWidth) / 2, z);
      appendTransformedGeo(muralBronzeGeos, sharedMuralFilletTopBottomGeo, x + facingDir * (muralRailDepth - muralFilletDepth / 2), y - (muralInnerH - muralFilletWidth) / 2, z);
      appendTransformedGeo(muralBronzeGeos, sharedMuralFilletLeftRightGeo, x + facingDir * (muralRailDepth - muralFilletDepth / 2), y, z - (muralInnerW - muralFilletWidth) / 2);
      appendTransformedGeo(muralBronzeGeos, sharedMuralFilletLeftRightGeo, x + facingDir * (muralRailDepth - muralFilletDepth / 2), y, z + (muralInnerW - muralFilletWidth) / 2);

      // 4. Archival Off-White Linen Matting Margin
      appendTransformedGeo(muralLinenGeos, sharedMuralMatGeo, x + facingDir * 0.035, y, z, 0, facingDir * (Math.PI / 2), 0);

      // 5. Crystal-Clear 4K Master Artwork Canvas (with uniform museum illumination & raycast support)
      const canvasMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: tex,
        emissiveMap: tex,
        emissive: 0xffffff,
        emissiveIntensity: sceneStateRef.current.introComplete ? 0.38 : 0.0,
        roughness: 0.35,
        metalness: 0.02,
        side: THREE.DoubleSide,
      });

      const canvasMesh = new THREE.Mesh(sharedMuralCanvasGeo, canvasMat);
      canvasMesh.rotation.y = facingDir * (Math.PI / 2);
      canvasMesh.position.set(x + facingDir * 0.055, y, z);
      canvasMesh.userData = {
        isCorridorMural: true,
        muralX: x + facingDir * 0.055,
        muralY: y,
        muralZ: z,
        facingDir,
        title,
        canvasMat,
      };
      hallwayGroup.add(canvasMesh);
      corridorMuralMeshes.push(canvasMesh);
      inspectableMuralMeshes.push(canvasMesh);

      // 6. Protective Museum Glass Pane
      appendTransformedGeo(muralGlassGeos, sharedMuralGlassGeo, x + facingDir * 0.082, y, z, 0, facingDir * (Math.PI / 2), 0);

      // 7. Triple Overhead Brass Gallery Picture Light Fixtures across the 6.8m span
      const lightY = muralOuterHeight / 2 + 0.30;
      const muralHoodGeos: THREE.BufferGeometry[] = [];
      for (const offsetZ of [-2.1, 0, 2.1]) {
        appendTransformedGeo(muralGoldGeos, sharedMuralArmGeo, x + facingDir * 0.22, y + lightY, z + offsetZ - 0.45, 0, 0, facingDir * (Math.PI / 2));
        appendTransformedGeo(muralGoldGeos, sharedMuralArmGeo, x + facingDir * 0.22, y + lightY, z + offsetZ + 0.45, 0, 0, facingDir * (Math.PI / 2));
        appendTransformedGeo(muralHoodGeos, sharedMuralHoodGeo, x + facingDir * 0.44, y + lightY, z + offsetZ, Math.PI / 2, 0, 0);
      }
      const mergedHoodGeo = BufferGeometryUtils.mergeGeometries(muralHoodGeos, false);
      muralHoodGeos.forEach((g) => g.dispose());

      const lampMat = artLampHoodMat.clone();
      lampMat.emissiveIntensity = sceneStateRef.current.introComplete ? 0.75 : 0.0;
      const tripleHoodMesh = new THREE.Mesh(mergedHoodGeo, lampMat);
      hallwayGroup.add(tripleHoodMesh);

      muralLightingFixtures.push({ z, lampMat, canvasMat });
    };

    // Place 2-Block Wide 4K Monumental Exhibition Murals along both walls (Full-Wall Height, Center Y = 2.92)
    // LEFT WALL (facingDir = 1, X = -hallWidth/2) - Curated Non-Overlapping Intervals
    // Section 1: Entry to Chamber 1 (Z = +8.0 to -17.0) - 3 Murals with 0.94m architectural gaps
    createMonumental2BlockMural(-hallWidth / 2, 2.92, 3.8, 1, muralTex1, "Double-Height Living Suite");
    createMonumental2BlockMural(-hallWidth / 2, 2.92, -4.2, 1, muralTex2, "Royal Velvet Dining Hall");
    createMonumental2BlockMural(-hallWidth / 2, 2.92, -12.2, 1, muralTex3, "Master Bedroom Recliner Suite");
    // [Portal I at Z = -20: Chamber 1 Entry - 6m portal with gold jambs]
    // Section 2: Between Chamber 1 and Chamber 3 (Z = -23.0 to -67.0) - 6 Continuous Murals
    createMonumental2BlockMural(-hallWidth / 2, 2.92, -26.8, 1, muralTex4, "Grand Living & Chandelier Gallery");
    createMonumental2BlockMural(-hallWidth / 2, 2.92, -34.0, 1, muralTex5, "Penthouse Terrace Pavilion");
    createMonumental2BlockMural(-hallWidth / 2, 2.92, -41.2, 1, muralTex6, "Calacatta Marble Reception");
    createMonumental2BlockMural(-hallWidth / 2, 2.92, -48.4, 1, muralTex7, "Monolithic Stone Bar & Parlour");
    createMonumental2BlockMural(-hallWidth / 2, 2.92, -55.6, 1, muralTex8, "Designer Master Bedroom");
    createMonumental2BlockMural(-hallWidth / 2, 2.92, -62.8, 1, muralTex9, "Bespoke Italian Kitchen");
    // [Portal III at Z = -70: Chamber 3 Entry]
    // Section 3: Between Chamber 3 and Chamber 5 (Z = -73.0 to -117.0) - 6 Murals
    createMonumental2BlockMural(-hallWidth / 2, 2.92, -76.8, 1, muralTex10, "Luxury Walk-in Wardrobe & Vanity");
    createMonumental2BlockMural(-hallWidth / 2, 2.92, -84.0, 1, muralTex11, "Executive Media Room & Library");
    createMonumental2BlockMural(-hallWidth / 2, 2.92, -91.2, 1, muralTex12, "High-End Modular Suite");
    createMonumental2BlockMural(-hallWidth / 2, 2.92, -98.4, 1, muralTex13, "Contemporary Dining Pavilion");
    createMonumental2BlockMural(-hallWidth / 2, 2.92, -105.6, 1, muralTex14, "Elegant Master Bathroom Spa");
    createMonumental2BlockMural(-hallWidth / 2, 2.92, -112.8, 1, muralTex15, "Coral Pooja Mandir Sanctuary");
    // [Portal V at Z = -120: Chamber 5 Entry]
    // Section 4: After Chamber 5 (Z = -123.0 to -167.0) - 6 Murals
    createMonumental2BlockMural(-hallWidth / 2, 2.92, -126.8, 1, muralTex25, "Designer Suite Gallery");
    createMonumental2BlockMural(-hallWidth / 2, 2.92, -134.0, 1, muralTex26, "Contemporary Living Art");
    createMonumental2BlockMural(-hallWidth / 2, 2.92, -141.2, 1, muralTex27, "Luxury Master Lounge");
    createMonumental2BlockMural(-hallWidth / 2, 2.92, -148.4, 1, muralTex28, "Executive Media Atrium");
    createMonumental2BlockMural(-hallWidth / 2, 2.92, -155.6, 1, muralTex29, "Executive Boardroom Suite");
    createMonumental2BlockMural(-hallWidth / 2, 2.92, -162.8, 1, muralTex30, "Modernist Director Skylounge");

    // RIGHT WALL (facingDir = -1, X = hallWidth/2) - Curated Non-Overlapping Intervals
    // Section 1: Entry to Chamber 2 (Z = +8.0 to -42.0) - 6 Murals with 0.74m architectural gaps
    createMonumental2BlockMural(hallWidth / 2, 2.92, 3.8, -1, muralTex16, "Executive Boardroom Suite");
    createMonumental2BlockMural(hallWidth / 2, 2.92, -4.2, -1, muralTex17, "Modernist Director Skylounge");
    createMonumental2BlockMural(hallWidth / 2, 2.92, -12.2, -1, muralTex18, "Private Cinema & Media Lounge");
    createMonumental2BlockMural(hallWidth / 2, 2.92, -20.0, -1, muralTex19, "Warm Oak Study & Library");
    createMonumental2BlockMural(hallWidth / 2, 2.92, -27.8, -1, muralTex20, "Luxury Penthouse Bedroom Suite");
    createMonumental2BlockMural(hallWidth / 2, 2.92, -35.6, -1, muralTex21, "Grand Staircase & Foyer");
    // [Portal II at Z = -45: Chamber 2 Entry]
    // Section 2: Between Chamber 2 and Chamber 4 (Z = -48.0 to -92.0) - 6 Murals
    createMonumental2BlockMural(hallWidth / 2, 2.92, -51.8, -1, muralTex22, "Laxmi Corporate Reception & Lounge");
    createMonumental2BlockMural(hallWidth / 2, 2.92, -59.0, -1, muralTex23, "Acoustic Home Theatre");
    createMonumental2BlockMural(hallWidth / 2, 2.92, -66.2, -1, muralTex24, "Presidential Master Suite");
    createMonumental2BlockMural(hallWidth / 2, 2.92, -73.4, -1, muralTex31, "Double-Height Living Suite");
    createMonumental2BlockMural(hallWidth / 2, 2.92, -80.6, -1, muralTex32, "Royal Velvet Dining Hall");
    createMonumental2BlockMural(hallWidth / 2, 2.92, -87.8, -1, muralTex33, "Master Bedroom Recliner Suite");
    // [Portal IV at Z = -95: Chamber 4 Entry]
    // Section 3: Between Chamber 4 and Chamber 6 (Z = -98.0 to -142.0) - 6 Murals
    createMonumental2BlockMural(hallWidth / 2, 2.92, -102.5, -1, muralTex34, "Penthouse Terrace Pavilion");
    createMonumental2BlockMural(hallWidth / 2, 2.92, -109.7, -1, muralTex35, "Calacatta Marble Reception Lounge");
    createMonumental2BlockMural(hallWidth / 2, 2.92, -116.9, -1, muralTex36, "Bespoke Executive Lounge");
    createMonumental2BlockMural(hallWidth / 2, 2.92, -124.1, -1, muralTex37, "Monolithic Stone Bar");
    createMonumental2BlockMural(hallWidth / 2, 2.92, -131.3, -1, muralTex38, "Modernist Master Suite");
    createMonumental2BlockMural(hallWidth / 2, 2.92, -138.5, -1, muralTex39, "High-Precision Joinery");
    // [Portal VI at Z = -145: Chamber 6 Entry]
    // Section 4: After Chamber 6 (Z = -148.0 to -167.0) - 2 Murals
    createMonumental2BlockMural(hallWidth / 2, 2.92, -152.0, -1, muralTex40, "Luxury Walk-in Archive");
    createMonumental2BlockMural(hallWidth / 2, 2.92, -159.5, -1, muralTex41, "Executive Reception Hall");

    // Merge static monumental mural components into unified batch meshes
    if (muralGoldGeos.length > 0) {
      const mergedMuralGold = BufferGeometryUtils.mergeGeometries(muralGoldGeos, false);
      muralGoldGeos.forEach((g) => g.dispose());
      hallwayGroup.add(new THREE.Mesh(mergedMuralGold, antiqueGoldMat));
    }
    if (muralBronzeGeos.length > 0) {
      const mergedMuralBronze = BufferGeometryUtils.mergeGeometries(muralBronzeGeos, false);
      muralBronzeGeos.forEach((g) => g.dispose());
      hallwayGroup.add(new THREE.Mesh(mergedMuralBronze, darkBronzeMat));
    }
    if (muralLinenGeos.length > 0) {
      const mergedMuralLinen = BufferGeometryUtils.mergeGeometries(muralLinenGeos, false);
      muralLinenGeos.forEach((g) => g.dispose());
      hallwayGroup.add(new THREE.Mesh(mergedMuralLinen, artLinenMat));
    }
    if (muralGlassGeos.length > 0) {
      const mergedMuralGlass = BufferGeometryUtils.mergeGeometries(muralGlassGeos, false);
      muralGlassGeos.forEach((g) => g.dispose());
      hallwayGroup.add(new THREE.Mesh(mergedMuralGlass, museumGlassMat));
    }
    if (muralShadowGeos.length > 0) {
      const mergedMuralShadow = BufferGeometryUtils.mergeGeometries(muralShadowGeos, false);
      muralShadowGeos.forEach((g) => g.dispose());
      hallwayGroup.add(new THREE.Mesh(mergedMuralShadow, contactShadowMat));
    }

    // --- CORRIDOR WALLS & INSTANCED BOISERIE PANEL SYSTEM (2 DRAW CALLS TOTAL) ---
    const unitBoxGeo = new THREE.BoxGeometry(1, 1, 1);
    const maxBoiserieInstances = 1200;
    const stonePanelInstanced = new THREE.InstancedMesh(unitBoxGeo, stoneTrimMat, maxBoiserieInstances);
    const goldPanelInstanced = new THREE.InstancedMesh(unitBoxGeo, antiqueGoldMat, maxBoiserieInstances);
    stonePanelInstanced.instanceMatrix.setUsage(THREE.StaticDrawUsage);
    goldPanelInstanced.instanceMatrix.setUsage(THREE.StaticDrawUsage);

    let stoneBarIdx = 0;
    let goldBarIdx = 0;
    const dummyBar = new THREE.Object3D();

    const addMouldingBar = (
      px: number, py: number, pz: number,
      sx: number, sy: number, sz: number,
      isGold: boolean
    ) => {
      dummyBar.position.set(px, py, pz);
      dummyBar.rotation.set(0, 0, 0);
      dummyBar.scale.set(sx, sy, sz);
      dummyBar.updateMatrix();
      if (isGold) {
        if (goldBarIdx < maxBoiserieInstances) {
          goldPanelInstanced.setMatrixAt(goldBarIdx++, dummyBar.matrix);
        }
      } else {
        if (stoneBarIdx < maxBoiserieInstances) {
          stonePanelInstanced.setMatrixAt(stoneBarIdx++, dummyBar.matrix);
        }
      }
    };

    const buildWallWithDoorways = (
      xPos: number,
      doorZs: number[],
      sideFacing: number
    ) => {
      const wallGroup = new THREE.Group();
      const zDoors = [...doorZs].sort((a, b) => b - a);

      const addWallSegment = (zStart: number, zEnd: number) => {
        const segLen = zStart - zEnd;
        if (segLen <= 0.05) return;
        const segZ = (zStart + zEnd) / 2;

        // 1. Fine Warm Limestone Plaster Wall
        const wallMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(segLen, hallHeight),
          corridorWallMat
        );
        wallMesh.rotation.y = sideFacing * (Math.PI / 2);
        wallMesh.position.set(xPos, hallHeight / 2, segZ);
        wallGroup.add(wallMesh);

        // 2. Double-Deck Baseboard (Stone base + Antique Gold Bead Cap)
        const baseStone = new THREE.Mesh(
          new THREE.BoxGeometry(0.1, 0.32, segLen),
          stoneTrimMat
        );
        baseStone.position.set(xPos - sideFacing * 0.05, 0.16, segZ);

        const baseGoldCap = new THREE.Mesh(
          new THREE.BoxGeometry(0.12, 0.04, segLen),
          antiqueGoldMat
        );
        baseGoldCap.position.set(xPos - sideFacing * 0.06, 0.34, segZ);
        wallGroup.add(baseStone, baseGoldCap);

        // 3. Crown Cornice Molding at Ceiling Junction
        const crownCornice = new THREE.Mesh(
          new THREE.BoxGeometry(0.16, 0.28, segLen),
          stoneTrimMat
        );
        crownCornice.position.set(xPos - sideFacing * 0.08, hallHeight - 0.14, segZ);

        const crownGoldStrip = new THREE.Mesh(
          new THREE.BoxGeometry(0.18, 0.04, segLen),
          antiqueGoldMat
        );
        crownGoldStrip.position.set(xPos - sideFacing * 0.09, hallHeight - 0.26, segZ);
        wallGroup.add(crownCornice, crownGoldStrip);

        // 4. Horizontal Dado Chair Rail at Y = 1.25m
        const dadoRail = new THREE.Mesh(
          new THREE.BoxGeometry(0.05, 0.06, segLen),
          antiqueGoldMat
        );
        dadoRail.position.set(xPos - sideFacing * 0.025, 1.25, segZ);
        wallGroup.add(dadoRail);

        // 5. Classical Boiserie Wainscot & Grand Panel Boxes
        const numBays = Math.max(1, Math.round(segLen / 3.8));
        const bayW = segLen / numBays;
        for (let b = 0; b < numBays; b++) {
          const bz = zStart - (b + 0.5) * bayW;
          const boxW = Math.max(1.8, bayW - 0.7);

          // A. Lower Wainscot Panel Box (Y = 0.78, H = 0.62)
          const lowerH = 0.62;
          const lowerY = 0.78;
          // Outer Stone Frame
          addMouldingBar(xPos + sideFacing * 0.018, lowerY + lowerH / 2, bz, 0.036, 0.045, boxW, false);
          addMouldingBar(xPos + sideFacing * 0.018, lowerY - lowerH / 2, bz, 0.036, 0.045, boxW, false);
          addMouldingBar(xPos + sideFacing * 0.018, lowerY, bz - boxW / 2, 0.036, lowerH, 0.045, false);
          addMouldingBar(xPos + sideFacing * 0.018, lowerY, bz + boxW / 2, 0.036, lowerH, 0.045, false);
          // Inner Gold Fillet Bead (Inset by 6cm)
          const lowerWin = boxW - 0.12;
          const lowerHin = lowerH - 0.12;
          addMouldingBar(xPos + sideFacing * 0.024, lowerY + lowerHin / 2, bz, 0.024, 0.020, lowerWin, true);
          addMouldingBar(xPos + sideFacing * 0.024, lowerY - lowerHin / 2, bz, 0.024, 0.020, lowerWin, true);
          addMouldingBar(xPos + sideFacing * 0.024, lowerY, bz - lowerWin / 2, 0.024, lowerHin, 0.020, true);
          addMouldingBar(xPos + sideFacing * 0.024, lowerY, bz + lowerWin / 2, 0.024, lowerHin, 0.020, true);

          // B. Upper Grand Picture-Frame Panel Box (Y = 3.80, H = 4.40)
          const upperH = 4.40;
          const upperY = 3.80;
          // Outer Stone Frame
          addMouldingBar(xPos + sideFacing * 0.018, upperY + upperH / 2, bz, 0.036, 0.045, boxW, false);
          addMouldingBar(xPos + sideFacing * 0.018, upperY - upperH / 2, bz, 0.036, 0.045, boxW, false);
          addMouldingBar(xPos + sideFacing * 0.018, upperY, bz - boxW / 2, 0.036, upperH, 0.045, false);
          addMouldingBar(xPos + sideFacing * 0.018, upperY, bz + boxW / 2, 0.036, upperH, 0.045, false);
          // Inner Gold Fillet Bead (Inset by 8cm)
          const upperWin = boxW - 0.16;
          const upperHin = upperH - 0.16;
          addMouldingBar(xPos + sideFacing * 0.024, upperY + upperHin / 2, bz, 0.024, 0.020, upperWin, true);
          addMouldingBar(xPos + sideFacing * 0.024, upperY - upperHin / 2, bz, 0.024, 0.020, upperWin, true);
          addMouldingBar(xPos + sideFacing * 0.024, upperY, bz - upperWin / 2, 0.024, upperHin, 0.020, true);
          addMouldingBar(xPos + sideFacing * 0.024, upperY, bz + upperWin / 2, 0.024, upperHin, 0.020, true);
        }
      };

      const doorHalfW = 3.2; // 6.4m wide grand entrance opening

      // Segment 1: from hallZStart to first door
      addWallSegment(hallZStart, zDoors[0] + doorHalfW);

      // Segments between doors
      for (let i = 0; i < zDoors.length - 1; i++) {
        addWallSegment(zDoors[i] - doorHalfW, zDoors[i + 1] + doorHalfW);
      }

      // Segment from last door to hallZEnd
      addWallSegment(zDoors[zDoors.length - 1] - doorHalfW, hallZEnd);

      // Header walls above doorways (elevated to 5.4m for grand proportions)
      zDoors.forEach((dz) => {
        const headerH = hallHeight - 5.4;
        const header = new THREE.Mesh(
          new THREE.PlaneGeometry(doorHalfW * 2, headerH),
          corridorWallMat
        );
        header.rotation.y = sideFacing * (Math.PI / 2);
        header.position.set(xPos, 5.4 + headerH / 2, dz);
        wallGroup.add(header);
      });

      hallwayGroup.add(wallGroup);
    };

    // Build Left (X = -5) and Right (X = +5) Walls
    buildWallWithDoorways(-hallWidth / 2, [-20, -70, -120], 1);
    buildWallWithDoorways(hallWidth / 2, [-45, -95, -145], -1);

    // Finalize instanced boiserie panel meshes
    stonePanelInstanced.count = stoneBarIdx;
    stonePanelInstanced.instanceMatrix.needsUpdate = true;
    goldPanelInstanced.count = goldBarIdx;
    goldPanelInstanced.instanceMatrix.needsUpdate = true;
    hallwayGroup.add(stonePanelInstanced, goldPanelInstanced);

    // --- 6. PHYSICAL 3D DOORWAYS & ARCHWAYS (ANTIQUE GOLD & HONEY OAK TRIM) ---
    interface HangingSignEntry {
      pivotGroup: THREE.Group;
      z: number;
      dir: number;
      initialRotY: number;
      swayPhase: number;
      swaySpeed: number;
      swayAmp: number;
      impulse: number;
      frontMat?: THREE.MeshStandardMaterial;
      backMat?: THREE.MeshStandardMaterial;
      soffitMat?: THREE.MeshStandardMaterial;
      archGlowMat?: THREE.MeshBasicMaterial;
      floorGlowMat?: THREE.MeshBasicMaterial;
      glowCurrent: number;
    }
    const hangingSignsList: HangingSignEntry[] = [];

    // Shared radial golden gradient texture for doorway floor threshold glow
    const doorwayFloorGlowTex = (() => {
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext("2d");
      if (ctx) {
        const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 124);
        grad.addColorStop(0, "rgba(255, 224, 150, 0.95)");
        grad.addColorStop(0.42, "rgba(229, 185, 92, 0.45)");
        grad.addColorStop(0.75, "rgba(212, 175, 55, 0.14)");
        grad.addColorStop(1, "rgba(212, 175, 55, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 256, 256);
      }
      const tex = new THREE.CanvasTexture(c);
      tex.needsUpdate = true;
      return tex;
    })();

    // Helper: Procedural high-resolution canvas texture for hanging chamber entrance nameplate (Light Luxury Alabaster & Gilded Brass)
    const createChamberSignTexture = (
      roman: string,
      name: string,
      subtitle: string,
      theme: string,
      arrowDir: "left" | "right" | "crest"
    ) => {
      const canvas = document.createElement("canvas");
      canvas.width = 1536;
      canvas.height = 640;
      const ctx = canvas.getContext("2d");
      if (!ctx) return new THREE.CanvasTexture(canvas);

      const w = 1536;
      const h = 640;

      // 1. Royal Cast Champagne Brass & Warm Honey Gold Gradient (NO WHITE!)
      let bgGrad: CanvasGradient = ctx.createLinearGradient(0, 0, w, h);
      if (theme === "grand") {
        // Warm Polished Champagne Brass & Honey Gold
        bgGrad.addColorStop(0, "#f5e3c2");
        bgGrad.addColorStop(0.25, "#e0bf85");
        bgGrad.addColorStop(0.65, "#caa462");
        bgGrad.addColorStop(1, "#946c2b");
      } else if (theme === "versace") {
        // Imperial High-Carat Gilded Gold & Warm Amber
        bgGrad.addColorStop(0, "#fff0cb");
        bgGrad.addColorStop(0.3, "#dfba6a");
        bgGrad.addColorStop(0.7, "#c59a44");
        bgGrad.addColorStop(1, "#9e7428");
      } else if (theme === "sacred") {
        // Aromatic Temple Bell Brass with Golden Amber Luster
        bgGrad.addColorStop(0, "#fbe8c8");
        bgGrad.addColorStop(0.25, "#d2a65a");
        bgGrad.addColorStop(0.65, "#b9873d");
        bgGrad.addColorStop(1, "#8c5f1c");
      } else if (theme === "executive") {
        // Precision Architectural Champagne Bronze
        bgGrad.addColorStop(0, "#ecdbbf");
        bgGrad.addColorStop(0.3, "#c19b62");
        bgGrad.addColorStop(0.7, "#a67f47");
        bgGrad.addColorStop(1, "#7f5b24");
      } else if (theme === "royal") {
        // Imperial Rose-Gold Burnished Bronze
        bgGrad.addColorStop(0, "#fce1ce");
        bgGrad.addColorStop(0.3, "#cb9970");
        bgGrad.addColorStop(0.7, "#b07b53");
        bgGrad.addColorStop(1, "#8a5833");
      } else {
        // Contemporary Brushed Champagne Titanium & Gold
        bgGrad.addColorStop(0, "#f4e8d4");
        bgGrad.addColorStop(0.3, "#c8ab78");
        bgGrad.addColorStop(0.7, "#ad8e57");
        bgGrad.addColorStop(1, "#826639");
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Fine horizontal metallic brushed grain
      ctx.fillStyle = "rgba(255, 255, 255, 0.09)";
      for (let i = 0; i < 80; i++) {
        ctx.fillRect(0, Math.random() * h, w, 1 + Math.random() * 2);
      }
      ctx.fillStyle = "rgba(0, 0, 0, 0.07)";
      for (let i = 0; i < 50; i++) {
        ctx.fillRect(0, Math.random() * h, w, 1 + Math.random() * 2);
      }

      // Outer Heavy Cast Gold Rim
      ctx.strokeStyle = "#5c4010";
      ctx.lineWidth = 14;
      ctx.strokeRect(7, 7, w - 14, h - 14);

      ctx.strokeStyle = "#ffe4a0";
      ctx.lineWidth = 4;
      ctx.strokeRect(16, 16, w - 32, h - 32);

      // Inner Stepped Gold Border
      ctx.strokeStyle = "#4e350b";
      ctx.lineWidth = 3.5;
      ctx.strokeRect(34, 34, w - 68, h - 68);
      ctx.strokeStyle = "#ffd882";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(38, 38, w - 76, h - 76);

      // Corner Rosettes
      const corners = [
        [34, 34],
        [w - 34, 34],
        [34, h - 34],
        [w - 34, h - 34],
      ];
      corners.forEach(([cx, cy]) => {
        ctx.fillStyle = "#ffe090";
        ctx.beginPath();
        ctx.arc(cx, cy, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#5a3d0e";
        ctx.lineWidth = 2.5;
        ctx.stroke();
      });

      // 1. Top Ribbon: CHAMBER [roman]
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const chPillW = 460;
      const chPillH = 48;
      const chPillX = (w - chPillW) / 2;
      const chPillY = 60;
      ctx.fillStyle = "#261908";
      ctx.beginPath();
      ctx.roundRect(chPillX, chPillY, chPillW, chPillH, 24);
      ctx.fill();
      ctx.strokeStyle = "#f3cf80";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      const displaySerif =
        (typeof window !== "undefined" &&
          getComputedStyle(document.documentElement).getPropertyValue("--font-fraunces").trim()) ||
        "Georgia, serif";
      const uiSans =
        (typeof window !== "undefined" &&
          getComputedStyle(document.documentElement).getPropertyValue("--font-tenor").trim()) ||
        "sans-serif";

      ctx.font = `600 26px ${uiSans}`;
      ctx.fillStyle = "#fce5b5";
      ctx.fillText(`◆   C H A M B E R   ${roman}   ◆`, w / 2, chPillY + chPillH / 2);

      // 2. HERO ROOM NAME (DEEP CHISELED OBSIDIAN BRONZE)
      const fontSize = name.length > 17 ? 94 : 110;
      ctx.font = `bold ${fontSize}px ${displaySerif}`;

      // Gold bevel highlight
      ctx.fillStyle = "rgba(255, 246, 215, 0.75)";
      ctx.fillText(name, w / 2 + 2, 233);

      // Deep chiseled obsidian bronze fill
      ctx.fillStyle = "#140c04";
      ctx.fillText(name, w / 2, 230);

      // 3. Center Divider Rule
      ctx.strokeStyle = "#55390e";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(w / 2 - 340, 318);
      ctx.lineTo(w / 2 - 45, 318);
      ctx.moveTo(w / 2 + 45, 318);
      ctx.lineTo(w / 2 + 340, 318);
      ctx.stroke();

      ctx.strokeStyle = "#ffe5a0";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(w / 2 - 340, 320);
      ctx.lineTo(w / 2 - 45, 320);
      ctx.moveTo(w / 2 + 45, 320);
      ctx.lineTo(w / 2 + 340, 320);
      ctx.stroke();

      ctx.fillStyle = "#ffe090";
      ctx.beginPath();
      ctx.moveTo(w / 2, 309);
      ctx.lineTo(w / 2 + 9, 318);
      ctx.lineTo(w / 2, 327);
      ctx.lineTo(w / 2 - 9, 318);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#4e330a";
      ctx.lineWidth = 2;
      ctx.stroke();

      // 4. Directional Arrow Pill Badge (Sunken Rich Obsidian / Burnished Gold)
      const cy = 415;
      const cx = w / 2;
      const arrowPillW = 600;
      const arrowPillH = 80;

      ctx.fillStyle = "#150d05";
      ctx.beginPath();
      ctx.roundRect((w - arrowPillW) / 2, cy - arrowPillH / 2, arrowPillW, arrowPillH, 40);
      ctx.fill();
      ctx.strokeStyle = "#ffd882";
      ctx.lineWidth = 3.5;
      ctx.stroke();

      ctx.font = `600 34px ${uiSans}`;
      ctx.fillStyle = "#fff0cf";
      if (arrowDir === "left") {
        ctx.fillText("◄   ROOM ENTRANCE", cx, cy);
      } else if (arrowDir === "right") {
        ctx.fillText("ROOM ENTRANCE   ►", cx, cy);
      } else {
        ctx.fillText("✦   GOPAL LAHOTI DESIGNS   ✦", cx, cy);
      }

      // 5. Subtitle / Architecture Descriptor
      ctx.font = `500 26px ${uiSans}`;
      ctx.fillStyle = "#2f1e0a";
      ctx.fillText(`✦   ${subtitle}   ✦`, w / 2, 545);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 16;
      tex.generateMipmaps = true;
      return tex;
    };

    const portals = [
      {
        z: -20,
        xDoor: -hallWidth / 2,
        dir: -1,
        roman: "I",
        name: "GRAND LIVING",
        subtitle: "ITALIAN MARBLE RESIDENCE",
        theme: "grand",
        boardW: 1.68,
        boardH: 0.60,
      },
      {
        z: -45,
        xDoor: hallWidth / 2,
        dir: 1,
        roman: "II",
        name: "VERSACE SUITE",
        subtitle: "ACOUSTIC OAK MASTER SUITE",
        theme: "versace",
        boardW: 1.62,
        boardH: 0.60,
      },
      {
        z: -70,
        xDoor: -hallWidth / 2,
        dir: -1,
        roman: "III",
        name: "SACRED SANCTUM",
        subtitle: "CELESTIAL ONYX SANCTUARY",
        theme: "sacred",
        boardW: 1.72,
        boardH: 0.62,
      },
      {
        z: -95,
        xDoor: hallWidth / 2,
        dir: 1,
        roman: "IV",
        name: "EXECUTIVE BOARDROOM",
        subtitle: "PRESIDENTIAL DIRECTORS SUITE",
        theme: "executive",
        boardW: 1.78,
        boardH: 0.58,
      },
      {
        z: -120,
        xDoor: -hallWidth / 2,
        dir: -1,
        roman: "V",
        name: "ROYAL SALON",
        subtitle: "IMPERIAL SALON & STAIRCASE",
        theme: "royal",
        boardW: 1.65,
        boardH: 0.64,
      },
      {
        z: -145,
        xDoor: hallWidth / 2,
        dir: 1,
        roman: "VI",
        name: "CORPORATE RECEPTION",
        subtitle: "SCULPTURAL BRASS ATRIUM",
        theme: "corporate",
        boardW: 1.78,
        boardH: 0.58,
      },
    ];

    portals.forEach((p, pIdx) => {
      const archGroup = new THREE.Group();
      archGroup.position.set(p.xDoor, 0, p.z);

      const frameDepth = 0.85;
      const frameWidth = 0.50; // Majestic column width
      const doorOpenWidth = 6.4; // 6.4m wide uninterrupted entrance view
      const doorOpenHeight = 5.4; // Elevated grand opening
      const colZ = doorOpenWidth / 2 + frameWidth / 2; // Exactly 3.45m flanking edge

      // Material tailored per chamber theme
      const colMat = p.roman === "II" ? flutedOakMat : stoneTrimMat;

      // 1. FLANKING PAIR OF CLASSICAL ARCHITECTURAL COLUMNS (LEFT & RIGHT EDGES ONLY)
      [-colZ, colZ].forEach((cz) => {
        // A. Molded Column Plinth Base
        const plinth = new THREE.Mesh(
          new THREE.BoxGeometry(frameDepth + 0.08, 0.42, frameWidth + 0.08),
          colMat
        );
        plinth.position.set(0, 0.21, cz);

        const plinthGoldCollar = new THREE.Mesh(
          new THREE.BoxGeometry(frameDepth + 0.10, 0.05, frameWidth + 0.10),
          antiqueGoldMat
        );
        plinthGoldCollar.position.set(0, 0.445, cz);

        // B. Classical Fluted / Honed Column Shaft
        const shaftH = doorOpenHeight - 0.85;
        const shaft = new THREE.Mesh(
          new THREE.BoxGeometry(frameDepth, shaftH, frameWidth),
          colMat
        );
        shaft.position.set(0, 0.47 + shaftH / 2, cz);

        // Architectural gold bead edge reveals on column shaft face
        const goldBead1 = new THREE.Mesh(
          new THREE.BoxGeometry(0.015, shaftH, 0.02),
          antiqueGoldMat
        );
        goldBead1.position.set(-p.dir * (frameDepth / 2 + 0.008), 0.47 + shaftH / 2, cz - frameWidth / 2 + 0.04);

        const goldBead2 = new THREE.Mesh(
          new THREE.BoxGeometry(0.015, shaftH, 0.02),
          antiqueGoldMat
        );
        goldBead2.position.set(-p.dir * (frameDepth / 2 + 0.008), 0.47 + shaftH / 2, cz + frameWidth / 2 - 0.04);

        // C. Molded Tuscan / Corinthian Capital in Antique Gold
        const capital = new THREE.Mesh(
          new THREE.BoxGeometry(frameDepth + 0.10, 0.38, frameWidth + 0.10),
          antiqueGoldMat
        );
        capital.position.set(0, doorOpenHeight - 0.19, cz);

        archGroup.add(plinth, plinthGoldCollar, shaft, goldBead1, goldBead2, capital);
      });

      // 2. MONUMENTAL ARCHWAY ENTABLATURE & LINTEL (CONNECTING FLANKING COLUMNS OVERHEAD)
      const entablatureLen = doorOpenWidth + frameWidth * 2 + 0.20; // 7.6m continuous span
      const frieze = new THREE.Mesh(
        new THREE.BoxGeometry(frameDepth + 0.04, 0.55, entablatureLen),
        colMat
      );
      frieze.position.set(0, doorOpenHeight + 0.275, 0);

      const cornice = new THREE.Mesh(
        new THREE.BoxGeometry(frameDepth + 0.12, 0.22, entablatureLen + 0.10),
        antiqueGoldMat
      );
      cornice.position.set(0, doorOpenHeight + 0.55 + 0.11, 0);

      const architraveGoldFillet = new THREE.Mesh(
        new THREE.BoxGeometry(frameDepth + 0.06, 0.05, doorOpenWidth),
        antiqueGoldMat
      );
      architraveGoldFillet.position.set(0, doorOpenHeight - 0.025, 0);

      // 3. CENTRAL ROMAN NUMERAL PLAQUE IN BURNISHED ANTIQUE GOLD
      const plaque = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.65, 1.35),
        antiqueGoldMat
      );
      plaque.position.set(-p.dir * 0.44, doorOpenHeight + 0.75, 0);

      // 4. ARCHITECTURAL WARM SOFFIT DOWNLIGHT (WELCOMING CHAMBER ENTRY WASH)
      const soffitDownlight = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.18, 0.03, 16),
        new THREE.MeshStandardMaterial({
          color: 0xffedd2,
          emissive: 0xffcb72,
          emissiveIntensity: 1.6,
          roughness: 0.3,
        })
      );
      soffitDownlight.position.set(0, doorOpenHeight - 0.015, 0);

      // 5. FLUSH ARCHITECTURAL BRASS THRESHOLD INLAY ON FLOOR
      const thresh = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.003, doorOpenWidth),
        antiqueGoldMat
      );
      thresh.position.set(0, 0.0015, 0);

      // 6. LUXURY FIVE-STAR HERITAGE HANGING NAMEPLATE SYSTEM
      // Suspended centered above each room's entrance archway, facing oncoming hallway guests
      const bracketGroup = new THREE.Group();
      const bracketX = -p.dir * 0.42; // Sits at the entrance threshold where the arch meets the hallway
      const mountY = 5.25; // Flush under the archway lintel soffit
      bracketGroup.position.set(bracketX, mountY, 0);

      const boardW = p.boardW * 1.30; // 2.20m to 2.35m wide (commanding and prominent)
      const boardH = p.boardH * 1.28; // 0.74m to 0.80m high
      const boardD = 0.055;
      const rodLength = boardW * 0.88;
      const chainSpacing = boardW * 0.55;

      // Overhead Fluted Brass Mounting Collars (flush to lintel soffit)
      [-chainSpacing / 2, chainSpacing / 2].forEach((sx) => {
        const mountFlange = new THREE.Mesh(
          new THREE.CylinderGeometry(0.065, 0.065, 0.03, 16),
          antiqueGoldMat
        );
        mountFlange.position.set(sx, 0.08, 0);
        bracketGroup.add(mountFlange);

        // Vertical drop stanchions connecting lintel soffit to hanging rod
        const stanchion = new THREE.Mesh(
          new THREE.CylinderGeometry(0.014, 0.014, 0.40, 14),
          antiqueGoldMat
        );
        stanchion.position.set(sx, -0.12, 0);
        bracketGroup.add(stanchion);

        // Scrolled Volute Filigree Support Bracket
        const volute = new THREE.Mesh(
          new THREE.TorusGeometry(0.09, 0.010, 8, 20, Math.PI * 1.05),
          antiqueGoldMat
        );
        volute.position.set(sx, -0.22, 0);
        volute.rotation.z = Math.PI / 2;
        bracketGroup.add(volute);
      });

      // Horizontal Turned Antique Brass Hanging Rod (at Y = mountY - 0.32 = 4.93m)
      const bracketArm = new THREE.Mesh(
        new THREE.CylinderGeometry(0.018, 0.018, rodLength, 16),
        antiqueGoldMat
      );
      bracketArm.rotation.z = Math.PI / 2;
      bracketArm.position.set(0, -0.32, 0);
      bracketGroup.add(bracketArm);

      // Turned Acorn Finials at both ends of the hanging rod
      [-rodLength / 2 - 0.02, rodLength / 2 + 0.02].forEach((fx) => {
        const finialCone = new THREE.Mesh(
          new THREE.ConeGeometry(0.026, 0.06, 12),
          antiqueGoldMat
        );
        finialCone.position.set(fx, -0.32, 0);
        finialCone.rotation.z = fx > 0 ? -Math.PI / 2 : Math.PI / 2;
        bracketGroup.add(finialCone);
      });

      // Miniature Gallery Picture-Lamp Fixture on top of the bracket rod
      const lampHood = new THREE.Mesh(
        new THREE.CylinderGeometry(0.024, 0.024, 0.48, 16),
        antiqueGoldMat
      );
      lampHood.rotation.z = Math.PI / 2;
      lampHood.position.set(0, -0.25, 0.03);
      bracketGroup.add(lampHood);

      // Glowing warm lamp bulb strip
      const lampGlow = new THREE.Mesh(
        new THREE.CylinderGeometry(0.010, 0.010, 0.44, 12),
        new THREE.MeshBasicMaterial({ color: 0xfff3db })
      );
      lampGlow.rotation.z = Math.PI / 2;
      lampGlow.position.set(0, -0.265, 0.03);
      bracketGroup.add(lampGlow);

      // Dedicated Warm Accent Point Light washing the plaque with luxury museum illumination
      const signAccentLight = new THREE.PointLight(0xfff2dc, 3.4, 5.5, 2);
      signAccentLight.position.set(0, -0.28, 0.18);
      bracketGroup.add(signAccentLight);

      archGroup.add(bracketGroup);

      // B. Suspended Pendulum Sign Group (swings gently from bracket eyelets)
      // Pivot point is at the hanging rod level (Y = mountY - 0.32 = 4.93m)
      const signPivot = new THREE.Group();
      signPivot.position.set(bracketX, mountY - 0.32, 0);

      // Angle toward oncoming hallway guests (+Z direction)
      // Left chamber (+0.32 rad): turns face toward hallway center (+X)
      // Right chamber (-0.32 rad): turns face toward hallway center (-X)
      const initialRotY = p.dir === -1 ? 0.32 : -0.32;
      signPivot.rotation.y = initialRotY;

      const chainDrop = 0.45; // Clear 0.45m of open air between bracket and plaque!

      // Interlocking 3D Oval Brass Chain Links in open air
      [-chainSpacing / 2, chainSpacing / 2].forEach((cx) => {
        // Top bracket suspension ring
        const topRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.022, 0.005, 8, 16),
          antiqueGoldMat
        );
        topRing.position.set(cx, 0, 0);
        signPivot.add(topRing);

        // 6 interlocking chain links hanging in open air
        const linkCount = 6;
        for (let l = 1; l <= linkCount; l++) {
          const linkY = -(chainDrop * l) / (linkCount + 1);
          const link = new THREE.Mesh(
            new THREE.TorusGeometry(0.018, 0.004, 8, 14),
            antiqueGoldMat
          );
          link.position.set(cx, linkY, 0);
          link.rotation.y = l % 2 === 0 ? Math.PI / 2 : 0;
          signPivot.add(link);
        }

        // Frame eyelet ring
        const frameRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.022, 0.005, 8, 16),
          antiqueGoldMat
        );
        frameRing.position.set(cx, -chainDrop, 0);
        signPivot.add(frameRing);
      });

      // The plaque board center
      const plaqueCenterY = -chainDrop - boardH / 2 - 0.02;

      // 1. Top Decorative Arched Pediment Crest
      const topCrest = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, boardD + 0.015, 24, 1, false, 0, Math.PI),
        antiqueGoldMat
      );
      topCrest.rotation.x = Math.PI / 2;
      topCrest.position.set(0, plaqueCenterY + boardH / 2, 0);
      signPivot.add(topCrest);

      // Finial atop crest
      const crestFinialSphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.035, 16, 12),
        antiqueGoldMat
      );
      crestFinialSphere.position.set(0, plaqueCenterY + boardH / 2 + 0.26, 0);
      signPivot.add(crestFinialSphere);

      const crestFinialCone = new THREE.Mesh(
        new THREE.ConeGeometry(0.025, 0.06, 12),
        antiqueGoldMat
      );
      crestFinialCone.position.set(0, plaqueCenterY + boardH / 2 + 0.31, 0);
      signPivot.add(crestFinialCone);

      // 2. Bottom Decorative Pendant Drop Finial
      const bottomFinial = new THREE.Mesh(
        new THREE.ConeGeometry(0.038, 0.09, 12),
        antiqueGoldMat
      );
      bottomFinial.rotation.x = Math.PI;
      bottomFinial.position.set(0, plaqueCenterY - boardH / 2 - 0.045, 0);
      signPivot.add(bottomFinial);

      const bottomSphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.022, 12, 12),
        antiqueGoldMat
      );
      bottomSphere.position.set(0, plaqueCenterY - boardH / 2 - 0.09, 0);
      signPivot.add(bottomSphere);

      // 3. Dimensional Molded Outer Frame (Antique Gold)
      const frameMesh = new THREE.Mesh(
        new THREE.BoxGeometry(boardW + 0.06, boardH + 0.06, boardD + 0.015),
        antiqueGoldMat
      );
      frameMesh.position.set(0, plaqueCenterY, 0);
      signPivot.add(frameMesh);

      // 4. Raised 3D Corner Rosette Bosses
      [
        [-boardW / 2 + 0.04, -boardH / 2 + 0.04],
        [boardW / 2 - 0.04, -boardH / 2 + 0.04],
        [-boardW / 2 + 0.04, boardH / 2 - 0.04],
        [boardW / 2 - 0.04, boardH / 2 - 0.04],
      ].forEach(([cBossX, cBossY]) => {
        const boss = new THREE.Mesh(
          new THREE.CylinderGeometry(0.022, 0.022, boardD + 0.025, 12),
          antiqueGoldMat
        );
        boss.rotation.x = Math.PI / 2;
        boss.position.set(cBossX, plaqueCenterY + cBossY, 0);
        signPivot.add(boss);
      });

      // 5. Recessed Inner Display Panel with Directional Arrow pointing INTO room from both sides!
      // Left chamber (p.dir === -1): front face arrow points LEFT into room, back face arrow points RIGHT into room
      // Right chamber (p.dir === 1): front face arrow points RIGHT into room, back face arrow points LEFT into room
      const arrowDirFront = p.dir === -1 ? "left" : "right";
      const arrowDirBack = p.dir === -1 ? "right" : "left";
      const frontTex = createChamberSignTexture(p.roman, p.name, p.subtitle, p.theme, arrowDirFront);
      const backTex = createChamberSignTexture(p.roman, p.name, p.subtitle, p.theme, arrowDirBack);
      frontTex.anisotropy = 16;
      backTex.anisotropy = 16;
      frontTex.generateMipmaps = true;
      backTex.generateMipmaps = true;

      const boardSideMat = new THREE.MeshStandardMaterial({
        color: 0xd4af37, // Polished Gilded Gold Outer Frame Edge
        roughness: 0.22,
        metalness: 0.88,
      });
      const frontMat = new THREE.MeshStandardMaterial({
        map: frontTex,
        emissive: 0xd4af37,
        emissiveMap: frontTex,
        emissiveIntensity: 0.18,
        roughness: 0.25,
        metalness: 0.72,
      });
      const backMat = new THREE.MeshStandardMaterial({
        map: backTex,
        emissive: 0xd4af37,
        emissiveMap: backTex,
        emissiveIntensity: 0.18,
        roughness: 0.25,
        metalness: 0.72,
      });

      // BoxGeometry material indices: [0: +X, 1: -X, 2: +Y, 3: -Y, 4: +Z (Front), 5: -Z (Back)]
      const boxMaterials = [
        boardSideMat,
        boardSideMat,
        boardSideMat,
        boardSideMat,
        frontMat,
        backMat,
      ];

      const plaqueMesh = new THREE.Mesh(
        new THREE.BoxGeometry(boardW, boardH, boardD + 0.018),
        boxMaterials
      );
      plaqueMesh.position.set(0, plaqueCenterY, 0);
      signPivot.add(plaqueMesh);

      archGroup.add(signPivot);

      // Register sign for subtle swinging motion & proximity entrance glow in renderLoop
      const archGlowMat = new THREE.MeshBasicMaterial({
        color: 0xffd584,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const glowStripH = doorOpenHeight - 0.48;
      const glowStripY = 0.48 + glowStripH / 2;
      const corridorFaceX = -p.dir * (frameDepth / 2 + 0.018);

      [-1, 1].forEach((side) => {
        const innerStrip = new THREE.Mesh(
          new THREE.BoxGeometry(0.10, glowStripH, 0.08),
          archGlowMat
        );
        innerStrip.position.set(-p.dir * (frameDepth / 2 + 0.01), glowStripY, side * (doorOpenWidth / 2 - 0.01));

        const columnHaloStrip = new THREE.Mesh(
          new THREE.BoxGeometry(0.025, glowStripH, 0.36),
          archGlowMat
        );
        columnHaloStrip.position.set(corridorFaceX, glowStripY, side * 3.45);

        archGroup.add(innerStrip, columnHaloStrip);
      });

      const lintelGlowStrip = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.14, doorOpenWidth + frameWidth * 2),
        archGlowMat
      );
      lintelGlowStrip.position.set(-p.dir * (frameDepth / 2 + 0.025), doorOpenHeight - 0.02, 0);
      archGroup.add(lintelGlowStrip);

      const floorGlowMat = new THREE.MeshBasicMaterial({
        map: doorwayFloorGlowTex,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const floorGlowMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(4.4, 7.2),
        floorGlowMat
      );
      floorGlowMesh.rotation.x = -Math.PI / 2;
      floorGlowMesh.position.set(-p.dir * 0.9, 0.016, 0);
      archGroup.add(floorGlowMesh);

      hangingSignsList.push({
        pivotGroup: signPivot,
        z: p.z,
        dir: p.dir,
        initialRotY,
        swayPhase: pIdx * 1.05,
        swaySpeed: 0.72 + (pIdx % 3) * 0.08,
        swayAmp: 0.042, // ~2.4 degrees natural gentle swing
        impulse: 0,
        frontMat,
        backMat,
        soffitMat: soffitDownlight.material as THREE.MeshStandardMaterial,
        archGlowMat,
        floorGlowMat,
        glowCurrent: 0,
      });

      archGroup.add(frieze, cornice, architraveGoldFillet, plaque, soffitDownlight, thresh);
      hallwayGroup.add(archGroup);
    });

    // =========================================================================
    // --- 7. COMPLETE ENCLOSED CHAMBER ARCHITECTURE & 3D FURNITURE SYSTEMS ---
    // =========================================================================

    // Variables for room-specific ambient animations (culled per active chamber)
    let grandDustPoints: THREE.Points | null = null;
    const grandDustCount = 50;

    let versaceDustPoints: THREE.Points | null = null;
    const versaceDustCount = 40;

    let activeChamberSpot: THREE.SpotLight | null = null;
    let activeChandelierLight: THREE.PointLight | null = null;
    let sanctumDiyaLight: THREE.PointLight | null = null;
    let sanctumFlameMesh: THREE.Mesh | null = null;
    let incenseParticles: THREE.Points | null = null;
    const incenseCount = 35;
    const incenseOrigin = new THREE.Vector3(-6.53, 1.15, 0.42);

    // Architectural Shell Builder: ensures zero void gaps, continuous walls, floors, baseboards, and cornices
    const buildRoomShell = (
      xDoor: number,
      zCenter: number,
      sideDir: number,
      wallColor: number,
      floorMat: THREE.Material
    ) => {
      const roomGroup = new THREE.Group();
      const roomW = 16.0;
      const roomD = 16.0;
      const roomH = 7.2;
      const roomXCenter = xDoor + sideDir * (roomW / 2);
      roomGroup.position.set(roomXCenter, 0, zCenter);

      // 1. FLOOR (Seamless edge-to-edge floor plane meeting hallway doorway threshold)
      const floorMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(roomW, roomD),
        floorMat
      );
      floorMesh.rotation.x = -Math.PI / 2;
      floorMesh.position.set(0, 0, 0);
      roomGroup.add(floorMesh);

      // 2. CEILING (Light warm ivory stone with recessed indirect golden cove light channel)
      const ceilMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(roomW, roomD),
        new THREE.MeshStandardMaterial({
          color: 0xf6efe6,
          roughness: 0.70,
        })
      );
      ceilMesh.rotation.x = Math.PI / 2;
      ceilMesh.position.set(0, roomH, 0);
      roomGroup.add(ceilMesh);

      // 2b. Recessed Perimeter Architectural Golden Cove Light Reveal Channels
      const coveMat = new THREE.MeshStandardMaterial({
        color: 0xffeed0,
        emissive: 0xffd48e,
        emissiveIntensity: 0.85,
        roughness: 0.35,
      });
      const coveN = new THREE.Mesh(new THREE.BoxGeometry(roomW - 1.2, 0.04, 0.12), coveMat);
      coveN.position.set(0, roomH - 0.03, -roomD / 2 + 0.6);
      const coveS = new THREE.Mesh(new THREE.BoxGeometry(roomW - 1.2, 0.04, 0.12), coveMat);
      coveS.position.set(0, roomH - 0.03, roomD / 2 - 0.6);
      const coveW = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.04, roomD - 1.2), coveMat);
      coveW.position.set(-roomW / 2 + 0.6, roomH - 0.03, 0);
      const coveE = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.04, roomD - 1.2), coveMat);
      coveE.position.set(roomW / 2 - 0.6, roomH - 0.03, 0);
      roomGroup.add(coveN, coveS, coveW, coveE);

      // 3. ARCHITECTURAL WALL MATERIAL
      const wallMat = new THREE.MeshStandardMaterial({
        color: wallColor,
        roughness: 0.58,
        metalness: 0.04,
      });

      // 4. ENTRANCE WALL WITH DOORWAY CUTOUT (meeting hallway archway flush)
      const entryWallX = -sideDir * (roomW / 2);
      const doorW = 6.4;
      const doorH = 5.4;
      const flankW = (roomD - doorW) / 2;

      const entryFlank1 = new THREE.Mesh(
        new THREE.PlaneGeometry(flankW, roomH),
        wallMat
      );
      entryFlank1.position.set(entryWallX, roomH / 2, -doorW / 2 - flankW / 2);
      entryFlank1.rotation.y = sideDir > 0 ? Math.PI / 2 : -Math.PI / 2;

      const entryFlank2 = new THREE.Mesh(
        new THREE.PlaneGeometry(flankW, roomH),
        wallMat
      );
      entryFlank2.position.set(entryWallX, roomH / 2, doorW / 2 + flankW / 2);
      entryFlank2.rotation.y = sideDir > 0 ? Math.PI / 2 : -Math.PI / 2;

      const entryTop = new THREE.Mesh(
        new THREE.PlaneGeometry(doorW, roomH - doorH),
        wallMat
      );
      entryTop.position.set(entryWallX, doorH + (roomH - doorH) / 2, 0);
      entryTop.rotation.y = sideDir > 0 ? Math.PI / 2 : -Math.PI / 2;

      roomGroup.add(entryFlank1, entryFlank2, entryTop);

      // 5. PERIMETER BASEBOARDS & CROWN CORNICES (Eliminates raw polygon seams)
      // Side 1 baseboard & crown (Z = -roomD/2)
      const base1 = new THREE.Mesh(new THREE.BoxGeometry(roomW, 0.26, 0.08), stoneTrimMat);
      base1.position.set(0, 0.13, -roomD / 2 + 0.04);
      const crown1 = new THREE.Mesh(new THREE.BoxGeometry(roomW, 0.22, 0.12), stoneTrimMat);
      crown1.position.set(0, roomH - 0.11, -roomD / 2 + 0.06);
      roomGroup.add(base1, crown1);

      // Side 2 baseboard & crown (Z = +roomD/2)
      const base2 = new THREE.Mesh(new THREE.BoxGeometry(roomW, 0.26, 0.08), stoneTrimMat);
      base2.position.set(0, 0.13, roomD / 2 - 0.04);
      const crown2 = new THREE.Mesh(new THREE.BoxGeometry(roomW, 0.22, 0.12), stoneTrimMat);
      crown2.position.set(0, roomH - 0.11, roomD / 2 - 0.06);
      roomGroup.add(base2, crown2);

      // Back baseboard & crown (X = sideDir * (roomW/2))
      const backX = sideDir * (roomW / 2);
      const baseBack = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.26, roomD), stoneTrimMat);
      baseBack.position.set(backX - sideDir * 0.04, 0.13, 0);
      const crownBack = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.22, roomD), stoneTrimMat);
      crownBack.position.set(backX - sideDir * 0.06, roomH - 0.11, 0);
      roomGroup.add(baseBack, crownBack);

      return { roomGroup, roomW, roomD, roomH, wallMat, roomXCenter };
    };

    // Helper to create museum-grade exhibition framed artworks with bevel mat, antique gold profile, picture light, and brass plaque
    const createFramedArtMesh = (
      artTex: THREE.Texture,
      artW: number,
      artH: number,
      frameThick = 0.08,
      hasPictureLight = true,
      matBorder = 0.12
    ) => {
      const artGroup = new THREE.Group();

      const totalW = artW + matBorder * 2 + frameThick * 2;
      const totalH = artH + matBorder * 2 + frameThick * 2;

      // 1. Backing Board (prevents see-through or light leaks)
      const backingMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(totalW, totalH),
        new THREE.MeshStandardMaterial({
          color: 0x1f1b18,
          roughness: 0.95,
          fog: false,
        })
      );
      backingMesh.position.z = 0;

      // 2. Archival Beveled Linen Mat
      const matMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(artW + matBorder * 2, artH + matBorder * 2),
        new THREE.MeshStandardMaterial({
          color: 0xf5f1e8,
          roughness: 0.92,
          fog: false,
        })
      );
      matMesh.position.z = 0.008;

      // 3. Photographic Fine Art Canvas (Direct 4K museum master texture)
      const canvasMat = new THREE.MeshStandardMaterial({
        map: artTex,
        emissiveMap: artTex,
        emissive: 0xffffff,
        emissiveIntensity: 0.35, // Museum picture-light radiance for crystal clarity
        roughness: 0.32,
        metalness: 0.04,
        transparent: true,
        opacity: 1.0,
        fog: false,
        side: THREE.DoubleSide,
      });
      const canvasMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(artW, artH),
        canvasMat
      );
      canvasMesh.position.z = 0.016;

      artGroup.add(backingMesh, matMesh, canvasMesh);

      // 4. Perimeter Raised Gold Moulding Border (Hollow frame rim so canvas is never occluded)
      const mouldThick = 0.045; // depth outward
      const mouldW = frameThick;

      // Top Bar
      const mouldTop = new THREE.Mesh(
        new THREE.BoxGeometry(totalW, mouldW, mouldThick),
        antiqueGoldMat
      );
      mouldTop.position.set(0, (totalH - mouldW) / 2, mouldThick / 2);

      // Bottom Bar
      const mouldBottom = new THREE.Mesh(
        new THREE.BoxGeometry(totalW, mouldW, mouldThick),
        antiqueGoldMat
      );
      mouldBottom.position.set(0, -(totalH - mouldW) / 2, mouldThick / 2);

      // Left Bar
      const mouldLeft = new THREE.Mesh(
        new THREE.BoxGeometry(mouldW, totalH - mouldW * 2, mouldThick),
        antiqueGoldMat
      );
      mouldLeft.position.set(-(totalW - mouldW) / 2, 0, mouldThick / 2);

      // Right Bar
      const mouldRight = new THREE.Mesh(
        new THREE.BoxGeometry(mouldW, totalH - mouldW * 2, mouldThick),
        antiqueGoldMat
      );
      mouldRight.position.set((totalW - mouldW) / 2, 0, mouldThick / 2);

      artGroup.add(mouldTop, mouldBottom, mouldLeft, mouldRight);

      // 5. Architectural Picture Downlight Hoods (Triple for wide frames > 5.5m, Single for standard)
      if (hasPictureLight) {
        const lightOffsets = artW > 5.5 ? [-artW * 0.32, 0, artW * 0.32] : [0];
        const hoodW = artW > 5.5 ? Math.min(2.0, artW * 0.22) : Math.min(2.0, artW * 0.65);

        lightOffsets.forEach((ox) => {
          const lightHood = new THREE.Mesh(
            new THREE.BoxGeometry(hoodW, 0.04, 0.16),
            antiqueGoldMat
          );
          lightHood.position.set(ox, totalH / 2 + 0.14, 0.12);

          const lightStrip = new THREE.Mesh(
            new THREE.BoxGeometry(hoodW - 0.06, 0.014, 0.05),
            new THREE.MeshStandardMaterial({
              color: 0xffeed8,
              emissive: 0xffdca0,
              emissiveIntensity: 1.5,
              roughness: 0.2,
              fog: false,
            })
          );
          lightStrip.position.set(ox, totalH / 2 + 0.12, 0.12);

          const arm1 = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.16), antiqueGoldMat);
          arm1.rotation.x = Math.PI / 2;
          arm1.position.set(ox - hoodW * 0.3, totalH / 2 + 0.14, 0.06);

          const arm2 = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.16), antiqueGoldMat);
          arm2.rotation.x = Math.PI / 2;
          arm2.position.set(ox + hoodW * 0.3, totalH / 2 + 0.14, 0.06);

          artGroup.add(lightHood, lightStrip, arm1, arm2);
        });
      }

      // 6. Museum Brass Title Plaque
      const plaqueMesh = new THREE.Mesh(
        new THREE.BoxGeometry(Math.min(1.2, artW * 0.25), 0.14, 0.015),
        new THREE.MeshStandardMaterial({
          color: 0xc8aa6e,
          roughness: 0.30,
          metalness: 0.70,
          fog: false,
        })
      );
      plaqueMesh.position.set(0, -totalH / 2 - 0.14, 0.01);
      artGroup.add(plaqueMesh);

      return {
        group: artGroup,
        canvasMesh,
        canvasMat,
        plaqueMesh,
      };
    };

    // Helper: Register chamber side wall or feature artwork for click-to-inspect rotation
    const registerInspectableChamberArt = (
      art: { canvasMesh: THREE.Mesh; group: THREE.Group },
      chamberProgress: number,
      title: string,
      side: string,
      camPos: THREE.Vector3,
      camLook: THREE.Vector3
    ) => {
      const uData = {
        isInspectableMural: true,
        isChamberMural: true,
        chamberProgress,
        title,
        side,
        targetCamPos: camPos,
        targetCamLook: camLook,
      };
      art.canvasMesh.userData = uData;
      inspectableMuralMeshes.push(art.canvasMesh);

      // Also register framing meshes so clicking anywhere on frame or mat triggers inspect
      art.group.traverse((child) => {
        if (child instanceof THREE.Mesh && child !== art.canvasMesh) {
          child.userData = uData;
          inspectableMuralMeshes.push(child);
        }
      });
    };

    // --- HIGH-PERFORMANCE UNIFIED DYNAMIC CHAMBER LIGHTING POOL ---
    // Attached directly to hallwayGroup. Constant light count prevents mid-scroll WebGLProgram recompilations.
    // Instead of 20 simultaneous dynamic lights, this pooled system evaluates only 3 chamber lights,
    // reducing GPU fragment shading load by over 70% across the entire mansion.
    const chamberLightsGroup = new THREE.Group();
    chamberLightsGroup.name = "permanentChamberLights";
    hallwayGroup.add(chamberLightsGroup);

    // 1. Dynamic Chamber Hero SpotLight (smoothly steers to active chamber)
    activeChamberSpot = new THREE.SpotLight(0xffecd0, 1.8, 24, Math.PI / 3, 0.45);
    activeChamberSpot.position.set(-11.5, 6.8, -24.8);
    activeChamberSpot.target.position.set(-5.8, 0.35, -20);
    chamberLightsGroup.add(activeChamberSpot, activeChamberSpot.target);

    // 2. Dynamic Chandelier PointLight (smoothly steers to active chandelier)
    activeChandelierLight = new THREE.PointLight(0xfff0d6, 0.85, 11.0, 2.0);
    activeChandelierLight.position.set(-17.0, 5.2, -20.0);
    chamberLightsGroup.add(activeChandelierLight);

    // 3. Dedicated Sanctum Diya Flame PointLight
    sanctumDiyaLight = new THREE.PointLight(0xff9a28, 0.0, 4.0, 2.0);
    sanctumDiyaLight.position.set(-17.0 - 5.5, 1.05, -70.0);
    chamberLightsGroup.add(sanctumDiyaLight);

    // --- STATEMENT CHANDELIER & CURATED ARTIFACT MATERIALS ---
    const crystalSparkleMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.08,
      metalness: 0.15,
      emissive: 0xfff6ea,
      emissiveIntensity: 0.35,
      fog: false,
    });

    const chandelierGlowMat = new THREE.MeshBasicMaterial({
      color: 0xfff8e7,
    });

    const templeFlameMat = new THREE.MeshBasicMaterial({
      color: 0xff9a24,
    });

    const porcelainCobaltMat = new THREE.MeshStandardMaterial({
      color: 0x14223d,
      roughness: 0.12,
      metalness: 0.15,
      fog: false,
    });

    const cognacBlotterMat = new THREE.MeshStandardMaterial({
      color: 0x8a451e,
      roughness: 0.38,
      metalness: 0.05,
      fog: false,
    });

    const safeMerge = (geos: THREE.BufferGeometry[], mat: THREE.Material): THREE.Mesh | null => {
      if (!geos || geos.length === 0) return null;
      try {
        const hasIndex = geos.some((g) => g.index !== null);
        const hasNonIndex = geos.some((g) => g.index === null);
        let normalizedGeos = geos;
        let needsDispose = false;
        if (hasIndex && hasNonIndex) {
          normalizedGeos = geos.map((g) => (g.index ? g.toNonIndexed() : g));
          needsDispose = true;
        }
        const merged = BufferGeometryUtils.mergeGeometries(normalizedGeos, false);
        geos.forEach((g) => g.dispose());
        if (needsDispose) {
          normalizedGeos.forEach((g) => g.dispose());
        }
        if (!merged) return null;
        return new THREE.Mesh(merged, mat);
      } catch (err) {
        console.warn("safeMerge failed:", err);
        return null;
      }
    };

    // 1. Grand Tiered Crystal & Brass Chandelier (Chamber I: Grand Living)
    const buildTieredCrystalChandelier = (
      roomGroup: THREE.Group,
      localX: number,
      localY: number,
      localZ: number,
      worldX: number,
      worldY: number,
      worldZ: number
    ) => {
      const group = new THREE.Group();
      group.position.set(localX, localY, localZ);

      const brassGeos: THREE.BufferGeometry[] = [];
      const crystalGeos: THREE.BufferGeometry[] = [];
      const glowGeos: THREE.BufferGeometry[] = [];

      const ceilingH = 7.2 - localY;
      const medallionGeo = new THREE.CylinderGeometry(0.48, 0.52, 0.06, 24);
      medallionGeo.translate(0, ceilingH - 0.03, 0);
      brassGeos.push(medallionGeo);

      const rodGeo = new THREE.CylinderGeometry(0.02, 0.02, Math.max(0.2, ceilingH - 0.5), 12);
      rodGeo.translate(0, (ceilingH + 0.5) / 2, 0);
      brassGeos.push(rodGeo);

      const urnGeo = new THREE.CylinderGeometry(0.12, 0.08, 0.6, 16);
      urnGeo.translate(0, 0.5, 0);
      brassGeos.push(urnGeo);

      const tiers = [
        { radius: 0.75, y: 0.60, count: 18, prismH: 0.40, prismR: 0.032 },
        { radius: 1.25, y: 0.20, count: 26, prismH: 0.50, prismR: 0.035 },
        { radius: 1.75, y: -0.25, count: 34, prismH: 0.62, prismR: 0.038 },
      ];

      tiers.forEach((tier) => {
        const ringGeo = new THREE.TorusGeometry(tier.radius, 0.025, 12, 32);
        ringGeo.rotateX(Math.PI / 2);
        ringGeo.translate(0, tier.y, 0);
        brassGeos.push(ringGeo);

        for (let s = 0; s < 4; s++) {
          const angle = (s * Math.PI) / 2;
          const spokeGeo = new THREE.CylinderGeometry(0.012, 0.012, tier.radius, 8);
          spokeGeo.rotateZ(Math.PI / 2);
          spokeGeo.rotateY(angle);
          spokeGeo.translate((Math.cos(angle) * tier.radius) / 2, tier.y, (Math.sin(angle) * tier.radius) / 2);
          brassGeos.push(spokeGeo);
        }

        for (let i = 0; i < tier.count; i++) {
          const a = (i / tier.count) * Math.PI * 2;
          const px = Math.cos(a) * tier.radius;
          const pz = Math.sin(a) * tier.radius;

          const loopGeo = new THREE.SphereGeometry(0.016, 8, 8);
          loopGeo.translate(px, tier.y - 0.02, pz);
          brassGeos.push(loopGeo);

          const prismGeo = new THREE.CylinderGeometry(tier.prismR, tier.prismR * 0.7, tier.prismH, 8);
          prismGeo.translate(px, tier.y - 0.02 - tier.prismH / 2, pz);
          crystalGeos.push(prismGeo);

          const tipGeo = new THREE.ConeGeometry(tier.prismR * 0.7, tier.prismR * 1.5, 8);
          tipGeo.rotateX(Math.PI);
          tipGeo.translate(px, tier.y - 0.02 - tier.prismH - (tier.prismR * 1.5) / 2, pz);
          crystalGeos.push(tipGeo);
        }
      });

      const candleCount = 14;
      for (let c = 0; c < candleCount; c++) {
        const a = (c / candleCount) * Math.PI * 2;
        const cx = Math.cos(a) * 1.25;
        const cz = Math.sin(a) * 1.25;

        const saucerGeo = new THREE.CylinderGeometry(0.055, 0.03, 0.02, 12);
        saucerGeo.translate(cx, 0.22, cz);
        brassGeos.push(saucerGeo);

        const sleeveGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.12, 12);
        sleeveGeo.translate(cx, 0.29, cz);
        brassGeos.push(sleeveGeo);

        const bulbGeo = new THREE.ConeGeometry(0.018, 0.05, 10);
        bulbGeo.translate(cx, 0.37, cz);
        glowGeos.push(bulbGeo);
      }

      const brassMesh = safeMerge(brassGeos, antiqueGoldMat);
      if (brassMesh) group.add(brassMesh);

      const crystalMesh = safeMerge(crystalGeos, crystalSparkleMat);
      if (crystalMesh) group.add(crystalMesh);

      const glowMesh = safeMerge(glowGeos, chandelierGlowMat);
      if (glowMesh) group.add(glowMesh);

      roomGroup.add(group);

      return group;
    };

    // 2. Crystal Drop Cluster Chandelier (Chamber II: Versace Suite)
    const buildClusterDropChandelier = (
      roomGroup: THREE.Group,
      localX: number,
      localY: number,
      localZ: number,
      worldX: number,
      worldY: number,
      worldZ: number
    ) => {
      const group = new THREE.Group();
      group.position.set(localX, localY, localZ);

      const brassGeos: THREE.BufferGeometry[] = [];
      const crystalGeos: THREE.BufferGeometry[] = [];
      const glowGeos: THREE.BufferGeometry[] = [];

      const ceilingH = 7.2 - localY;
      const canopyGeo = new THREE.CylinderGeometry(1.25, 1.25, 0.04, 32);
      canopyGeo.translate(0, ceilingH - 0.02, 0);
      brassGeos.push(canopyGeo);

      const dropConfigs = [
        { ringR: 0.30, count: 6, baseDrop: 1.8, var: 0.25 },
        { ringR: 0.68, count: 8, baseDrop: 2.2, var: 0.35 },
        { ringR: 1.05, count: 10, baseDrop: 2.6, var: 0.40 },
      ];

      let dropIdx = 0;
      dropConfigs.forEach((cfg) => {
        for (let i = 0; i < cfg.count; i++) {
          const a = (i / cfg.count) * Math.PI * 2 + (dropIdx % 2 ? 0.2 : 0);
          const px = Math.cos(a) * cfg.ringR;
          const pz = Math.sin(a) * cfg.ringR;
          const dropLen = cfg.baseDrop + Math.sin(dropIdx * 1.7) * cfg.var;
          const dropBottomY = ceilingH - dropLen;

          const cableGeo = new THREE.CylinderGeometry(0.004, 0.004, dropLen - 0.35, 6);
          cableGeo.translate(px, ceilingH - (dropLen - 0.35) / 2, pz);
          brassGeos.push(cableGeo);

          const fittingGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.08, 12);
          fittingGeo.translate(px, dropBottomY + 0.35, pz);
          brassGeos.push(fittingGeo);

          const crystalGeo = new THREE.CylinderGeometry(0.034, 0.028, 0.32, 8);
          crystalGeo.translate(px, dropBottomY + 0.18, pz);
          crystalGeos.push(crystalGeo);

          const finialGeo = new THREE.ConeGeometry(0.028, 0.08, 8);
          finialGeo.rotateX(Math.PI);
          finialGeo.translate(px, dropBottomY - 0.04, pz);
          crystalGeos.push(finialGeo);

          const glowGeo = new THREE.SphereGeometry(0.020, 8, 8);
          glowGeo.translate(px, dropBottomY + 0.15, pz);
          glowGeos.push(glowGeo);

          dropIdx++;
        }
      });

      const brassMesh = safeMerge(brassGeos, antiqueGoldMat);
      if (brassMesh) group.add(brassMesh);

      const crystalMesh = safeMerge(crystalGeos, crystalSparkleMat);
      if (crystalMesh) group.add(crystalMesh);

      const glowMesh = safeMerge(glowGeos, chandelierGlowMat);
      if (glowMesh) group.add(glowMesh);

      roomGroup.add(group);

      return group;
    };

    // 3. Ornate Brass Temple Hanging Lamp / Akhand Diya (Chamber III: Sacred Sanctum)
    const buildTempleHangingLamp = (
      roomGroup: THREE.Group,
      localX: number,
      localY: number,
      localZ: number,
      worldX: number,
      worldY: number,
      worldZ: number
    ) => {
      const group = new THREE.Group();
      group.position.set(localX, localY, localZ);

      const brassGeos: THREE.BufferGeometry[] = [];
      const flameGeos: THREE.BufferGeometry[] = [];

      const ceilingH = 7.2 - localY;

      const rosetteGeo = new THREE.CylinderGeometry(0.52, 0.58, 0.06, 24);
      rosetteGeo.translate(0, ceilingH - 0.03, 0);
      brassGeos.push(rosetteGeo);

      const rosetteTrim = new THREE.TorusGeometry(0.54, 0.03, 12, 24);
      rosetteTrim.rotateX(Math.PI / 2);
      rosetteTrim.translate(0, ceilingH - 0.05, 0);
      brassGeos.push(rosetteTrim);

      const chainLen = Math.max(0.5, ceilingH - 1.2);
      const chainR = 0.38;
      for (let c = 0; c < 4; c++) {
        const a = (c * Math.PI) / 2 + Math.PI / 4;
        const cx = Math.cos(a) * chainR;
        const cz = Math.sin(a) * chainR;

        const chainGeo = new THREE.CylinderGeometry(0.014, 0.014, chainLen, 8);
        chainGeo.translate(cx, ceilingH - chainLen / 2, cz);
        brassGeos.push(chainGeo);

        for (let l = 0; l < 4; l++) {
          const linkGeo = new THREE.TorusGeometry(0.032, 0.008, 8, 16);
          linkGeo.translate(cx, ceilingH - (chainLen * (l + 1)) / 5, cz);
          brassGeos.push(linkGeo);
        }
      }

      const domeGeo = new THREE.CylinderGeometry(0.18, 0.46, 0.42, 24);
      domeGeo.translate(0, 1.0, 0);
      brassGeos.push(domeGeo);

      const domeTrim = new THREE.TorusGeometry(0.48, 0.025, 12, 24);
      domeTrim.rotateX(Math.PI / 2);
      domeTrim.translate(0, 0.79, 0);
      brassGeos.push(domeTrim);

      const bowlGeo = new THREE.CylinderGeometry(0.68, 0.28, 0.26, 24);
      bowlGeo.translate(0, 0.65, 0);
      brassGeos.push(bowlGeo);

      const rimGeo = new THREE.TorusGeometry(0.70, 0.03, 12, 32);
      rimGeo.rotateX(Math.PI / 2);
      rimGeo.translate(0, 0.78, 0);
      brassGeos.push(rimGeo);

      const wickCount = 8;
      for (let w = 0; w < wickCount; w++) {
        const a = (w / wickCount) * Math.PI * 2;
        const wx = Math.cos(a) * 0.72;
        const wz = Math.sin(a) * 0.72;

        const spoutGeo = new THREE.BoxGeometry(0.06, 0.03, 0.08);
        spoutGeo.rotateY(-a);
        spoutGeo.translate(wx, 0.78, wz);
        brassGeos.push(spoutGeo);

        const flameGeo = new THREE.ConeGeometry(0.035, 0.12, 12);
        flameGeo.translate(wx * 1.04, 0.86, wz * 1.04);
        flameGeos.push(flameGeo);
      }

      const finialGeo = new THREE.CylinderGeometry(0.24, 0.08, 0.35, 16);
      finialGeo.translate(0, 0.35, 0);
      brassGeos.push(finialGeo);

      const dropFinialGeo = new THREE.SphereGeometry(0.07, 12, 12);
      dropFinialGeo.translate(0, 0.14, 0);
      brassGeos.push(dropFinialGeo);

      for (let b = 0; b < 8; b++) {
        const a = (b / 8) * Math.PI * 2 + Math.PI / 8;
        const bx = Math.cos(a) * 0.68;
        const bz = Math.sin(a) * 0.68;

        const miniChain = new THREE.CylinderGeometry(0.005, 0.005, 0.14, 6);
        miniChain.translate(bx, 0.58, bz);
        brassGeos.push(miniChain);

        const bellGeo = new THREE.CylinderGeometry(0.02, 0.045, 0.07, 12);
        bellGeo.translate(bx, 0.48, bz);
        brassGeos.push(bellGeo);
      }

      const brassMesh = safeMerge(brassGeos, antiqueGoldMat);
      if (brassMesh) group.add(brassMesh);

      const flameMesh = safeMerge(flameGeos, templeFlameMat);
      if (flameMesh) group.add(flameMesh);

      roomGroup.add(group);

      return group;
    };

    // 4. Sleek Linear Executive Chandelier (Chamber IV: Executive Boardroom)
    const buildLinearExecutiveChandelier = (
      roomGroup: THREE.Group,
      localX: number,
      localY: number,
      localZ: number,
      worldX: number,
      worldY: number,
      worldZ: number
    ) => {
      const group = new THREE.Group();
      group.position.set(localX, localY, localZ);

      const brassGeos: THREE.BufferGeometry[] = [];
      const glassGeos: THREE.BufferGeometry[] = [];
      const glowGeos: THREE.BufferGeometry[] = [];

      const ceilingH = 7.2 - localY;

      const can1 = new THREE.CylinderGeometry(0.12, 0.12, 0.03, 16);
      can1.translate(0, ceilingH - 0.015, -1.1);
      const can2 = new THREE.CylinderGeometry(0.12, 0.12, 0.03, 16);
      can2.translate(0, ceilingH - 0.015, 1.1);
      brassGeos.push(can1, can2);

      const cable1 = new THREE.CylinderGeometry(0.005, 0.005, ceilingH - 0.08, 8);
      cable1.translate(0, (ceilingH - 0.08) / 2, -1.1);
      const cable2 = new THREE.CylinderGeometry(0.005, 0.005, ceilingH - 0.08, 8);
      cable2.translate(0, (ceilingH - 0.08) / 2, 1.1);
      brassGeos.push(cable1, cable2);

      const barGeo = new THREE.BoxGeometry(0.14, 0.12, 3.2);
      barGeo.translate(0, 0.06, 0);
      brassGeos.push(barGeo);

      const cap1 = new THREE.BoxGeometry(0.16, 0.14, 0.04);
      cap1.translate(0, 0.06, -1.62);
      const cap2 = new THREE.BoxGeometry(0.16, 0.14, 0.04);
      cap2.translate(0, 0.06, 1.62);
      brassGeos.push(cap1, cap2);

      const ledGeo = new THREE.BoxGeometry(0.08, 0.015, 3.0);
      ledGeo.translate(0, -0.005, 0);
      glowGeos.push(ledGeo);

      const louverCount = 24;
      for (let i = 0; i < louverCount; i++) {
        const lz = -1.38 + (i / (louverCount - 1)) * 2.76;
        const louverGeo = new THREE.BoxGeometry(0.24, 0.38, 0.032);
        louverGeo.translate(0, -0.20, lz);
        glassGeos.push(louverGeo);

        const clampGeo = new THREE.BoxGeometry(0.16, 0.03, 0.04);
        clampGeo.translate(0, -0.015, lz);
        brassGeos.push(clampGeo);
      }

      const brassMesh = safeMerge(brassGeos, antiqueGoldMat);
      if (brassMesh) group.add(brassMesh);

      const glassMesh = safeMerge(glassGeos, smokedCrystalMat);
      if (glassMesh) group.add(glassMesh);

      const glowMesh = safeMerge(glowGeos, chandelierGlowMat);
      if (glowMesh) group.add(glowMesh);

      roomGroup.add(group);

      return group;
    };

    // 5. Monumental Royal Cascade Chandelier (Chamber V: Royal Salon)
    const buildRoyalCascadeChandelier = (
      roomGroup: THREE.Group,
      localX: number,
      localY: number,
      localZ: number,
      worldX: number,
      worldY: number,
      worldZ: number
    ) => {
      const group = new THREE.Group();
      group.position.set(localX, localY, localZ);

      const brassGeos: THREE.BufferGeometry[] = [];
      const crystalGeos: THREE.BufferGeometry[] = [];
      const flameGeos: THREE.BufferGeometry[] = [];

      const ceilingH = 7.2 - localY;

      const rosette = new THREE.CylinderGeometry(0.68, 0.76, 0.08, 24);
      rosette.translate(0, ceilingH - 0.04, 0);
      brassGeos.push(rosette);

      const rosetteMoulding = new THREE.TorusGeometry(0.72, 0.04, 12, 24);
      rosetteMoulding.rotateX(Math.PI / 2);
      rosetteMoulding.translate(0, ceilingH - 0.07, 0);
      brassGeos.push(rosetteMoulding);

      const stem = new THREE.CylinderGeometry(0.035, 0.035, Math.max(0.4, ceilingH - 1.2), 12);
      stem.translate(0, (ceilingH + 1.2) / 2, 0);
      brassGeos.push(stem);

      const urn1 = new THREE.CylinderGeometry(0.18, 0.28, 0.5, 16);
      urn1.translate(0, 1.2, 0);
      const urn2 = new THREE.CylinderGeometry(0.32, 0.16, 0.6, 16);
      urn2.translate(0, 0.7, 0);
      const urn3 = new THREE.CylinderGeometry(0.22, 0.38, 0.45, 16);
      urn3.translate(0, 0.25, 0);
      brassGeos.push(urn1, urn2, urn3);

      const collar1 = new THREE.TorusGeometry(0.26, 0.045, 12, 24);
      collar1.rotateX(Math.PI / 2);
      collar1.translate(0, 0.95, 0);
      const collar2 = new THREE.TorusGeometry(0.36, 0.05, 12, 24);
      collar2.rotateX(Math.PI / 2);
      collar2.translate(0, 0.45, 0);
      crystalGeos.push(collar1, collar2);

      const armTiers = [
        { radius: 0.95, y: 1.15, count: 6, armThick: 0.02 },
        { radius: 1.55, y: 0.65, count: 8, armThick: 0.024 },
        { radius: 2.15, y: 0.15, count: 12, armThick: 0.028 },
      ];

      armTiers.forEach((tier) => {
        const ringGeo = new THREE.TorusGeometry(tier.radius * 0.45, 0.03, 12, 24);
        ringGeo.rotateX(Math.PI / 2);
        ringGeo.translate(0, tier.y - 0.1, 0);
        brassGeos.push(ringGeo);

        for (let aIdx = 0; aIdx < tier.count; aIdx++) {
          const angle = (aIdx / tier.count) * Math.PI * 2;
          const ax = Math.cos(angle) * tier.radius;
          const az = Math.sin(angle) * tier.radius;

          const armMidR = tier.radius * 0.6;
          const armMidY = tier.y - 0.22;
          const mx = Math.cos(angle) * armMidR;
          const mz = Math.sin(angle) * armMidR;

          const seg1 = new THREE.CylinderGeometry(tier.armThick, tier.armThick, armMidR, 8);
          seg1.rotateZ(Math.PI / 2.8);
          seg1.rotateY(-angle);
          seg1.translate(mx / 2, (tier.y + armMidY) / 2, mz / 2);
          brassGeos.push(seg1);

          const outerLen = tier.radius - armMidR;
          const seg2 = new THREE.CylinderGeometry(tier.armThick, tier.armThick, outerLen * 1.3, 8);
          seg2.rotateZ(-Math.PI / 3);
          seg2.rotateY(-angle);
          seg2.translate((mx + ax) / 2, (armMidY + tier.y) / 2, (mz + az) / 2);
          brassGeos.push(seg2);

          const bobeche = new THREE.CylinderGeometry(0.08, 0.04, 0.035, 12);
          bobeche.translate(ax, tier.y, az);
          crystalGeos.push(bobeche);

          const sleeve = new THREE.CylinderGeometry(0.018, 0.018, 0.16, 10);
          sleeve.translate(ax, tier.y + 0.10, az);
          brassGeos.push(sleeve);

          const flame = new THREE.ConeGeometry(0.022, 0.065, 10);
          flame.translate(ax, tier.y + 0.21, az);
          flameGeos.push(flame);

          const dropPrism = new THREE.CylinderGeometry(0.028, 0.014, 0.24, 8);
          dropPrism.translate(ax, tier.y - 0.14, az);
          crystalGeos.push(dropPrism);
        }
      });

      const swagRing = new THREE.TorusGeometry(1.85, 0.028, 8, 32);
      swagRing.rotateX(Math.PI / 2);
      swagRing.translate(0, 0.02, 0);
      crystalGeos.push(swagRing);

      const bottomBall = new THREE.SphereGeometry(0.12, 16, 16);
      bottomBall.translate(0, -0.05, 0);
      const bottomSpear = new THREE.ConeGeometry(0.08, 0.32, 10);
      bottomSpear.rotateX(Math.PI);
      bottomSpear.translate(0, -0.28, 0);
      crystalGeos.push(bottomBall, bottomSpear);

      const brassMesh = safeMerge(brassGeos, antiqueGoldMat);
      if (brassMesh) group.add(brassMesh);

      const crystalMesh = safeMerge(crystalGeos, crystalSparkleMat);
      if (crystalMesh) group.add(crystalMesh);

      const flameMesh = safeMerge(flameGeos, chandelierGlowMat);
      if (flameMesh) group.add(flameMesh);

      roomGroup.add(group);

      return group;
    };

    // 6. Modern Sculptural Orbital Pendant (Chamber VI: Corporate Reception)
    const buildModernOrbitalPendant = (
      roomGroup: THREE.Group,
      localX: number,
      localY: number,
      localZ: number,
      worldX: number,
      worldY: number,
      worldZ: number
    ) => {
      const group = new THREE.Group();
      group.position.set(localX, localY, localZ);

      const brassGeos: THREE.BufferGeometry[] = [];
      const ledGeos: THREE.BufferGeometry[] = [];

      const ceilingH = 7.2 - localY;

      const canopy = new THREE.CylinderGeometry(0.38, 0.38, 0.03, 24);
      canopy.translate(0, ceilingH - 0.015, 0);
      brassGeos.push(canopy);

      for (let w = 0; w < 4; w++) {
        const a = (w * Math.PI) / 2;
        const wx = Math.cos(a) * 0.28;
        const wz = Math.sin(a) * 0.28;
        const wire = new THREE.CylinderGeometry(0.004, 0.004, Math.max(0.3, ceilingH - 0.5), 6);
        wire.translate(wx, (ceilingH + 0.5) / 2, wz);
        brassGeos.push(wire);
      }

      const rings = [
        { radius: 1.15, tube: 0.035, rotX: 0.42, rotZ: 0.22, y: 0.15 },
        { radius: 0.82, tube: 0.030, rotX: -0.55, rotZ: 0.45, y: 0.0 },
        { radius: 0.52, tube: 0.025, rotX: 0.70, rotZ: -0.35, y: -0.15 },
      ];

      rings.forEach((r) => {
        const ringGeo = new THREE.TorusGeometry(r.radius, r.tube, 12, 32);
        ringGeo.rotateX(r.rotX);
        ringGeo.rotateZ(r.rotZ);
        ringGeo.translate(0, r.y, 0);
        brassGeos.push(ringGeo);

        const ledGeo = new THREE.TorusGeometry(r.radius - r.tube * 0.7, r.tube * 0.45, 10, 32);
        ledGeo.rotateX(r.rotX);
        ledGeo.rotateZ(r.rotZ);
        ledGeo.translate(0, r.y, 0);
        ledGeos.push(ledGeo);
      });

      const brassMesh = safeMerge(brassGeos, sculpturalBronzeDeskMat);
      if (brassMesh) group.add(brassMesh);

      const ledMesh = safeMerge(ledGeos, chandelierGlowMat);
      if (ledMesh) group.add(ledMesh);

      roomGroup.add(group);

      return group;
    };

    // --- CURATED ARTIFACT & DECOR BUILDERS ---
    const buildArtBookStack = (parentGroup: THREE.Group, x: number, y: number, z: number, baseRot: number) => {
      const books = [
        { w: 0.38, d: 0.28, h: 0.052, rot: baseRot, mat: bookTerracottaMat },
        { w: 0.36, d: 0.26, h: 0.048, rot: baseRot + 0.14, mat: bookCharcoalMat },
        { w: 0.34, d: 0.25, h: 0.044, rot: baseRot - 0.10, mat: bookIvoryMat },
      ];

      let currentY = y;
      books.forEach((b) => {
        const bookGroup = new THREE.Group();
        bookGroup.position.set(x, currentY + b.h / 2, z);
        bookGroup.rotation.y = b.rot;

        const cover = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, b.d), b.mat);
        const pages = new THREE.Mesh(new THREE.BoxGeometry(b.w - 0.02, b.h - 0.008, b.d - 0.015), bookPaperPagesMat);
        pages.position.set(0.008, 0, 0);
        const spine = new THREE.Mesh(new THREE.BoxGeometry(0.006, b.h, b.d * 0.8), antiqueGoldMat);
        spine.position.set(-b.w / 2 - 0.001, 0, 0);

        bookGroup.add(cover, pages, spine);
        parentGroup.add(bookGroup);
        currentY += b.h;
      });
    };

    const buildSculpturalCeramicVase = (
      parentGroup: THREE.Group,
      x: number,
      y: number,
      z: number,
      vaseMat: THREE.Material,
      hasBranches: boolean = false
    ) => {
      const vaseGroup = new THREE.Group();
      vaseGroup.position.set(x, y, z);

      const vaseGeos: THREE.BufferGeometry[] = [];
      const base = new THREE.CylinderGeometry(0.12, 0.14, 0.06, 16);
      base.translate(0, 0.03, 0);
      const body = new THREE.CylinderGeometry(0.22, 0.12, 0.35, 20);
      body.translate(0, 0.23, 0);
      const neck = new THREE.CylinderGeometry(0.09, 0.22, 0.16, 20);
      neck.translate(0, 0.48, 0);
      const lip = new THREE.CylinderGeometry(0.13, 0.09, 0.04, 20);
      lip.translate(0, 0.58, 0);
      vaseGeos.push(base, body, neck, lip);

      const vaseMesh = safeMerge(vaseGeos, vaseMat);
      if (vaseMesh) vaseGroup.add(vaseMesh);

      if (hasBranches) {
        const branchGeos: THREE.BufferGeometry[] = [];
        const b1 = new THREE.CylinderGeometry(0.006, 0.008, 0.65, 6);
        b1.rotateZ(0.18);
        b1.translate(0.05, 0.85, 0);
        const b2 = new THREE.CylinderGeometry(0.005, 0.007, 0.58, 6);
        b2.rotateZ(-0.24);
        b2.translate(-0.06, 0.82, 0.04);
        branchGeos.push(b1, b2);
        const branchMesh = safeMerge(branchGeos, darkBronzeMat);
        if (branchMesh) vaseGroup.add(branchMesh);
      }

      parentGroup.add(vaseGroup);
    };

    const buildStatementMirror = (
      parentGroup: THREE.Group,
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      rotY: number,
      style: "arched" | "baroque" | "versace" | "modern"
    ) => {
      const mirrorGroup = new THREE.Group();
      mirrorGroup.position.set(x, y, z);
      mirrorGroup.rotation.y = rotY;

      const pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mirrorMat);
      pane.position.set(0, 0, 0.015);
      mirrorGroup.add(pane);

      const frameGeos: THREE.BufferGeometry[] = [];
      const borderThick = 0.08;
      const frameD = 0.04;

      const top = new THREE.BoxGeometry(w + borderThick * 2, borderThick, frameD);
      top.translate(0, h / 2 + borderThick / 2, 0);
      const bottom = new THREE.BoxGeometry(w + borderThick * 2, borderThick, frameD);
      bottom.translate(0, -h / 2 - borderThick / 2, 0);
      const left = new THREE.BoxGeometry(borderThick, h, frameD);
      left.translate(-w / 2 - borderThick / 2, 0, 0);
      const right = new THREE.BoxGeometry(borderThick, h, frameD);
      right.translate(w / 2 + borderThick / 2, 0, 0);
      frameGeos.push(top, bottom, left, right);

      if (style === "arched" || style === "baroque") {
        const crest = new THREE.CylinderGeometry(w * 0.45, w * 0.55, borderThick, 16);
        crest.rotateX(Math.PI / 2);
        crest.translate(0, h / 2 + borderThick * 1.5, 0);
        frameGeos.push(crest);
      }

      const frameMesh = safeMerge(frameGeos, antiqueGoldMat);
      if (frameMesh) mirrorGroup.add(frameMesh);

      parentGroup.add(mirrorGroup);
    };

    const buildBirdSculpture = (parentGroup: THREE.Group, x: number, y: number, z: number) => {
      const group = new THREE.Group();
      group.position.set(x, y, z);

      const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 0.18), neroMarquinaMat);
      plinth.position.set(0, 0.11, 0);
      group.add(plinth);

      const brassGeos: THREE.BufferGeometry[] = [];
      const body = new THREE.ConeGeometry(0.08, 0.24, 8);
      body.rotateX(-Math.PI / 2.8);
      body.translate(0, 0.30, 0);

      const head = new THREE.SphereGeometry(0.045, 8, 8);
      head.translate(0, 0.36, 0.10);

      const perch = new THREE.CylinderGeometry(0.012, 0.012, 0.14, 8);
      perch.translate(0, 0.24, 0);

      const beak = new THREE.ConeGeometry(0.02, 0.07, 6);
      beak.rotateX(Math.PI / 2);
      beak.translate(0, 0.36, 0.16);

      brassGeos.push(body, head, perch, beak);
      const birdMesh = safeMerge(brassGeos, antiqueGoldMat);
      if (birdMesh) group.add(birdMesh);

      parentGroup.add(group);
    };

    const buildPerfumeTray = (parentGroup: THREE.Group, x: number, y: number, z: number) => {
      const group = new THREE.Group();
      group.position.set(x, y, z);

      const trayMirror = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.58), mirrorMat);
      trayMirror.rotateX(-Math.PI / 2);
      trayMirror.position.set(0, 0.02, 0);
      group.add(trayMirror);

      const brassGeos: THREE.BufferGeometry[] = [];
      const trayRim = new THREE.BoxGeometry(0.40, 0.04, 0.60);
      trayRim.translate(0, 0.02, 0);
      brassGeos.push(trayRim);

      const flacon1 = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.14, 8), amberGlassMat);
      flacon1.position.set(0.05, 0.09, -0.16);
      const stopper1 = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), antiqueGoldMat);
      stopper1.position.set(0.05, 0.18, -0.16);
      group.add(flacon1, stopper1);

      const flacon2 = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.18, 12), smokedCrystalMat);
      flacon2.position.set(-0.06, 0.11, -0.04);
      const stopper2 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.04, 8), crystalSparkleMat);
      stopper2.position.set(-0.06, 0.22, -0.04);
      group.add(flacon2, stopper2);

      const box = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, 0.18), cordovanLeatherMat);
      box.position.set(0.02, 0.065, 0.14);
      const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.02, 0.025), antiqueGoldMat);
      clasp.position.set(-0.055, 0.065, 0.14);
      group.add(box, clasp);

      const trayMesh = safeMerge(brassGeos, antiqueGoldMat);
      if (trayMesh) group.add(trayMesh);

      parentGroup.add(group);
    };

    const buildTempleAltarDecor = (parentGroup: THREE.Group, consoleX: number) => {
      const group = new THREE.Group();
      group.position.set(consoleX, 0, 0);

      const blossomCount = 28;
      for (let s = 0; s < 2; s++) {
        for (let i = 0; i <= blossomCount; i++) {
          const u = i / blossomCount;
          const arcZ = (u - 0.5) * 1.8;
          const sagY = 0.88 - Math.sin(u * Math.PI) * 0.32;
          const blossomMat = i % 2 === 0 ? marigoldOrangeMat : marigoldYellowMat;
          const blossom = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 8), blossomMat);
          blossom.position.set(0.42, sagY, arcZ);
          group.add(blossom);
        }
      }

      const idolGroup = new THREE.Group();
      idolGroup.position.set(0, 0.92, -0.6);
      const idolGeos: THREE.BufferGeometry[] = [];
      const idolPed = new THREE.CylinderGeometry(0.16, 0.20, 0.08, 16);
      idolPed.translate(0, 0.04, 0);
      const lotusBase = new THREE.CylinderGeometry(0.18, 0.14, 0.05, 16);
      lotusBase.translate(0, 0.10, 0);
      const idolBody = new THREE.CylinderGeometry(0.10, 0.14, 0.32, 12);
      idolBody.translate(0, 0.28, 0);
      const haloAureole = new THREE.TorusGeometry(0.18, 0.02, 8, 24);
      haloAureole.translate(0, 0.36, -0.04);
      idolGeos.push(idolPed, lotusBase, idolBody, haloAureole);
      const idolMesh = safeMerge(idolGeos, antiqueGoldMat);
      if (idolMesh) idolGroup.add(idolMesh);
      group.add(idolGroup);

      const bellGroup = new THREE.Group();
      bellGroup.position.set(0, 0.92, 0.5);
      const ghantiGeos: THREE.BufferGeometry[] = [];
      const bellDome = new THREE.CylinderGeometry(0.02, 0.06, 0.08, 12);
      bellDome.translate(0, 0.04, 0);
      const bellHandle = new THREE.CylinderGeometry(0.008, 0.008, 0.12, 8);
      bellHandle.translate(0, 0.14, 0);
      const finialIcon = new THREE.SphereGeometry(0.02, 8, 8);
      finialIcon.translate(0, 0.21, 0);
      ghantiGeos.push(bellDome, bellHandle, finialIcon);
      const ghantiMesh = safeMerge(ghantiGeos, antiqueGoldMat);
      if (ghantiMesh) bellGroup.add(ghantiMesh);
      group.add(bellGroup);

      parentGroup.add(group);
    };

    const buildHangingTempleBells = (parentGroup: THREE.Group, x: number, z: number, ceilingH: number, bellH: number) => {
      const group = new THREE.Group();
      group.position.set(x, 0, z);

      const brassGeos: THREE.BufferGeometry[] = [];
      const bracket = new THREE.CylinderGeometry(0.14, 0.14, 0.04, 16);
      bracket.translate(0, ceilingH - 0.02, 0);
      brassGeos.push(bracket);

      const chainLen = Math.max(0.4, ceilingH - bellH);
      const chain = new THREE.CylinderGeometry(0.012, 0.012, chainLen, 8);
      chain.translate(0, ceilingH - chainLen / 2, 0);
      brassGeos.push(chain);

      const bellDome = new THREE.CylinderGeometry(0.08, 0.22, 0.35, 16);
      bellDome.translate(0, bellH, 0);
      const bellRim = new THREE.TorusGeometry(0.23, 0.025, 10, 20);
      bellRim.rotateX(Math.PI / 2);
      bellRim.translate(0, bellH - 0.17, 0);
      const clapper = new THREE.SphereGeometry(0.045, 10, 10);
      clapper.translate(0, bellH - 0.22, 0);
      brassGeos.push(bellDome, bellRim, clapper);

      const bellMesh = safeMerge(brassGeos, antiqueGoldMat);
      if (bellMesh) group.add(bellMesh);

      parentGroup.add(group);
    };

    const buildExecutiveDeskDecor = (parentGroup: THREE.Group, x: number, y: number, z: number) => {
      const group = new THREE.Group();
      group.position.set(x, y, z);

      const blotter = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.018, 0.95), cognacBlotterMat);
      blotter.position.set(0, 0.009, 0);
      group.add(blotter);

      const brassGeos: THREE.BufferGeometry[] = [];
      const corners = [
        [-0.26, -0.46], [0.26, -0.46], [-0.26, 0.46], [0.26, 0.46]
      ];
      corners.forEach(([cx, cz]) => {
        const cGeo = new THREE.BoxGeometry(0.05, 0.022, 0.05);
        cGeo.translate(cx, 0.011, cz);
        brassGeos.push(cGeo);
      });
      const tray = new THREE.BoxGeometry(0.06, 0.015, 0.24);
      tray.translate(-0.20, 0.02, 0);
      const pen1 = new THREE.CylinderGeometry(0.005, 0.005, 0.16, 8);
      pen1.rotateX(Math.PI / 2);
      pen1.translate(-0.20, 0.03, -0.02);
      const pen2 = new THREE.CylinderGeometry(0.005, 0.005, 0.16, 8);
      pen2.rotateX(Math.PI / 2);
      pen2.translate(-0.20, 0.03, 0.02);
      brassGeos.push(tray, pen1, pen2);

      const brassAccents = safeMerge(brassGeos, antiqueGoldMat);
      if (brassAccents) group.add(brassAccents);

      const armillaryGroup = new THREE.Group();
      armillaryGroup.position.set(0, 0, -0.80);
      const armGeos: THREE.BufferGeometry[] = [];
      const armBase = new THREE.CylinderGeometry(0.12, 0.15, 0.08, 16);
      armBase.translate(0, 0.04, 0);
      const armShaft = new THREE.CylinderGeometry(0.025, 0.025, 0.14, 12);
      armShaft.translate(0, 0.15, 0);
      const r1 = new THREE.TorusGeometry(0.18, 0.014, 10, 24);
      r1.translate(0, 0.35, 0);
      const r2 = new THREE.TorusGeometry(0.18, 0.014, 10, 24);
      r2.rotateX(Math.PI / 3);
      r2.translate(0, 0.35, 0);
      const r3 = new THREE.TorusGeometry(0.14, 0.012, 10, 24);
      r3.rotateZ(Math.PI / 4);
      r3.translate(0, 0.35, 0);
      armGeos.push(armBase, armShaft, r1, r2, r3);
      const armMesh = safeMerge(armGeos, antiqueGoldMat);
      if (armMesh) armillaryGroup.add(armMesh);
      group.add(armillaryGroup);

      const bookendsGroup = new THREE.Group();
      bookendsGroup.position.set(0, 0, 0.78);
      const bEnd1 = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.22, 4), calacattaConsoleMat);
      bEnd1.rotation.y = Math.PI / 4;
      bEnd1.position.set(0, 0.11, -0.16);
      const bEnd2 = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.22, 4), calacattaConsoleMat);
      bEnd2.rotation.y = Math.PI / 4;
      bEnd2.position.set(0, 0.11, 0.16);
      const bk1 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.20, 0.045), bookTerracottaMat);
      bk1.position.set(0, 0.10, -0.06);
      const bk2 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.045), bookCharcoalMat);
      bk2.position.set(0, 0.09, 0);
      const bk3 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 0.045), bookIvoryMat);
      bk3.position.set(0, 0.11, 0.06);
      bookendsGroup.add(bEnd1, bEnd2, bk1, bk2, bk3);
      group.add(bookendsGroup);

      parentGroup.add(group);
    };

    const buildAwardWallTriptych = (parentGroup: THREE.Group, x: number, y: number, z: number, rotY: number) => {
      const group = new THREE.Group();
      group.position.set(x, y, z);
      group.rotation.y = rotY;

      for (let i = 0; i < 3; i++) {
        const ax = (i - 1) * 0.95;
        const certGroup = new THREE.Group();
        certGroup.position.set(ax, 0, 0);

        const frame = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.92, 0.03), antiqueGoldMat);
        const matting = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.86), bookPaperPagesMat);
        matting.position.set(0, 0, 0.016);
        const seal = new THREE.Mesh(new THREE.CircleGeometry(0.06, 16), antiqueGoldMat);
        seal.position.set(0, -0.26, 0.018);

        certGroup.add(frame, matting, seal);
        group.add(certGroup);
      }

      parentGroup.add(group);
    };

    const buildRoyalSalonDecor = (parentGroup: THREE.Group, x: number, y: number, z: number) => {
      const group = new THREE.Group();
      group.position.set(x, y, z);

      const urnGroup = new THREE.Group();
      urnGroup.position.set(0, 0, -0.75);
      const urnPorcelain = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.12, 0.52, 16), porcelainCobaltMat);
      urnPorcelain.position.set(0, 0.30, 0);
      const urnGoldGeos: THREE.BufferGeometry[] = [];
      const uBase = new THREE.CylinderGeometry(0.14, 0.18, 0.08, 16);
      uBase.translate(0, 0.04, 0);
      const uNeck = new THREE.CylinderGeometry(0.10, 0.20, 0.16, 16);
      uNeck.translate(0, 0.60, 0);
      const uFinial = new THREE.ConeGeometry(0.06, 0.14, 12);
      uFinial.translate(0, 0.74, 0);
      const h1 = new THREE.TorusGeometry(0.14, 0.02, 8, 16);
      h1.translate(-0.20, 0.38, 0);
      const h2 = new THREE.TorusGeometry(0.14, 0.02, 8, 16);
      h2.translate(0.20, 0.38, 0);
      urnGoldGeos.push(uBase, uNeck, uFinial, h1, h2);
      const urnGoldMesh = safeMerge(urnGoldGeos, antiqueGoldMat);
      if (urnGoldMesh) urnGroup.add(urnGoldMesh);
      urnGroup.add(urnPorcelain);
      group.add(urnGroup);

      const candGroup = new THREE.Group();
      candGroup.position.set(0, 0, 0.75);
      const candGeos: THREE.BufferGeometry[] = [];
      const flameGeos: THREE.BufferGeometry[] = [];
      const cBase = new THREE.CylinderGeometry(0.14, 0.18, 0.10, 16);
      cBase.translate(0, 0.05, 0);
      const cStem = new THREE.CylinderGeometry(0.025, 0.035, 0.52, 12);
      cStem.translate(0, 0.32, 0);
      candGeos.push(cBase, cStem);

      const ccSleeve = new THREE.CylinderGeometry(0.016, 0.016, 0.18, 8);
      ccSleeve.translate(0, 0.64, 0);
      candGeos.push(ccSleeve);
      const ccFlame = new THREE.ConeGeometry(0.016, 0.05, 8);
      ccFlame.translate(0, 0.76, 0);
      flameGeos.push(ccFlame);

      for (let a = 0; a < 4; a++) {
        const ang = (a * Math.PI) / 2 + Math.PI / 4;
        const ax = Math.cos(ang) * 0.24;
        const az = Math.sin(ang) * 0.24;

        const arm = new THREE.CylinderGeometry(0.014, 0.014, 0.28, 8);
        arm.rotateZ(Math.PI / 3.5);
        arm.rotateY(-ang);
        arm.translate(ax / 2, 0.42, az / 2);
        candGeos.push(arm);

        const bobeche = new THREE.CylinderGeometry(0.045, 0.025, 0.02, 10);
        bobeche.translate(ax, 0.48, az);
        const sleeve = new THREE.CylinderGeometry(0.015, 0.015, 0.15, 8);
        sleeve.translate(ax, 0.56, az);
        candGeos.push(bobeche, sleeve);

        const flame = new THREE.ConeGeometry(0.015, 0.045, 8);
        flame.translate(ax, 0.66, az);
        flameGeos.push(flame);
      }
      const candMesh = safeMerge(candGeos, darkBronzeMat);
      if (candMesh) candGroup.add(candMesh);
      const flameMesh = safeMerge(flameGeos, chandelierGlowMat);
      if (flameMesh) candGroup.add(flameMesh);
      group.add(candGroup);

      const shieldGroup = new THREE.Group();
      shieldGroup.position.set(0, 0, 0);
      const shield = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.14, 0.38, 6), antiqueGoldMat);
      shield.rotation.y = Math.PI / 2;
      shield.position.set(0, 0.32, 0);
      const easel = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.45, 6), darkBronzeMat);
      easel.rotation.z = -0.35;
      easel.position.set(-0.08, 0.22, 0);
      shieldGroup.add(shield, easel);
      group.add(shieldGroup);

      parentGroup.add(group);
    };

    const buildCorporateReceptionDecor = (parentGroup: THREE.Group, x: number, y: number, z: number) => {
      const group = new THREE.Group();
      group.position.set(x, y, z);

      const stagGroup = new THREE.Group();
      stagGroup.position.set(0, 0, -0.70);
      const stagPlinth = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.14, 0.26), neroMarquinaPedestalMat);
      stagPlinth.position.set(0, 0.07, 0);
      stagGroup.add(stagPlinth);

      const stagGeos: THREE.BufferGeometry[] = [];
      const body = new THREE.CylinderGeometry(0.08, 0.09, 0.32, 8);
      body.rotateZ(Math.PI / 2.3);
      body.translate(0, 0.32, 0);
      const neck = new THREE.CylinderGeometry(0.05, 0.065, 0.26, 8);
      neck.rotateZ(-0.35);
      neck.translate(-0.10, 0.48, 0);
      const head = new THREE.ConeGeometry(0.045, 0.12, 6);
      head.rotateZ(Math.PI / 2.2);
      head.translate(-0.20, 0.60, 0);
      const legs = [
        [-0.08, 0.15, -0.06], [-0.08, 0.15, 0.06],
        [0.08, 0.15, -0.06], [0.08, 0.15, 0.06]
      ];
      legs.forEach(([lx, ly, lz]) => {
        const leg = new THREE.CylinderGeometry(0.012, 0.008, 0.28, 6);
        leg.translate(lx, ly, lz);
        stagGeos.push(leg);
      });
      for (let a = -1; a <= 1; a += 2) {
        const mainAntler = new THREE.CylinderGeometry(0.008, 0.012, 0.32, 6);
        mainAntler.rotateZ(-0.45);
        mainAntler.rotateX(a * 0.35);
        mainAntler.translate(-0.16, 0.72, a * 0.09);
        const tine = new THREE.CylinderGeometry(0.006, 0.008, 0.14, 6);
        tine.rotateZ(-0.85);
        tine.translate(-0.19, 0.76, a * 0.12);
        stagGeos.push(mainAntler, tine);
      }
      stagGeos.push(body, neck, head);
      const stagMesh = safeMerge(stagGeos, receptionGoldMat);
      if (stagMesh) stagGroup.add(stagMesh);
      group.add(stagGroup);

      const vaseGroup = new THREE.Group();
      vaseGroup.position.set(0, 0, 0.70);
      const glassVase = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.075, 0.48, 20), smokedCrystalMat);
      glassVase.position.set(0, 0.24, 0);
      vaseGroup.add(glassVase);
      const branchGeos: THREE.BufferGeometry[] = [];
      const br1 = new THREE.CylinderGeometry(0.006, 0.008, 0.75, 6);
      br1.rotateZ(0.22);
      br1.translate(0.06, 0.58, 0);
      const br2 = new THREE.CylinderGeometry(0.004, 0.006, 0.45, 6);
      br2.rotateZ(-0.35);
      br2.translate(-0.05, 0.68, 0.04);
      branchGeos.push(br1, br2);
      const brMesh = safeMerge(branchGeos, darkBronzeMat);
      if (brMesh) vaseGroup.add(brMesh);
      group.add(vaseGroup);

      buildArtBookStack(group, 0, 0, 0, 0.08);

      parentGroup.add(group);
    };

    // -------------------------------------------------------------------------
    // CHAMBER I: GRAND LIVING (Curated Architectural Gallery & Real 3D Furniture)
    // -------------------------------------------------------------------------
    const buildGrandLivingChamber = () => {
      const xDoor = -hallWidth / 2;
      const zCenter = -20;
      const { roomGroup, roomW, roomD, roomH, wallMat } = buildRoomShell(
        xDoor,
        zCenter,
        -1,
        0xe6ded2,
        grandFloorMat
      );
      wallMat.fog = false;

      const backX = -(roomW / 2);

      // Back Feature Wall: Grand Double-Height Drapery Backdrop
      const draperyMat = new THREE.MeshStandardMaterial({
        color: 0xd6cbbb,
        roughness: 0.88,
        fog: false,
      });
      const sheerDrapery = new THREE.Mesh(
        new THREE.PlaneGeometry(roomD, roomH),
        draperyMat
      );
      sheerDrapery.position.set(backX + 0.04, roomH / 2, 0);
      sheerDrapery.rotation.y = Math.PI / 2;
      roomGroup.add(sheerDrapery);

      // Artwork 1 (Back Wall Hero): Monumental 12.2m x 5.8m 4K Centerpiece commanding entire feature wall
      const ch1HeroArt = createFramedArtMesh(texCh1Living, 12.2, 5.8, 0.11, true, 0.14);
      ch1HeroArt.group.position.set(backX + 0.10, 3.40, 0);
      ch1HeroArt.group.rotation.y = Math.PI / 2;
      roomGroup.add(ch1HeroArt.group);
      heroArtRefs.current["grand"] = ch1HeroArt;

      // Register Back Wall Hero Artwork for inspect
      registerInspectableChamberArt(
        ch1HeroArt,
        0.15,
        "The Grand Living Sanctuary",
        "Chamber I • Feature Centerpiece Wall",
        new THREE.Vector3(-13.0, 3.45, -20.0),
        new THREE.Vector3(-20.8, 3.45, -20.0)
      );

      // Flanking heavy textured curtains on left & right
      const curtainMat = new THREE.MeshStandardMaterial({
        color: 0x8a8279,
        roughness: 0.92,
      });
      const curtainLeft = new THREE.Mesh(new THREE.BoxGeometry(0.35, roomH, 1.8), curtainMat);
      curtainLeft.position.set(backX + 0.22, roomH / 2, -roomD / 2 + 0.9);
      const curtainRight = new THREE.Mesh(new THREE.BoxGeometry(0.35, roomH, 1.8), curtainMat);
      curtainRight.position.set(backX + 0.22, roomH / 2, roomD / 2 - 0.9);
      roomGroup.add(curtainLeft, curtainRight);

      // Side Wall 1 (Z = -roomD/2): Limestone wall exhibiting 1 single full monumental fine art centerpiece
      const sideWall1 = new THREE.Mesh(new THREE.PlaneGeometry(roomW, roomH), wallMat);
      sideWall1.position.set(0, roomH / 2, -roomD / 2);

      // Single Full Artwork 2 (Side Wall 1): The Horizon Dining Pavilion (Monumental 11.8m x 5.4m)
      const ch1ArtDining = createFramedArtMesh(texCh1Dining, 11.8, 5.4, 0.10, true, 0.12);
      ch1ArtDining.group.position.set(0, 3.50, -roomD / 2 + 0.08);
      roomGroup.add(sideWall1, ch1ArtDining.group);

      registerInspectableChamberArt(
        ch1ArtDining,
        0.15,
        "The Horizon Dining Pavilion",
        "Chamber I • North Gallery Wall",
        new THREE.Vector3(xDoor - roomW / 2, 3.45, zCenter - 0.2),
        new THREE.Vector3(xDoor - roomW / 2, 3.45, zCenter - roomD / 2)
      );

      // Side Wall 2 (Z = +roomD/2): Fluted honey oak wall exhibiting 1 single full monumental fine art centerpiece
      const sideWall2 = new THREE.Mesh(new THREE.PlaneGeometry(roomW, roomH), flutedOakMat);
      sideWall2.position.set(0, roomH / 2, roomD / 2);
      sideWall2.rotation.y = Math.PI;

      // Single Full Artwork 3 (Side Wall 2): The Atelier Floral Lounge (Monumental 11.8m x 5.4m)
      const ch1ArtLounge = createFramedArtMesh(texCh1Lounge, 11.8, 5.4, 0.10, true, 0.12);
      ch1ArtLounge.group.position.set(0, 3.50, roomD / 2 - 0.08);
      ch1ArtLounge.group.rotation.y = Math.PI;
      roomGroup.add(sideWall2, ch1ArtLounge.group);

      registerInspectableChamberArt(
        ch1ArtLounge,
        0.15,
        "The Floral Lounge Suite",
        "Chamber I • South Gallery Wall",
        new THREE.Vector3(xDoor - roomW / 2, 3.45, zCenter + 0.2),
        new THREE.Vector3(xDoor - roomW / 2, 3.45, zCenter + roomD / 2)
      );

      // 5. Ambient Dust Motes Drifting in Frustum across Open Gallery Floor
      const dGeo = new THREE.BufferGeometry();
      const dPos = new Float32Array(grandDustCount * 3);
      for (let i = 0; i < grandDustCount; i++) {
        dPos[i * 3 + 0] = -3.5 + Math.random() * 7.0; // Spanning vast reflective floor
        dPos[i * 3 + 1] = 0.5 + Math.random() * 4.5;
        dPos[i * 3 + 2] = -4.0 + Math.random() * 8.0;
      }
      dGeo.setAttribute("position", new THREE.BufferAttribute(dPos, 3));
      grandDustPoints = new THREE.Points(
        dGeo,
        new THREE.PointsMaterial({
          color: 0xffe2aa,
          size: 0.055,
          transparent: true,
          opacity: 0.75,
          blending: THREE.AdditiveBlending,
        })
      );
      roomGroup.add(grandDustPoints);

      // 7. STATEMENT CHANDELIER OVERHEAD & CURATED ARTIFACTS
      // Grand Tiered Crystal & Brass Chandelier suspended at center
      buildTieredCrystalChandelier(roomGroup, 0, 5.0, 0, xDoor - roomW / 2, 5.0, zCenter);

      // Monolithic Nero Marquina Coffee Table Ensemble (Center-foreground)
      const ch1TableGroup = new THREE.Group();
      ch1TableGroup.position.set(-2.8, 0, 0);
      const ch1TableTop = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.14, 2.5), grandFloorMat);
      ch1TableTop.position.set(0, 0.35, 0);
      const ch1TablePlinth = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.28, 2.1), darkBronzeMat);
      ch1TablePlinth.position.set(0, 0.14, 0);
      const ch1TableShadow = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.7), contactShadowMat);
      ch1TableShadow.rotation.x = -Math.PI / 2;
      ch1TableShadow.position.set(0, 0.005, 0);
      ch1TableGroup.add(ch1TableTop, ch1TablePlinth, ch1TableShadow);
      roomGroup.add(ch1TableGroup);

      // Curated Hardcover Art Book Stack on Coffee Table (Flanking left)
      buildArtBookStack(ch1TableGroup, 0, 0.42, -0.65, 0.12);

      // Sculptural Matte Ceramic Vase with Botanical Branches on Coffee Table (Flanking right)
      buildSculpturalCeramicVase(ch1TableGroup, 0, 0.42, 0.65, darkCeramicMat, true);

      hallwayGroup.add(roomGroup);
      return roomGroup;
    };

    // -------------------------------------------------------------------------
    // CHAMBER II: VERSACE SUITE (Curated Master Suite Architectural Gallery)
    // -------------------------------------------------------------------------
    const buildVersaceSuiteChamber = () => {
      const xDoor = hallWidth / 2;
      const zCenter = -45;
      const { roomGroup, roomW, roomD, roomH, wallMat } = buildRoomShell(
        xDoor,
        zCenter,
        1,
        0xe2d6c4,
        grandFloorMat // Continuous Italian Nero Marquina black marble floor
      );

      const backX = roomW / 2; // +8.0

      // Back Wall: Full-height vertical fluted European white oak paneling with top cove light
      const oakBackWall = new THREE.Mesh(new THREE.PlaneGeometry(roomD, roomH), flutedOakMat);
      oakBackWall.position.set(backX - 0.04, roomH / 2, 0);
      oakBackWall.rotation.y = -Math.PI / 2;
      roomGroup.add(oakBackWall);

      // Artwork 1 (Back Wall Hero): Monumental 12.2m x 5.8m 4K Master Retreat Centerpiece
      const ch2HeroArt = createFramedArtMesh(texCh2WoodBed, 12.2, 5.8, 0.11, true, 0.14);
      ch2HeroArt.group.position.set(backX - 0.08, 3.40, 0);
      ch2HeroArt.group.rotation.y = -Math.PI / 2;
      roomGroup.add(ch2HeroArt.group);
      heroArtRefs.current["versace"] = ch2HeroArt;

      // Register Back Wall Hero Artwork for inspect
      registerInspectableChamberArt(
        ch2HeroArt,
        0.32,
        "The Master Retreat Centerpiece",
        "Chamber II • Feature Centerpiece Wall",
        new THREE.Vector3(13.0, 3.45, -45.0),
        new THREE.Vector3(20.8, 3.45, -45.0)
      );

      // Side Wall 1 (Z = -roomD/2): Oak paneling exhibiting 1 single full monumental fine art centerpiece
      const sideWall1 = new THREE.Mesh(new THREE.PlaneGeometry(roomW, roomH), flutedOakMat);
      sideWall1.position.set(0, roomH / 2, -roomD / 2);

      // Single Full Artwork 2 (Side Wall 1): The Horizon Master Bed Suite (Monumental 11.8m x 5.4m)
      const ch2ArtBed1 = createFramedArtMesh(texCh2Bed1, 11.8, 5.4, 0.10, true, 0.12);
      ch2ArtBed1.group.position.set(0, 3.50, -roomD / 2 + 0.08);
      roomGroup.add(sideWall1, ch2ArtBed1.group);

      registerInspectableChamberArt(
        ch2ArtBed1,
        0.32,
        "The Horizon Master Bed Suite",
        "Chamber II • North Gallery Wall",
        new THREE.Vector3(xDoor + roomW / 2, 3.45, zCenter - 0.2),
        new THREE.Vector3(xDoor + roomW / 2, 3.45, zCenter - roomD / 2)
      );

      // Side Wall 2 (Z = +roomD/2): Limestone wall exhibiting 1 single full monumental fine art centerpiece
      const sideWall2 = new THREE.Mesh(new THREE.PlaneGeometry(roomW, roomH), wallMat);
      sideWall2.position.set(0, roomH / 2, roomD / 2);
      sideWall2.rotation.y = Math.PI;

      // Single Full Artwork 3 (Side Wall 2): The Emerald Accent Master Suite (Monumental 11.8m x 5.4m)
      const ch2ArtEmerald = createFramedArtMesh(texCh2Emerald, 11.8, 5.4, 0.10, true, 0.12);
      ch2ArtEmerald.group.position.set(0, 3.50, roomD / 2 - 0.08);
      ch2ArtEmerald.group.rotation.y = Math.PI;
      roomGroup.add(sideWall2, ch2ArtEmerald.group);

      registerInspectableChamberArt(
        ch2ArtEmerald,
        0.32,
        "The Emerald Accent Master Suite",
        "Chamber II • South Gallery Wall",
        new THREE.Vector3(xDoor + roomW / 2, 3.45, zCenter + 0.2),
        new THREE.Vector3(xDoor + roomW / 2, 3.45, zCenter + roomD / 2)
      );

      // Micro-Dust Motes Floating across Open Gallery Space
      const vDustGeo = new THREE.BufferGeometry();
      const vDustPos = new Float32Array(versaceDustCount * 3);
      for (let i = 0; i < versaceDustCount; i++) {
        vDustPos[i * 3 + 0] = 3.5 + Math.random() * 7.0;
        vDustPos[i * 3 + 1] = 0.6 + Math.random() * 4.5;
        vDustPos[i * 3 + 2] = -4.0 + Math.random() * 8.0;
      }
      vDustGeo.setAttribute("position", new THREE.BufferAttribute(vDustPos, 3));
      versaceDustPoints = new THREE.Points(
        vDustGeo,
        new THREE.PointsMaterial({
          color: 0xffdfaa,
          size: 0.05,
          transparent: true,
          opacity: 0.80,
          blending: THREE.AdditiveBlending,
        })
      );
      roomGroup.add(versaceDustPoints);

      // 7. STATEMENT CHANDELIER OVERHEAD & CURATED ARTIFACTS
      // Elegant Crystal Drop Cluster Chandelier
      buildClusterDropChandelier(roomGroup, 0, 4.6, 0, xDoor + roomW / 2, 4.6, zCenter);

      // Curated Smoked Oak & Marble Credenza / Console Table (Center-foreground)
      const ch2CredenzaGroup = new THREE.Group();
      ch2CredenzaGroup.position.set(2.8, 0, 0);
      const ch2Top = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.08, 2.4), calacattaConsoleMat);
      ch2Top.position.set(0, 0.80, 0);
      const ch2Body = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.55, 2.3), smokedOakMat);
      ch2Body.position.set(0, 0.48, 0);
      const ch2Legs: THREE.BufferGeometry[] = [];
      [
        [-0.22, -1.05],
        [0.22, -1.05],
        [-0.22, 1.05],
        [0.22, 1.05],
      ].forEach(([lx, lz]) => {
        const leg = new THREE.CylinderGeometry(0.02, 0.012, 0.22, 8);
        leg.translate(lx, 0.11, lz);
        ch2Legs.push(leg);
      });
      const ch2LegsMesh = safeMerge(ch2Legs, antiqueGoldMat);
      if (ch2LegsMesh) ch2CredenzaGroup.add(ch2LegsMesh);
      const ch2Shadow = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 2.6), contactShadowMat);
      ch2Shadow.rotation.x = -Math.PI / 2;
      ch2Shadow.position.set(0, 0.005, 0);
      ch2CredenzaGroup.add(ch2Top, ch2Body, ch2Shadow);
      roomGroup.add(ch2CredenzaGroup);

      // Sculptural Brass & Marble Bird Sculpture on Credenza (Flanking left)
      buildBirdSculpture(ch2CredenzaGroup, 0, 0.84, -0.75);

      // Luxury Perfume Flacons & Jewelry Tray on Credenza (Flanking right)
      buildPerfumeTray(ch2CredenzaGroup, 0, 0.84, 0.65);

      hallwayGroup.add(roomGroup);
      return roomGroup;
    };

    // -------------------------------------------------------------------------
    // CHAMBER III: SACRED SANCTUM (Mandir Altar, Gayatri Wall, Backlit Onyx Halo)
    // -------------------------------------------------------------------------
    const buildSacredSanctumChamber = () => {
      const xDoor = -hallWidth / 2;
      const zCenter = -70;
      const { roomGroup, roomW, roomD, roomH, wallMat } = buildRoomShell(
        xDoor,
        zCenter,
        -1,
        0xf4ece2,
        sanctumFloorMarbleMat // Continuous Polished Italian Calacatta marble floor with fog: false
      );
      wallMat.fog = false;

      const backX = -(roomW / 2); // -8.0m

      // 1. BACK FEATURE WALL: Monumental double-height mineral acoustic plaster backdrop
      const backWall = new THREE.Mesh(
        new THREE.PlaneGeometry(roomD, roomH),
        sanctumPlasterMat
      );
      backWall.position.set(backX + 0.04, roomH / 2, 0);
      backWall.rotation.y = Math.PI / 2;
      roomGroup.add(backWall);

      // Artwork 1 (Back Wall Hero): Monumental 12.2m x 5.8m 4K Sacred Sanctum Centerpiece
      // Authentic Gopal Lahoti Mandir Altar with backlit Tirupati Venkateswara halo & Sanskrit Gayatri Mantra
      const ch3HeroArt = createFramedArtMesh(texCh3Classic, 12.2, 5.8, 0.11, true, 0.14);
      ch3HeroArt.group.position.set(backX + 0.10, 3.40, 0);
      ch3HeroArt.group.rotation.y = Math.PI / 2;
      roomGroup.add(ch3HeroArt.group);
      heroArtRefs.current["sacred"] = ch3HeroArt;

      // Register Back Wall Hero Artwork for inspect
      registerInspectableChamberArt(
        ch3HeroArt,
        0.49,
        "Authentic Mandir Altar with Gayatri Mantra",
        "Chamber III • Feature Altar Wall",
        new THREE.Vector3(-13.0, 3.45, -70.0),
        new THREE.Vector3(-20.8, 3.45, -70.0)
      );

      // 2. RIGHT FEATURE WALL (Z = -roomD/2 = -8.0m):
      // Full monumental gallery wall exhibiting 1 single 4K Mandir fine art centerpiece
      const sideWall1 = new THREE.Mesh(new THREE.PlaneGeometry(roomW, roomH), sanctumPlasterMat);
      sideWall1.position.set(0, roomH / 2, -roomD / 2);

      // Single Full Artwork 2 (Side Wall 1): Handcrafted Wooden Temple Sanctuary (Monumental 11.8m x 5.4m)
      const ch3ArtRight = createFramedArtMesh(texCh3Stone, 11.8, 5.4, 0.10, true, 0.12);
      ch3ArtRight.group.position.set(0, 3.50, -roomD / 2 + 0.08);
      roomGroup.add(sideWall1, ch3ArtRight.group);

      registerInspectableChamberArt(
        ch3ArtRight,
        0.49,
        "Handcrafted Wooden Temple Sanctuary",
        "Chamber III • North Gallery Wall",
        new THREE.Vector3(xDoor - roomW / 2, 3.45, zCenter - 0.2),
        new THREE.Vector3(xDoor - roomW / 2, 3.45, zCenter - roomD / 2)
      );

      // 3. LEFT FEATURE WALL (Z = +roomD/2 = +8.0m):
      // Full monumental gallery wall exhibiting 1 single 4K Mandir fine art centerpiece
      const sideWall2 = new THREE.Mesh(new THREE.PlaneGeometry(roomW, roomH), sanctumPlasterMat);
      sideWall2.position.set(0, roomH / 2, roomD / 2);
      sideWall2.rotation.y = Math.PI;

      // Single Full Artwork 3 (Side Wall 2): Intricate Teakwood Temple Jali (Monumental 11.8m x 5.4m)
      const ch3ArtLeft = createFramedArtMesh(texCh3Foyer, 11.8, 5.4, 0.10, true, 0.12);
      ch3ArtLeft.group.position.set(0, 3.50, roomD / 2 - 0.08);
      ch3ArtLeft.group.rotation.y = Math.PI;
      roomGroup.add(sideWall2, ch3ArtLeft.group);

      registerInspectableChamberArt(
        ch3ArtLeft,
        0.49,
        "Intricate Teakwood Temple Jali",
        "Chamber III • South Gallery Wall",
        new THREE.Vector3(xDoor - roomW / 2, 3.45, zCenter + 0.2),
        new THREE.Vector3(xDoor - roomW / 2, 3.45, zCenter + roomD / 2)
      );

      // Ceiling Coffers Downlights
      const sanctumDownlightMat = new THREE.MeshStandardMaterial({
        color: 0xfff0d6,
        emissive: 0xffd88e,
        emissiveIntensity: 1.8,
        roughness: 0.2,
      });
      for (const cx of [-4.5, 0, 4.5]) {
        for (const cz of [-4.5, 0, 4.5]) {
          const downlight = new THREE.Mesh(new THREE.CircleGeometry(0.12, 16), sanctumDownlightMat);
          downlight.position.set(cx, roomH - 0.02, cz);
          downlight.rotation.x = Math.PI / 2;
          roomGroup.add(downlight);
        }
      }

      // 5. SACRED CEREMONIAL PEDESTAL CONSOLE WITH FLICKERING DIYA & INCENSE
      const diyaConsole = new THREE.Group();
      diyaConsole.position.set(-5.5, 0, 0);

      // Statuario Marble Pedestal Base
      const pedBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.38, 0.42, 0.85, 24),
        sanctumFloorMarbleMat
      );
      pedBase.position.y = 0.425;

      const pedTrim = new THREE.Mesh(
        new THREE.TorusGeometry(0.42, 0.02, 16, 32),
        antiqueGoldMat
      );
      pedTrim.position.y = 0.84;
      pedTrim.rotation.x = Math.PI / 2;

      // Ceremonial Brass Diya with Real Flickering Flame
      const diyaBowl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.06, 0.08, 20),
        antiqueGoldMat
      );
      diyaBowl.position.y = 0.89;

      const diyaOil = new THREE.Mesh(
        new THREE.CylinderGeometry(0.13, 0.13, 0.015, 16),
        new THREE.MeshStandardMaterial({ color: 0xc47e22, roughness: 0.15, metalness: 0.4, fog: false })
      );
      diyaOil.position.y = 0.93;

      sanctumFlameMesh = new THREE.Mesh(
        new THREE.ConeGeometry(0.04, 0.14, 16),
        new THREE.MeshBasicMaterial({ color: 0xffaa22 })
      );
      sanctumFlameMesh.position.set(0, 1.02, 0);

      if (sanctumDiyaLight) {
        sanctumDiyaLight.position.set(xDoor - 5.5, 1.05, zCenter);
      }

      diyaConsole.add(pedBase, pedTrim, diyaBowl, diyaOil, sanctumFlameMesh);
      roomGroup.add(diyaConsole);

      // 6. RISING INCENSE SMOKE PARTICLES
      incenseOrigin.set(-hallWidth / 2 - 5.5, 1.05, -70.0);

      const incGeo = new THREE.BufferGeometry();
      const incPos = new Float32Array(incenseCount * 3);
      for (let i = 0; i < incenseCount; i++) {
        incPos[i * 3 + 0] = incenseOrigin.x + (Math.random() - 0.5) * 0.05;
        incPos[i * 3 + 1] = 1.05 + (i / incenseCount) * 1.8;
        incPos[i * 3 + 2] = incenseOrigin.z + (Math.random() - 0.5) * 0.05;
      }
      incGeo.setAttribute("position", new THREE.BufferAttribute(incPos, 3));
      incenseParticles = new THREE.Points(
        incGeo,
        new THREE.PointsMaterial({
          color: 0xe0d6c4,
          size: 0.05,
          transparent: true,
          opacity: 0.60,
          blending: THREE.NormalBlending,
        })
      );
      roomGroup.add(incenseParticles);

      // 7. GOLDEN DUST PARTICLES DRIFTING ACROSS EXPANSIVE SANCTUM GALLERY
      const sDustGeo = new THREE.BufferGeometry();
      const sDustPos = new Float32Array(versaceDustCount * 3);
      for (let i = 0; i < versaceDustCount; i++) {
        sDustPos[i * 3 + 0] = -3.5 - Math.random() * 4.0;
        sDustPos[i * 3 + 1] = 0.6 + Math.random() * 4.5;
        sDustPos[i * 3 + 2] = -4.0 + Math.random() * 8.0;
      }
      sDustGeo.setAttribute("position", new THREE.BufferAttribute(sDustPos, 3));
      const sanctumDust = new THREE.Points(
        sDustGeo,
        new THREE.PointsMaterial({
          color: 0xffdfaa,
          size: 0.05,
          transparent: true,
          opacity: 0.80,
          blending: THREE.AdditiveBlending,
        })
      );
      roomGroup.add(sanctumDust);

      // 8. STATEMENT OVERHEAD FIXTURE & CURATED SANCTUM ARTIFACTS
      // Ornate Brass Temple Hanging Lamp (Hanging Akhand Diya / Kalash fixture)
      buildTempleHangingLamp(roomGroup, 0, 4.8, 0, xDoor - roomW / 2, 4.8, zCenter);

      // Fresh Flower Marigold Garlands (Genda Phool), Brass Deity Idol & Pooja Bell on Altar Console
      buildTempleAltarDecor(roomGroup, -5.5);

      // Monumental Cast Brass Temple Bells on Chains flanking Altar
      buildHangingTempleBells(roomGroup, -3.8, -2.2, roomH, 2.8);
      buildHangingTempleBells(roomGroup, -3.8, 2.2, roomH, 2.8);

      hallwayGroup.add(roomGroup);
      return roomGroup;
    };

    // -------------------------------------------------------------------------
    // -------------------------------------------------------------------------
    // CHAMBER IV: CORPORATE RECEPTION (Curated Commercial Architectural Gallery)
    // -------------------------------------------------------------------------
    const buildCorporateReceptionChamber = () => {
      const xDoor = hallWidth / 2;
      const zCenter = -95;
      const { roomGroup, roomW, roomD, roomH, wallMat } = buildRoomShell(
        xDoor,
        zCenter,
        1,
        0x361d28, // deep rich aubergine wall base
        grandFloorMat // Continuous Italian Nero Marquina black marble floor
      );
      wallMat.fog = false;

      const backX = roomW / 2; // +8.0

      // Back Wall: Deep plum/aubergine architectural wall paneling
      const featureBackWall = new THREE.Mesh(
        new THREE.PlaneGeometry(roomD, roomH),
        aubergineWallMat
      );
      featureBackWall.position.set(backX - 0.04, roomH / 2, 0);
      featureBackWall.rotation.y = -Math.PI / 2;
      roomGroup.add(featureBackWall);

      // Artwork 1 (Back Wall Hero): Monumental 12.2m x 5.8m 4K Executive Boardroom Centerpiece
      const ch4HeroArt = createFramedArtMesh(texCh4Boardroom, 12.2, 5.8, 0.11, true, 0.14);
      ch4HeroArt.group.position.set(backX - 0.08, 3.40, 0);
      ch4HeroArt.group.rotation.y = -Math.PI / 2;
      roomGroup.add(ch4HeroArt.group);
      heroArtRefs.current["corporate"] = ch4HeroArt;

      // Register Back Wall Hero Artwork for inspect
      registerInspectableChamberArt(
        ch4HeroArt,
        0.66,
        "Executive Boardroom Centerpiece",
        "Chamber IV • Feature Centerpiece Wall",
        new THREE.Vector3(13.0, 3.45, -95.0),
        new THREE.Vector3(20.8, 3.45, -95.0)
      );

      // Side Wall 1 (Z = -roomD/2): Exhibiting 1 single full monumental fine art centerpiece
      const sideWall1 = new THREE.Mesh(new THREE.PlaneGeometry(roomW, roomH), wallMat);
      sideWall1.position.set(0, roomH / 2, -roomD / 2);

      // Single Full Artwork 2 (Side Wall 1): The Sky Lounge Pavilion (Monumental 11.8m x 5.4m)
      const ch4ArtSkyLounge = createFramedArtMesh(texCh4SkyLounge, 11.8, 5.4, 0.10, true, 0.12);
      ch4ArtSkyLounge.group.position.set(0, 3.50, -roomD / 2 + 0.08);
      roomGroup.add(sideWall1, ch4ArtSkyLounge.group);

      registerInspectableChamberArt(
        ch4ArtSkyLounge,
        0.66,
        "The Sky Lounge Pavilion",
        "Chamber IV • North Gallery Wall",
        new THREE.Vector3(xDoor + roomW / 2, 3.45, zCenter - 0.2),
        new THREE.Vector3(xDoor + roomW / 2, 3.45, zCenter - roomD / 2)
      );

      // Side Wall 2 (Z = +roomD/2): Exhibiting 1 single full monumental fine art centerpiece
      const sideWall2 = new THREE.Mesh(new THREE.PlaneGeometry(roomW, roomH), wallMat);
      sideWall2.position.set(0, roomH / 2, roomD / 2);
      sideWall2.rotation.y = Math.PI;

      // Single Full Artwork 3 (Side Wall 2): The VIP Executive Salon (Monumental 11.8m x 5.4m)
      const ch4ArtVip = createFramedArtMesh(texCh4Vip, 11.8, 5.4, 0.10, true, 0.12);
      ch4ArtVip.group.position.set(0, 3.50, roomD / 2 - 0.08);
      ch4ArtVip.group.rotation.y = Math.PI;
      roomGroup.add(sideWall2, ch4ArtVip.group);

      registerInspectableChamberArt(
        ch4ArtVip,
        0.66,
        "The VIP Executive Salon",
        "Chamber IV • South Gallery Wall",
        new THREE.Vector3(xDoor + roomW / 2, 3.45, zCenter + 0.2),
        new THREE.Vector3(xDoor + roomW / 2, 3.45, zCenter + roomD / 2)
      );

      // 6. STATEMENT CHANDELIER OVERHEAD & CURATED ARTIFACTS
      // Sleek Linear Crystal / Brass-and-Glass Chandelier overhead
      buildLinearExecutiveChandelier(roomGroup, 0, 5.2, 0, xDoor + roomW / 2, 5.2, zCenter);

      // Executive Credenza Desk (Center-foreground)
      const execDeskGroup = new THREE.Group();
      execDeskGroup.position.set(2.8, 0, 0);
      const edTop = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.08, 2.5), wengeTimberMat);
      edTop.position.set(0, 0.80, 0);
      const edTrim = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.025, 2.52), antiqueGoldMat);
      edTrim.position.set(0, 0.75, 0);
      const edBody = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.52, 2.4), wengeTimberMat);
      edBody.position.set(0, 0.48, 0);
      const edShadow = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 2.7), contactShadowMat);
      edShadow.rotation.x = -Math.PI / 2;
      edShadow.position.set(0, 0.005, 0);
      execDeskGroup.add(edTop, edTrim, edBody, edShadow);
      roomGroup.add(execDeskGroup);

      // Curated Leather Blotter, Brass Armillary Globe, and Marble Bookends
      buildExecutiveDeskDecor(execDeskGroup, 0, 0.84, 0);

      hallwayGroup.add(roomGroup);
      return roomGroup;
    };

    // -------------------------------------------------------------------------
    // CHAMBER V: ROYAL SALON (Curated Living Room 2 - Marble Media Wall & Floating Staircase)
    // -------------------------------------------------------------------------
    const buildRoyalLivingChamber = () => {
      const xDoor = -hallWidth / 2;
      const zCenter = -120;
      const { roomGroup, roomW, roomD, roomH, wallMat } = buildRoomShell(
        xDoor,
        zCenter,
        -1,
        0xe8e0d6,
        grandFloorMat // Continuous Italian Nero Marquina black marble floor
      );
      wallMat.fog = false;

      const backX = -(roomW / 2); // -8.0m

      // Back Feature Wall: Grand Double-Height Acoustic Mineral Plaster & Statuario Accent
      const featureWallMat = new THREE.MeshStandardMaterial({
        color: 0xdfd6c8,
        roughness: 0.72,
        fog: false,
      });
      const featureBackWall = new THREE.Mesh(
        new THREE.PlaneGeometry(roomD, roomH),
        featureWallMat
      );
      featureBackWall.position.set(backX + 0.04, roomH / 2, 0);
      featureBackWall.rotation.y = Math.PI / 2;
      roomGroup.add(featureBackWall);

      // Artwork 1 (Back Wall Hero): Monumental 12.2m x 5.8m 4K Centerpiece - Royal Salon Living Wall
      const ch5HeroArt = createFramedArtMesh(texCh5Living, 12.2, 5.8, 0.11, true, 0.14);
      ch5HeroArt.group.position.set(backX + 0.10, 3.40, 0);
      ch5HeroArt.group.rotation.y = Math.PI / 2;
      roomGroup.add(ch5HeroArt.group);
      heroArtRefs.current["royal_living"] = ch5HeroArt;

      // Register Back Wall Hero Artwork for inspect
      registerInspectableChamberArt(
        ch5HeroArt,
        0.83,
        "Royal Salon Living Wall",
        "Chamber V • Feature Centerpiece Wall",
        new THREE.Vector3(-13.0, 3.45, -120.0),
        new THREE.Vector3(-20.8, 3.45, -120.0)
      );

      // Side Wall 1 (Z = -roomD/2): Exhibiting 1 single full monumental fine art centerpiece
      const sideWall1 = new THREE.Mesh(new THREE.PlaneGeometry(roomW, roomH), wallMat);
      sideWall1.position.set(0, roomH / 2, -roomD / 2);

      // Single Full Artwork 2 (Side Wall 1): The Velvet Cocktail Lounge (Monumental 11.8m x 5.4m)
      const ch5ArtLounge = createFramedArtMesh(texCh5Lounge, 11.8, 5.4, 0.10, true, 0.12);
      ch5ArtLounge.group.position.set(0, 3.50, -roomD / 2 + 0.08);
      roomGroup.add(sideWall1, ch5ArtLounge.group);

      registerInspectableChamberArt(
        ch5ArtLounge,
        0.83,
        "The Velvet Cocktail Lounge",
        "Chamber V • North Gallery Wall",
        new THREE.Vector3(xDoor - roomW / 2, 3.45, zCenter - 0.2),
        new THREE.Vector3(xDoor - roomW / 2, 3.45, zCenter - roomD / 2)
      );

      // Side Wall 2 (Z = +roomD/2): Exhibiting 1 single full monumental fine art centerpiece
      const sideWall2 = new THREE.Mesh(new THREE.PlaneGeometry(roomW, roomH), flutedOakMat);
      sideWall2.position.set(0, roomH / 2, roomD / 2);
      sideWall2.rotation.y = Math.PI;

      // Single Full Artwork 3 (Side Wall 2): The Minimalist Media Salon (Monumental 11.8m x 5.4m)
      const ch5ArtMinimalist = createFramedArtMesh(texCh5Minimalist, 11.8, 5.4, 0.10, true, 0.12);
      ch5ArtMinimalist.group.position.set(0, 3.50, roomD / 2 - 0.08);
      ch5ArtMinimalist.group.rotation.y = Math.PI;
      roomGroup.add(sideWall2, ch5ArtMinimalist.group);

      registerInspectableChamberArt(
        ch5ArtMinimalist,
        0.83,
        "The Minimalist Media Salon",
        "Chamber V • South Gallery Wall",
        new THREE.Vector3(xDoor - roomW / 2, 3.45, zCenter + 0.2),
        new THREE.Vector3(xDoor - roomW / 2, 3.45, zCenter + roomD / 2)
      );

      // 6. STATEMENT CHANDELIER OVERHEAD & CURATED ARTIFACTS
      // Monumental 3.2m 4-Tier Royal Cascade Chandelier (The grandest of all six rooms)
      buildRoyalCascadeChandelier(roomGroup, 0, 4.8, 0, xDoor - roomW / 2, 4.8, zCenter);

      // Grand Royal Gilded Console Table (Center-foreground)
      const royalConsoleGroup = new THREE.Group();
      royalConsoleGroup.position.set(-2.8, 0, 0);
      const rcTop = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.10, 2.5), grandFloorMat);
      rcTop.position.set(0, 0.82, 0);
      const rcGoldTrim = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.035, 2.52), antiqueGoldMat);
      rcGoldTrim.position.set(0, 0.76, 0);
      const rcLegs: THREE.BufferGeometry[] = [];
      [
        [-0.25, -1.05],
        [0.25, -1.05],
        [-0.25, 1.05],
        [0.25, 1.05],
      ].forEach(([lx, lz]) => {
        const leg = new THREE.CylinderGeometry(0.04, 0.02, 0.74, 8);
        leg.translate(lx, 0.37, lz);
        rcLegs.push(leg);
      });
      const rcLegsMesh = safeMerge(rcLegs, antiqueGoldMat);
      if (rcLegsMesh) royalConsoleGroup.add(rcLegsMesh);
      const rcShadow = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 2.7), contactShadowMat);
      rcShadow.rotation.x = -Math.PI / 2;
      rcShadow.position.set(0, 0.005, 0);
      royalConsoleGroup.add(rcTop, rcGoldTrim, rcShadow);
      roomGroup.add(royalConsoleGroup);

      // Curated Imperial Cobalt & Gold Porcelain Urn, 5-Arm Candelabra, and Ceremonial Shield
      buildRoyalSalonDecor(royalConsoleGroup, 0, 0.86, 0);

      hallwayGroup.add(roomGroup);
      return roomGroup;
    };

    // -------------------------------------------------------------------------
    // CHAMBER VI: CORPORATE RECEPTION 2 (Laxmi Commercial HQ - Brass Concierge & Chevron Timber)
    // -------------------------------------------------------------------------
    const buildCorporateLobbyChamber = () => {
      const xDoor = hallWidth / 2;
      const zCenter = -145;
      const { roomGroup, roomW, roomD, roomH, wallMat } = buildRoomShell(
        xDoor,
        zCenter,
        1,
        0x201c18, // Warm espresso timber tone
        grandFloorMat // Continuous Italian Nero Marquina black marble floor
      );
      wallMat.fog = false;

      const backX = roomW / 2; // +8.0m

      // Back Feature Wall: Architectural chevron timber paneling with bronze trim
      const featureBackWall = new THREE.Mesh(
        new THREE.PlaneGeometry(roomD, roomH),
        wengeTimberMat
      );
      featureBackWall.position.set(backX - 0.04, roomH / 2, 0);
      featureBackWall.rotation.y = -Math.PI / 2;
      roomGroup.add(featureBackWall);

      // Artwork 1 (Back Wall Hero): Monumental 12.2m x 5.8m 4K Centerpiece - Laxmi Brass Concierge Desk
      const ch6HeroArt = createFramedArtMesh(texCh6Reception, 12.2, 5.8, 0.11, true, 0.14);
      ch6HeroArt.group.position.set(backX - 0.08, 3.40, 0);
      ch6HeroArt.group.rotation.y = -Math.PI / 2;
      roomGroup.add(ch6HeroArt.group);
      heroArtRefs.current["corporate_lobby"] = ch6HeroArt;

      // Register Back Wall Hero Artwork for inspect
      registerInspectableChamberArt(
        ch6HeroArt,
        0.97,
        "Laxmi Brass Concierge Desk",
        "Chamber VI • Feature Centerpiece Wall",
        new THREE.Vector3(13.0, 3.45, -145.0),
        new THREE.Vector3(20.8, 3.45, -145.0)
      );

      // Side Wall 1 (Z = -roomD/2): Exhibiting 1 single full monumental fine art centerpiece
      const sideWall1 = new THREE.Mesh(new THREE.PlaneGeometry(roomW, roomH), wallMat);
      sideWall1.position.set(0, roomH / 2, -roomD / 2);

      // Single Full Artwork 2 (Side Wall 1): The Chevron Timber Executive Foyer (Monumental 11.8m x 5.4m)
      const ch6ArtChevron = createFramedArtMesh(texCh6Chevron, 11.8, 5.4, 0.10, true, 0.12);
      ch6ArtChevron.group.position.set(0, 3.50, -roomD / 2 + 0.08);
      roomGroup.add(sideWall1, ch6ArtChevron.group);

      registerInspectableChamberArt(
        ch6ArtChevron,
        0.97,
        "The Chevron Timber Executive Foyer",
        "Chamber VI • North Gallery Wall",
        new THREE.Vector3(xDoor + roomW / 2, 3.45, zCenter - 0.2),
        new THREE.Vector3(xDoor + roomW / 2, 3.45, zCenter - roomD / 2)
      );

      // Side Wall 2 (Z = +roomD/2): Exhibiting 1 single full monumental fine art centerpiece
      const sideWall2 = new THREE.Mesh(new THREE.PlaneGeometry(roomW, roomH), wallMat);
      sideWall2.position.set(0, roomH / 2, roomD / 2);
      sideWall2.rotation.y = Math.PI;

      // Single Full Artwork 3 (Side Wall 2): The Entrance Glass Partition Lobby (Monumental 11.8m x 5.4m)
      const ch6ArtLobby = createFramedArtMesh(texCh6Lobby, 11.8, 5.4, 0.10, true, 0.12);
      ch6ArtLobby.group.position.set(0, 3.50, roomD / 2 - 0.08);
      ch6ArtLobby.group.rotation.y = Math.PI;
      roomGroup.add(sideWall2, ch6ArtLobby.group);

      registerInspectableChamberArt(
        ch6ArtLobby,
        0.97,
        "The Entrance Glass Partition Lobby",
        "Chamber VI • South Gallery Wall",
        new THREE.Vector3(xDoor + roomW / 2, 3.45, zCenter + 0.2),
        new THREE.Vector3(xDoor + roomW / 2, 3.45, zCenter + roomD / 2)
      );

      // 6. STATEMENT CHANDELIER OVERHEAD & CURATED ARTIFACTS
      // Modern Sculptural Orbital Pendant Chandelier overhead
      buildModernOrbitalPendant(roomGroup, 0, 5.2, 0, xDoor + roomW / 2, 5.2, zCenter);

      // Minimalist Monolithic Reception Table (Center-foreground)
      const corpTableGroup = new THREE.Group();
      corpTableGroup.position.set(2.8, 0, 0);
      const ctTop = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.08, 2.4), wengeTimberMat);
      ctTop.position.set(0, 0.35, 0);
      const ctBase = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.28, 2.0), darkBronzeMat);
      ctBase.position.set(0, 0.14, 0);
      const ctShadow = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.6), contactShadowMat);
      ctShadow.rotation.x = -Math.PI / 2;
      ctShadow.position.set(0, 0.005, 0);
      corpTableGroup.add(ctTop, ctBase, ctShadow);
      roomGroup.add(corpTableGroup);

      // Curated Polished Gold Stag Sculpture, Fluted Smoked-Glass Vase with Botanical Branch, and Monograph Books
      buildCorporateReceptionDecor(corpTableGroup, 0, 0.39, 0);

      hallwayGroup.add(roomGroup);
      return roomGroup;
    };

    // Instantiate all 6 chambers with spatial references for occlusion culling
    const chamber1Group = buildGrandLivingChamber();
    const chamber2Group = buildVersaceSuiteChamber();
    const chamber3Group = buildSacredSanctumChamber();
    const chamber4Group = buildCorporateReceptionChamber();
    const chamber5Group = buildRoyalLivingChamber();
    const chamber6Group = buildCorporateLobbyChamber();

    // Attach Master Hallway Group to Scene (isolated & culled until doors open)
    scene.add(hallwayGroup);

    // --- 9. EXACT TIMED CAMERA WAYPOINTS & PIECEWISE CUBIC HERMITE TRAJECTORY ---
    interface CameraWaypoint {
      t: number;
      pos: THREE.Vector3;
      look: THREE.Vector3;
    }

    const cameraWaypoints: CameraWaypoint[] = [
      // 0.00: Grand Hall Entrance gazing down the marble gallery
      { t: 0.00, pos: new THREE.Vector3(0, 2.45, 8.0), look: new THREE.Vector3(0, 2.4, -18.0) },
      // 0.06: Gliding forward along central gallery
      { t: 0.06, pos: new THREE.Vector3(0, 2.4, -6.0), look: new THREE.Vector3(-1.5, 2.35, -18.0) },
      // 0.10: Angling toward Portal I archway on the left
      { t: 0.10, pos: new THREE.Vector3(-2.2, 2.35, -18.5), look: new THREE.Vector3(-8.0, 2.2, -20.0) },
      // 0.12: Passing THROUGH Portal I doorway arch at X = -4.0
      { t: 0.12, pos: new THREE.Vector3(-4.4, 2.25, -20.0), look: new THREE.Vector3(-15.0, 2.6, -20.0) },
      // 0.15: Chamber I Hero View (Grand Living - monumental 12.2m x 5.8m 4K wall artwork & mirror floor)
      { t: 0.15, pos: new THREE.Vector3(-7.8, 2.25, -20.0), look: new THREE.Vector3(-20.0, 3.20, -20.0) },
      // 0.19: Chamber I Panoramic Gallery View
      { t: 0.19, pos: new THREE.Vector3(-9.2, 2.15, -20.0), look: new THREE.Vector3(-20.0, 3.20, -20.0) },
      // 0.22: Gliding backward through Portal I doorway into hallway
      { t: 0.22, pos: new THREE.Vector3(-4.0, 2.3, -22.0), look: new THREE.Vector3(0, 2.4, -36.0) },
      // 0.25: Re-entering central gallery, advancing forward
      { t: 0.25, pos: new THREE.Vector3(0, 2.4, -32.0), look: new THREE.Vector3(1.2, 2.35, -44.0) },

      // 0.28: Angling toward Portal II archway on the right
      { t: 0.28, pos: new THREE.Vector3(2.2, 2.35, -43.5), look: new THREE.Vector3(8.0, 2.2, -45.0) },
      // 0.30: Passing THROUGH Portal II doorway arch at X = +4.0
      { t: 0.30, pos: new THREE.Vector3(4.4, 2.25, -45.0), look: new THREE.Vector3(15.0, 2.6, -45.0) },
      // 0.32: Chamber II Hero View (Versace Suite - monumental 11.6m x 5.6m 4K artwork & oak gallery)
      { t: 0.32, pos: new THREE.Vector3(7.8, 2.25, -45.0), look: new THREE.Vector3(20.0, 3.20, -45.0) },
      // 0.36: Chamber II Panoramic Gallery View
      { t: 0.36, pos: new THREE.Vector3(9.2, 2.15, -45.0), look: new THREE.Vector3(20.0, 3.20, -45.0) },
      // 0.39: Gliding backward through Portal II doorway into hallway
      { t: 0.39, pos: new THREE.Vector3(4.0, 2.3, -48.0), look: new THREE.Vector3(0, 2.4, -62.0) },
      // 0.42: Advancing in central gallery toward Portal III
      { t: 0.42, pos: new THREE.Vector3(0, 2.4, -58.0), look: new THREE.Vector3(-1.2, 2.35, -69.0) },

      // 0.45: Angling toward Portal III archway on the left
      { t: 0.45, pos: new THREE.Vector3(-2.2, 2.35, -68.5), look: new THREE.Vector3(-8.0, 2.2, -70.0) },
      // 0.47: Passing THROUGH Portal III doorway arch at X = -4.0
      { t: 0.47, pos: new THREE.Vector3(-4.4, 2.25, -70.0), look: new THREE.Vector3(-15.0, 2.6, -70.0) },
      // 0.49: Chamber III Hero View (Sacred Sanctum - monumental 9.6m x 5.4m artwork & glowing halo)
      { t: 0.49, pos: new THREE.Vector3(-7.8, 2.25, -70.0), look: new THREE.Vector3(-20.0, 3.20, -70.0) },
      // 0.53: Chamber III Panoramic Gallery View
      { t: 0.53, pos: new THREE.Vector3(-9.2, 2.15, -70.0), look: new THREE.Vector3(-20.0, 3.20, -70.0) },
      // 0.56: Gliding backward through Portal III doorway into hallway
      { t: 0.56, pos: new THREE.Vector3(-4.0, 2.3, -73.0), look: new THREE.Vector3(0, 2.4, -86.0) },
      // 0.59: Advancing in central gallery toward Portal IV
      { t: 0.59, pos: new THREE.Vector3(0, 2.4, -82.0), look: new THREE.Vector3(1.2, 2.35, -94.0) },

      // 0.62: Angling toward Portal IV archway on the right
      { t: 0.62, pos: new THREE.Vector3(2.2, 2.35, -93.5), look: new THREE.Vector3(8.0, 2.2, -95.0) },
      // 0.64: Passing THROUGH Portal IV doorway arch at X = +4.0
      { t: 0.64, pos: new THREE.Vector3(4.4, 2.25, -95.0), look: new THREE.Vector3(15.0, 2.6, -95.0) },
      // 0.66: Chamber IV Hero View (Executive Boardroom - monumental 12.2m x 5.8m artwork)
      { t: 0.66, pos: new THREE.Vector3(7.8, 2.25, -95.0), look: new THREE.Vector3(20.0, 3.20, -95.0) },
      // 0.70: Chamber IV Panoramic Gallery View
      { t: 0.70, pos: new THREE.Vector3(9.2, 2.15, -95.0), look: new THREE.Vector3(20.0, 3.20, -95.0) },
      // 0.73: Gliding backward through Portal IV doorway into hallway
      { t: 0.73, pos: new THREE.Vector3(4.0, 2.3, -98.0), look: new THREE.Vector3(0, 2.4, -111.0) },
      // 0.76: Advancing in central gallery toward Portal V
      { t: 0.76, pos: new THREE.Vector3(0, 2.4, -107.0), look: new THREE.Vector3(-1.2, 2.35, -119.0) },

      // 0.79: Angling toward Portal V archway on the left
      { t: 0.79, pos: new THREE.Vector3(-2.2, 2.35, -118.5), look: new THREE.Vector3(-8.0, 2.2, -120.0) },
      // 0.81: Passing THROUGH Portal V doorway arch at X = -4.0
      { t: 0.81, pos: new THREE.Vector3(-4.4, 2.25, -120.0), look: new THREE.Vector3(-15.0, 2.6, -120.0) },
      // 0.83: Chamber V Hero View (Royal Salon - backlit marble media wall & floating stairs)
      { t: 0.83, pos: new THREE.Vector3(-7.8, 2.25, -120.0), look: new THREE.Vector3(-20.0, 3.20, -120.0) },
      // 0.87: Chamber V Panoramic Gallery View
      { t: 0.87, pos: new THREE.Vector3(-9.2, 2.15, -120.0), look: new THREE.Vector3(-20.0, 3.20, -120.0) },
      // 0.90: Gliding backward through Portal V doorway into hallway
      { t: 0.90, pos: new THREE.Vector3(-4.0, 2.3, -123.0), look: new THREE.Vector3(0, 2.4, -136.0) },
      // 0.92: Advancing in central gallery toward Portal VI
      { t: 0.92, pos: new THREE.Vector3(0, 2.4, -132.0), look: new THREE.Vector3(1.2, 2.35, -144.0) },

      // 0.93: Angling toward Portal VI archway on the right
      { t: 0.93, pos: new THREE.Vector3(2.2, 2.35, -143.5), look: new THREE.Vector3(8.0, 2.2, -145.0) },
      // 0.935: Passing THROUGH Portal VI doorway arch at X = +4.0
      { t: 0.935, pos: new THREE.Vector3(4.4, 2.25, -145.0), look: new THREE.Vector3(15.0, 2.6, -145.0) },
      // 0.94: Chamber VI Hero View (Corporate Reception - sculptural brass concierge & chevron timber)
      { t: 0.94, pos: new THREE.Vector3(7.8, 2.25, -145.0), look: new THREE.Vector3(20.0, 3.20, -145.0) },
      // 0.95: Chamber VI Panoramic Gallery View
      { t: 0.95, pos: new THREE.Vector3(9.2, 2.15, -145.0), look: new THREE.Vector3(20.0, 3.20, -145.0) },
      // 0.96: Gliding backward through Portal VI doorway into hallway
      { t: 0.96, pos: new THREE.Vector3(4.0, 2.3, -148.0), look: new THREE.Vector3(0, 2.4, -162.0) },
      // 0.98: Advancing down central gallery toward Founder's Double Door
      { t: 0.98, pos: new THREE.Vector3(0, 2.4, -156.0), look: new THREE.Vector3(0, 2.4, -168.5) },
      // 1.00: Arriving directly in front of the Founder's Atelier Double Door at hallZEnd + 1.5
      { t: 1.00, pos: new THREE.Vector3(0, 2.35, -162.5), look: new THREE.Vector3(0, 2.45, -168.5) },
    ];

    // Mobile-only 3D chamber tour waypoints: natural walk-in -> stand & pan LEFT -> MIDDLE -> RIGHT -> see doorway & EXIT forward
    const mobileCameraWaypoints: CameraWaypoint[] = [
      { t: 0.00, pos: new THREE.Vector3(0, 2.45, 8.0), look: new THREE.Vector3(0, 2.4, -18.0) },
      { t: 0.06, pos: new THREE.Vector3(0, 2.4, -6.0), look: new THREE.Vector3(0, 2.4, -22.0) },
      { t: 0.10, pos: new THREE.Vector3(-2.2, 2.35, -18.5), look: new THREE.Vector3(-8.0, 2.4, -20.0) },
      { t: 0.12, pos: new THREE.Vector3(-5.0, 2.35, -20.0), look: new THREE.Vector3(-12.5, 2.9, -16.0) },
      // Chamber 1 (Grand Living): Stand at (-9.0, 2.75, -20.0) -> Pan Left Wall -> Middle Wall -> Right Wall -> Turn to Doorway & Exit
      { t: 0.135, pos: new THREE.Vector3(-9.0, 2.75, -20.0), look: new THREE.Vector3(-12.9, 3.25, -12.5) },
      { t: 0.155, pos: new THREE.Vector3(-9.0, 2.75, -20.0), look: new THREE.Vector3(-20.8, 3.25, -20.0) },
      { t: 0.178, pos: new THREE.Vector3(-9.0, 2.75, -20.0), look: new THREE.Vector3(-12.9, 3.25, -27.5) },
      { t: 0.200, pos: new THREE.Vector3(-6.2, 2.40, -20.0), look: new THREE.Vector3(-1.0, 2.40, -24.0) },
      { t: 0.225, pos: new THREE.Vector3(-2.2, 2.40, -22.0), look: new THREE.Vector3(0, 2.40, -38.0) },
      { t: 0.255, pos: new THREE.Vector3(0, 2.40, -32.0), look: new THREE.Vector3(0, 2.40, -46.0) },

      { t: 0.28, pos: new THREE.Vector3(2.2, 2.35, -43.5), look: new THREE.Vector3(8.0, 2.4, -45.0) },
      { t: 0.30, pos: new THREE.Vector3(5.0, 2.35, -45.0), look: new THREE.Vector3(12.5, 2.9, -49.0) },
      // Chamber 2 (Versace Suite): Stand at (+9.0, 2.75, -45.0) -> Pan Left Wall -> Middle Wall -> Right Wall -> Turn to Doorway & Exit
      { t: 0.315, pos: new THREE.Vector3(9.0, 2.75, -45.0), look: new THREE.Vector3(12.9, 3.25, -52.5) },
      { t: 0.335, pos: new THREE.Vector3(9.0, 2.75, -45.0), look: new THREE.Vector3(20.8, 3.25, -45.0) },
      { t: 0.358, pos: new THREE.Vector3(9.0, 2.75, -45.0), look: new THREE.Vector3(12.9, 3.25, -37.5) },
      { t: 0.380, pos: new THREE.Vector3(6.2, 2.40, -45.0), look: new THREE.Vector3(1.0, 2.40, -49.0) },
      { t: 0.402, pos: new THREE.Vector3(2.2, 2.40, -47.0), look: new THREE.Vector3(0, 2.40, -63.0) },
      { t: 0.425, pos: new THREE.Vector3(0, 2.40, -58.0), look: new THREE.Vector3(0, 2.40, -71.0) },

      { t: 0.45, pos: new THREE.Vector3(-2.2, 2.35, -68.5), look: new THREE.Vector3(-8.0, 2.4, -70.0) },
      { t: 0.47, pos: new THREE.Vector3(-5.0, 2.35, -70.0), look: new THREE.Vector3(-12.5, 2.9, -66.0) },
      // Chamber 3 (Sacred Sanctum): Stand at (-9.0, 2.75, -70.0) -> Pan Left -> Middle -> Right -> Exit
      { t: 0.485, pos: new THREE.Vector3(-9.0, 2.75, -70.0), look: new THREE.Vector3(-12.9, 3.25, -62.5) },
      { t: 0.505, pos: new THREE.Vector3(-9.0, 2.75, -70.0), look: new THREE.Vector3(-20.8, 3.25, -70.0) },
      { t: 0.528, pos: new THREE.Vector3(-9.0, 2.75, -70.0), look: new THREE.Vector3(-12.9, 3.25, -77.5) },
      { t: 0.550, pos: new THREE.Vector3(-6.2, 2.40, -70.0), look: new THREE.Vector3(-1.0, 2.40, -74.0) },
      { t: 0.572, pos: new THREE.Vector3(-2.2, 2.40, -72.0), look: new THREE.Vector3(0, 2.40, -88.0) },
      { t: 0.595, pos: new THREE.Vector3(0, 2.40, -82.0), look: new THREE.Vector3(0, 2.40, -96.0) },

      { t: 0.62, pos: new THREE.Vector3(2.2, 2.35, -93.5), look: new THREE.Vector3(8.0, 2.4, -95.0) },
      { t: 0.64, pos: new THREE.Vector3(5.0, 2.35, -95.0), look: new THREE.Vector3(12.5, 2.9, -99.0) },
      // Chamber 4 (Executive Boardroom): Stand at (+9.0, 2.75, -95.0) -> Pan Left -> Middle -> Right -> Exit
      { t: 0.655, pos: new THREE.Vector3(9.0, 2.75, -95.0), look: new THREE.Vector3(12.9, 3.25, -102.5) },
      { t: 0.675, pos: new THREE.Vector3(9.0, 2.75, -95.0), look: new THREE.Vector3(20.8, 3.25, -95.0) },
      { t: 0.698, pos: new THREE.Vector3(9.0, 2.75, -95.0), look: new THREE.Vector3(12.9, 3.25, -87.5) },
      { t: 0.720, pos: new THREE.Vector3(6.2, 2.40, -95.0), look: new THREE.Vector3(1.0, 2.40, -99.0) },
      { t: 0.742, pos: new THREE.Vector3(2.2, 2.40, -97.0), look: new THREE.Vector3(0, 2.40, -113.0) },
      { t: 0.765, pos: new THREE.Vector3(0, 2.40, -107.0), look: new THREE.Vector3(0, 2.40, -121.0) },

      { t: 0.79, pos: new THREE.Vector3(-2.2, 2.35, -118.5), look: new THREE.Vector3(-8.0, 2.4, -120.0) },
      { t: 0.81, pos: new THREE.Vector3(-5.0, 2.35, -120.0), look: new THREE.Vector3(-12.5, 2.9, -116.0) },
      // Chamber 5 (Royal Living): Stand at (-9.0, 2.75, -120.0) -> Pan Left -> Middle -> Right -> Exit
      { t: 0.825, pos: new THREE.Vector3(-9.0, 2.75, -120.0), look: new THREE.Vector3(-12.9, 3.25, -112.5) },
      { t: 0.845, pos: new THREE.Vector3(-9.0, 2.75, -120.0), look: new THREE.Vector3(-20.8, 3.25, -120.0) },
      { t: 0.868, pos: new THREE.Vector3(-9.0, 2.75, -120.0), look: new THREE.Vector3(-12.9, 3.25, -127.5) },
      { t: 0.890, pos: new THREE.Vector3(-6.2, 2.40, -120.0), look: new THREE.Vector3(-1.0, 2.40, -124.0) },
      { t: 0.908, pos: new THREE.Vector3(-2.2, 2.40, -122.0), look: new THREE.Vector3(0, 2.40, -138.0) },
      { t: 0.922, pos: new THREE.Vector3(0, 2.40, -132.0), look: new THREE.Vector3(0, 2.40, -146.0) },

      { t: 0.93, pos: new THREE.Vector3(2.2, 2.35, -143.5), look: new THREE.Vector3(8.0, 2.4, -145.0) },
      { t: 0.935, pos: new THREE.Vector3(5.0, 2.35, -145.0), look: new THREE.Vector3(12.5, 2.9, -149.0) },
      // Chamber 6 (Corporate Lobby): Stand at (+9.0, 2.75, -145.0) -> Pan Left -> Middle -> Right -> Exit
      { t: 0.940, pos: new THREE.Vector3(9.0, 2.75, -145.0), look: new THREE.Vector3(12.9, 3.25, -152.5) },
      { t: 0.946, pos: new THREE.Vector3(9.0, 2.75, -145.0), look: new THREE.Vector3(20.8, 3.25, -145.0) },
      { t: 0.952, pos: new THREE.Vector3(9.0, 2.75, -145.0), look: new THREE.Vector3(12.9, 3.25, -137.5) },
      { t: 0.958, pos: new THREE.Vector3(6.2, 2.40, -145.0), look: new THREE.Vector3(1.0, 2.40, -149.0) },
      { t: 0.966, pos: new THREE.Vector3(2.2, 2.40, -147.0), look: new THREE.Vector3(0, 2.40, -162.0) },
      { t: 0.98, pos: new THREE.Vector3(0, 2.4, -156.0), look: new THREE.Vector3(0, 2.4, -168.5) },
      { t: 1.00, pos: new THREE.Vector3(0, 2.35, -162.5), look: new THREE.Vector3(0, 2.45, -168.5) },
    ];

    // Straight-through desktop main corridor spline (scroll moves straight down hall without auto-turning into rooms)
    const corridorWaypoints: CameraWaypoint[] = [
      { t: 0.00, pos: new THREE.Vector3(0, 2.45, 8.0), look: new THREE.Vector3(0, 2.40, -18.0) },
      { t: 0.15, pos: new THREE.Vector3(0, 2.40, -16.5), look: new THREE.Vector3(0, 2.40, -40.0) },
      { t: 0.32, pos: new THREE.Vector3(0, 2.40, -41.5), look: new THREE.Vector3(0, 2.40, -65.0) },
      { t: 0.49, pos: new THREE.Vector3(0, 2.40, -66.5), look: new THREE.Vector3(0, 2.40, -90.0) },
      { t: 0.66, pos: new THREE.Vector3(0, 2.40, -91.5), look: new THREE.Vector3(0, 2.40, -115.0) },
      { t: 0.83, pos: new THREE.Vector3(0, 2.40, -116.5), look: new THREE.Vector3(0, 2.40, -140.0) },
      { t: 0.94, pos: new THREE.Vector3(0, 2.40, -141.5), look: new THREE.Vector3(0, 2.40, -160.0) },
      { t: 1.00, pos: new THREE.Vector3(0, 2.35, -162.5), look: new THREE.Vector3(0, 2.45, -168.5) },
    ];

    const ROOM_ENTRANCE_Z: Record<string, number> = {
      grand: -20.0,
      versace: -45.0,
      sacred: -70.0,
      corporate: -95.0,
      royal_living: -120.0,
      corporate_lobby: -145.0,
    };

    const ROOM_SEQUENCES: Record<string, { startT: number; heroLocalT: number; endT: number }> = {
      grand: { startT: 0.10, heroLocalT: 0.42, endT: 0.22 },
      versace: { startT: 0.28, heroLocalT: 0.36, endT: 0.39 },
      sacred: { startT: 0.45, heroLocalT: 0.36, endT: 0.56 },
      corporate: { startT: 0.62, heroLocalT: 0.36, endT: 0.73 },
      royal_living: { startT: 0.79, heroLocalT: 0.36, endT: 0.90 },
      corporate_lobby: { startT: 0.93, heroLocalT: 0.33, endT: 0.96 },
    };

    const _trajPos = new THREE.Vector3();
    const _trajLook = new THREE.Vector3();
    const _trajResult = { pos: _trajPos, look: _trajLook };
    const _roomPos = new THREE.Vector3();
    const _roomLook = new THREE.Vector3();

    const sampleWaypoints = (
      waypoints: CameraWaypoint[],
      progressVal: number,
      outPos: THREE.Vector3,
      outLook: THREE.Vector3
    ) => {
      const clamped = THREE.MathUtils.clamp(progressVal, 0, 1);
      let i = 0;
      while (i < waypoints.length - 1 && waypoints[i + 1].t <= clamped) {
        i++;
      }
      if (i >= waypoints.length - 1) {
        const last = waypoints[waypoints.length - 1];
        outPos.copy(last.pos);
        outLook.copy(last.look);
        return;
      }
      const k0 = waypoints[i];
      const k1 = waypoints[i + 1];
      const range = k1.t - k0.t;
      const rawU = range > 0 ? (clamped - k0.t) / range : 0;
      // Smooth cubic Hermite curve for smooth acceleration/deceleration without jerk
      const u = rawU * rawU * (3 - 2 * rawU);
      outPos.lerpVectors(k0.pos, k1.pos, u);
      outLook.lerpVectors(k0.look, k1.look, u);
    };

    const getCameraTrajectory = (progressVal: number) => {
      const isMob = isMobileViewportRef.current || window.innerWidth < 768;
      const activeWaypoints = isMob ? mobileCameraWaypoints : corridorWaypoints;
      sampleWaypoints(activeWaypoints, progressVal, _trajPos, _trajLook);
      return _trajResult;
    };

    const enterChamberRoom = (chamber: ChamberInfo) => {
      if (!chamber || chamber.id === "founder") return;
      const seq = ROOM_SEQUENCES[chamber.id];
      if (!seq) return;
      const rv = roomVisitRef.current;
      gsap.killTweensOf(rv);
      rv.active = true;
      rv.chamberId = chamber.id;
      rv.returnCorridorT = sceneStateRef.current.currentProgress;
      rv.localT = 0.08;
      rv.targetLocalT = seq.heroLocalT;
      rv.isTransitioning = true;
      sceneStateRef.current.targetVelocity = 0;
      setEnteredRoomId(chamber.id);
      setNearbyChamber(null);
      nearbyChamberIdRef.current = null;
      currentChamberIdRef.current = chamber.id;
      setActiveChamber(chamber);
      playSound(180);

      gsap.to(rv, {
        blend: 1,
        duration: 0.75,
        ease: "power2.out",
      });
      gsap.to(rv, {
        localT: seq.heroLocalT,
        duration: 1.55,
        ease: "power2.inOut",
        onComplete: () => {
          rv.isTransitioning = false;
        },
      });
    };

    const exitChamberRoom = () => {
      const rv = roomVisitRef.current;
      if (!rv.active) return;
      gsap.killTweensOf(rv);
      rv.isTransitioning = true;
      playSound(150);
      gsap.to(rv, {
        localT: 0.0,
        duration: 0.65,
        ease: "power2.inOut",
      });
      gsap.to(rv, {
        blend: 0,
        duration: 0.85,
        ease: "power2.inOut",
        onComplete: () => {
          rv.active = false;
          rv.chamberId = null;
          rv.isTransitioning = false;
          setEnteredRoomId(null);
          currentChamberIdRef.current = null;
          setActiveChamber(null);
        },
      });
    };

    enterChamberRoomRef.current = enterChamberRoom;
    exitChamberRoomRef.current = exitChamberRoom;

    // --- 9b. CORRIDOR WALL MURAL INSPECT SYSTEM (RAYCAST & SMOOTH CAMERA TURN) ---
    const raycaster = new THREE.Raycaster();
    const mouseVec = new THREE.Vector2();

    const getCorridorProgressForZ = (targetZ: number): number => {
      let bestT = sceneStateRef.current.currentProgress;
      let minDiff = 9999;
      for (let sampleT = 0; sampleT <= 1; sampleT += 0.002) {
        const pt = getCameraTrajectory(sampleT);
        if (Math.abs(pt.pos.x) < 2.0) {
          const diff = Math.abs(pt.pos.z - targetZ);
          if (diff < minDiff) {
            minDiff = diff;
            bestT = sampleT;
          }
        }
      }
      return bestT;
    };

    const enterInspectMode = (mesh: THREE.Mesh) => {
      const data = mesh.userData;
      if (!data || (!data.isCorridorMural && !data.isChamberMural)) return;
      if (isMobileViewportRef.current) {
        mobileYawRef.current.velocity = 0;
        mobileYawRef.current.target = 0;
        mobileYawRef.current.current = 0;
      }

      const inspect = inspectStateRef.current;
      if (inspect.active && (inspect.muralMesh === mesh || (data.title && inspect.title === data.title))) {
        exitInspectMode();
        return;
      }

      if (data.isChamberMural) {
        if (typeof data.chamberProgress === "number") {
          sceneStateRef.current.currentProgress = data.chamberProgress;
          sceneStateRef.current.targetProgress = data.chamberProgress;
          inspect.lastInspectProgress = data.chamberProgress;
        }

        const mTitle = data.title || "Curated Interior Masterpiece";
        const mSide = data.side || "Chamber Gallery Wall";

        inspect.active = true;
        inspect.muralMesh = mesh;
        inspect.title = mTitle;
        inspect.side = mSide;
        inspect.targetPos.copy(data.targetCamPos);
        inspect.targetLook.copy(data.targetCamLook);

        setInspectedCorridorMural({
          title: mTitle,
          side: mSide,
        });

        if (inspect.tween) inspect.tween.kill();
        inspect.tween = gsap.to(inspect, {
          blend: 1,
          duration: 1.15,
          ease: "power2.inOut",
        });
        return;
      }

      const aspect =
        (mountRef.current?.clientWidth || window.innerWidth) /
        (mountRef.current?.clientHeight || window.innerHeight);

      // Responsive stand-back distance:
      // Desktop: 1.85m gives a museum framing of the 6.8m x 4.4m artwork
      // Mobile: 2.25m gives extra horizontal margin so the entire painting fits comfortably
      const standBackDist = aspect < 1.0 ? 2.25 : 1.85;
      const camX = data.facingDir === 1 ? standBackDist : -standBackDist;
      const camY = 2.85;
      const camZ = data.muralZ;

      const lookX = data.muralX;
      const lookY = 2.92;
      const lookZ = data.muralZ;

      // Sync current corridor progress to the mural's hallway position
      const pMural = getCorridorProgressForZ(data.muralZ);
      sceneStateRef.current.currentProgress = pMural;
      sceneStateRef.current.targetProgress = pMural;
      inspect.lastInspectProgress = pMural;

      const mTitle = data.title || "Curated Interior Architecture";
      const mSide = data.facingDir === 1 ? "West Gallery Wall" : "East Gallery Wall";

      inspect.active = true;
      inspect.muralMesh = mesh;
      inspect.title = mTitle;
      inspect.side = mSide;
      inspect.targetPos.set(camX, camY, camZ);
      inspect.targetLook.set(lookX, lookY, lookZ);

      setInspectedCorridorMural({
        title: mTitle,
        side: mSide,
      });

      if (inspect.tween) inspect.tween.kill();
      inspect.tween = gsap.to(inspect, {
        blend: 1,
        duration: 1.15,
        ease: "power2.inOut",
      });
    };

    const exitInspectMode = () => {
      const inspect = inspectStateRef.current;
      if (!inspect.active && inspect.blend === 0) return;

      inspect.active = false;
      inspect.lastExitTime = performance.now();
      setInspectedCorridorMural(null);

      if (inspect.tween) inspect.tween.kill();
      inspect.tween = gsap.to(inspect, {
        blend: 0,
        duration: 0.85,
        ease: "power2.out",
        onComplete: () => {
          inspect.muralMesh = null;
          inspect.title = null;
          inspect.side = null;
        },
      });
    };
    exitInspectModeRef.current = exitInspectMode;

    // --- 10. PRE-WARM GPU: PRELOAD TEXTURES & SHADERS ACROSS ALL WAYPOINTS ---
    const allTextures = [
      calacattaMarbleTex,
      italianBlackMarbleTex,
      chamberBlackMarbleTex,
      runnerRugTex,
      fineLimestoneTex,
      honeyFlutedOakTex,
      ...allMuralTextures,
      ...allChamberTextures,
      ...allExhibitionArtTextures,
    ];

    // --- GRAND ENTRANCE DOOR OPENING, PROGRESSIVE LIGHT REVEAL & SKIP SEQUENCE ---
    const lightingZones = bayLightingFixtures.map((bay) => {
      const cz = bay.cz;
      const sconces = sconceLightingFixtures.filter((s) => Math.abs(s.z - cz) <= 6.5);
      const murals = muralLightingFixtures.filter((m) => Math.abs(m.z - cz) <= 6.5);
      const arches = archLightingFixtures.filter((a) => Math.abs(a.z - cz) <= 6.5);
      return {
        cz,
        lensMat: bay.lensMat,
        haloMat: bay.haloMat,
        coveMat: bay.coveMat,
        sconces,
        murals,
        arches,
      };
    });

    const snapAllLightsToFull = () => {
      sceneStateRef.current.introComplete = true;
      hemiLight.intensity = 1.45;
      hemiLight.color.set(0xfffaee);
      hemiLight.groundColor.set(0xd8c8b2);
      mainSun.intensity = 1.10;
      fillSun.intensity = 1.10;
      ceilingUpLight.intensity = 1.0;
      corridorCeilingMat.emissiveIntensity = 0.20;
      luxuryCofferMat.emissiveIntensity = 0.38;
      artLampHoodMat.emissiveIntensity = 0.75;
      scene.background = new THREE.Color("#ede5d9");
      if (scene.fog) {
        (scene.fog as THREE.Fog).color.set("#e4d8c8");
        (scene.fog as THREE.Fog).near = 85;
        (scene.fog as THREE.Fog).far = 185;
      }
      waveLight.intensity = 0;

      const dRefs = doorAnimationRef.current;
      if (dRefs.doorKeyLight) dRefs.doorKeyLight.intensity = 0;
      if (dRefs.doorUplight) dRefs.doorUplight.intensity = 0;
      if (dRefs.porticoFill) dRefs.porticoFill.intensity = 0;

      lightingZones.forEach((zone) => {
        zone.lensMat.emissiveIntensity = 3.4;
        zone.haloMat.opacity = 0.70;
        zone.coveMat.emissiveIntensity = 1.5;
        zone.sconces.forEach((s) => {
          s.shadeMat.emissiveIntensity = 1.8;
          s.scallopMat.opacity = 0.70;
        });
        zone.murals.forEach((m) => {
          m.lampMat.emissiveIntensity = 0.75;
          m.canvasMat.emissiveIntensity = 0.38;
        });
        zone.arches.forEach((a) => {
          a.lensMat.emissiveIntensity = 1.5;
        });
      });

      torchereGlowMat.emissiveIntensity = 1.0;
      backlitWindowMat.emissiveIntensity = 0.70;
      floorSpillMat.opacity = 0.25;
      focalLightSpill.intensity = 1.6;
    };

    // Dynamic Chamber Lighting Configs for Pooled Lights
    const CHAMBER_LIGHTS = [
      {
        heroP: 0.15,
        spotPos: [-11.5, 6.8, -24.8] as const,
        spotTarget: [-5.8, 0.35, -20.0] as const,
        spotColor: 0xffecd0,
        spotIntensity: 1.8,
        chPos: [-17.0, 5.2, -20.0] as const,
        chColor: 0xfff0d6,
        chIntensity: 0.85,
        chDist: 11.0,
      },
      {
        heroP: 0.32,
        spotPos: [19.0, 6.6, -45.0] as const,
        spotTarget: [17.0, 2.5, -45.0] as const,
        spotColor: 0xffecd0,
        spotIntensity: 1.8,
        chPos: [17.0, 5.3, -45.0] as const,
        chColor: 0xffebd2,
        chIntensity: 0.80,
        chDist: 10.0,
      },
      {
        heroP: 0.49,
        spotPos: [-19.0, 6.6, -70.0] as const,
        spotTarget: [-17.0, 2.5, -70.0] as const,
        spotColor: 0xffeed6,
        spotIntensity: 1.8,
        chPos: [-17.0, 5.1, -70.0] as const,
        chColor: 0xff9e28,
        chIntensity: 0.90,
        chDist: 9.5,
      },
      {
        heroP: 0.66,
        spotPos: [19.0, 6.6, -95.0] as const,
        spotTarget: [17.0, 2.5, -95.0] as const,
        spotColor: 0xffecd0,
        spotIntensity: 1.8,
        chPos: [17.0, 5.2, -95.0] as const,
        chColor: 0xffeed8,
        chIntensity: 0.75,
        chDist: 10.0,
      },
      {
        heroP: 0.83,
        spotPos: [-19.0, 6.6, -120.0] as const,
        spotTarget: [-17.0, 2.5, -120.0] as const,
        spotColor: 0xffeed6,
        spotIntensity: 1.8,
        chPos: [-17.0, 5.2, -120.0] as const,
        chColor: 0xfff2d4,
        chIntensity: 0.95,
        chDist: 12.0,
      },
      {
        heroP: 0.94,
        spotPos: [19.0, 6.6, -145.0] as const,
        spotTarget: [17.0, 2.5, -145.0] as const,
        spotColor: 0xffecd0,
        spotIntensity: 1.8,
        chPos: [17.0, 5.1, -145.0] as const,
        chColor: 0xfff4e6,
        chIntensity: 0.80,
        chDist: 10.0,
      },
      {
        heroP: 1.00,
        spotPos: [0, 6.2, -162.0] as const,
        spotTarget: [0, 2.5, -168.5] as const,
        spotColor: 0xffeed2,
        spotIntensity: 2.2,
        chPos: [0, 5.4, -165.0] as const,
        chColor: 0xffecc4,
        chIntensity: 0.90,
        chDist: 14.0,
      },
    ];

    const warmUpGPU = () => {
      // 1. Pre-upload all loaded textures to VRAM
      allTextures.forEach((tex) => {
        try {
          const img = tex?.image as { complete?: boolean; width?: number } | undefined;
          if (img && (img.complete || (img.width && img.width > 0))) {
            renderer.initTexture(tex);
          }
        } catch (_) {}
      });

      // 2. Reveal hallwayGroup and all 6 chambers so compiler traverses every single material & light
      hallwayGroup.visible = true;
      if (chamber1Group) chamber1Group.visible = true;
      if (chamber2Group) chamber2Group.visible = true;
      if (chamber3Group) chamber3Group.visible = true;
      if (chamber4Group) chamber4Group.visible = true;
      if (chamber5Group) chamber5Group.visible = true;
      if (chamber6Group) chamber6Group.visible = true;

      // 3. Ignite full mansion illumination so shaders are compiled for active lit conditions
      const wasIntroComplete = sceneStateRef.current.introComplete;
      snapAllLightsToFull();

      // 4. Exhaustive Pre-Compilation:
      // Temporarily disable frustum culling on all scene meshes so Three.js compiler compiles EVERY single
      // material, texture, chandelier, artifact, and particle across all 6 rooms and hallway
      const culledMeshes: THREE.Object3D[] = [];
      scene.traverse((obj) => {
        if (obj.frustumCulled) {
          culledMeshes.push(obj);
          obj.frustumCulled = false;
        }
      });

      // Compile across all 6 chambers with their respective pooled lights activated
      for (let chIdx = 0; chIdx < CHAMBER_LIGHTS.length; chIdx++) {
        const ch = CHAMBER_LIGHTS[chIdx];
        if (activeChamberSpot && activeChandelierLight) {
          activeChamberSpot.position.set(ch.spotPos[0], ch.spotPos[1], ch.spotPos[2]);
          activeChamberSpot.target.position.set(ch.spotTarget[0], ch.spotTarget[1], ch.spotTarget[2]);
          activeChamberSpot.color.setHex(ch.spotColor);
          activeChamberSpot.intensity = ch.spotIntensity;
          activeChandelierLight.position.set(ch.chPos[0], ch.chPos[1], ch.chPos[2]);
          activeChandelierLight.color.setHex(ch.chColor);
          activeChandelierLight.intensity = ch.chIntensity;
        }
        if (sanctumDiyaLight) {
          sanctumDiyaLight.intensity = chIdx === 2 ? 1.0 : 0.0;
        }
        const { pos, look } = getCameraTrajectory(ch.heroP);
        camera.position.copy(pos);
        camera.lookAt(look);
        camera.updateMatrixWorld();
        renderer.compile(scene, camera);
        renderer.render(scene, camera);
      }

      // Also compile along hallway gallery waypoints
      const hallwayP = [0.0, 0.08, 0.25, 0.42, 0.59, 0.76, 0.93];
      for (const hp of hallwayP) {
        const { pos, look } = getCameraTrajectory(hp);
        camera.position.copy(pos);
        camera.lookAt(look);
        camera.updateMatrixWorld();
        renderer.compile(scene, camera);
        renderer.render(scene, camera);
      }

      // Restore original frustum culling
      culledMeshes.forEach((obj) => {
        obj.frustumCulled = true;
      });

      // 5. If door is still loading or ready, restore pre-door state outside closed doors
      if (sceneStateRef.current.doorState === "loading" || sceneStateRef.current.doorState === "ready") {
        hallwayGroup.visible = false;
        camera.position.set(0, 2.85, 14.5);
        camera.lookAt(0, 3.10, 8.2);
        camera.updateMatrixWorld();
        if (!wasIntroComplete) {
          sceneStateRef.current.introComplete = false;
          mainSun.intensity = 0.0;
          fillSun.intensity = 0.0;
          ceilingUpLight.intensity = 0.0;
        }
      }
    };

    triggerWarmUpGPU = warmUpGPU;
    warmUpGPU();

    const runHallwayLightSequence = () => {
      if (sceneStateRef.current.isLightingSequence) return;
      sceneStateRef.current.isLightingSequence = true;
      setIsLightingSequence(true);

      const humController = isMutedRef.current ? null : startElectricHum();

      const tl = gsap.timeline({
        onComplete: () => {
          sceneStateRef.current.isLightingSequence = false;
          sceneStateRef.current.introComplete = true;
          setIsLightingSequence(false);
          document.body.classList.remove("cinematic-active");
          humController?.stop();
        },
      });
      lightingTimelineRef.current = tl;

      // Moving dynamic wave key light starts at entrance and sweeps down corridor
      waveLight.intensity = 3.6;
      waveLight.position.set(0, 5.5, 8.0);

      // Smoothly ramp global ambient daylight from cool dim moonlight (0.25) to daytime sunlit brilliance (1.45)
      tl.to(hemiLight, { intensity: 1.45, duration: 1.15, ease: "power1.inOut" }, 0);
      const hemiCol = { r: 0x38 / 255, g: 0x46 / 255, b: 0x5c / 255 };
      tl.to(hemiCol, {
        r: 0xff / 255, g: 0xfa / 255, b: 0xee / 255,
        duration: 1.15,
        ease: "power1.inOut",
        onUpdate: () => hemiLight.color.setRGB(hemiCol.r, hemiCol.g, hemiCol.b),
      }, 0);
      const hemiGnd = { r: 0x18 / 255, g: 0x1c / 255, b: 0x26 / 255 };
      tl.to(hemiGnd, {
        r: 0xd8 / 255, g: 0xc8 / 255, b: 0xb2 / 255,
        duration: 1.15,
        ease: "power1.inOut",
        onUpdate: () => hemiLight.groundColor.setRGB(hemiGnd.r, hemiGnd.g, hemiGnd.b),
      }, 0);

      // Ramp balanced symmetrical suns together
      tl.to(mainSun, { intensity: 1.10, duration: 1.15, ease: "power1.inOut" }, 0);
      tl.to(fillSun, { intensity: 1.10, duration: 1.15, ease: "power1.inOut" }, 0);
      tl.to(ceilingUpLight, { intensity: 1.0, duration: 1.15, ease: "power1.inOut" }, 0);
      tl.to(corridorCeilingMat, { emissiveIntensity: 0.20, duration: 1.15, ease: "power1.inOut" }, 0);
      tl.to(luxuryCofferMat, { emissiveIntensity: 0.38, duration: 1.15, ease: "power1.inOut" }, 0);
      tl.to(artLampHoodMat, { emissiveIntensity: 0.75, duration: 1.15, ease: "power1.inOut" }, 0);

      // Smoothly transition background and fog to warm sunlit mansion atmosphere
      const bgCol = { r: 0x0e / 255, g: 0x12 / 255, b: 0x1a / 255 };
      tl.to(bgCol, {
        r: 0xed / 255, g: 0xe5 / 255, b: 0xd9 / 255,
        duration: 1.15,
        ease: "power1.inOut",
        onUpdate: () => {
          scene.background = new THREE.Color(bgCol.r, bgCol.g, bgCol.b);
        },
      }, 0);

      if (scene.fog) {
        const fogCol = { r: 0x0e / 255, g: 0x12 / 255, b: 0x1a / 255 };
        tl.to(fogCol, {
          r: 0xe4 / 255, g: 0xd8 / 255, b: 0xc8 / 255,
          duration: 1.15,
          ease: "power1.inOut",
          onUpdate: () => {
            if (scene.fog) (scene.fog as THREE.Fog).color.setRGB(fogCol.r, fogCol.g, fogCol.b);
          },
        }, 0);
        tl.to(scene.fog, { near: 85, far: 185, duration: 1.15, ease: "power1.inOut" }, 0);
      }

      // Dynamic Wave Key Light follows wave down corridor, throwing dynamic specular reflections across the floor
      tl.to(waveLight.position, {
        z: -168,
        duration: 1.15,
        ease: "power1.inOut",
      }, 0);

      // Sequential light-up animation across each zone (staggered by 0.065s for swift dynamic wave)
      const zoneStagger = 0.065;
      lightingZones.forEach((zone, idx) => {
        const tStart = idx * zoneStagger;

        // Relay click audio with upward pitch progression as wave travels down corridor
        tl.call(() => {
          playRelayClick(1.0 + (idx / 14) * 0.45, 0.03 + (idx / 14) * 0.035);
        }, [], tStart);

        // 1. Coffer Downlight Lens: micro-strike flicker then warm surge
        tl.to(zone.lensMat, { emissiveIntensity: 2.4, duration: 0.02, ease: "power3.in" }, tStart);
        tl.to(zone.lensMat, { emissiveIntensity: 1.3, duration: 0.025, ease: "power1.out" }, tStart + 0.02);
        tl.to(zone.lensMat, { emissiveIntensity: 3.4, duration: 0.10, ease: "power2.out" }, tStart + 0.045);

        // 2. Coffer Downlight Halo: soft radial bloom
        tl.to(zone.haloMat, { opacity: 0.70, duration: 0.14, ease: "power2.out" }, tStart + 0.02);

        // 3. Cove Lighting: smooth warm architectural surge (both left and right cove channels ignite together)
        tl.to(zone.coveMat, { emissiveIntensity: 1.5, duration: 0.16, ease: "power2.out" }, tStart + 0.015);

        // 4. Sconces in this zone (symmetrically paired left and right)
        zone.sconces.forEach((sconce) => {
          tl.to(sconce.shadeMat, { emissiveIntensity: 2.2, duration: 0.02, ease: "power3.in" }, tStart);
          tl.to(sconce.shadeMat, { emissiveIntensity: 1.1, duration: 0.025, ease: "power1.out" }, tStart + 0.02);
          tl.to(sconce.shadeMat, { emissiveIntensity: 1.8, duration: 0.10, ease: "power2.out" }, tStart + 0.045);
          tl.to(sconce.scallopMat, { opacity: 0.70, duration: 0.16, ease: "power2.out" }, tStart + 0.015);
        });

        // 5. Murals and picture lamps in this zone (symmetrically paired left and right)
        zone.murals.forEach((mural) => {
          tl.to(mural.lampMat, { emissiveIntensity: 0.75, duration: 0.14, ease: "power2.out" }, tStart + 0.025);
          tl.to(mural.canvasMat, { emissiveIntensity: 0.38, duration: 0.16, ease: "power2.out" }, tStart + 0.025);
        });

        // 6. Arches in this zone
        zone.arches.forEach((arch) => {
          tl.to(arch.lensMat, { emissiveIntensity: 1.5, duration: 0.14, ease: "power2.out" }, tStart + 0.02);
        });
      });

      // GRAND TERMINUS CLIMAX: Far-End Portal Ignites with Full Resonance Chime
      const terminusTime = 14 * zoneStagger + 0.04;
      tl.call(() => {
        playFullResonanceChime();
      }, [], terminusTime);

      tl.to(torchereGlowMat, { emissiveIntensity: 1.0, duration: 0.22, ease: "power2.out" }, terminusTime);
      tl.to(backlitWindowMat, { emissiveIntensity: 0.70, duration: 0.25, ease: "power2.out" }, terminusTime);
      tl.to(floorSpillMat, { opacity: 0.25, duration: 0.25, ease: "power2.out" }, terminusTime);
      tl.to(focalLightSpill, { intensity: 1.6, duration: 0.25, ease: "power2.out" }, terminusTime);

      // Fade out dynamic wave light once reveal is complete
      tl.to(waveLight, { intensity: 0, duration: 0.20, ease: "power2.in" }, terminusTime + 0.06);
    };

    const openDoorSequence = () => {
      if (sceneStateRef.current.doorState !== "ready") return;
      warmUpGPU();
      sceneStateRef.current.doorState = "opening";
      setDoorState("opening");

      // Hide custom cursor during cinematic intro sequence to avoid stray floating dot
      document.body.classList.add("cinematic-active");

      // 1. Immediately fade out the door UI overlay (title, medallion, button, tagline)
      setDoorUIFading(true);

      // Keep audio muted by default until user explicitly turns sound on
      playDoorLatchClick();
      playDoorOpeningGroan();

      const dRefs = doorAnimationRef.current;
      const tl = gsap.timeline({
        onComplete: () => {
          if (sceneStateRef.current.doorState === "opening") {
            sceneStateRef.current.doorState = "opened";
            sceneStateRef.current.currentProgress = 0;
            sceneStateRef.current.targetProgress = 0;
            setDoorState("opened");
            setIsDoorOpen(true);
            if (dRefs.doorGroup) {
              dRefs.doorGroup.visible = false;
            }
            // Trigger progressive lighting reveal down the hallway
            runHallwayLightSequence();
          }
        },
      });
      doorTimelineRef.current = tl;

      // 1b. Complete removal of door UI overlay from DOM/rendering before hallway starts
      tl.call(() => {
        setDoorUIHidden(true);
      }, [], 0.25);

      // 2. Both door handles rotate downward (unlatch click) 0s -> 0.22s
      if (dRefs.leftHandle && dRefs.rightHandle) {
        tl.to(dRefs.leftHandle.rotation, { z: -0.32, duration: 0.22, ease: "power2.inOut" }, 0);
        tl.to(dRefs.rightHandle.rotation, { z: 0.32, duration: 0.22, ease: "power2.inOut" }, 0);
      }

      // 3. Both door panels swing open inward into the hallway 0.20s -> 1.40s
      if (dRefs.leftPivot && dRefs.rightPivot) {
        tl.to(dRefs.leftPivot.rotation, { y: -Math.PI / 2.1, duration: 1.20, ease: "power2.inOut" }, 0.20);
        tl.to(dRefs.rightPivot.rotation, { y: Math.PI / 2.1, duration: 1.20, ease: "power2.inOut" }, 0.20);
      }

      // 3b. Crack slit, glow and floor spill fade out immediately as doors part (0.20s -> 0.40s)
      if (dRefs.crackSlit) {
        tl.to((dRefs.crackSlit.material as THREE.MeshBasicMaterial), { opacity: 0.0, duration: 0.20, ease: "power2.out" }, 0.20);
      }
      if (dRefs.crackGlow) {
        tl.to((dRefs.crackGlow.material as THREE.MeshBasicMaterial), { opacity: 0.0, duration: 0.20, ease: "power2.out" }, 0.20);
      }
      if (dRefs.floorSpill) {
        tl.to((dRefs.floorSpill.material as THREE.MeshBasicMaterial), { opacity: 0.0, duration: 0.25, ease: "power2.out" }, 0.20);
      }

      // 3c. Dark occluder behind doors dissolves as doors part (0.20s -> 0.55s)
      if (dRefs.doorBacker) {
        const bMat = dRefs.doorBacker.material as THREE.MeshBasicMaterial;
        tl.to(dRefs.doorBacker.scale, { x: 0.001, duration: 0.35, ease: "power2.inOut" }, 0.20);
        tl.to(bMat, { opacity: 0.0, duration: 0.35, ease: "power2.out" }, 0.20);
      }

      // 4. Reveal interior hallway meshes and all chambers at t = 0.30s so moonlit architecture is seen through parting doors
      tl.call(() => {
        hallwayGroup.visible = true;
        if (chamber1Group) chamber1Group.visible = true;
        if (chamber2Group) chamber2Group.visible = true;
        if (chamber3Group) chamber3Group.visible = true;
        if (chamber4Group) chamber4Group.visible = true;
        if (chamber5Group) chamber5Group.visible = true;
        if (chamber6Group) chamber6Group.visible = true;
      }, [], 0.30);

      // 5. Camera pushes forward through doorway into hallway 0.25s -> 1.45s (smooth glide)
      tl.to(dRefs.cameraPos, {
        y: 2.45,
        z: 8.0,
        duration: 1.20,
        ease: "power2.inOut",
      }, 0.25);

      tl.to(dRefs.cameraLook, {
        y: 2.40,
        z: -18.0,
        duration: 1.20,
        ease: "power2.inOut",
      }, 0.25);

      // 6. Cross-fade exterior sunlit ambiance to cool dim moonlit interior fill (0.25s -> 1.15s)
      // Maintains visible moonlight geometry (columns, floor sheen, ceiling silhouette) — NEVER pure black!
      tl.to(hemiLight, { intensity: 0.25, duration: 0.90, ease: "power2.inOut" }, 0.25);
      tl.to(mainSun, { intensity: 0.0, duration: 0.70, ease: "power2.inOut" }, 0.25);
      tl.to(fillSun, { intensity: 0.0, duration: 0.70, ease: "power2.inOut" }, 0.25);
      tl.to(ceilingUpLight, { intensity: 0.0, duration: 0.70, ease: "power2.inOut" }, 0.25);

      if (dRefs.doorKeyLight) {
        tl.to(dRefs.doorKeyLight, { intensity: 0, duration: 0.70, ease: "power2.inOut" }, 0.25);
      }
      if (dRefs.doorUplight) {
        tl.to(dRefs.doorUplight, { intensity: 0, duration: 0.70, ease: "power2.inOut" }, 0.25);
      }
      if (dRefs.porticoFill) {
        tl.to(dRefs.porticoFill, { intensity: 0, duration: 0.70, ease: "power2.inOut" }, 0.25);
      }

      // Smooth color transition to cool moonlit slate tones
      const hemiDimCol = { r: 1.0, g: 0.98, b: 0.94 };
      tl.to(hemiDimCol, {
        r: 0x38 / 255, g: 0x46 / 255, b: 0x5c / 255,
        duration: 0.90,
        ease: "power2.inOut",
        onUpdate: () => hemiLight.color.setRGB(hemiDimCol.r, hemiDimCol.g, hemiDimCol.b),
      }, 0.25);
      const hemiDimGnd = { r: 0.85, g: 0.78, b: 0.70 };
      tl.to(hemiDimGnd, {
        r: 0x18 / 255, g: 0x1c / 255, b: 0x26 / 255,
        duration: 0.90,
        ease: "power2.inOut",
        onUpdate: () => hemiLight.groundColor.setRGB(hemiDimGnd.r, hemiDimGnd.g, hemiDimGnd.b),
      }, 0.25);

      const bgDimCol = { r: 0xed / 255, g: 0xe5 / 255, b: 0xd9 / 255 };
      tl.to(bgDimCol, {
        r: 0x0e / 255, g: 0x12 / 255, b: 0x1a / 255,
        duration: 0.90,
        ease: "power2.inOut",
        onUpdate: () => {
          scene.background = new THREE.Color(bgDimCol.r, bgDimCol.g, bgDimCol.b);
        },
      }, 0.25);

      if (scene.fog) {
        const fogDimCol = { r: 0xe4 / 255, g: 0xd8 / 255, b: 0xc8 / 255 };
        tl.to(fogDimCol, {
          r: 0x0e / 255, g: 0x12 / 255, b: 0x1a / 255,
          duration: 0.90,
          ease: "power2.inOut",
          onUpdate: () => {
            if (scene.fog) (scene.fog as THREE.Fog).color.setRGB(fogDimCol.r, fogDimCol.g, fogDimCol.b);
          },
        }, 0.25);
        tl.to(scene.fog, { near: 35, far: 145, duration: 0.90, ease: "power2.inOut" }, 0.25);
      }

      // 7. Door meshes hidden once camera has fully passed through into the hallway (t = 1.45s)
      tl.call(() => {
        if (dRefs.doorGroup) {
          dRefs.doorGroup.visible = false;
        }
      }, [], 1.45);

      // 8. Crisp cinematic breath in the moonlit hallway (1.45s -> 1.60s, exactly 0.15s)
      // Camera is settled at (0, 2.45, 8.0). Architecture (columns, floor, ceiling silhouette)
      // is faintly and beautifully visible in cool dim moonlight. No pure black void!
      tl.to({}, { duration: 0.15 }, 1.45);
    };

    const skipDoorSequence = () => {
      if (doorTimelineRef.current) {
        doorTimelineRef.current.kill();
      }
      if (lightingTimelineRef.current) {
        lightingTimelineRef.current.kill();
      }
      document.body.classList.remove("cinematic-active");
      const dRefs = doorAnimationRef.current;
      gsap.killTweensOf(dRefs.cameraPos);
      gsap.killTweensOf(dRefs.cameraLook);
      gsap.killTweensOf(sceneStateRef.current);
      if (dRefs.leftPivot) gsap.killTweensOf(dRefs.leftPivot.rotation);
      if (dRefs.rightPivot) gsap.killTweensOf(dRefs.rightPivot.rotation);
      if (dRefs.leftHandle) gsap.killTweensOf(dRefs.leftHandle.rotation);
      if (dRefs.rightHandle) gsap.killTweensOf(dRefs.rightHandle.rotation);
      if (dRefs.lightFlood) gsap.killTweensOf(dRefs.lightFlood.material as any);
      if (dRefs.crackSlit) {
        gsap.killTweensOf(dRefs.crackSlit.material as any);
        dRefs.crackSlit.visible = false;
      }
      if (dRefs.crackGlow) {
        gsap.killTweensOf(dRefs.crackGlow.material as any);
        dRefs.crackGlow.visible = false;
      }
      if (dRefs.doorBacker) {
        gsap.killTweensOf(dRefs.doorBacker.scale);
        gsap.killTweensOf(dRefs.doorBacker.material as any);
        dRefs.doorBacker.visible = false;
      }
      if (dRefs.doorKeyLight) gsap.killTweensOf(dRefs.doorKeyLight);
      if (dRefs.doorUplight) gsap.killTweensOf(dRefs.doorUplight);
      if (dRefs.porticoFill) gsap.killTweensOf(dRefs.porticoFill);
      gsap.killTweensOf(mainSun);
      gsap.killTweensOf(fillSun);
      gsap.killTweensOf(ceilingUpLight);
      gsap.killTweensOf(hemiLight);
      gsap.killTweensOf(corridorCeilingMat);
      gsap.killTweensOf(luxuryCofferMat);
      gsap.killTweensOf(artLampHoodMat);
      gsap.killTweensOf(torchereGlowMat);
      gsap.killTweensOf(backlitWindowMat);
      gsap.killTweensOf(floorSpillMat);
      gsap.killTweensOf(focalLightSpill);
      gsap.killTweensOf(waveLight);
      gsap.killTweensOf(waveLight.position);

      sceneStateRef.current.introComplete = true;

      dRefs.cameraPos.set(0, 2.45, 8.0);
      dRefs.cameraLook.set(0, 2.4, -18.0);

      hallwayGroup.visible = true;
      if (chamber1Group) chamber1Group.visible = true;
      if (chamber2Group) chamber2Group.visible = true;
      if (chamber3Group) chamber3Group.visible = true;
      if (chamber4Group) chamber4Group.visible = true;
      if (chamber5Group) chamber5Group.visible = true;
      if (chamber6Group) chamber6Group.visible = true;

      if (dRefs.doorGroup) {
        dRefs.doorGroup.visible = false;
      }

      sceneStateRef.current.doorState = "opened";
      sceneStateRef.current.currentProgress = 0;
      sceneStateRef.current.targetProgress = 0;
      sceneStateRef.current.isLightingSequence = false;
      setDoorState("opened");
      setIsDoorOpen(true);
      setIsLightingSequence(false);

      snapAllLightsToFull();
      warmUpGPU();

      setDoorUIFading(true);
      setDoorUIHidden(true);
    };

    triggerOpenDoorRef.current = openDoorSequence;
    triggerSkipDoorRef.current = skipDoorSequence;

    // --- FOUNDER'S ATELIER DOOR CONTROLS ---
    const openFounderAtelier = () => {
      if (sceneStateRef.current.doorState !== "opened") return;
      isFounderOpenRef.current = true;
      playDoorOpeningGroan();
      const refs = founderDoorRef.current;
      if (refs.leftPivot && refs.rightPivot) {
        // Swing doors open inward into the atelier sanctuary against the side walls
        gsap.to(refs.leftPivot.rotation, {
          y: Math.PI / 1.75,
          duration: 2.2,
          ease: "power2.inOut",
        });
        gsap.to(refs.rightPivot.rotation, {
          y: -Math.PI / 1.75,
          duration: 2.2,
          ease: "power2.inOut",
        });
      }
      if (refs.floorSpillMat) {
        gsap.to(refs.floorSpillMat, {
          opacity: 0.95,
          duration: 2.0,
          ease: "power2.out",
        });
      }
      if (refs.focalLightSpill) {
        gsap.to(refs.focalLightSpill, {
          intensity: 5.2,
          duration: 2.0,
          ease: "power2.out",
        });
      }

      // Smoothly advance progress to 1.0
      gsap.to(sceneStateRef.current, {
        currentProgress: 1.0,
        targetProgress: 1.0,
        duration: 1.2,
        ease: "power2.out",
      });

      // Camera physically walks through the open double doors into the Atelier Sanctuary
      founderWalkInRef.current.active = true;
      gsap.killTweensOf(founderWalkInRef.current);
      gsap.to(founderWalkInRef.current, {
        blend: 1,
        duration: 2.4,
        ease: "power2.inOut",
      });

      // Once the camera glides into the room, smoothly unveil the full-page monograph
      setTimeout(() => {
        setShowFounderModal(true);
      }, 1500);
    };

    const closeFounderAtelier = () => {
      setShowFounderModal(false);
      isFounderOpenRef.current = false;
      founderWalkInRef.current.active = false;
      founderWalkInRef.current.blend = 0;

      // 1. Reset far-end founder double doors
      const refs = founderDoorRef.current;
      if (refs.leftPivot && refs.rightPivot) {
        refs.leftPivot.rotation.y = 0;
        refs.rightPivot.rotation.y = 0;
      }
      if (refs.floorSpillMat) refs.floorSpillMat.opacity = 0.35;
      if (refs.focalLightSpill) refs.focalLightSpill.intensity = 2.2;

      // 2. Kill all active camera and lighting tweens
      gsap.killTweensOf(camera.position);
      gsap.killTweensOf(founderWalkInRef.current);
      if (doorTimelineRef.current) doorTimelineRef.current.kill();
      if (lightingTimelineRef.current) lightingTimelineRef.current.kill();

      // 3. Reset spatial scroll progress to the starting entrance
      sceneStateRef.current.currentProgress = 0;
      sceneStateRef.current.targetProgress = 0;
      sceneStateRef.current.targetVelocity = 0;

      if (progressLineRef.current) progressLineRef.current.style.width = "0%";
      if (progressTextRef.current) progressTextRef.current.textContent = "0%";
      if (progressMobileTextRef.current) progressMobileTextRef.current.textContent = "0%";

      // 4. Reset grand entrance double doors to fully closed
      const dRefs = doorAnimationRef.current;
      if (dRefs.doorGroup) dRefs.doorGroup.visible = true;
      if (dRefs.leftPivot && dRefs.rightPivot) {
        dRefs.leftPivot.rotation.y = 0;
        dRefs.rightPivot.rotation.y = 0;
      }
      if (dRefs.leftHandle && dRefs.rightHandle) {
        dRefs.leftHandle.rotation.z = 0;
        dRefs.rightHandle.rotation.z = 0;
      }
      if (dRefs.crackSlit) {
        (dRefs.crackSlit.material as THREE.MeshBasicMaterial).opacity = 0.8;
      }
      if (dRefs.crackGlow) {
        (dRefs.crackGlow.material as THREE.MeshBasicMaterial).opacity = 0.9;
      }
      if (dRefs.floorSpill) {
        (dRefs.floorSpill.material as THREE.MeshBasicMaterial).opacity = 0.8;
      }
      if (dRefs.doorBacker) {
        dRefs.doorBacker.scale.x = 1.0;
        (dRefs.doorBacker.material as THREE.MeshBasicMaterial).opacity = 1.0;
      }

      // 5. Restore exterior entrance lights
      if (dRefs.doorKeyLight) dRefs.doorKeyLight.intensity = 3.2;
      if (dRefs.doorUplight) dRefs.doorUplight.intensity = 1.8;
      if (dRefs.porticoFill) dRefs.porticoFill.intensity = 1.45;

      // 6. Reset camera directly to starting exterior view in front of closed entrance doors
      camera.position.set(0, 2.85, 14.5);
      camera.lookAt(0, 3.10, 8.2);
      if (dRefs.cameraPos) dRefs.cameraPos.set(0, 2.85, 14.5);
      if (dRefs.cameraLook) dRefs.cameraLook.set(0, 3.10, 8.2);

      // 7. Restore daytime exterior sunlight and fog
      hemiLight.intensity = 1.45;
      hemiLight.color.set(0xfffaee);
      hemiLight.groundColor.set(0xd8c8b2);
      mainSun.intensity = 0.0;
      fillSun.intensity = 0.0;
      ceilingUpLight.intensity = 0.0;
      scene.background = new THREE.Color("#ede5d9");
      if (scene.fog) {
        (scene.fog as THREE.Fog).color.set("#e4d8c8");
        (scene.fog as THREE.Fog).near = 85;
        (scene.fog as THREE.Fog).far = 185;
      }

      // 8. Hide interior hallway and chambers until user clicks Enter again
      hallwayGroup.visible = false;
      if (chamber1Group) chamber1Group.visible = false;
      if (chamber2Group) chamber2Group.visible = false;
      if (chamber3Group) chamber3Group.visible = false;
      if (chamber4Group) chamber4Group.visible = false;
      if (chamber5Group) chamber5Group.visible = false;
      if (chamber6Group) chamber6Group.visible = false;

      // 9. Reset state machine and unveil starting entrance UI
      sceneStateRef.current.doorState = "ready";
      sceneStateRef.current.isLightingSequence = false;
      setDoorState("ready");
      setIsDoorOpen(false);
      setDoorUIHidden(false);
      setDoorUIFading(false);
      setIsLightingSequence(false);
      setActiveChamber(null);
      setInspectedArtwork(null);
      setInspectedCorridorMural(null);
      setShowSpecs(false);
      document.body.classList.remove("cinematic-active");
    };

    triggerOpenFounderRef.current = openFounderAtelier;
    triggerCloseFounderRef.current = closeFounderAtelier;
    (window as any).__openFounderAtelier = openFounderAtelier;
    (window as any).__closeFounderAtelier = closeFounderAtelier;
    (window as any).__returnToHome = closeFounderAtelier;

    // --- 11. SCROLL CAPTURE & MOMENTUM GLIDE INTERACTION ---
    const isNativeScrollTarget = (target: EventTarget | null) =>
      isFounderOpenRef.current ||
      Boolean((target as HTMLElement | null)?.closest('[data-allow-native-scroll="true"]'));

    const handleWheel = (e: WheelEvent) => {
      if (isNativeScrollTarget(e.target)) return;
      // If lighting sequence is running and user scrolls, immediately finish lighting sequence and let them move!
      if (sceneStateRef.current.doorState === "opened" && sceneStateRef.current.isLightingSequence) {
        if (lightingTimelineRef.current) {
          lightingTimelineRef.current.progress(1);
        }
        snapAllLightsToFull();
        sceneStateRef.current.isLightingSequence = false;
        setIsLightingSequence(false);
      }

      if (sceneStateRef.current.doorState !== "opened" || sceneStateRef.current.isLightingSequence) {
        if (e.cancelable) e.preventDefault();
        return;
      }

      // If currently inspecting a wall mural, smoothly return to corridor view
      if (inspectStateRef.current.active || inspectStateRef.current.blend > 0) {
        if (e.cancelable) e.preventDefault();
        exitInspectMode();
        return;
      }

      // Cooldown to prevent the exit scroll gesture from immediately advancing down the hall
      if (performance.now() - inspectStateRef.current.lastExitTime < 450) {
        if (e.cancelable) e.preventDefault();
        return;
      }

      if (e.cancelable) {
        e.preventDefault();
      }
      const state = sceneStateRef.current;
      state.isSnapping = false;
      state.lastScrollTime = performance.now();

      // Normalize delta across operating systems, browsers, and devices
      let rawDelta = e.deltaY;
      if (e.deltaMode === 1) {
        rawDelta *= 33; // DOM_DELTA_LINE
      } else if (e.deltaMode === 2) {
        rawDelta *= 600; // DOM_DELTA_PAGE
      }

      // Smooth buttery progress accumulation:
      // Trackpads fire high-frequency small deltas (|delta| < 40).
      // Mouse wheels fire discrete notches (|delta| >= 40, usually 100).
      // 1 standard wheel notch (~100px) moves ~0.0135 progress for a dignified architectural stroll (~12 notches between chambers).
      // Trackpad fingers translate 1:1 with silky continuous precision.
      const isTrackpad = Math.abs(rawDelta) < 40;
      const progressDelta = isTrackpad
        ? rawDelta * 0.00012
        : Math.sign(rawDelta) * Math.min(Math.abs(rawDelta), 160) * 0.000135;

      // Desktop inside a visited room: scroll scrubs room keyframes and exits back to corridor at edges
      const rv = roomVisitRef.current;
      if (rv.active && !(isMobileViewportRef.current || window.innerWidth < 768)) {
        if (rv.isTransitioning) return;
        rv.targetLocalT = Math.max(0, Math.min(1, rv.targetLocalT + progressDelta * 5.2));
        if (rv.targetLocalT <= 0.04 || rv.targetLocalT >= 0.96) {
          exitChamberRoom();
        }
        return;
      }

      state.targetProgress = Math.max(0, Math.min(1, state.targetProgress + progressDelta));

      // Gentle kinetic glide inertia on fast flicks without runaway acceleration
      if (Math.abs(rawDelta) > 80) {
        state.targetVelocity = Math.max(-0.003, Math.min(0.003, state.targetVelocity + Math.sign(rawDelta) * 0.00075));
      }
    };

    let touchStartY = 0;
    let touchStartX = 0;
    let lastTouchY = 0;
    let lastTouchX = 0;
    let lastTouchTime = 0;
    let touchVelocity = 0;
    let touchGestureAxis: "x" | "y" | null = null;
    let isPinching = false;
    let pinchStartDist = 0;
    let pinchStartZoom = 1.0;

    const handleTouchStart = (e: TouchEvent) => {
      if (isNativeScrollTarget(e.target)) return;
      if (sceneStateRef.current.doorState !== "opened") return;
      if ((isMobileViewportRef.current || window.innerWidth < 768) && e.touches.length === 2) {
        isPinching = true;
        pinchStartDist = Math.hypot(
          e.touches[1].clientX - e.touches[0].clientX,
          e.touches[1].clientY - e.touches[0].clientY
        );
        pinchStartZoom = mobileZoomRef.current.target;
        return;
      }
      if (e.touches.length > 0) {
        touchStartY = e.touches[0].clientY;
        touchStartX = e.touches[0].clientX;
        lastTouchY = touchStartY;
        lastTouchX = touchStartX;
        lastTouchTime = performance.now();
        touchVelocity = 0;
        touchGestureAxis = null;
        if (isMobileViewportRef.current || window.innerWidth < 768) {
          mobileYawRef.current.velocity = 0;
        }
        const state = sceneStateRef.current;
        state.isSnapping = false;
        state.targetVelocity = 0;
        state.scrollVelocity = 0;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (isNativeScrollTarget(e.target)) return;
      if (sceneStateRef.current.doorState === "opened" && sceneStateRef.current.isLightingSequence) {
        if (lightingTimelineRef.current) {
          lightingTimelineRef.current.progress(1);
        }
        snapAllLightsToFull();
        sceneStateRef.current.isLightingSequence = false;
        setIsLightingSequence(false);
      }
      if (sceneStateRef.current.doorState !== "opened" || sceneStateRef.current.isLightingSequence) {
        if (e.cancelable) e.preventDefault();
        return;
      }

      // Mobile-only: two-finger pinch-to-zoom on any 3D wall/image
      if ((isMobileViewportRef.current || window.innerWidth < 768) && e.touches.length === 2) {
        if (e.cancelable) e.preventDefault();
        const dist = Math.hypot(
          e.touches[1].clientX - e.touches[0].clientX,
          e.touches[1].clientY - e.touches[0].clientY
        );
        if (!isPinching || pinchStartDist < 10) {
          isPinching = true;
          pinchStartDist = dist;
          pinchStartZoom = mobileZoomRef.current.target;
        } else {
          const ratio = dist / pinchStartDist;
          mobileZoomRef.current.target = Math.max(1.0, Math.min(3.8, pinchStartZoom * ratio));
        }
        return;
      }

      if (e.touches.length !== 1) return;
      const currentY = e.touches[0].clientY;
      const currentX = e.touches[0].clientX;

      // If currently inspecting a mural, a swipe gesture dismisses inspect mode and returns to corridor
      if (inspectStateRef.current.active || inspectStateRef.current.blend > 0) {
        const deltaY = Math.abs(lastTouchY - currentY);
        const deltaX = Math.abs(touchStartX - currentX);
        if (deltaY > 6 || deltaX > 6) {
          if (e.cancelable) e.preventDefault();
          exitInspectMode();
          return;
        }
      }

      if (performance.now() - inspectStateRef.current.lastExitTime < 450) {
        if (e.cancelable) e.preventDefault();
        return;
      }

      // Mobile-only: smooth 360-degree horizontal swipe look-around in corridor
      if (isMobileViewportRef.current || window.innerWidth < 768) {
        const now = performance.now();
        const dtTouch = Math.max(1, now - lastTouchTime);
        const deltaX = currentX - lastTouchX;
        const deltaY = lastTouchY - currentY;
        lastTouchX = currentX;
        lastTouchY = currentY;
        lastTouchTime = now;

        if (Math.abs(deltaX) >= Math.abs(deltaY) * 0.65) {
          if (e.cancelable) e.preventDefault();
          touchGestureAxis = "x";
          // Swiping finger LEFT (deltaX < 0) turns camera LEFT (yaw < 0 -> rx < 0 -> shows LEFT wall images)
          // Swiping finger RIGHT (deltaX > 0) turns camera RIGHT (yaw > 0 -> rx > 0 -> shows RIGHT wall images)
          const yawDelta = deltaX * 0.0065;
          mobileYawRef.current.target += yawDelta;
          mobileYawRef.current.velocity = Math.max(-0.14, Math.min(0.14, (yawDelta / dtTouch) * 16));
          return;
        }

        if (Math.abs(deltaY) > Math.abs(deltaX) * 1.25) {
          if (e.cancelable) e.preventDefault();
          touchGestureAxis = "y";
          // Smoothly re-center any manual 360 horizontal yaw when walking forward/backward between rooms
          mobileYawRef.current.velocity = 0;
          mobileYawRef.current.target *= 0.86;
          if (Math.abs(mobileYawRef.current.target) < 0.02) mobileYawRef.current.target = 0;
          touchVelocity = (deltaY / dtTouch) * 0.00018;
          const state = sceneStateRef.current;
          state.lastScrollTime = now;
          state.isSnapping = false;
          state.targetProgress = Math.max(0, Math.min(1, state.targetProgress + deltaY * 0.00024));
          return;
        }

        if (e.cancelable) e.preventDefault();
        return;
      }

      if (e.cancelable) {
        e.preventDefault();
      }

      const now = performance.now();
      const dtTouch = Math.max(1, now - lastTouchTime);
      const deltaY = lastTouchY - currentY;

      touchVelocity = (deltaY / dtTouch) * 0.00025;
      lastTouchY = currentY;
      lastTouchX = currentX;
      lastTouchTime = now;

      const state = sceneStateRef.current;
      state.lastScrollTime = now;
      state.isSnapping = false;
      state.targetProgress = Math.max(0, Math.min(1, state.targetProgress + deltaY * 0.00035));
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isPinching) {
        if (e.touches.length < 2) {
          isPinching = false;
        }
        if (e.touches.length === 1) {
          lastTouchX = e.touches[0].clientX;
          lastTouchY = e.touches[0].clientY;
          lastTouchTime = performance.now();
        }
        return;
      }
      if (isMobileViewportRef.current && touchGestureAxis === "x") {
        touchGestureAxis = null;
        return;
      }
      touchGestureAxis = null;
      const state = sceneStateRef.current;
      if (Math.abs(touchVelocity) > 0.0001) {
        const maxVel = isMobileViewportRef.current || window.innerWidth < 768 ? 0.0020 : 0.004;
        state.targetVelocity = Math.max(-maxVel, Math.min(maxVel, touchVelocity * 5));
      }
    };

    // Canvas click & drag glide navigation
    let isPointerDown = false;
    let lastPointerY = 0;
    let lastPointerTime = 0;
    let pointerVelocity = 0;
    let pointerDownPos = { x: 0, y: 0 };
    let pointerDownTime = 0;

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      if (e.pointerType === "touch") return;
      if ((e.target as HTMLElement | null)?.closest("button")) return;
      if (sceneStateRef.current.doorState === "ready") {
        // Wait for trusted click/pointerup rather than pointerdown so mobile browsers allow audio autoplay
        pointerDownPos = { x: e.clientX, y: e.clientY };
        pointerDownTime = performance.now();
        return;
      }
      if (sceneStateRef.current.doorState !== "opened" || sceneStateRef.current.isLightingSequence) return;
      isPointerDown = true;
      lastPointerY = e.clientY;
      lastPointerTime = performance.now();
      pointerDownPos = { x: e.clientX, y: e.clientY };
      pointerDownTime = performance.now();
      pointerVelocity = 0;
      const state = sceneStateRef.current;
      state.isSnapping = false;
      state.targetVelocity = 0;
      state.scrollVelocity = 0;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      sceneStateRef.current.targetTilt = { x: nx * 0.28, y: -ny * 0.18 };

      if (!isPointerDown) {
        // Hover raycast for cursor pointer feedback on wall murals
        if (sceneStateRef.current.doorState === "opened" && !sceneStateRef.current.isLightingSequence && mountRef.current) {
          const rect = renderer.domElement.getBoundingClientRect();
          const hx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          const hy = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          mouseVec.set(hx, hy);
          raycaster.setFromCamera(mouseVec, camera);
          const hoverHits = raycaster.intersectObjects(inspectableMuralMeshes, false);
          if (hoverHits.length > 0) {
            mountRef.current.style.cursor = "pointer";
          } else {
            mountRef.current.style.cursor = inspectStateRef.current.active ? "default" : "grab";
          }
        }
        return;
      }

      // If user drags mouse while inspecting, exit inspect mode smoothly
      if (inspectStateRef.current.active || inspectStateRef.current.blend > 0) {
        const dragDist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
        if (dragDist > 10) {
          exitInspectMode();
        }
        return;
      }

      if (performance.now() - inspectStateRef.current.lastExitTime < 450) {
        return;
      }

      const now = performance.now();
      const dtPtr = Math.max(1, now - lastPointerTime);
      const deltaY = lastPointerY - e.clientY;
      pointerVelocity = (deltaY / dtPtr) * 0.00020;
      lastPointerY = e.clientY;
      lastPointerTime = now;

      const state = sceneStateRef.current;
      state.lastScrollTime = now;
      state.isSnapping = false;
      state.targetProgress = Math.max(0, Math.min(1, state.targetProgress + deltaY * 0.00032));
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (isPointerDown) {
        isPointerDown = false;
        if (mountRef.current) {
          mountRef.current.style.cursor = "grab";
        }
        const state = sceneStateRef.current;
        if (Math.abs(pointerVelocity) > 0.0001) {
          state.targetVelocity = Math.max(-0.004, Math.min(0.004, pointerVelocity * 4));
        }

        // Check if this was a click/tap (minimal movement & quick duration)
        const dx = e.clientX - pointerDownPos.x;
        const dy = e.clientY - pointerDownPos.y;
        const dist = Math.hypot(dx, dy);
        const duration = performance.now() - pointerDownTime;

        if (dist < 10 && duration < 500 && sceneStateRef.current.doorState === "opened" && !sceneStateRef.current.isLightingSequence) {
          const rect = renderer.domElement.getBoundingClientRect();
          const cx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          const cy = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          mouseVec.set(cx, cy);
          raycaster.setFromCamera(mouseVec, camera);
          const hits = raycaster.intersectObjects(inspectableMuralMeshes, false);
          if (hits.length > 0) {
            const hitMesh = hits[0].object as THREE.Mesh;
            if (hitMesh.userData?.isFounderDoor) {
              triggerOpenFounderRef.current();
            } else {
              enterInspectMode(hitMesh);
            }
          } else if (inspectStateRef.current.active) {
            // Clicked outside while inspecting -> smoothly return to corridor
            exitInspectMode();
          }
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (sceneStateRef.current.doorState !== "opened" || sceneStateRef.current.isLightingSequence) {
        if (e.key === "Enter" || e.key === " ") {
          if (sceneStateRef.current.doorState === "ready") {
            triggerOpenDoorRef.current();
          }
        }
        return;
      }

      if (e.key === "Escape") {
        if (isFounderOpenRef.current) {
          triggerCloseFounderRef.current();
          return;
        }
      }

      if (inspectStateRef.current.active || inspectStateRef.current.blend > 0) {
        if (
          e.key === "ArrowDown" ||
          e.key === "ArrowUp" ||
          e.key === "ArrowRight" ||
          e.key === "ArrowLeft" ||
          e.key === " " ||
          e.key === "Escape" ||
          e.key === "PageDown" ||
          e.key === "PageUp"
        ) {
          e.preventDefault();
          exitInspectMode();
          return;
        }
      }

      const state = sceneStateRef.current;
      if (
        e.key === "ArrowDown" ||
        e.key === "ArrowRight" ||
        e.key === "PageDown" ||
        e.key === " "
      ) {
        e.preventDefault();
        state.isSnapping = false;
        state.lastScrollTime = performance.now();
        state.targetProgress = Math.min(1, state.targetProgress + 0.016);
      } else if (
        e.key === "ArrowUp" ||
        e.key === "ArrowLeft" ||
        e.key === "PageUp"
      ) {
        e.preventDefault();
        state.isSnapping = false;
        state.lastScrollTime = performance.now();
        state.targetProgress = Math.max(0, state.targetProgress - 0.016);
      }
    };

    const handleCanvasClick = () => {
      if (sceneStateRef.current.doorState === "ready") {
        triggerOpenDoorRef.current();
      }
    };

    // Attach listeners to window
    renderer.domElement.addEventListener("click", handleCanvasClick);
    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("keydown", handleKeyDown);

    // Development / automated inspection helper
    (window as any).__getAudioState = () => ({
      hasAudio: !!musicAudioRef.current,
      paused: musicAudioRef.current ? musicAudioRef.current.paused : null,
      volume: musicAudioRef.current ? musicAudioRef.current.volume : null,
      currentTime: musicAudioRef.current ? musicAudioRef.current.currentTime : null,
      src: musicAudioRef.current ? musicAudioRef.current.src : null,
      isMuted: isMutedRef.current,
      audioCtxState: audioCtxRef.current ? audioCtxRef.current.state : null,
      isPendingUnlock: isMusicPendingUnlockRef.current,
    });
    (window as any).__getMobileCameraYaw = () => mobileYawRef.current.current;
    (window as any).__getMobileZoom = () => mobileZoomRef.current.current;
    (window as any).__setMobileZoom = (z: number) => {
      mobileZoomRef.current.target = Math.max(1.0, Math.min(3.8, z));
    };
    (window as any).__enterRoom = (chamberId: string) => {
      const ch = CHAMBER_DATA.find((c) => c.id === chamberId);
      if (ch) enterChamberRoom(ch);
    };
    (window as any).__exitRoom = () => exitChamberRoom();
    (window as any).__getCorridorState = () => ({
      progress: sceneStateRef.current.currentProgress,
      camX: camera.position.x,
      camY: camera.position.y,
      camZ: camera.position.z,
      enteredRoomId: roomVisitRef.current.chamberId,
      roomBlend: roomVisitRef.current.blend,
      nearbyChamberId: nearbyChamberIdRef.current,
    });

    (window as any).__setMansionProgress = (prog: number) => {
      if (doorTimelineRef.current) {
        doorTimelineRef.current.kill();
      }
      if (lightingTimelineRef.current) {
        lightingTimelineRef.current.kill();
      }
      const state = sceneStateRef.current;
      gsap.killTweensOf(state);
      const dRefs = doorAnimationRef.current;
      gsap.killTweensOf(dRefs.cameraPos);
      gsap.killTweensOf(dRefs.cameraLook);
      state.isSnapping = false;
      state.doorState = "opened";
      state.isLightingSequence = false;
      setIsLightingSequence(false);
      if (doorAnimationRef.current.doorGroup) {
        doorAnimationRef.current.doorGroup.visible = false;
      }
      hallwayGroup.visible = true;
      if (chamber1Group) chamber1Group.visible = true;
      if (chamber2Group) chamber2Group.visible = true;
      if (chamber3Group) chamber3Group.visible = true;
      if (chamber4Group) chamber4Group.visible = true;
      if (chamber5Group) chamber5Group.visible = true;
      if (chamber6Group) chamber6Group.visible = true;
      snapAllLightsToFull();
      warmUpGPU();
      setIsDoorOpen(true);
      setDoorState("opened");
      state.targetProgress = THREE.MathUtils.clamp(prog, 0, 1);
      state.currentProgress = THREE.MathUtils.clamp(prog, 0, 1);
      state.lastScrollTime = Date.now() + 60000; // prevent immediate snap during inspection
    };

    (window as any).__triggerOpenDoor = () => triggerOpenDoorRef.current();
    (window as any).__triggerSkipDoor = () => triggerSkipDoorRef.current();
    (window as any).__getLightingState = () => ({
      isLightingSequence: sceneStateRef.current.isLightingSequence,
      doorState: sceneStateRef.current.doorState,
      introComplete: sceneStateRef.current.introComplete,
      currentProgress: sceneStateRef.current.currentProgress,
      targetProgress: sceneStateRef.current.targetProgress,
      mainSunIntensity: mainSun.intensity,
      fillSunIntensity: fillSun.intensity,
      ceilingUpLightIntensity: ceilingUpLight.intensity,
      hemiLightIntensity: hemiLight.intensity,
      doorTimelineProgress: doorTimelineRef.current ? doorTimelineRef.current.progress() : 0,
      lightingTimelineProgress: lightingTimelineRef.current ? lightingTimelineRef.current.progress() : 0,
    });

    (window as any).__switchChamberArtwork = (chamberId: string, artworkId: string) => {
      const list = EXHIBITION_CATALOG[chamberId] || [];
      const art = list.find((a) => a.id === artworkId);
      if (art) {
        handleSelectArtwork(chamberId, art);
      }
    };

    // Expose debug hooks for performance diagnostic profiling
    (window as any).__debugRenderer = renderer;
    (window as any).__debugScene = scene;
    (window as any).__inspectCorridorMural = (idx: number) => {
      if (corridorMuralMeshes[idx]) enterInspectMode(corridorMuralMeshes[idx]);
    };
    (window as any).__inspectChamberArtwork = (query: string) => {
      const match = inspectableMuralMeshes.find(
        (m) =>
          m.userData?.isChamberMural &&
          (m.userData.title?.toLowerCase().includes(query.toLowerCase()) ||
            m.userData.side?.toLowerCase().includes(query.toLowerCase()))
      );
      if (match) {
        enterInspectMode(match);
        return true;
      }
      return false;
    };
    (window as any).__exitInspectMode = () => exitInspectMode();
    (window as any).__getInspectState = () => ({
      active: inspectStateRef.current.active,
      blend: inspectStateRef.current.blend,
      title: inspectStateRef.current.title,
      side: inspectStateRef.current.side,
      muralCount: inspectableMuralMeshes.length,
    });
    (window as any).__getInspectableMurals = () =>
      inspectableMuralMeshes.map((m) => ({
        isChamber: !!m.userData?.isChamberMural,
        isCorridor: !!m.userData?.isCorridorMural,
        title: m.userData?.title,
        side: m.userData?.side,
      }));

    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth || window.innerWidth;
      const h = mountRef.current.clientHeight || window.innerHeight;
      const aspect = w / h;
      camera.aspect = aspect;
      camera.fov = computeResponsiveFov(aspect);
      camera.updateProjectionMatrix();
      const currentDpr = Math.min(window.devicePixelRatio || 1, 1.0);
      renderer.setPixelRatio(currentDpr);
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Reusable scratch vectors for seamless inspect mode & walk-in camera blending
    const _inspectBlendPos = new THREE.Vector3();
    const _inspectBlendLook = new THREE.Vector3();
    const _walkInBlendPos = new THREE.Vector3();
    const _walkInBlendLook = new THREE.Vector3();

    // --- 12. ANIMATION RAF LOOP (BUTTER-SMOOTH HARDWARE WEBGL) ---
    let reqId: number;
    const startTime = performance.now();
    let lastFrameTime = performance.now();
    let avgFrameTime = 16.6;
    let frameCount = 0;
    const targetDpr = Math.min(window.devicePixelRatio || 1, 1.0);
    let activeDpr = targetDpr;

    const renderLoop = () => {
      reqId = requestAnimationFrame(renderLoop);
      const currentTime = performance.now();
      const rawDt = (currentTime - lastFrameTime) * 0.001;
      const dt = Math.min(rawDt, 0.05);
      lastFrameTime = currentTime;
      avgFrameTime = avgFrameTime * 0.92 + (rawDt * 1000) * 0.08;
      frameCount++;

      // Adaptive DPR scaling: drops resolution on struggling hardware, smoothly recovers when free
      if (frameCount % 45 === 0) {
        if (avgFrameTime > 20.0 && activeDpr > 1.0) {
          activeDpr = Math.max(1.0, activeDpr - 0.15);
          renderer.setPixelRatio(activeDpr);
        } else if (avgFrameTime < 14.0 && activeDpr < targetDpr) {
          activeDpr = Math.min(targetDpr, activeDpr + 0.10);
          renderer.setPixelRatio(activeDpr);
        }
      }

      const elapsed = (currentTime - startTime) * 0.001;
      const state = sceneStateRef.current;

      // Smooth mouse tilt parallax with physical damping
      const tiltAlpha = 1.0 - Math.exp(-8.0 * dt);
      state.tilt.x += (state.targetTilt.x - state.tilt.x) * tiltAlpha;
      state.tilt.y += (state.targetTilt.y - state.tilt.y) * tiltAlpha;

      if (state.doorState !== "opened") {
        const dRefs = doorAnimationRef.current;

        // Spatial culling: hide hallwayGroup and all 6 chambers while at the door
        if (state.doorState === "loading" || state.doorState === "ready") {
          if (hallwayGroup.visible) hallwayGroup.visible = false;
        }
        if (chamber1Group && chamber1Group.visible) chamber1Group.visible = false;
        if (chamber2Group && chamber2Group.visible) chamber2Group.visible = false;
        if (chamber3Group && chamber3Group.visible) chamber3Group.visible = false;
        if (chamber4Group && chamber4Group.visible) chamber4Group.visible = false;
        if (chamber5Group && chamber5Group.visible) chamber5Group.visible = false;
        if (chamber6Group && chamber6Group.visible) chamber6Group.visible = false;

        // Subtle ambient breathing pulse on the door crack while closed
        if (state.doorState === "loading" || state.doorState === "ready") {
          if (dRefs.crackSlit) {
            (dRefs.crackSlit.material as THREE.MeshBasicMaterial).opacity =
              0.70 + 0.25 * Math.sin(elapsed * 2.5);
          }
          if (dRefs.floorSpill) {
            (dRefs.floorSpill.material as THREE.MeshBasicMaterial).opacity =
              0.35 + 0.15 * Math.sin(elapsed * 2.5);
          }
        }

        camera.position.set(
          dRefs.cameraPos.x + state.tilt.x * 0.15,
          dRefs.cameraPos.y + state.tilt.y * 0.12,
          dRefs.cameraPos.z
        );
        camera.lookAt(dRefs.cameraLook.x, dRefs.cameraLook.y, dRefs.cameraLook.z);
      } else {
        // --- BUTTER-SMOOTH KINETIC GLIDE MOMENTUM ---
        // 1. Silky friction decay on flick velocity
        const friction = Math.pow(0.85, dt * 60);
        state.targetVelocity *= friction;
        if (Math.abs(state.targetVelocity) < 0.00001) {
          state.targetVelocity = 0;
        }

        // 2. Accumulate flick velocity into targetProgress
        if (state.targetVelocity !== 0) {
          state.targetProgress = Math.max(0, Math.min(1, state.targetProgress + state.targetVelocity));
        }

        // 3. Magnetic Gentle Hero Latch (disabled on desktop corridor-only scroll & mobile)
        const timeSinceScroll = currentTime - state.lastScrollTime;
        if (false && !(isMobileViewportRef.current || window.innerWidth < 768) && !isPointerDown && timeSinceScroll > 1200 && Math.abs(state.targetVelocity) < 0.0001) {
          for (const ch of CHAMBER_DATA) {
            const dist = ch.heroProgress - state.targetProgress;
            if (Math.abs(dist) < 0.020) {
              const magneticPull = dist * (1.0 - Math.exp(-3.0 * dt));
              state.targetProgress += magneticPull;
              break;
            }
          }
        }

        // 4. Critically damped buttery camera glide toward targetProgress
        // followSpeed = 9.0 provides responsive tracking and silky, cushioned steadycam deceleration
        const cameraAlpha = 1.0 - Math.exp(-9.0 * dt);
        state.currentProgress += (state.targetProgress - state.currentProgress) * cameraAlpha;
        const p = Math.max(0, Math.min(1, state.currentProgress));

        // Ensure all chambers are seamlessly rendered and visible through architectural doorway portals
        if (chamber1Group && !chamber1Group.visible) chamber1Group.visible = true;
        if (chamber2Group && !chamber2Group.visible) chamber2Group.visible = true;
        if (chamber3Group && !chamber3Group.visible) chamber3Group.visible = true;
        if (chamber4Group && !chamber4Group.visible) chamber4Group.visible = true;
        if (chamber5Group && !chamber5Group.visible) chamber5Group.visible = true;
        if (chamber6Group && !chamber6Group.visible) chamber6Group.visible = true;

        (window as any).__currentProgress = p;

        // Direct DOM progress bar and indicator updates - 0 React re-renders during 60FPS scroll
        const pct = Math.round(p * 100);
        if (progressLineRef.current) {
          progressLineRef.current.style.width = `${pct}%`;
        }
        if (progressTextRef.current) {
          progressTextRef.current.textContent = `${pct}%`;
        }
        if (progressMobileTextRef.current) {
          progressMobileTextRef.current.textContent = `${pct}%`;
        }

        if (founderCTAButtonRef.current) {
          const showBtn = p >= 0.96 && !isFounderOpenRef.current && founderWalkInRef.current.blend === 0;
          founderCTAButtonRef.current.style.opacity = showBtn ? "1" : "0";
          founderCTAButtonRef.current.style.pointerEvents = showBtn ? "auto" : "none";
        }

        const { pos: targetPos, look: targetLook } = getCameraTrajectory(p);
        const inspect = inspectStateRef.current;
        const walkIn = founderWalkInRef.current;
        const rv = roomVisitRef.current;

        if (rv.blend > 0 && rv.chamberId && !(isMobileViewportRef.current || window.innerWidth < 768)) {
          if (!rv.isTransitioning) {
            const localAlpha = 1.0 - Math.exp(-8.0 * dt);
            rv.localT += (rv.targetLocalT - rv.localT) * localAlpha;
          }
          const seq = ROOM_SEQUENCES[rv.chamberId];
          if (seq) {
            const roomT = seq.startT + (seq.endT - seq.startT) * rv.localT;
            sampleWaypoints(cameraWaypoints, roomT, _roomPos, _roomLook);
            targetPos.lerp(_roomPos, rv.blend);
            targetLook.lerp(_roomLook, rv.blend);
          }
        }

        if (inspect.blend > 0) {
          _inspectBlendPos.lerpVectors(targetPos, inspect.targetPos, inspect.blend);
          _inspectBlendLook.lerpVectors(targetLook, inspect.targetLook, inspect.blend);
          const tiltScale = 1.0 - inspect.blend * 0.75;
          camera.position.set(
            _inspectBlendPos.x + state.tilt.x * tiltScale,
            _inspectBlendPos.y + state.tilt.y * tiltScale,
            _inspectBlendPos.z
          );
          camera.lookAt(_inspectBlendLook.x, _inspectBlendLook.y, _inspectBlendLook.z);
        } else if (walkIn.blend > 0) {
          _walkInBlendPos.lerpVectors(targetPos, walkIn.insidePos, walkIn.blend);
          _walkInBlendLook.lerpVectors(targetLook, walkIn.insideLook, walkIn.blend);
          const tiltScale = 1.0 - walkIn.blend * 0.85;
          camera.position.set(
            _walkInBlendPos.x + state.tilt.x * tiltScale,
            _walkInBlendPos.y + state.tilt.y * tiltScale,
            _walkInBlendPos.z
          );
          camera.lookAt(_walkInBlendLook.x, _walkInBlendLook.y, _walkInBlendLook.z);
        } else {
          camera.position.set(
            targetPos.x + state.tilt.x,
            targetPos.y + state.tilt.y,
            targetPos.z
          );
          if (isMobileViewportRef.current || window.innerWidth < 768) {
            const zState = mobileZoomRef.current;
            const zAlpha = 1.0 - Math.exp(-14.0 * dt);
            zState.current += (zState.target - zState.current) * zAlpha;
            const baseFov = computeResponsiveFov(camera.aspect);
            const targetFov = Math.max(20, Math.min(baseFov, baseFov / zState.current));
            if (Math.abs(camera.fov - targetFov) > 0.05) {
              camera.fov = targetFov;
              camera.updateProjectionMatrix();
            }

            const yawState = mobileYawRef.current;
            if (Math.abs(yawState.velocity) > 0.0002) {
              yawState.target += yawState.velocity * (dt * 60);
              yawState.velocity *= Math.pow(0.88, dt * 60);
            } else {
              yawState.velocity = 0;
            }
            const yawAlpha = 1.0 - Math.exp(-12.0 * dt);
            yawState.current += (yawState.target - yawState.current) * yawAlpha;
            if (Math.abs(yawState.current) > 0.0001) {
              const dx = targetLook.x - targetPos.x;
              const dz = targetLook.z - targetPos.z;
              const cosY = Math.cos(yawState.current);
              const sinY = Math.sin(yawState.current);
              const rx = dx * cosY - dz * sinY;
              const rz = dx * sinY + dz * cosY;
              camera.lookAt(targetPos.x + rx, targetLook.y, targetPos.z + rz);
            } else {
              camera.lookAt(targetLook.x, targetLook.y, targetLook.z);
            }
          } else {
            camera.lookAt(targetLook.x, targetLook.y, targetLook.z);
          }
        }

        // --- POOLED DYNAMIC CHAMBER LIGHT STEERING ---
        if (activeChamberSpot && activeChandelierLight) {
          let bestCh = CHAMBER_LIGHTS[0];
          let bestDist = Math.abs(p - bestCh.heroP);
          for (let i = 1; i < CHAMBER_LIGHTS.length; i++) {
            const d = Math.abs(p - CHAMBER_LIGHTS[i].heroP);
            if (d < bestDist) {
              bestDist = d;
              bestCh = CHAMBER_LIGHTS[i];
            }
          }
          const prox = Math.max(0.20, 1.0 - Math.min(1.0, bestDist / 0.09));
          activeChamberSpot.position.set(bestCh.spotPos[0], bestCh.spotPos[1], bestCh.spotPos[2]);
          activeChamberSpot.target.position.set(bestCh.spotTarget[0], bestCh.spotTarget[1], bestCh.spotTarget[2]);
          activeChamberSpot.color.setHex(bestCh.spotColor);
          activeChamberSpot.intensity = bestCh.spotIntensity * prox;

          activeChandelierLight.position.set(bestCh.chPos[0], bestCh.chPos[1], bestCh.chPos[2]);
          activeChandelierLight.color.setHex(bestCh.chColor);
          activeChandelierLight.intensity = bestCh.chIntensity * prox;
          activeChandelierLight.distance = bestCh.chDist;
        }

        // Dedicated Chamber 3 Diya Light
        if (sanctumDiyaLight) {
          if (p >= 0.42 && p <= 0.56) {
            const flameNoise = Math.sin(elapsed * 14) * Math.cos(elapsed * 9);
            sanctumDiyaLight.intensity = 0.85 + flameNoise * 0.20;
          } else {
            sanctumDiyaLight.intensity = 0.0;
          }
        }

        // --- CHAMBER-SPECIFIC AMBIENT ANIMATIONS ---
        if (p >= 0.10 && p <= 0.22 && grandDustPoints) {
          grandDustPoints.rotation.y = elapsed * 0.04;
          grandDustPoints.position.y = Math.sin(elapsed * 0.5) * 0.04;
        } else if (p >= 0.27 && p <= 0.39) {
          if (versaceDustPoints) {
            versaceDustPoints.rotation.y = elapsed * 0.035;
            versaceDustPoints.position.y = Math.sin(elapsed * 0.4) * 0.03;
          }
        } else if (p >= 0.44 && p <= 0.56) {
          const flameNoise = Math.sin(elapsed * 14) * Math.cos(elapsed * 9);
          if (sanctumFlameMesh) {
            sanctumFlameMesh.scale.set(
              1 + flameNoise * 0.15,
              1 + Math.abs(flameNoise) * 0.25,
              1 + flameNoise * 0.15
            );
          }
          if (incenseParticles) {
            incenseParticles.rotation.y = elapsed * 0.05;
            incenseParticles.position.y = Math.sin(elapsed * 0.7) * 0.03;
          }
        }

        // Far-End Focal Masterpiece Ambient Animation (Hallway view)
        if (
          focalSculptureGroup &&
          (p < 0.10 ||
            (p > 0.22 && p < 0.28) ||
            (p > 0.39 && p < 0.45) ||
            (p > 0.56 && p < 0.62) ||
            (p > 0.73 && p < 0.79) ||
            (p > 0.90 && p < 0.95))
        ) {
          focalSculptureGroup.rotation.y = elapsed * 0.18;
          focalSculptureGroup.rotation.x = Math.sin(elapsed * 0.4) * 0.1;
        }

        // Subtle, continuous swinging animation & smooth proximity glow for hanging chamber entrance signs
        const isDesktopMode = !(isMobileViewportRef.current || window.innerWidth < 768);
        for (let sIdx = 0; sIdx < hangingSignsList.length; sIdx++) {
          const s = hangingSignsList[sIdx];
          const distZ = Math.abs(camera.position.z - s.z);
          // Camera proximity gentle breeze reaction
          if (distZ < 5.5) {
            const breeze = Math.max(0, 1.0 - distZ / 5.5);
            s.impulse = Math.min(0.040, s.impulse + breeze * 0.0035);
          }
          s.impulse *= 0.955; // Gentle exponential decay

          // Smooth warm entrance glow when approaching in corridor (~0.45s ease)
          const glowTarget = isDesktopMode && !roomVisitRef.current.active && distZ <= 7.5 ? 1.0 : 0.0;
          const glowAlpha = 1.0 - Math.exp(-6.5 * dt);
          s.glowCurrent += (glowTarget - s.glowCurrent) * glowAlpha;
          const signEmissive = 0.18 + s.glowCurrent * 0.85;
          if (s.frontMat) s.frontMat.emissiveIntensity = signEmissive;
          if (s.backMat) s.backMat.emissiveIntensity = signEmissive;
          if (s.soffitMat) s.soffitMat.emissiveIntensity = 1.6 + s.glowCurrent * 2.4;
          if (s.archGlowMat) s.archGlowMat.opacity = s.glowCurrent * 0.85;
          if (s.floorGlowMat) s.floorGlowMat.opacity = s.glowCurrent * 0.72;

          const swayT = elapsed * s.swaySpeed + s.swayPhase;
          const naturalSway = Math.sin(swayT) * s.swayAmp + Math.sin(swayT * 0.48 + 0.9) * (s.swayAmp * 0.30);
          const breezeSway = s.impulse * Math.sin(swayT * 2.2);
          const totalSway = naturalSway + breezeSway;

          // Pendulum sway around local X axis (swings forward and backward in open air)
          s.pivotGroup.rotation.x = totalSway;
          // Maintain subtle angle toward oncoming guests with gentle air flutter
          s.pivotGroup.rotation.y = s.initialRotY + Math.sin(swayT * 0.6) * 0.012;
          // Very slight tilt around local Z axis for natural suspended physics
          s.pivotGroup.rotation.z = Math.cos(swayT * 0.45) * (s.swayAmp * 0.15);
        }

        // Check Chamber HUD & Corridor Proximity Prompt visibility
        if (isDesktopMode) {
          if (roomVisitRef.current.active && roomVisitRef.current.chamberId) {
            const activeCh = CHAMBER_DATA.find((c) => c.id === roomVisitRef.current.chamberId) || null;
            if (roomVisitRef.current.chamberId !== currentChamberIdRef.current) {
              currentChamberIdRef.current = roomVisitRef.current.chamberId;
              setActiveChamber(activeCh);
            }
            if (nearbyChamberIdRef.current !== null) {
              nearbyChamberIdRef.current = null;
              setNearbyChamber(null);
            }
            if (hudRef.current) {
              const inspectBlend = inspectStateRef.current.blend;
              const hudOpacity = roomVisitRef.current.blend * Math.max(0, 1 - inspectBlend * 1.5);
              hudRef.current.style.opacity = `${hudOpacity}`;
              hudRef.current.style.transform = `translate3d(-50%, ${(1 - hudOpacity) * 20}px, 0)`;
              hudRef.current.style.pointerEvents = hudOpacity > 0.1 ? "auto" : "none";
            }
          } else {
            if (currentChamberIdRef.current !== null) {
              currentChamberIdRef.current = null;
              setActiveChamber(null);
            }
            if (hudRef.current) {
              hudRef.current.style.opacity = "0";
              hudRef.current.style.pointerEvents = "none";
            }
            let closestCh: ChamberInfo | null = null;
            let closestDist = 999;
            for (const ch of CHAMBER_DATA) {
              const ez = ROOM_ENTRANCE_Z[ch.id];
              if (ez === undefined) continue;
              const dZ = Math.abs(targetPos.z - ez);
              if (dZ <= 7.5 && dZ < closestDist) {
                closestDist = dZ;
                closestCh = ch;
              }
            }
            const nearId = closestCh ? closestCh.id : null;
            if (nearId !== nearbyChamberIdRef.current) {
              nearbyChamberIdRef.current = nearId;
              setNearbyChamber(closestCh);
            }
          }
        } else {
          // Mobile path remains completely untouched
          let matchingChamber: ChamberInfo | null = null;
          let opacity = 0;
          for (const ch of CHAMBER_DATA) {
            const dist = Math.abs(p - ch.heroProgress);
            if (dist <= 0.045) {
              matchingChamber = ch;
              opacity = Math.max(0, 1 - dist / 0.045);
              break;
            }
          }
          const matchId = matchingChamber ? matchingChamber.id : null;
          if (matchId !== currentChamberIdRef.current) {
            currentChamberIdRef.current = matchId;
            setActiveChamber(matchingChamber);
          }

          if (hudRef.current) {
            const inspectBlend = inspectStateRef.current.blend;
            const hudOpacity = opacity * Math.max(0, 1 - inspectBlend * 1.5);
            hudRef.current.style.opacity = `${hudOpacity}`;
            hudRef.current.style.transform = `translate3d(-50%, ${(1 - hudOpacity) * 20}px, 0)`;
            hudRef.current.style.pointerEvents = hudOpacity > 0.1 ? "auto" : "none";
          }
        }
      }
      // Direct high-performance WebGL hardware render (0 compositor overhead, 60+ FPS lock)
      renderer.render(scene, camera);
    };

    renderLoop();

    return () => {
      cancelAnimationFrame(reqId);
      clearTimeout(safetyTimer);
      if (musicAudioRef.current) {
        musicAudioRef.current.pause();
        musicAudioRef.current.src = "";
        musicAudioRef.current = null;
      }
      if (audioFadeTimerRef.current) {
        clearInterval(audioFadeTimerRef.current as any);
        audioFadeTimerRef.current = null;
      }
      renderer.domElement.removeEventListener("click", handleCanvasClick);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
      if (inspectStateRef.current.tween) {
        inspectStateRef.current.tween.kill();
      }
      delete (window as any).__getAudioState;
      delete (window as any).__getMobileCameraYaw;
      delete (window as any).__getMobileZoom;
      delete (window as any).__setMobileZoom;
      delete (window as any).__enterRoom;
      delete (window as any).__exitRoom;
      delete (window as any).__getCorridorState;
      delete (window as any).__setMansionProgress;
      delete (window as any).__switchChamberArtwork;
      delete (window as any).__inspectCorridorMural;
      delete (window as any).__inspectChamberArtwork;
      delete (window as any).__getInspectableMurals;
      delete (window as any).__exitInspectMode;
      delete (window as any).__getInspectState;
      delete (window as any).__debugRenderer;
      delete (window as any).__debugScene;
      document.body.classList.remove("cinematic-active");

      if (renderer) {
        renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
        renderer.domElement.removeEventListener("webglcontextrestored", handleContextRestored);
        if (container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        renderer.dispose();
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[100dvh] bg-[#ebe2d6] text-[#2c2621] overflow-hidden select-none touch-none">
      {/* 1. THREE.JS WEBGL CANVAS CONTAINER */}
      <div ref={mountRef} className="absolute inset-0 z-0 cursor-grab active:cursor-grabbing touch-none" />

      {/* 2. SUBTLE FILM NOISE OVERLAY */}
      <div className="webgl__noise pointer-events-none opacity-20" />

      {/* 3. LIGHT LUXURY WARM VIGNETTES (NO HARSH BLACK CUTS) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/15 pointer-events-none z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-black/15 pointer-events-none z-10" />

      {/* 4. TOP LUXURY HEADER */}
      <header
        className="fixed top-0 left-0 w-full z-40 py-3.5 px-4 md:py-6 md:px-16 flex items-center justify-between pointer-events-none"
        style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
      >
        <div
          className="pointer-events-auto flex items-center space-x-3 sm:space-x-4 px-3.5 py-2 sm:px-4.5 sm:py-2.5 rounded-2xl bg-[#14100e]/85 backdrop-blur-md border border-[#d4af37]/45 shadow-[0_4px_24px_rgba(0,0,0,0.35)] cursor-pointer group hover:border-[#d4af37] transition-all"
          onClick={() => flyToChamber(0)}
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#2a221b] to-[#120e0c] border border-[#d4af37]/50 flex items-center justify-center p-1.5 shadow-inner group-hover:border-[#d4af37] transition-colors">
            <img
              src="/assets/gopal_mark_gold.png"
              alt="Gopal Lahoti Monogram"
              className="w-full h-full object-contain filter drop-shadow-[0_0_5px_rgba(212,175,55,0.5)]"
            />
          </div>
          <div className="flex flex-col items-start">
            <span className="font-serif text-base sm:text-lg md:text-xl tracking-[0.22em] text-[#fff8ee] group-hover:text-[#f3dfb5] transition-colors uppercase font-semibold">
              Gopal Lahoti
            </span>
            <span className="text-[7.5px] sm:text-[8.5px] uppercase font-mono tracking-[0.32em] text-[#d4af37] font-semibold">
              House of Interiors
            </span>
          </div>
        </div>

        <div className="pointer-events-auto flex items-center space-x-3 md:space-x-6">
          <button
            onClick={() => {
              const nextMuted = !isMuted;
              isMutedRef.current = nextMuted;
              setIsMuted(nextMuted);
              if (!nextMuted) {
                if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
                  audioCtxRef.current.resume().catch(() => {});
                }
                playInstrumentalMusic();
                startAmbientDrone();
              } else if (musicAudioRef.current) {
                gsap.killTweensOf(audioFadeProxyRef.current);
                try {
                  musicAudioRef.current.volume = 0;
                } catch (_) {}
                musicAudioRef.current.pause();
              }
            }}
            className="p-2.5 md:p-3 rounded-full border border-[#d4af37]/45 hover:border-[#d4af37] text-[#fff8ee] hover:text-[#d4af37] transition-all bg-[#14100e]/85 backdrop-blur-md cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.35)]"
            title={isMuted ? "Unmute Instrumental Atmosphere" : "Mute Sound"}
          >
            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
        </div>
      </header>

      {/* 4.5 GRAND ENTRANCE DOOR OPENING SEQUENCE OVERLAY */}
      {!doorUIHidden && !isDoorOpen && (
        <div
          className={`absolute inset-0 z-30 pointer-events-none flex flex-col justify-between p-5 sm:p-8 md:p-14 select-none transition-opacity duration-300 ease-out ${
            doorUIFading ? "opacity-0 pointer-events-none" : "opacity-100 animate-fadeIn"
          }`}
          style={{
            paddingTop: "max(3.5rem, env(safe-area-inset-top))",
            paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))",
          }}
        >
          {/* Center Call To Action */}
          <div className="flex flex-col items-center justify-center my-auto text-center pointer-events-auto px-2">
            {/* Luxury Estate Badge */}
            <div className="flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-[#b8975a]/30 bg-[#161210]/95 shadow-lg mb-4 md:mb-6">
              <Sparkles size={11} className="text-[#e5c38c]" />
              <span className="text-[9px] md:text-[10px] uppercase font-mono tracking-[0.25em] md:tracking-[0.3em] text-[#e5c38c] font-medium">
                Grand Private Estate
              </span>
            </div>
            {/* Animated Brass Door Knocker / Medallion */}
            <div
              onClick={() => {
                if (doorState === "ready") triggerOpenDoorRef.current();
              }}
              className={`relative mb-4 md:mb-6 cursor-pointer group ${
                doorState === "ready" ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <div className="w-18 h-18 sm:w-20 sm:h-20 md:w-22 md:h-22 rounded-full border-2 border-[#b8975a]/60 flex flex-col items-center justify-center bg-[#191411]/95 shadow-[0_0_35px_rgba(184,151,90,0.45)] group-hover:shadow-[0_0_60px_rgba(229,195,140,0.85)] group-hover:border-[#e5c38c] transition-all duration-500">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-[#e5c38c]/40 flex items-center justify-center relative">
                  <span className="font-serif text-[#e5c38c] text-base sm:text-lg font-bold tracking-widest group-hover:scale-110 transition-transform">
                    GL
                  </span>
                  {/* Subtle knocker ring at bottom */}
                  <div className="absolute -bottom-1 w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-[#e5c38c]/70 group-hover:translate-y-1 transition-transform" />
                </div>
              </div>
              {doorState === "ready" && (
                <div
                  className="absolute -inset-2 rounded-full border border-[#e5c38c]/40 animate-ping opacity-30 pointer-events-none"
                  style={{ animationDuration: "2.8s" }}
                />
              )}
            </div>

            {/* Ready State CTA Button */}
            {doorState === "loading" && (
              <div className="flex items-center space-x-2.5 px-6 py-3 md:px-8 md:py-3.5 rounded-full border border-[#b8975a]/40 bg-[#181412]/90 text-[#f5eee6] font-serif tracking-[0.2em] md:tracking-[0.25em] text-xs uppercase shadow-2xl">
                <span className="w-2 h-2 rounded-full bg-[#b8975a] animate-ping" />
                <span>Preparing Residence...</span>
              </div>
            )}

            {(doorState === "ready" || doorState === "opening") && (
              <button
                onClick={() => {
                  if (doorState === "ready") triggerOpenDoorRef.current();
                }}
                disabled={doorState === "opening"}
                className={`group pointer-events-auto flex items-center space-x-3 md:space-x-4 px-6 py-3 sm:px-10 sm:py-4 rounded-full border transition-all duration-500 shadow-2xl ${
                  doorState === "opening"
                    ? "border-[#e5c38c] bg-[#2a2119] text-[#fff6e6] scale-105 shadow-[0_0_60px_rgba(229,195,140,0.8)]"
                    : "border-[#b8975a]/60 hover:border-[#ffe8a8] bg-[#1a1410]/95 hover:bg-[#271e17] text-[#fbf6ed] hover:text-white shadow-[0_0_35px_rgba(184,151,90,0.35)] hover:shadow-[0_0_55px_rgba(229,195,140,0.65)] hover:scale-[1.03] cursor-pointer"
                }`}
              >
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#e5c38c] group-hover:scale-125 transition-transform shadow-[0_0_8px_#e5c38c]" />
                <span className="font-serif tracking-[0.2em] sm:tracking-[0.28em] text-xs sm:text-xs md:text-sm uppercase">
                  {doorState === "opening" ? "Entering Gopal Lahoti Designs..." : "Enter to Gopal Lahoti Design"}
                </span>
                <span className="text-[#e5c38c] text-sm group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </button>
            )}

            <p className="text-[10px] md:text-[11px] font-mono tracking-[0.25em] md:tracking-[0.3em] uppercase text-[#d4c3b2]/70 mt-4 md:mt-5">
              A Curated Odyssey of Interior Architecture
            </p>
          </div>

          {/* Bottom Bar: Audio Atmosphere Note & Skip Option */}
          <div className="flex items-center justify-between pointer-events-auto pt-2">
            <span className="text-[9px] md:text-[10px] font-mono tracking-[0.2em] md:tracking-[0.25em] uppercase text-[#d4c3b2]/50 hidden sm:inline">
              Bespoke Instrumental Atmosphere
            </span>
            <button
              onClick={() => triggerSkipDoorRef.current()}
              className="text-[9px] md:text-[10px] font-mono tracking-[0.2em] md:tracking-[0.28em] uppercase text-[#d4c3b2]/70 hover:text-[#e5c38c] transition-all py-1.5 px-4 md:py-2 md:px-5 rounded-full border border-white/10 hover:border-[#b8975a]/50 bg-[#181412]/90 hover:bg-black/95 cursor-pointer ml-auto"
            >
              Skip Intro →
            </button>
          </div>
        </div>
      )}

      {/* 4.9 DESKTOP PROXIMITY ENTRANCE PROMPT ("ENTER [ROOM NAME]") */}
      {!isMobileViewport &&
        nearbyChamber &&
        !enteredRoomId &&
        isDoorOpen &&
        !isLightingSequence &&
        !inspectedCorridorMural &&
        !showFounderModal && (
          <div className="hidden md:flex fixed bottom-20 inset-x-0 justify-center z-30 pointer-events-none">
            <button
              onClick={() => enterChamberRoomRef.current(nearbyChamber)}
              className="pointer-events-auto animate-fadeIn group relative flex items-center space-x-3.5 px-7 py-3 rounded-full bg-[#14100e]/92 backdrop-blur-md border border-[#e5c38c]/70 hover:border-[#fff0c9] shadow-[0_0_32px_rgba(212,175,55,0.45)] hover:shadow-[0_0_52px_rgba(245,213,154,0.8)] hover:scale-[1.03] transition-all duration-300 cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-[#f5d59a] animate-pulse shadow-[0_0_8px_#f5d59a]" />
              <span className="text-[10px] font-mono tracking-[0.24em] uppercase text-[#d4af37]">
                {nearbyChamber.chapterNum}
              </span>
              <span className="w-[1px] h-3.5 bg-[#d4af37]/40" />
              <span className="font-serif tracking-[0.22em] text-sm uppercase text-[#fff8ee] group-hover:text-[#f5d59a] transition-colors">
                Enter {nearbyChamber.title1} {nearbyChamber.title2}
              </span>
              <ChevronRight size={15} className="text-[#e5c38c] group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}

      {/* 5. LUXURY HORIZONTAL CHAMBER CONSOLE (DOCKS AT BOTTOM, LEAVING ALL WALLS UNOBSTRUCTED) */}
      {activeChamber && activeChamber.id !== "founder" && (
        <div
          ref={hudRef}
          className={`fixed bottom-14 md:bottom-16 left-1/2 -translate-x-1/2 z-30 w-[95vw] max-w-5xl pointer-events-none transition-all duration-300 ease-out ${
            inspectedCorridorMural ? "opacity-0 pointer-events-none translate-y-6" : ""
          }`}
          style={{
            opacity: 0,
            transform: "translate3d(-50%, 20px, 0)",
          }}
        >
          <div className="pointer-events-auto flex flex-col md:flex-row items-center justify-between gap-2.5 md:gap-5 px-3.5 py-2.5 sm:px-5 sm:py-3 rounded-2xl bg-[#14100e]/92 backdrop-blur-md border border-[#b8975a]/40 shadow-[0_12px_45px_rgba(0,0,0,0.7)] text-white">
            {/* Left: Chamber Identity, Title, Details */}
            <div className="flex items-center justify-between md:justify-start w-full md:w-auto gap-3 min-w-0">
              <div className="flex flex-col min-w-0">
                <div className="flex items-center space-x-2 text-[9px] sm:text-[10px] font-mono tracking-[0.25em] uppercase text-[#e5c38c]">
                  <span>{activeChamber.chapterNum}</span>
                  <span className="text-white/30">•</span>
                  <span className="text-white/70 tracking-[0.15em] truncate max-w-[130px] sm:max-w-[180px]">
                    {activeChamber.location}
                  </span>
                </div>
                <div className="flex items-center space-x-2.5 mt-0.5">
                  <h2 className="font-serif text-base sm:text-lg md:text-xl lg:text-2xl tracking-wide text-white font-light uppercase leading-tight truncate">
                    {activeChamber.title1}{" "}
                    <span className="italic font-normal text-[#e5c38c]">
                      {activeChamber.title2}
                    </span>
                  </h2>
                </div>
                <p className="text-[10px] sm:text-[11px] text-white/60 font-light tracking-wide truncate max-w-xs md:max-w-sm hidden sm:block mt-0.5">
                  {activeChamber.subtitle}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-1.5 sm:space-x-2 flex-shrink-0 ml-auto md:ml-3">
                {enteredRoomId && !isMobileViewport && (
                  <button
                    onClick={() => exitChamberRoomRef.current()}
                    className="hidden md:inline-flex items-center space-x-1 text-[9px] sm:text-[10px] tracking-[0.16em] uppercase text-[#f5d59a] hover:text-[#181410] px-2.5 py-1 sm:px-3 sm:py-1.5 border border-[#d4af37]/50 hover:border-[#f5d59a] rounded-full bg-[#1a1511]/95 hover:bg-[#f5d59a] transition-all cursor-pointer font-medium shadow-sm"
                    title="Exit room and return to main hallway"
                  >
                    <ChevronLeft size={11} />
                    <span>Back to Hallway</span>
                  </button>
                )}
                <button
                  onClick={() => setShowSpecs(true)}
                  className="inline-flex items-center space-x-1 text-[9px] sm:text-[10px] tracking-[0.16em] uppercase text-[#fdfbf7] hover:text-[#181410] px-2.5 py-1 sm:px-3 sm:py-1.5 border border-[#b8975a]/50 hover:border-[#b8975a] rounded-full bg-[#241f1b]/95 hover:bg-[#b8975a] transition-all cursor-pointer font-medium shadow-sm"
                  title="View architectural chamber specifications"
                >
                  <span>Details</span>
                  <ChevronRight size={11} />
                </button>
                {EXHIBITION_CATALOG[activeChamber.id] && (
                  <button
                    onClick={() => setInspectedArtwork(EXHIBITION_CATALOG[activeChamber.id][0])}
                    className="hidden lg:inline-flex items-center space-x-1 text-[9px] sm:text-[10px] tracking-[0.16em] uppercase text-[#e5c38c] hover:text-[#181410] px-2.5 py-1 sm:px-3 sm:py-1.5 border border-[#e5c38c]/40 hover:border-[#e5c38c] rounded-full bg-[#1e1915]/95 hover:bg-[#e5c38c] transition-all cursor-pointer font-medium shadow-sm"
                    title="Open Full 4K Exhibition Gallery"
                  >
                    <Layers size={11} />
                    <span>Gallery</span>
                  </button>
                )}
              </div>
            </div>

            {/* Subtle Divider */}
            {EXHIBITION_CATALOG[activeChamber.id] && (
              <div className="hidden md:block w-[1px] h-9 bg-gradient-to-b from-transparent via-[#b8975a]/40 to-transparent flex-shrink-0" />
            )}

            {/* Right: Curated Wall Art Thumbnail Strip ("horizontal line below") */}
            {EXHIBITION_CATALOG[activeChamber.id] && (
              <div className="flex flex-col items-center md:items-end w-full md:w-auto flex-shrink-0">
                <div className="flex items-center justify-between w-full mb-1 text-[8px] sm:text-[9px] font-mono tracking-[0.2em] uppercase text-[#e5c38c]">
                  <span className="flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#e5c38c] animate-pulse" />
                    <span>Curated Wall Art</span>
                  </span>
                  <span className="text-white/40 text-[8px] ml-2">Tap to Change</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  {EXHIBITION_CATALOG[activeChamber.id].map((art, idx) => {
                    const isSelected = activeArtworks[activeChamber.id] === art.id;
                    return (
                      <button
                        key={art.id}
                        onClick={() => handleSelectArtwork(activeChamber.id, art)}
                        className={`group relative w-11 h-8 sm:w-13 sm:h-9 md:w-15 md:h-10 lg:w-18 lg:h-11 rounded-md overflow-hidden border transition-all duration-300 cursor-pointer shadow-md bg-black/40 flex-shrink-0 ${
                          isSelected
                            ? "border-[#e5c38c] ring-2 ring-[#e5c38c] shadow-[0_0_12px_rgba(229,195,140,0.75)] scale-105"
                            : "border-white/20 hover:border-[#e5c38c]/70 hover:scale-105"
                        }`}
                        title={`Change wall artwork to: ${art.title} - ${art.project}`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={art.thumbnail || art.image.replace("/assets/exhibition/", "/assets/exhibition/thumbs/")}
                          alt={art.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div
                          className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity ${
                            isSelected ? "opacity-10" : "opacity-50 group-hover:opacity-10"
                          }`}
                        />
                        {isSelected && (
                          <span className="absolute top-0.5 left-0.5 w-1.5 h-1.5 rounded-full bg-[#e5c38c] shadow-[0_0_6px_#e5c38c]" />
                        )}
                        <span
                          className={`absolute bottom-0.5 right-0.5 text-[7px] font-mono px-0.5 rounded transition-colors ${
                            isSelected ? "text-black bg-[#e5c38c] font-bold" : "text-white/90 bg-black/70"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 6. HALLWAY SCROLL HINT */}
      {!activeChamber && !nearbyChamber && isDoorOpen && !isLightingSequence && !inspectedCorridorMural && (
        <div className="absolute bottom-20 md:bottom-24 left-1/2 -translate-x-1/2 z-20 text-center pointer-events-none animate-pulse">
          <div className="flex flex-col items-center space-y-1.5 md:space-y-2 px-4 py-2 md:px-5 md:py-2.5 rounded-full bg-[#fbf8f2]/95 border border-[#b8975a]/30 shadow-md pointer-events-none">
            <Compass size={16} className="text-[#b8975a] animate-spin" style={{ animationDuration: "12s" }} />
            <span className="text-[9px] md:text-[10px] uppercase font-mono tracking-[0.25em] md:tracking-[0.35em] text-[#3d3227] font-semibold">
              Swipe or Scroll to Glide
            </span>
          </div>
        </div>
      )}

      {/* 6a. CORRIDOR MURAL INSPECT HUD */}
      {inspectedCorridorMural && isDoorOpen && (
        <div className="fixed bottom-16 md:bottom-20 left-1/2 -translate-x-1/2 z-50 pointer-events-auto animate-fadeIn max-w-[92vw] sm:max-w-xl">
          <div className="flex items-center space-x-3 sm:space-x-4 px-4 py-2 sm:px-6 sm:py-3 rounded-full bg-[#181412]/92 backdrop-blur-md border border-[#b8975a]/60 shadow-[0_12px_40px_rgba(0,0,0,0.6)] text-white">
            <div className="flex flex-col items-start min-w-0 pr-1">
              <span className="text-[8px] sm:text-[9px] uppercase font-mono tracking-[0.28em] text-[#b8975a] font-semibold">
                {inspectedCorridorMural.side.includes("Chamber")
                  ? inspectedCorridorMural.side
                  : `Corridor Gallery • ${inspectedCorridorMural.side}`}
              </span>
              <span className="text-xs sm:text-sm font-serif tracking-[0.05em] text-neutral-100 truncate max-w-[180px] sm:max-w-xs md:max-w-sm">
                {inspectedCorridorMural.title}
              </span>
            </div>
            <div className="h-6 w-[1px] bg-white/15" />
            <div className="flex items-center space-x-2 text-[8px] sm:text-[9px] font-mono tracking-[0.2em] uppercase text-[#e5c38c]">
              <span className="hidden sm:inline">Scroll to return</span>
              <span className="sm:hidden">Scroll to exit</span>
            </div>
            <button
              onClick={() => exitInspectModeRef.current()}
              aria-label="Return to corridor"
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#b8975a] text-white hover:text-black flex items-center justify-center transition-colors cursor-pointer ml-1"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      {/* 6b. ILLUMINATION WAVE SKIP INTRO BUTTON */}
      {isLightingSequence && (
        <div className="fixed top-6 right-4 md:top-8 md:right-8 z-50 pointer-events-auto animate-fadeIn">
          <button
            onClick={() => triggerSkipDoorRef.current()}
            className="text-[9px] md:text-[10px] font-mono tracking-[0.2em] md:tracking-[0.28em] uppercase text-[#e5c38c] hover:text-white transition-all py-1.5 px-4 md:py-2 md:px-5 rounded-full border border-[#b8975a]/50 bg-[#181412]/90 hover:bg-black/95 cursor-pointer shadow-xl flex items-center space-x-1.5"
          >
            <span>Skip Intro</span>
            <span>→</span>
          </button>
        </div>
      )}

      {/* 7. FIXED BOTTOM NAVIGATION BAR / TIMELINE */}
      {isDoorOpen && !isLightingSequence && (
        <nav
          className="fixed bottom-0 left-0 w-full z-40 py-2.5 md:py-3.5 px-3 md:px-10 lg:px-14 flex flex-col md:flex-row items-center justify-between border-t border-[#b8975a]/40 bg-[#120e0c]/96 backdrop-blur-md pointer-events-none shadow-[0_-12px_40px_rgba(0,0,0,0.85)] animate-fadeIn"
          style={{ paddingBottom: "max(0.6rem, env(safe-area-inset-bottom))" }}
        >
          {/* Continuous Gold Scroll Progress Line */}
          <div className="absolute top-0 left-0 w-full h-[2.5px] bg-black/60 pointer-events-none">
            <div
              ref={progressLineRef}
              className="h-full bg-gradient-to-r from-[#b8975a] via-[#e5c38c] to-[#fff3d4] transition-all duration-75 ease-out shadow-[0_0_10px_rgba(229,195,140,0.9)]"
              style={{ width: "0%" }}
            />
          </div>

          {/* Desktop Timeline Navigation: High-Contrast, Elegant Serif Titles */}
          <div className="hidden lg:flex pointer-events-auto items-center space-x-1.5 xl:space-x-4">
            {CHAMBER_DATA.map((ch, idx) => {
              const isCurrent = activeChamber?.id === ch.id;
              return (
                <button
                  key={ch.id}
                  onClick={() => flyToChamber(ch.heroProgress)}
                  className={`group relative flex items-center space-x-2 px-3 py-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? "bg-[#b8975a]/25 border border-[#e5c38c] shadow-[0_0_15px_rgba(229,195,140,0.35)]"
                      : "hover:bg-white/10 border border-transparent hover:border-[#b8975a]/40"
                  }`}
                  title={`Navigate to Chamber ${idx + 1}: ${ch.timelineTitle}`}
                >
                  {/* Jewel-like Node Indicator */}
                  <span className="relative flex items-center justify-center flex-shrink-0">
                    <span
                      className={`rounded-full transition-all duration-300 ${
                        isCurrent
                          ? "w-2.5 h-2.5 bg-[#fce8c3] shadow-[0_0_8px_#e5c38c]"
                          : "w-2 h-2 bg-[#b8975a]/70 group-hover:bg-[#e5c38c] group-hover:scale-125"
                      }`}
                    />
                    {isCurrent && (
                      <span className="absolute -inset-1 rounded-full border border-[#e5c38c]/60 animate-ping opacity-40 pointer-events-none" />
                    )}
                  </span>

                  {/* Chapter Numeral & Full Elegant Room Name */}
                  <div className="flex items-center space-x-1.5 whitespace-nowrap">
                    <span
                      className={`font-mono text-[10px] tracking-widest font-semibold transition-colors ${
                        isCurrent ? "text-[#f5d59a]" : "text-[#b8975a] group-hover:text-[#e5c38c]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`font-serif tracking-[0.06em] text-[12px] xl:text-[13px] transition-colors ${
                        isCurrent
                          ? "text-[#ffffff] font-medium drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]"
                          : "text-[#eee6d8] group-hover:text-white"
                      }`}
                    >
                      {ch.timelineTitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mobile & Tablet Native Pill Navigation Bar */}
          <div className="flex lg:hidden pointer-events-auto items-center justify-between w-full px-1">
            <button
              onClick={() => {
                const currentIdx = activeChamber ? CHAMBER_DATA.findIndex((c) => c.id === activeChamber.id) : 0;
                const prevIdx = Math.max(0, currentIdx - 1);
                flyToChamber(CHAMBER_DATA[prevIdx].heroProgress);
              }}
              className="p-1.5 sm:p-2 rounded-full border border-white/15 text-white/90 hover:text-[#e5c38c] transition-colors cursor-pointer bg-white/5"
              title="Previous Chamber"
            >
              <ChevronLeft size={16} />
            </button>

            <div className="flex items-center space-x-1.5 sm:space-x-2 overflow-x-auto no-scrollbar py-0.5 mx-2">
              {CHAMBER_DATA.map((ch, idx) => {
                const isCurrent = activeChamber?.id === ch.id;
                return (
                  <button
                    key={ch.id}
                    onClick={() => flyToChamber(ch.heroProgress)}
                    className={`px-3 py-1.5 rounded-full text-[10px] sm:text-[11px] font-serif tracking-wide transition-all whitespace-nowrap cursor-pointer flex items-center space-x-1.5 ${
                      isCurrent
                        ? "bg-[#e5c38c] text-black font-semibold shadow-[0_0_12px_rgba(229,195,140,0.6)]"
                        : "bg-white/10 text-[#eee6d8] border border-[#b8975a]/30 hover:text-white"
                    }`}
                  >
                    <span className="font-mono text-[9px] opacity-75">0{idx + 1}</span>
                    <span>{ch.timelineTitle}</span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => {
                const currentIdx = activeChamber ? CHAMBER_DATA.findIndex((c) => c.id === activeChamber.id) : 0;
                const nextIdx = Math.min(CHAMBER_DATA.length - 1, currentIdx + 1);
                flyToChamber(CHAMBER_DATA[nextIdx].heroProgress);
              }}
              className="p-1.5 sm:p-2 rounded-full border border-white/15 text-white/90 hover:text-[#e5c38c] transition-colors cursor-pointer bg-white/5"
              title="Next Chamber"
            >
              <ChevronRight size={16} />
            </button>

            <span ref={progressMobileTextRef} className="text-[#e5c38c] font-mono text-[10px] sm:text-[11px] font-bold ml-1 min-w-[28px] text-right">
              0%
            </span>
          </div>

          {/* Desktop Global Progress Indicator */}
          <div className="hidden lg:flex items-center space-x-2.5 text-[10px] font-mono tracking-[0.22em] text-[#d4c3b2]">
            <span className="text-white/60">SPATIAL PROGRESS</span>
            <span ref={progressTextRef} className="text-[#f5d59a] font-bold text-xs min-w-[34px] text-right">
              0%
            </span>
          </div>
        </nav>
      )}

      {/* 8. ARCHITECTURAL SPECIFICATIONS DRAWER MODAL */}
      {showSpecs && activeChamber && (
        <div data-allow-native-scroll="true" className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-md transition-all duration-500">
          <div className="relative w-full max-w-xl h-full bg-[#181513] border-l border-[#b8975a]/30 p-5 sm:p-8 md:p-14 flex flex-col justify-between overflow-y-auto animate-slideLeft text-[#f4efe8]">
            <div>
              <div className="flex items-center justify-between pb-6 md:pb-8 border-b border-white/10">
                <span className="text-[11px] md:text-xs font-mono tracking-[0.25em] md:tracking-[0.3em] uppercase text-[#b8975a] font-semibold">
                  {activeChamber.chapterNum} Specification
                </span>
                <button
                  onClick={() => setShowSpecs(false)}
                  className="p-2 md:p-2.5 rounded-full border border-white/20 hover:border-[#b8975a] text-white hover:text-[#b8975a] transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="py-6 md:py-8">
                <span className="text-[10px] md:text-[11px] font-mono tracking-[0.2em] md:tracking-[0.25em] text-white/50 uppercase block mb-1.5 md:mb-2">
                  {activeChamber.location} · {activeChamber.sqft}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#fdfbf7] uppercase tracking-wide mb-4 md:mb-6">
                  {activeChamber.title1} {activeChamber.title2}
                </h2>
                <p className="text-neutral-300 font-light leading-relaxed text-xs sm:text-sm md:text-base mb-6 md:mb-8">
                  {activeChamber.specs.description}
                </p>

                {/* Materials */}
                <div className="mb-6 md:mb-8">
                  <h3 className="text-[11px] md:text-xs font-mono tracking-[0.2em] md:tracking-[0.25em] uppercase text-[#b8975a] mb-3 md:mb-4 font-semibold">
                    Specified Materials
                  </h3>
                  <div className="flex flex-wrap gap-1.5 md:gap-2">
                    {activeChamber.specs.materials.map((mat, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-full text-[11px] md:text-xs font-mono tracking-wider border border-[#b8975a]/30 bg-[#2b241e] text-[#f4ede3]"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Architectural Features */}
                <div>
                  <h3 className="text-[11px] md:text-xs font-mono tracking-[0.2em] md:tracking-[0.25em] uppercase text-[#b8975a] mb-3 md:mb-4 font-semibold">
                    Architectural Systems
                  </h3>
                  <ul className="space-y-2 md:space-y-3">
                    {activeChamber.specs.details.map((det, i) => (
                      <li
                        key={i}
                        className="flex items-center space-x-2.5 md:space-x-3 text-xs md:text-sm text-neutral-300 font-light"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#b8975a]" />
                        <span>{det}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="pt-6 md:pt-8 border-t border-white/10 flex items-center justify-between">
              <span className="text-[10px] md:text-[11px] font-mono tracking-widest text-[#b8975a] font-semibold">
                PORTFOLIO ARCHIVE
              </span>
              <button
                onClick={() => setShowSpecs(false)}
                className="text-[11px] md:text-xs tracking-[0.15em] md:tracking-[0.2em] uppercase text-white hover:text-[#b8975a] transition-colors cursor-pointer font-medium"
              >
                Return to Walkthrough →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 8.5 ARTWORK EXHIBITION INSPECTION MODAL */}
      {inspectedArtwork && (
        <div data-allow-native-scroll="true" className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 md:p-10 bg-black/85 backdrop-blur-xl animate-fadeIn text-[#f4efe8]">
          <div className="relative w-full max-w-6xl max-h-[92vh] bg-[#161311] border border-[#b8975a]/40 rounded-xl md:rounded-2xl shadow-[0_0_60px_rgba(0,0,0,0.9)] flex flex-col lg:flex-row overflow-y-auto lg:overflow-hidden">
            {/* Close Button */}
            <button
              onClick={() => setInspectedArtwork(null)}
              className="absolute top-3 right-3 sm:top-5 sm:right-5 z-20 p-2 sm:p-2.5 rounded-full bg-black/60 hover:bg-[#b8975a] border border-white/20 hover:border-[#b8975a] text-white hover:text-black transition-all cursor-pointer shadow-lg"
              title="Close Artwork Viewer"
            >
              <X size={16} />
            </button>

            {/* Left Column: Museum Framed Photograph View */}
            <div className="lg:w-3/5 bg-[#0e0c0b] p-4 sm:p-6 md:p-10 flex flex-col items-center justify-center relative overflow-hidden border-b lg:border-b-0 lg:border-r border-[#b8975a]/20">
              <div className="relative group max-h-[38vh] sm:max-h-[50vh] lg:max-h-[60vh] max-w-full flex items-center justify-center">
                {/* Museum Outer Gold Frame & Bevel Mat */}
                <div className="p-2 sm:p-3 bg-gradient-to-br from-[#d4af37] via-[#94763e] to-[#423114] rounded-lg shadow-2xl">
                  <div className="p-2.5 sm:p-4 md:p-6 bg-[#f7f3ec] rounded shadow-inner">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={inspectedArtwork.image}
                      alt={inspectedArtwork.title}
                      className="max-h-[30vh] sm:max-h-[42vh] lg:max-h-[48vh] w-auto max-w-full object-contain rounded shadow-md"
                    />
                  </div>
                </div>
              </div>

              {/* Artwork Navigation Controls */}
              <div className="flex items-center justify-between w-full mt-4 md:mt-6 pt-3 md:pt-4 border-t border-white/10 text-[11px] md:text-xs font-mono tracking-widest text-[#e5c38c]">
                {(() => {
                  const currentList = EXHIBITION_CATALOG[inspectedArtwork.chamberId] || [];
                  const currentIndex = currentList.findIndex((a) => a.id === inspectedArtwork.id);
                  const prevArt = currentList[(currentIndex - 1 + currentList.length) % currentList.length];
                  const nextArt = currentList[(currentIndex + 1) % currentList.length];

                  return (
                    <>
                      <button
                        onClick={() => setInspectedArtwork(prevArt)}
                        className="flex items-center space-x-1.5 sm:space-x-2 text-white/70 hover:text-[#e5c38c] transition-colors cursor-pointer uppercase text-[10px] md:text-[11px]"
                      >
                        <ChevronLeft size={14} />
                        <span>Prev</span>
                      </button>

                      <span className="text-[10px] md:text-[11px] text-white/50 font-mono">
                        {currentIndex + 1} / {currentList.length}
                      </span>

                      <button
                        onClick={() => setInspectedArtwork(nextArt)}
                        className="flex items-center space-x-1.5 sm:space-x-2 text-white/70 hover:text-[#e5c38c] transition-colors cursor-pointer uppercase text-[10px] md:text-[11px]"
                      >
                        <span>Next</span>
                        <ChevronRight size={14} />
                      </button>
                    </>
                  );
                })()}
              </div>
            </div>

            {/* Right Column: Architectural Narrative & Material Specifications */}
            <div className="lg:w-2/5 p-4 sm:p-6 md:p-10 flex flex-col justify-between overflow-y-auto max-h-[50vh] sm:max-h-[60vh] lg:max-h-[92vh]">
              <div>
                {/* Project Badge & Location */}
                <div className="flex items-center space-x-1.5 md:space-x-2 text-[10px] md:text-xs font-mono tracking-[0.2em] md:tracking-[0.25em] text-[#e5c38c] uppercase mb-2 md:mb-3">
                  <MapPin size={12} className="text-[#b8975a]" />
                  <span>{inspectedArtwork.location}</span>
                </div>

                <div className="text-[10px] md:text-[11px] font-mono tracking-[0.15em] md:tracking-[0.2em] text-white/50 uppercase mb-1.5 md:mb-2">
                  {inspectedArtwork.project} · {inspectedArtwork.category}
                </div>

                {/* Monumental Title */}
                <h2 className="font-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl text-[#fffdfa] uppercase tracking-wide leading-tight mb-3 md:mb-5">
                  {inspectedArtwork.title}
                </h2>

                {/* Dimensions badge */}
                <div className="inline-block px-2.5 py-0.5 md:px-3 md:py-1 rounded border border-[#b8975a]/30 bg-[#241f1b] text-[9px] md:text-[10px] font-mono text-[#e5c38c] tracking-widest uppercase mb-4 md:mb-6">
                  {inspectedArtwork.dimensions}
                </div>

                {/* Rich Architectural Description */}
                <div className="mb-6">
                  <h3 className="text-xs font-mono tracking-[0.25em] uppercase text-[#b8975a] font-semibold mb-3">
                    Architectural Narrative
                  </h3>
                  <p className="text-neutral-300 font-light leading-relaxed text-sm md:text-[15px]">
                    {inspectedArtwork.description}
                  </p>
                </div>

                {/* Specified Materials */}
                <div className="mb-6">
                  <h3 className="text-xs font-mono tracking-[0.25em] uppercase text-[#b8975a] font-semibold mb-3">
                    Curated Materials & Finishes
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {inspectedArtwork.materials.map((mat, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 rounded-full text-xs font-mono tracking-wider border border-[#b8975a]/30 bg-[#251e19] text-[#f4ede3]"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-widest text-[#b8975a] font-semibold">
                  GOPAL LAHOTI ARCHIVE
                </span>
                <button
                  onClick={() => setInspectedArtwork(null)}
                  className="text-xs tracking-[0.2em] uppercase text-white hover:text-[#b8975a] transition-colors cursor-pointer font-medium"
                >
                  Close & View in 3D →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Prompt to Open Founder's Atelier Door */}
      <div
        ref={founderCTAButtonRef}
        className="fixed bottom-24 sm:bottom-28 left-1/2 -translate-x-1/2 z-40 transition-opacity duration-500 opacity-0 pointer-events-none"
      >
        <button
          onClick={() => triggerOpenFounderRef.current()}
          className="group relative px-6 sm:px-8 py-3.5 rounded-full bg-gradient-to-r from-[#1c1714] via-[#2a221b] to-[#1c1714] border border-[#d4af37]/70 hover:border-[#f5d59a] shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_45px_rgba(245,213,154,0.7)] text-[#f4efe8] transition-all duration-300 flex items-center space-x-3 cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-[#d4af37] animate-pulse" />
          <span className="font-serif tracking-[0.25em] text-xs sm:text-sm uppercase font-semibold text-[#f5d59a]">
            Discover Gopal Lahoti
          </span>
          <ChevronRight size={16} className="text-[#d4af37] group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* 8.5 FULL-PAGE HAUTE FOUNDER'S ATELIER & ARCHITECTURAL MONOGRAPH */}
      {showFounderModal && (
        <div data-allow-native-scroll="true" className="fixed inset-0 z-50 w-full h-full overflow-y-auto overflow-x-hidden bg-[#070605]/96 backdrop-blur-2xl text-[#f4efe8] animate-fadeIn select-text scroll-smooth">
          {/* Subtle Ambient Golden Embers / Architectural Lighting in background */}
          <div
            className="fixed inset-0 pointer-events-none opacity-30 z-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 12%, rgba(212,175,55,0.22) 0%, rgba(184,151,90,0.06) 45%, rgba(7,6,5,0.98) 80%)",
            }}
          />

          {/* Fine Architectural Grid Pattern Watermark */}
          <div
            className="fixed inset-0 pointer-events-none opacity-[0.035] z-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, #d4af37 1px, transparent 1px), linear-gradient(to bottom, #d4af37 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          {/* Sticky Haute Top Bar */}
          <header className="sticky top-0 z-40 w-full px-6 sm:px-12 py-4 sm:py-5 border-b border-[#d4af37]/30 bg-[#070605] backdrop-blur-2xl flex items-center justify-between shadow-[0_4px_30px_rgba(0,0,0,0.85)]">
            <div className="flex items-center space-x-3.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37] animate-pulse" />
              <div>
                <span className="font-serif text-sm sm:text-base tracking-[0.2em] uppercase text-[#f5d59a] font-bold block">
                  Gopal Lahoti
                </span>
                <span className="text-[9px] sm:text-[10px] font-mono tracking-[0.25em] uppercase text-[#d4af37]/80 block">
                  Principal Interior Architect • House of Interiors
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-3 sm:space-x-4">
              <button
                onClick={() => triggerCloseFounderRef.current()}
                className="px-4 sm:px-6 py-2.5 rounded-full border border-[#d4af37]/50 hover:border-[#f5d59a] bg-white/5 hover:bg-[#d4af37]/15 text-[#f5d59a] font-serif text-[11px] sm:text-xs uppercase tracking-[0.2em] flex items-center space-x-2 transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_30px_rgba(245,213,154,0.45)] cursor-pointer"
                title="Return to Home"
              >
                <ChevronLeft size={16} />
                <span className="hidden sm:inline">Return to Home</span>
                <span className="sm:hidden">Home</span>
              </button>
            </div>
          </header>

          <main className="relative z-10 w-full">
            {/* HERO EDITORIAL SECTION: PORTRAIT & PHILOSOPHY */}
            <section
              className="w-full max-w-7xl mx-auto px-6 sm:px-12 pt-10 sm:pt-16 pb-16 sm:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
            >
              {/* Left Column (5 Cols): Client's Portrait in Gilded Museum Frame with 3D Mouse Parallax */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <div
                  className="relative group cursor-pointer transition-transform duration-200 ease-out select-none w-full max-w-[380px]"
                  style={{
                    transform: `perspective(1200px) rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg)`,
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* Museum-Grade Ornate Multi-Tier Gilded Brass Frame */}
                  <div className="relative p-3.5 sm:p-5 rounded-2xl bg-gradient-to-br from-[#f5d59a] via-[#b8975a] to-[#6d5122] shadow-[0_30px_70px_rgba(0,0,0,0.95),0_0_50px_rgba(212,175,55,0.35)]">
                    {/* Filigree Corner Cartouches */}
                    <div className="absolute top-1.5 left-1.5 w-5 h-5 border-t-2 border-l-2 border-[#fff5db] pointer-events-none" />
                    <div className="absolute top-1.5 right-1.5 w-5 h-5 border-t-2 border-r-2 border-[#fff5db] pointer-events-none" />
                    <div className="absolute bottom-1.5 left-1.5 w-5 h-5 border-b-2 border-l-2 border-[#fff5db] pointer-events-none" />
                    <div className="absolute bottom-1.5 right-1.5 w-5 h-5 border-b-2 border-r-2 border-[#fff5db] pointer-events-none" />

                    {/* Dark Inset Velvet/Walnut Inner Border */}
                    <div className="relative p-2 sm:p-2.5 bg-[#120f0d] rounded-xl overflow-hidden shadow-inner">
                      {/* Portrait Image (public/gopal.jpeg) */}
                      <div className="relative overflow-hidden rounded-lg aspect-[3/4] w-full">
                        <img
                          src="/gopal.jpeg"
                          alt="Gopal Lahoti - Founder & Principal Interior Architect"
                          className="w-full h-full object-cover object-top filter brightness-[1.03] contrast-[1.05] transition-transform duration-700 group-hover:scale-105"
                        />

                        {/* Animated Golden Sheen Sweep */}
                        <div
                          className="absolute inset-0 pointer-events-none opacity-25 group-hover:opacity-45 transition-opacity"
                          style={{
                            background:
                              "linear-gradient(115deg, transparent 25%, rgba(255,238,200,0.55) 50%, transparent 75%)",
                            backgroundSize: "200% 200%",
                            animation: "founderSheen 6s infinite ease-in-out",
                          }}
                        />

                        {/* Subtle Vignette Rim */}
                        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_50px_rgba(0,0,0,0.7)]" />
                      </div>
                    </div>
                  </div>

                  {/* Engraved Brushed Brass Museum Plaque */}
                  <div className="mt-5 w-full p-4 sm:p-5 rounded-xl bg-gradient-to-r from-[#282017] via-[#382d21] to-[#282017] border border-[#d4af37]/70 shadow-[0_12px_30px_rgba(0,0,0,0.7)] text-center relative">
                    {/* Corner Screw Rivets */}
                    <div className="absolute top-2 left-2.5 w-2 h-2 rounded-full bg-[#d4af37]/80 shadow-[0_0_4px_rgba(212,175,55,0.8)]" />
                    <div className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-[#d4af37]/80 shadow-[0_0_4px_rgba(212,175,55,0.8)]" />
                    <div className="absolute bottom-2 left-2.5 w-2 h-2 rounded-full bg-[#d4af37]/80 shadow-[0_0_4px_rgba(212,175,55,0.8)]" />
                    <div className="absolute bottom-2 right-2.5 w-2 h-2 rounded-full bg-[#d4af37]/80 shadow-[0_0_4px_rgba(212,175,55,0.8)]" />

                    <h4 className="font-serif text-xl sm:text-2xl font-bold tracking-[0.25em] uppercase text-[#f5d59a]">
                      Gopal Lahoti
                    </h4>
                    <p className="text-[11px] sm:text-xs font-mono tracking-[0.28em] uppercase text-[#d4af37] mt-1 font-semibold">
                      Founder & Principal Interior Architect
                    </p>
                    <p className="text-[9px] sm:text-[10px] font-mono tracking-[0.22em] uppercase text-white/55 mt-1.5">
                      House of Interiors • Pune · Mumbai · Global
                    </p>
                    <div className="mt-2 pt-2 border-t border-[#d4af37]/20 flex items-center justify-center space-x-2 text-[9px] font-mono tracking-widest text-[#d4af37]/60">
                      <span>HALLMARK: GL-DESIGNS-EST.2009</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column (7 Cols): Architectural Narrative & Philosophy */}
              <div className="lg:col-span-7 flex flex-col justify-center space-y-7">
                <div>
                  <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/35 text-[#f5d59a] text-[10px] sm:text-[11px] font-mono tracking-[0.28em] uppercase mb-4 shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                    <Sparkles size={13} className="text-[#d4af37]" />
                    <span>The Architect's Manifesto</span>
                  </div>
                  <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#fdfbf7] uppercase tracking-wide leading-[1.15]">
                    Sculpting Residential Monuments Into{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f5d59a] via-[#e6bf6a] to-[#d4af37]">
                      Timeless Emotion
                    </span>
                  </h1>
                  <p className="text-neutral-300 font-light leading-relaxed text-sm sm:text-base md:text-[16px] mt-4">
                    Interior architecture is the silent dialogue between soaring spatial volume, uncompromised noble
                    minerals, and divine natural illumination. With over 15 years devoted to the art of bespoke palatial
                    residences, sacred sanctums, and executive salons, Gopal Lahoti approaches every commission as an
                    unrepeatable spatial masterpiece — translating structural rigor into environments of serene prestige,
                    warmth, and generational permanence.
                  </p>
                </div>

                {/* Architectural Creed Quote Box */}
                <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#1c1713] via-[#241d18] to-[#1c1713] border-l-4 border-l-[#d4af37] border-y border-r border-[#d4af37]/25 shadow-[0_15px_35px_rgba(0,0,0,0.5)] relative">
                  <div className="text-3xl text-[#d4af37]/40 font-serif leading-none absolute top-3 left-3 select-none">
                    “
                  </div>
                  <p className="font-serif italic text-sm sm:text-base md:text-lg text-[#f5efe6] leading-relaxed pl-5">
                    An interior should never merely be occupied; it should evoke reverence, stillness, and awe every
                    time you step across its threshold.
                  </p>
                  <p className="text-[10px] sm:text-xs font-mono tracking-[0.25em] uppercase text-[#d4af37] text-right mt-3 font-semibold">
                    — Gopal Lahoti, Principal Architect
                  </p>
                </div>

                {/* Direct Action Consultation Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <a
                    href="https://wa.me/?text=Hello%20Gopal%20Lahoti%20Team%2C%20I%20explored%20Gopal%20Lahoti%20Designs%20and%20would%20like%20to%20discuss%20a%20bespoke%20interior%20architectural%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[240px] px-8 py-4 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f5d59a] to-[#d4af37] text-black font-serif tracking-[0.18em] text-xs sm:text-sm font-bold uppercase text-center shadow-[0_0_30px_rgba(212,175,55,0.45)] hover:shadow-[0_0_45px_rgba(245,213,154,0.75)] hover:scale-[1.02] transition-all cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <span>Schedule Private Consultation</span>
                    <ArrowRight size={16} />
                  </a>

                  <a
                    href="tel:+919822000000"
                    className="px-6 py-4 rounded-full border border-[#d4af37]/50 hover:border-[#f5d59a] text-[#f5efe6] font-serif tracking-wider text-xs sm:text-sm uppercase transition-all bg-white/5 hover:bg-white/10 flex items-center space-x-2 cursor-pointer"
                  >
                    <Phone size={15} className="text-[#d4af37]" />
                    <span>Call Concierge</span>
                  </a>
                </div>
              </div>
            </section>

            {/* SECTION 2: HERITAGE METRICS & MILESTONE STATS */}
            <section className="w-full max-w-7xl mx-auto px-6 sm:px-12 py-12 border-y border-[#d4af37]/20">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
                <div className="p-5 rounded-2xl bg-[#14100e] border border-[#d4af37]/20 text-center">
                  <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#f5d59a] block">
                    15+
                  </span>
                  <span className="text-[11px] sm:text-xs font-mono tracking-[0.2em] text-[#d4af37] uppercase font-semibold block mt-1">
                    Years of Mastery
                  </span>
                  <p className="text-[11px] text-neutral-400 font-light mt-1">
                    Crafting ultra-luxury residential sanctuaries across India and global enclaves.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#14100e] border border-[#d4af37]/20 text-center">
                  <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#f5d59a] block">
                    120+
                  </span>
                  <span className="text-[11px] sm:text-xs font-mono tracking-[0.2em] text-[#d4af37] uppercase font-semibold block mt-1">
                    Palatial Estates
                  </span>
                  <p className="text-[11px] text-neutral-400 font-light mt-1">
                    Executed without compromise for discerning families and visionary leaders.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#14100e] border border-[#d4af37]/20 text-center">
                  <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#f5d59a] block">
                    100%
                  </span>
                  <span className="text-[11px] sm:text-xs font-mono tracking-[0.2em] text-[#d4af37] uppercase font-semibold block mt-1">
                    Turnkey Execution
                  </span>
                  <p className="text-[11px] text-neutral-400 font-light mt-1">
                    Seamless lifecycle delivery from quarry procurement to final white-glove styling.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#14100e] border border-[#d4af37]/20 text-center">
                  <span className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#f5d59a] block">
                    4.9/5
                  </span>
                  <span className="text-[11px] sm:text-xs font-mono tracking-[0.2em] text-[#d4af37] uppercase font-semibold block mt-1">
                    Client Trust
                  </span>
                  <p className="text-[11px] text-neutral-400 font-light mt-1">
                    Generational relationships built on absolute discretion and perfection.
                  </p>
                </div>
              </div>
            </section>

            {/* SECTION 3: FOUR SIGNATURE ARCHITECTURAL DISCIPLINES */}
            <section className="w-full max-w-7xl mx-auto px-6 sm:px-12 py-16 sm:py-24">
              <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
                <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/30 text-[#f5d59a] text-[10px] font-mono tracking-[0.25em] uppercase mb-3">
                  <Layers size={13} className="text-[#d4af37]" />
                  <span>Curated Disciplines</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#fdfbf7] uppercase tracking-wide">
                  Haute Architectural Mastery
                </h2>
                <p className="text-neutral-400 font-light text-sm sm:text-base mt-3">
                  Every spatial dimension is engineered with rigorous precision, bespoke materiality, and timeless beauty.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {/* Discipline 1: Palatial Bespoke Residences */}
                <div className="p-6 sm:p-8 rounded-2xl bg-[#14100e] border border-[#d4af37]/25 hover:border-[#d4af37]/60 transition-all group shadow-[0_15px_35px_rgba(0,0,0,0.6)]">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono tracking-[0.25em] text-[#d4af37] uppercase font-bold">
                      01 / RESIDENTIAL
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#d4af37] group-hover:scale-150 transition-transform" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl uppercase tracking-wider text-[#f5d59a] mb-3">
                    Palatial Bespoke Residences
                  </h3>
                  <p className="text-neutral-300 font-light text-sm leading-relaxed mb-5">
                    Double-height grand living salons, sculptural cantilevered floating staircases, climate-controlled
                    sommelier vaults, and seamless indoor-outdoor sanctuaries tailored for distinguished living.
                  </p>
                  <div className="space-y-2 pt-3 border-t border-[#d4af37]/20">
                    <div className="text-xs text-[#f5efe6] font-mono">
                      <span className="text-[#d4af37] font-semibold">Architectural Systems:</span> Acoustic coffered ceilings, motorized floor-to-ceiling glass fenestrations, concealed air distribution.
                    </div>
                    <div className="text-xs text-[#f5efe6] font-mono">
                      <span className="text-[#d4af37] font-semibold">Specified Materiality:</span> Bookmatched Italian Statuario, French fluted oak, polished champagne brass.
                    </div>
                  </div>
                </div>

                {/* Discipline 2: Sacred Sanctums & Mandir Architecture */}
                <div className="p-6 sm:p-8 rounded-2xl bg-[#14100e] border border-[#d4af37]/25 hover:border-[#d4af37]/60 transition-all group shadow-[0_15px_35px_rgba(0,0,0,0.6)]">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono tracking-[0.25em] text-[#d4af37] uppercase font-bold">
                      02 / SPIRITUAL
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#d4af37] group-hover:scale-150 transition-transform" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl uppercase tracking-wider text-[#f5d59a] mb-3">
                    Sacred Sanctums & Mandirs
                  </h3>
                  <p className="text-neutral-300 font-light text-sm leading-relaxed mb-5">
                    Monolithic Makrana white marble sanctuaries, laser-cut Vedic geometry brass jali screens, and
                    sound-engineered meditative acoustic spaces designed for profound spiritual communion.
                  </p>
                  <div className="space-y-2 pt-3 border-t border-[#d4af37]/20">
                    <div className="text-xs text-[#f5efe6] font-mono">
                      <span className="text-[#d4af37] font-semibold">Architectural Systems:</span> Zero-shadow perimeter warm illumination, floating sanctum plinths, acoustic Vedic resonance.
                    </div>
                    <div className="text-xs text-[#f5efe6] font-mono">
                      <span className="text-[#d4af37] font-semibold">Specified Materiality:</span> Pure Makrana Grade-A White Marble, 24K gold leaf gilding, cast temple bronze, backlit honey onyx.
                    </div>
                  </div>
                </div>

                {/* Discipline 3: Executive Boardrooms & Private Salons */}
                <div className="p-6 sm:p-8 rounded-2xl bg-[#14100e] border border-[#d4af37]/25 hover:border-[#d4af37]/60 transition-all group shadow-[0_15px_35px_rgba(0,0,0,0.6)]">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono tracking-[0.25em] text-[#d4af37] uppercase font-bold">
                      03 / CORPORATE
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#d4af37] group-hover:scale-150 transition-transform" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl uppercase tracking-wider text-[#f5d59a] mb-3">
                    Executive Boardrooms & Salons
                  </h3>
                  <p className="text-neutral-300 font-light text-sm leading-relaxed mb-5">
                    High-stakes corporate boardrooms, VIP hospitality lounges, and private executive libraries engineered
                    for visionary founders, captains of industry, and confidential strategic dialogues.
                  </p>
                  <div className="space-y-2 pt-3 border-t border-[#d4af37]/20">
                    <div className="text-xs text-[#f5efe6] font-mono">
                      <span className="text-[#d4af37] font-semibold">Architectural Systems:</span> Sound-isolated double-skin acoustic partitions, concealed 4K projection automation.
                    </div>
                    <div className="text-xs text-[#f5efe6] font-mono">
                      <span className="text-[#d4af37] font-semibold">Specified Materiality:</span> Smoked eucalyptus veneer, nero marquina conference slabs, Belgian acoustic velvet.
                    </div>
                  </div>
                </div>

                {/* Discipline 4: Turnkey Materiality & Global Procurement */}
                <div className="p-6 sm:p-8 rounded-2xl bg-[#14100e] border border-[#d4af37]/25 hover:border-[#d4af37]/60 transition-all group shadow-[0_15px_35px_rgba(0,0,0,0.6)]">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono tracking-[0.25em] text-[#d4af37] uppercase font-bold">
                      04 / PROCUREMENT
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#d4af37] group-hover:scale-150 transition-transform" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl uppercase tracking-wider text-[#f5d59a] mb-3">
                    Turnkey Materiality & Sourcing
                  </h3>
                  <p className="text-neutral-300 font-light text-sm leading-relaxed mb-5">
                    Direct quarry block procurement in Carrara, Verona, and Antwerp, proprietary master millwork
                    facilities, and white-glove site installation executed with zero tolerance and absolute precision.
                  </p>
                  <div className="space-y-2 pt-3 border-t border-[#d4af37]/20">
                    <div className="text-xs text-[#f5efe6] font-mono">
                      <span className="text-[#d4af37] font-semibold">Architectural Systems:</span> In-house CNC stone carving, custom bronze casting, Lutron/KNX smart automation.
                    </div>
                    <div className="text-xs text-[#f5efe6] font-mono">
                      <span className="text-[#d4af37] font-semibold">Specified Materiality:</span> Hand-selected Antolini exotic quartzites, titanium architectural hardware, bespoke silk-wool carpets.
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* SECTION 4: THE 3-PHASE BESPOKE COMMISSION JOURNEY */}
            <section className="w-full max-w-7xl mx-auto px-6 sm:px-12 py-16 sm:py-20 bg-[#120f0d]/60 rounded-3xl border border-[#d4af37]/20 my-6">
              <div className="text-center max-w-2xl mx-auto mb-14">
                <span className="text-xs font-mono tracking-[0.25em] text-[#d4af37] uppercase font-bold block mb-2">
                  The Commission Journey
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#fdfbf7] uppercase tracking-wide">
                  From Vision to Monumental Reality
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Step 1 */}
                <div className="p-6 rounded-2xl bg-[#181411] border border-[#d4af37]/20 relative">
                  <div className="w-10 h-10 rounded-full bg-[#d4af37]/20 border border-[#d4af37] text-[#f5d59a] font-serif text-lg font-bold flex items-center justify-center mb-4">
                    1
                  </div>
                  <h4 className="font-serif text-xl uppercase tracking-wider text-[#f5d59a] mb-2 font-semibold">
                    Spatial Dialogue
                  </h4>
                  <p className="text-neutral-400 font-light text-xs sm:text-sm leading-relaxed">
                    Immersion into family rituals, lifestyle orientation, and architectural volume studies. We map
                    spatial zones, natural light axes, and structural proportions before sketching the first line.
                  </p>
                </div>

                {/* Step 2 */}
                <div className="p-6 rounded-2xl bg-[#181411] border border-[#d4af37]/20 relative">
                  <div className="w-10 h-10 rounded-full bg-[#d4af37]/20 border border-[#d4af37] text-[#f5d59a] font-serif text-lg font-bold flex items-center justify-center mb-4">
                    2
                  </div>
                  <h4 className="font-serif text-xl uppercase tracking-wider text-[#f5d59a] mb-2 font-semibold">
                    Mineral Curation
                  </h4>
                  <p className="text-neutral-400 font-light text-xs sm:text-sm leading-relaxed">
                    Direct hand-selection of marble slabs at Italian and Indian quarries. 1:1 joinery mockups, custom
                    hardware casting prototypes, and complete photorealistic 3D spatial simulations.
                  </p>
                </div>

                {/* Step 3 */}
                <div className="p-6 rounded-2xl bg-[#181411] border border-[#d4af37]/20 relative">
                  <div className="w-10 h-10 rounded-full bg-[#d4af37]/20 border border-[#d4af37] text-[#f5d59a] font-serif text-lg font-bold flex items-center justify-center mb-4">
                    3
                  </div>
                  <h4 className="font-serif text-xl uppercase tracking-wider text-[#f5d59a] mb-2 font-semibold">
                    White-Glove Handover
                  </h4>
                  <p className="text-neutral-400 font-light text-xs sm:text-sm leading-relaxed">
                    Flawless turnkey execution by our master craftsmen. White-glove installation, curated artwork styling,
                    circadian lighting calibration, and the formal ceremonial handover.
                  </p>
                </div>
              </div>
            </section>

            {/* SECTION 5: VIP CONCIERGE & RETURN BAR */}
            <section className="w-full max-w-4xl mx-auto px-6 sm:px-12 py-16 sm:py-24 text-center">
              <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/35 text-[#f5d59a] text-[10px] font-mono tracking-[0.25em] uppercase mb-4">
                <Sparkles size={12} className="text-[#d4af37]" />
                <span>Bespoke Spatial Inquiries</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#fdfbf7] uppercase tracking-wide">
                Initiate Your Spatial Journey
              </h2>
              <p className="text-neutral-300 font-light text-sm sm:text-base max-w-2xl mx-auto mt-4 leading-relaxed">
                Every bespoke commission begins with a private, confidential dialogue with Gopal Lahoti and our principal
                architectural studio.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="https://wa.me/?text=Hello%20Gopal%20Lahoti%20Team%2C%20I%20explored%20Gopal%20Lahoti%20Designs%20and%20would%20like%20to%20discuss%20a%20bespoke%20interior%20architectural%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f5d59a] to-[#d4af37] text-black font-serif tracking-wider text-xs sm:text-sm font-bold uppercase shadow-[0_0_35px_rgba(212,175,55,0.45)] hover:shadow-[0_0_50px_rgba(245,213,154,0.75)] hover:scale-[1.03] transition-all cursor-pointer flex items-center space-x-2"
                >
                  <MessageSquare size={16} />
                  <span>Start WhatsApp VIP Consultation</span>
                </a>

                <button
                  onClick={() => triggerCloseFounderRef.current()}
                  className="px-8 py-4 rounded-full border border-[#d4af37]/60 hover:border-[#f5d59a] text-[#f5efe6] font-serif tracking-wider text-xs sm:text-sm uppercase transition-all bg-white/5 hover:bg-white/10 flex items-center space-x-2 cursor-pointer shadow-[0_0_20px_rgba(0,0,0,0.5)]"
                >
                  <ChevronLeft size={16} />
                  <span>Return to Home</span>
                </button>
              </div>

              <div className="mt-14 pt-8 border-t border-[#d4af37]/20 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono tracking-widest text-[#d4af37]/70 uppercase">
                <span>© {new Date().getFullYear()} Gopal Lahoti • House of Interiors</span>
                <span className="mt-2 sm:mt-0">Pune · Mumbai · International Commissions</span>
              </div>
            </section>
          </main>
        </div>
      )}

      {/* 9. LUXURY PRELOADER SCREEN WITH ANIMATED LOGO ASSEMBLY */}
      {isLoading && (
        <div
          className={`fixed inset-0 z-50 bg-[#ebe2d6] flex flex-col items-center justify-center text-center p-8 transition-opacity duration-700 ${
            preloaderFading ? "opacity-0 pointer-events-none" : "opacity-100 pointer-events-auto"
          }`}
        >
          <div className="flex flex-col items-center max-w-sm w-full">
            {/* Animated 4-Quadrant Logo Assembly */}
            <div ref={logoWrapperRef} className="relative w-[82px] h-[119px] mb-6 md:mb-7 select-none">
              {/* Converging Snap Golden Burst */}
              <div
                ref={glowFlashRef}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full pointer-events-none opacity-0 z-0"
                style={{
                  background:
                    "radial-gradient(circle, rgba(229,195,140,0.85) 0%, rgba(184,151,90,0.4) 40%, rgba(235,226,214,0) 70%)",
                }}
              />
              {/* 4 Quadrants of the 'g' Monogram Mark */}
              <div ref={pieceTLRef} className="absolute top-0 left-0 w-1/2 h-1/2 z-10 origin-bottom-right">
                <img
                  src="/assets/mark_gold_tl.png"
                  alt=""
                  className="w-full h-full object-contain pointer-events-none"
                />
              </div>
              <div ref={pieceTRRef} className="absolute top-0 left-1/2 w-1/2 h-1/2 z-10 origin-bottom-left">
                <img
                  src="/assets/mark_gold_tr.png"
                  alt=""
                  className="w-full h-full object-contain pointer-events-none"
                />
              </div>
              <div ref={pieceBLRef} className="absolute top-1/2 left-0 w-1/2 h-1/2 z-10 origin-top-right">
                <img
                  src="/assets/mark_gold_bl.png"
                  alt=""
                  className="w-full h-full object-contain pointer-events-none"
                />
              </div>
              <div ref={pieceBRRef} className="absolute top-1/2 left-1/2 w-1/2 h-1/2 z-10 origin-top-left">
                <img
                  src="/assets/mark_gold_br.png"
                  alt=""
                  className="w-full h-full object-contain pointer-events-none"
                />
              </div>
            </div>

            {/* Wordmark & Tagline */}
            <div ref={textBlockRef} className="flex flex-col items-center w-full opacity-0 translate-y-3">
              <span className="font-serif text-3xl tracking-[0.3em] uppercase text-[#1e1915] mb-2 font-medium">
                Gopal Lahoti
              </span>
              <span className="text-[10px] uppercase font-mono tracking-[0.4em] text-[#b8975a] mb-10 md:mb-12 font-semibold">
                House of Interiors
              </span>
            </div>

            {/* Progress Track & Status */}
            <div ref={progressBlockRef} className="w-full opacity-0 translate-y-2">
              <div className="w-full h-[2px] bg-[#d9cbba] mb-4 overflow-hidden rounded-full">
                <div
                  className="h-full bg-gradient-to-r from-[#b8975a] to-[#e5c38c] transition-all duration-300 ease-out"
                  style={{ width: `${loadProgress}%` }}
                />
              </div>

              <div className="flex items-center justify-between w-full text-[10px] font-mono tracking-[0.3em] text-[#4d4033] font-medium">
                <span>ILLUMINATING ARCHITECTURE</span>
                <span>{loadProgress}%</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
