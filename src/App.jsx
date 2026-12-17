import React, { useEffect, useMemo, useState } from "react";
import {
  Menu, X, Sparkles, ArrowUpRight, Heart, Download, Trash2,
  Play, Image as ImageIcon, Star, Users, Trophy, LockKeyhole, LoaderCircle, CheckCircle2, Send
} from "lucide-react";

// Links and fixed content shown across the site's pages.
const TIKTOK_URL = "https://www.tiktok.com/@miumiu__cat";
const PAYMENT_URL = "";
const getTikTokVideoId = url => url.match(/\/video\/(\d+)(?:[/?]|$)/)?.[1] || "";
const donationPresets = [10, 25, 50, 100];
const characterCards = [
  { slug: "krul-tepes", name: "Krul Tepes", source: "Owari no Seraph", anime: "Owari no Seraph", role: "Rainha dos vampiros", accent: "pink", image: "/images/krul-tepes.webp", galleryId: 1 },
  { slug: "reze", name: "Reze", source: "Chainsaw Man", anime: "Chainsaw Man", role: "Cosplay natalino", accent: "teal", image: "/images/reze-natalina-01.jpg", galleryId: 2 }
];
const videoCards = [
  {
    title: "Cosplay 01",
    label: "VÍDEO 01",
    duration: "00:15",
    thumbnail: "/images/reze-natalina-02.jpg",
    url: "https://www.tiktok.com/@miumiu__cat/video/7712642826835594516?is_from_webapp=1&sender_device=pc"
  },
  {
    title: "Cosplay 02",
    label: "VÍDEO 02",
    duration: "00:22",
    thumbnail: "/images/krul-tepes.webp",
    url: "https://www.tiktok.com/@miumiu__cat/video/7711195479815638293?is_from_webapp=1&sender_device=pc"
  },
  {
    title: "Cosplay 03",
    label: "VÍDEO 03",
    duration: "00:18",
    thumbnail: "/images/reze-natalina-01.jpg",
    url: "https://www.tiktok.com/@miumiu__cat/video/7718201377167576340?is_from_webapp=1&sender_device=pc"
  },
  {
    title: "Cosplay 04",
    label: "VÍDEO 04",
    duration: "00:15",
    thumbnail: "/images/hero.jpg",
    url: "https://www.tiktok.com/@miumiu__cat/video/7718201823252827444?is_from_webapp=1&sender_device=pc"
  },
  {
    title: "Cosplay 05",
    label: "VÍDEO 05",
    duration: "00:15",
    thumbnail: "/images/krul-tepes.webp",
    url: "https://www.tiktok.com/@miumiu__cat/video/7717463235368144149?is_from_webapp=1&sender_device=pc"
  },
  {
    title: "Cosplay 06",
    label: "VÍDEO 06",
    duration: "00:15",
    thumbnail: "/images/reze-natalina-02.jpg",
    url: "https://www.tiktok.com/@miumiu__cat/video/7704897125229858068?is_from_webapp=1&sender_device=pc"
  }
];

const gallery = [
  { id: 1, title: "Krul Tepes", category: "Cosplays", image: "/images/krul-tepes.webp", note: "Caracterização inspirada em Krul Tepes, de Owari no Seraph.", credit: "Imagem enviada para a galeria." },
  { id: 2, title: "Reze Natalina", category: "Cosplays", image: "/images/reze-natalina-01.jpg", note: "Versão natalina da personagem Reze.", credit: "Imagem enviada para a galeria." },
  { id: 3, title: "Reze Natalina", category: "Cosplays", image: "/images/reze-natalina-02.jpg", note: "Detalhes do cosplay natalino de Reze.", credit: "Imagem enviada para a galeria." },
  { id: 4, title: "Foto de perfil", category: "Momentos", image: "/images/hero.jpg", note: "Retrato usado na apresentação do MEOW.UNIVERSE.", credit: "Imagem de perfil enviada para o site." },
  { id: 5, title: "Meow Gótica", category: "Cosplays", image: "/images/meow-gotica.png", note: "Registro da Meow caracterizada com estética gótica.", credit: "Imagem enviada para a galeria." }
];

const filters = ["Todos", "Cosplays", "Momentos"];
const characterFilters = ["Todos", ...new Set(characterCards.map(character => character.anime))];
const journalPosts = [
  { date: "15 DEZ 2026", type: "COSPLAY", title: "Um novo personagem entra no universo", text: "Um espaço para acompanhar referências, preparação e detalhes de novas caracterizações.", detail: "O arquivo de personagens reúne os cosplays publicados e as referências confirmadas. Quando houver novas informações e imagens autorizadas, elas serão adicionadas aqui.", cover: "cover-pink" },
  { date: "08 DEZ 2026", type: "BASTIDORES", title: "Da ideia ao figurino", text: "Uma visão geral das etapas de preparação de um cosplay.", detail: "Pesquisa visual, escolha de materiais, ajustes, maquiagem e fotografia fazem parte do processo de trazer uma caracterização à vida.", cover: "cover-purple" },
  { date: "01 DEZ 2026", type: "COMUNIDADE", title: "A comunidade ganha seu próprio espaço", text: "Mensagens, fan arts moderadas e participação dos visitantes.", detail: "A comunidade permite trocar mensagens e enviar fan arts. Todo desenho enviado fica privado até ser revisado e aprovado pela administração.", cover: "cover-teal" }
];
const pollOptions = ["Cosplay 01", "Cosplay 02", "Cosplay 03"];
const journalCategories = ["Todas", "COSPLAY", "BASTIDORES", "COMUNIDADE"];
const quizQuestion = {
  prompt: "Qual elemento é essencial para uma fan art aparecer no mural?",
  options: ["Receber aprovação da Meow", "Ter muitos votos", "Ser publicada no TikTok"],
  answer: "Receber aprovação da Meow"
};
const wallpaperColors = [
  { name: "Nebula Rosa", colors: ["#140b24", "#f052d9", "#8b35ff"] },
  { name: "Portal Ciano", colors: ["#07131d", "#39d5ff", "#8b35ff"] },
  { name: "Galáxia Violeta", colors: ["#100817", "#8b35ff", "#f052d9"] }
];
// Generates a downloadable wallpaper as an SVG data URL without a server request.
const makeWallpaper = colors => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><defs><radialGradient id="g"><stop stop-color="${colors[1]}" stop-opacity=".85"/><stop offset="1" stop-color="${colors[0]}"/></radialGradient><linearGradient id="l"><stop stop-color="${colors[1]}" stop-opacity=".2"/><stop offset="1" stop-color="${colors[2]}" stop-opacity=".65"/></linearGradient></defs><rect width="1200" height="800" fill="${colors[0]}"/><circle cx="600" cy="400" r="430" fill="url(#g)"/><circle cx="600" cy="400" r="315" fill="none" stroke="url(#l)" stroke-width="2"/><circle cx="600" cy="400" r="235" fill="none" stroke="${colors[2]}" stroke-opacity=".45" stroke-dasharray="3 14"/><path d="M600 265l34 100 101 35-101 34-34 101-34-101-101-34 101-35z" fill="${colors[1]}" fill-opacity=".72"/><text x="600" y="690" fill="#fff" fill-opacity=".72" font-family="sans-serif" font-size="26" text-anchor="middle" letter-spacing="10">MEOW UNIVERSE</text></svg>`)}`;
// Uses success/error wording to apply the matching accessible feedback style.
const getFeedbackClass = message => {
  if (!message) return "submit-feedback";
  return /enviad|registrad|excluíd|aprovad|publicad|correto/i.test(message)
    ? "submit-feedback feedback-success"
    : "submit-feedback feedback-error";
};

// Reusable status message for forms and actions.
function Feedback({ message }) {
  return (
    <p key={message || "empty"} className={getFeedbackClass(message)} role="status">
      {message && <>
        {/enviad|registrad|excluíd|aprovad|publicad|correto/i.test(message) && <CheckCircle2 size={15} />}
        {message}
      </>}
    </p>
  );
}
// Converts unsuccessful API responses into errors that forms can display.
const api = async (path, options = {}) => {
  const response = await fetch(path, options);
  if (!response.ok) {
    const body = await response.json().catch(() => ({ error: "Erro inesperado." }));
    throw new Error(body.error || "Erro inesperado.");
  }
  return response.status === 204 ? null : response.json();
};

// Gallery card with a fallback when an image asset is not available.
function PhotoCard({ item, onOpen }) {
  const [failed, setFailed] = useState(false);
  return (
    <button className="photo-card" onClick={() => onOpen(item)} aria-label={`Abrir ${item.title}`}>
      {!failed ? (
        <img src={item.image} alt={item.title} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      ) : (
        <div className="photo-placeholder">
          <ImageIcon size={27} />
          <span>Imagem pendente</span>
          <small>{item.image}</small>
        </div>
      )}
      <span className="photo-overlay"><span>{item.title}</span><ArrowUpRight size={18} /></span>
    </button>
  );
}

// Fetch pending moderation images with the admin token instead of exposing them publicly.
function AdminFanartImage({ fanart, token }) {
  const [imageUrl, setImageUrl] = useState("");
  const [imageError, setImageError] = useState("");

  useEffect(() => {
    let active = true;
    let objectUrl;
    const loadImage = async () => {
      try {
        const response = await fetch(`/api/admin/fanarts/${fanart.id}/image`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!response.ok) throw new Error("Não foi possível carregar esta imagem.");
        objectUrl = URL.createObjectURL(await response.blob());
        if (active) setImageUrl(objectUrl);
        else URL.revokeObjectURL(objectUrl);
      } catch (error) {
        if (active) setImageError(error.message);
      }
    };

    loadImage();
    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [fanart.id, token]);

  if (imageError) return <div className="moderation-image-error" role="status">{imageError}</div>;
  if (!imageUrl) return <div className="moderation-image-loading" role="status">Carregando imagem...</div>;
  return <img src={imageUrl} alt={`Fan art enviada por ${fanart.author}`} />;
}

export default function App() {
  // Shared UI, navigation, and gallery state.
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("Todos");
  const [selected, setSelected] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [characterFilter, setCharacterFilter] = useState("Todos");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [donationAmount, setDonationAmount] = useState("");
  const [donationMessage, setDonationMessage] = useState("");
  const pageParams = new URLSearchParams(window.location.search);
  const currentView = pageParams.get("view") || "inicio";
  const selectedCharacter = characterCards.find(character => character.slug === pageParams.get("personagem"));
  const [loading, setLoading] = useState(true);
  const [communityName, setCommunityName] = useState("");
  const [communityMessage, setCommunityMessage] = useState("");
  const [communityStatus, setCommunityStatus] = useState("");
  const [sendingMessage, setSendingMessage] = useState(false);
  const [communityWebsite, setCommunityWebsite] = useState("");
  const [messages, setMessages] = useState([]);
  // Visitor submissions and moderation data returned by the API.
  const [fanarts, setFanarts] = useState([]);
  const [fanartName, setFanartName] = useState("");
  const [fanartCaption, setFanartCaption] = useState("");
  const [fanartFile, setFanartFile] = useState(null);
  const [fanartStatus, setFanartStatus] = useState("");
  const [sendingFanart, setSendingFanart] = useState(false);
  const [adminUsername, setAdminUsername] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [adminToken, setAdminToken] = useState(() => localStorage.getItem("meow-admin-token") || "");
  const [adminFanarts, setAdminFanarts] = useState([]);
  const [adminMessages, setAdminMessages] = useState([]);
  const [adminContacts, setAdminContacts] = useState([]);
  const [adminStatus, setAdminStatus] = useState("");
  // Poll state is persisted locally where needed to prevent repeat votes.
  const [pollVotes, setPollVotes] = useState({ "Cosplay 01": 0, "Cosplay 02": 0, "Cosplay 03": 0 });
  const [selectedPoll, setSelectedPoll] = useState("");
  const [pollStatus, setPollStatus] = useState("");
  const [sendingVote, setSendingVote] = useState(false);
  const [hasVoted, setHasVoted] = useState(() => localStorage.getItem("meow-poll-voted") === "true");
  const [voterId] = useState(() => {
    const savedId = localStorage.getItem("meow-poll-voter");
    if (savedId) return savedId;
    const id = crypto.randomUUID();
    localStorage.setItem("meow-poll-voter", id);
    return id;
  });
  const [communityStats, setCommunityStats] = useState({ participants: 0, messages: 0, fanarts: 0, ranking: [] });
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactWebsite, setContactWebsite] = useState("");
  const [contactStatus, setContactStatus] = useState("");
  const [sendingContact, setSendingContact] = useState(false);
  const [journalCategory, setJournalCategory] = useState("Todas");
  const [selectedPost, setSelectedPost] = useState(null);
  const [favoriteIds, setFavoriteIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("meow-gallery-favorites") || "[]");
    } catch {
      return [];
    }
  });
  const [favoriteVideos, setFavoriteVideos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("meow-video-favorites") || "[]");
    } catch {
      return [];
    }
  });
  const [quizChoice, setQuizChoice] = useState("");
  const [quizResult, setQuizResult] = useState("");

  // Derive filtered content so the same selection drives the gallery and lightbox.
  const visibleGallery = useMemo(
    () => filter === "Todos" ? gallery : gallery.filter(item => item.category === filter),
    [filter]
  );

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    // Hide the initial splash screen after its short entrance animation.
    const timer = window.setTimeout(() => setLoading(false), 750);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (currentView !== "galeria") return;
    const imageId = Number(pageParams.get("foto"));
    if (imageId) setSelected(gallery.find(item => item.id === imageId) || null);
  }, [currentView]);

  useEffect(() => {
    // Load public community data together, then refresh it periodically for visitors.
    let active = true;
    const loadCommunity = async () => {
      try {
        const [nextMessages, nextFanarts, nextStats, nextVotes] = await Promise.all([
          api("/api/messages"),
          api("/api/fanarts"),
          api("/api/community/stats"),
          api("/api/poll")
        ]);
        if (active) {
          setMessages(nextMessages);
          setFanarts(nextFanarts);
          setCommunityStats(nextStats);
          setPollVotes(nextVotes);
        }
      } catch (error) {
        if (active) setCommunityStatus(error.message);
      }
    };

    loadCommunity();
    const interval = window.setInterval(loadCommunity, 5000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    // Fetch moderation queues only after an admin is signed in on the admin page.
    if (!adminToken || currentView !== "admin") return;
    const headers = { Authorization: `Bearer ${adminToken}` };
    Promise.all([
      api("/api/admin/fanarts", { headers }),
      api("/api/admin/messages", { headers }),
      api("/api/admin/contacts", { headers })
    ]).then(([nextFanarts, nextMessages, nextContacts]) => {
      setAdminFanarts(nextFanarts);
      setAdminMessages(nextMessages);
      setAdminContacts(nextContacts);
    }).catch(error => {
      setAdminStatus(error.message);
      setAdminToken("");
      localStorage.removeItem("meow-admin-token");
    });
  }, [adminToken, currentView]);

  useEffect(() => {
    // Reveal animated sections as they enter the viewport.
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [currentView, filter]);

  useEffect(() => {
    // Support Escape and arrow-key navigation in media and article dialogs.
    if (!selected && !selectedPost && !selectedVideo) return undefined;
    const handleKeyDown = event => {
      if (event.key === "Escape") {
        setSelected(null);
        setSelectedPost(null);
        setSelectedVideo(null);
      }
      if (!selected) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const index = visibleGallery.findIndex(item => item.id === selected.id);
      const nextIndex = (index + direction + visibleGallery.length) % visibleGallery.length;
      setSelected(visibleGallery[nextIndex]);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selected, selectedPost, selectedVideo, visibleGallery]);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 500);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const pageTitles = {
      inicio: "Início",
      galeria: "Galeria",
      personagens: selectedCharacter?.name || "Personagens",
      videos: "Vídeos",
      bastidores: "Bastidores",
      journal: "Novidades",
      comunidade: "Chat Fan",
      contato: "Contato",
      doar: "Apoiar cosplay",
      sobre: "Sobre",
      creditos: "Créditos",
      admin: "Administração"
    };
    const title = pageTitles[currentView] || pageTitles.inicio;
    document.title = `${title} | MEOW.UNIVERSE`;
    const descriptionContent = `Explore ${title.toLocaleLowerCase()} de cosplay, personagens e comunidade no MEOW.UNIVERSE.`;
    const description = document.querySelector('meta[name="description"]');
    const socialTitle = document.querySelector('meta[property="og:title"]');
    const socialDescription = document.querySelector('meta[property="og:description"]');
    if (description) description.content = descriptionContent;
    if (socialTitle) socialTitle.content = document.title;
    if (socialDescription) socialDescription.content = descriptionContent;
  }, [currentView, selectedCharacter]);

  // Validate a free-form donation amount before redirecting to the payment provider.
  const handleDonation = event => {
    event.preventDefault();
    const amount = Number(donationAmount.replace(",", "."));

    if (!Number.isFinite(amount) || amount <= 0) {
      setDonationMessage("Digite um valor válido maior que zero.");
      return;
    }

    if (!PAYMENT_URL) {
      setDonationMessage(`Sua doação de ${formatCurrency(amount)} está pronta. Configure o link de pagamento para finalizar o envio.`);
      return;
    }

    const separator = PAYMENT_URL.includes("?") ? "&" : "?";
    window.location.href = `${PAYMENT_URL}${separator}amount=${amount.toFixed(2)}`;
  };

  const formatCurrency = value => new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(value);

  // Submit a visitor message and update the visible list without waiting for polling.
  const submitCommunityMessage = async event => {
    event.preventDefault();
    setCommunityStatus("");
    setSendingMessage(true);
    try {
      const message = await api("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ author: communityName, text: communityMessage, website: communityWebsite })
      });
      setMessages(previous => [message, ...previous].slice(0, 50));
      setCommunityMessage("");
      setCommunityWebsite("");
    } catch (error) {
      setCommunityStatus(error.message);
    } finally {
      setSendingMessage(false);
    }
  };

  // Upload fan art for admin review; it is not shown publicly until approved.
  const submitFanart = async event => {
    event.preventDefault();
    setFanartStatus("");
    const form = event.currentTarget;
    if (!fanartFile) {
      setFanartStatus("Selecione uma imagem.");
      return;
    }

    const formData = new FormData();
    formData.append("author", fanartName);
    formData.append("caption", fanartCaption);
    formData.append("image", fanartFile);

    setSendingFanart(true);
    try {
      await api("/api/fanarts", { method: "POST", body: formData });
      setFanartStatus("Fan art enviada! Ela aparecerá após sua aprovação.");
      setFanartCaption("");
      setFanartFile(null);
      form.reset();
    } catch (error) {
      setFanartStatus(error.message);
    } finally {
      setSendingFanart(false);
    }
  };

  // Authenticate the administrator and retain the short-lived token for API requests.
  const loginAdmin = async event => {
    event.preventDefault();
    setAdminStatus("");
    try {
      const result = await api("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: adminUsername, password: adminPassword })
      });
      setAdminToken(result.token);
      localStorage.setItem("meow-admin-token", result.token);
      setAdminPassword("");
    } catch (error) {
      setAdminStatus(error.message);
    }
  };

  // Update a fan art's review status, then refresh the public gallery.
  const moderateFanart = async (id, status) => {
    try {
      await api(`/api/admin/fanarts/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`
        },
        body: JSON.stringify({ status })
      });
      setAdminFanarts(previous => status === "approved"
        ? previous.map(item => item.id === id ? { ...item, status } : item)
        : previous.filter(item => item.id !== id));
      setFanarts(await api("/api/fanarts"));
    } catch (error) {
      setAdminStatus(error.message);
    }
  };

  // Destructive moderation actions require confirmation before calling the API.
  const deleteFanart = async fanart => {
    if (!window.confirm(`Excluir permanentemente a fan art enviada por ${fanart.author}?`)) return;
    try {
      await api(`/api/admin/fanarts/${fanart.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      setAdminFanarts(previous => previous.filter(item => item.id !== fanart.id));
      setFanarts(await api("/api/fanarts"));
      setAdminStatus("Fan art excluída.");
    } catch (error) {
      setAdminStatus(error.message);
    }
  };

  const deleteCommunityMessage = async message => {
    if (!window.confirm(`Excluir a mensagem de ${message.author}?`)) return;
    try {
      await api(`/api/admin/messages/${message.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      setAdminMessages(previous => previous.filter(item => item.id !== message.id));
      setMessages(previous => previous.filter(item => item.id !== message.id));
      setAdminStatus("Comentário excluído.");
    } catch (error) {
      setAdminStatus(error.message);
    }
  };

  const submitContact = async event => {
    event.preventDefault();
    setContactStatus("");
    setSendingContact(true);
    try {
      await api("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          message: contactMessage,
          website: contactWebsite
        })
      });
      setContactStatus("Mensagem enviada! A administração poderá responder pelo e-mail informado.");
      setContactName("");
      setContactEmail("");
      setContactMessage("");
      setContactWebsite("");
    } catch (error) {
      setContactStatus(error.message);
    } finally {
      setSendingContact(false);
    }
  };

  const deleteContact = async contact => {
    if (!window.confirm(`Excluir a mensagem enviada por ${contact.name}?`)) return;
    try {
      await api(`/api/admin/contacts/${contact.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      setAdminContacts(previous => previous.filter(item => item.id !== contact.id));
      setAdminStatus("Mensagem de contato excluída.");
    } catch (error) {
      setAdminStatus(error.message);
    }
  };

  const submitVote = async event => {
    event.preventDefault();
    if (!selectedPoll || hasVoted) return;
    setPollStatus("");
    setSendingVote(true);
    try {
      await api("/api/poll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ choice: selectedPoll, voterId })
      });
      setPollStatus("Voto registrado!");
      setHasVoted(true);
      localStorage.setItem("meow-poll-voted", "true");
      setPollVotes(await api("/api/poll"));
    } catch (error) {
      setPollStatus(error.message);
      if (error.message.includes("já participou")) {
        setHasVoted(true);
        localStorage.setItem("meow-poll-voted", "true");
      }
    } finally {
      setSendingVote(false);
    }
  };

  // Keep gallery favorites on this browser, independent from server accounts.
  const toggleFavorite = id => {
    setFavoriteIds(previous => {
      const next = previous.includes(id) ? previous.filter(favoriteId => favoriteId !== id) : [...previous, id];
      localStorage.setItem("meow-gallery-favorites", JSON.stringify(next));
      return next;
    });
  };

  const toggleVideoFavorite = title => {
    setFavoriteVideos(previous => {
      const next = previous.includes(title) ? previous.filter(item => item !== title) : [...previous, title];
      localStorage.setItem("meow-video-favorites", JSON.stringify(next));
      return next;
    });
  };

  const submitQuiz = event => {
    event.preventDefault();
    setQuizResult(quizChoice === quizQuestion.answer ? "Correto! Fan arts aparecem somente depois da aprovação." : "Ainda não. Tente novamente!");
  };

  const visibleJournalPosts = journalCategory === "Todas"
    ? journalPosts
    : journalPosts.filter(post => post.type === journalCategory);
  const pendingAdminFanarts = adminFanarts.filter(item => item.status === "pending").length;
  const selectedVideoId = selectedVideo ? getTikTokVideoId(selectedVideo.url) : "";

  const selectedIndex = selected ? visibleGallery.findIndex(item => item.id === selected.id) : -1;
  const moveLightbox = direction => {
    if (!visibleGallery.length) return;
    const nextIndex = (selectedIndex + direction + visibleGallery.length) % visibleGallery.length;
    setSelected(visibleGallery[nextIndex]);
  };

  // Shared layout surrounds one query-string-selected page at a time.
  return (
    <>
      {loading && (
        <div className="loading-screen" role="status" aria-label="Carregando MEOW.UNIVERSE">
          <span className="loading-mark">✦</span>
          <strong>MEOW.UNIVERSE</strong>
          <span className="loading-line"><i /></span>
        </div>
      )}
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="particles" aria-hidden="true">
        {Array.from({ length: 16 }, (_, index) => <i key={index} style={{ "--i": index }} />)}
      </div>
      {/* Navigation and background effects are shared by every page. */}
      <header className="site-header">
        <a className="brand" href="?view=inicio" onClick={closeMenu}>
          <span className="brand-mark">✦</span>
          <span>MEOW<span className="brand-accent">.UNIVERSE</span></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {[["Home", "inicio"], ["Galeria", "galeria"], ["Personagens", "personagens"], ["Bastidores", "bastidores"], ["Vídeos", "videos"], ["Journal", "journal"], ["Chat Fan", "comunidade"], ["Contato", "contato"], ["Doar", "doar"], ["Sobre", "sobre"], ["Créditos", "creditos"], ["Admin", "admin"]].map(([label, view]) => (
            <a key={view} href={`?view=${view}`} onClick={closeMenu} aria-current={currentView === view ? "page" : undefined}>{label}</a>
          ))}
          <a className="nav-cta" href={TIKTOK_URL} target="_blank" rel="noreferrer" onClick={closeMenu}>
            TikTok <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      {/* Each view is a separate page selected by the ?view= query parameter. */}
      <main key={currentView} className="page-transition">
        {/* Home: hero, community overview, featured characters, and recent posts. */}
        {currentView === "inicio" && <section className="hero section-shell" id="inicio">
          <div className="hero-copy reveal">
            <div className="eyebrow"><span className="status-dot" /> UM FAN SITE FEITO COM CARINHO</div>
            <p className="hero-kicker">WELCOME TO THE</p>
            <h1 aria-label="MEOWVERSE">
              {"MEOW".split("").map((letter, index) => <span className="title-letter" key={`m-${index}`} style={{ "--letter": index }}>{letter}</span>)}
              {"VERSE".split("").map((letter, index) => <span className="title-letter title-accent" key={`v-${index}`} style={{ "--letter": index + 4 }}>{letter}</span>)}
              <i>✦</i>
            </h1>
            <p className="hero-description">
              Um cantinho da internet dedicado ao universo de cosplays,
              personagens e momentos compartilhados por <strong>Meow</strong>.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="?view=galeria">Explorar universo <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="?view=sobre"><Star size={16} /> Conhecer a história</a>
            </div>
            <div className="hero-meta"><span><Sparkles size={15} /> COSPLAY</span><span>✦</span><span>ANIME CULTURE</span><span>✦</span><span>FAN PROJECT</span></div>
          </div>

          <div className="hero-art reveal">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="hero-frame">
              <div className="hero-image-window">
                <img className="hero-profile-image" src="/images/hero.jpg" alt="Foto principal da conta" />
              </div>
              <div className="frame-label"><span>PROFILE / 001</span><span>MEOW <b>✦</b></span></div>
            </div>
            <div className="floating-tag tag-top">✧ DIGITAL FAN SPACE</div>
            <div className="floating-tag tag-bottom"><span className="tag-pulse" /> COSPLAY ARCHIVE</div>
            <span className="deco-star star-a">✦</span><span className="deco-star star-b">✧</span>
          </div>
          <a className="scroll-cue" href="?view=galeria"><span /> EXPLORAR GALERIA</a>
        </section>}

        {currentView === "inicio" && <section className="intro-strip">
          <div className="section-shell intro-inner">
            <span>01 / THE UNIVERSE</span>
            <p>Personagens, criatividade e diferentes formas de entrar em um novo universo.</p>
            <Sparkles size={19} />
          </div>
        </section>}

        {currentView === "inicio" && <>
          <section className="section-shell home-discover">
            <div className="community-stats glass-panel reveal">
              <div><Users size={20} /><strong>{communityStats.participants}</strong><span>participantes</span></div>
              <div><Heart size={20} /><strong>{communityStats.messages}</strong><span>mensagens compartilhadas</span></div>
              <div><ImageIcon size={20} /><strong>{communityStats.fanarts}</strong><span>fan arts aprovadas</span></div>
            </div>
            <div className="section-heading reveal">
              <div><span className="eyebrow">PERSONAGENS EM DESTAQUE</span><h2>Explore o arquivo<span>.</span></h2></div>
              <a className="text-link" href="?view=personagens">Ver personagens <ArrowUpRight size={16} /></a>
            </div>
            <div className="home-character-grid">
              {characterCards.map((character, index) => (
                <a className={`home-character glass-panel home-character-${character.accent} reveal`} href={`?view=personagens&personagem=${character.slug}`} key={character.slug}>
                  <span className="home-character-number">0{index + 1} / CHARACTER FILE</span>
                  <img className="home-character-image" src={character.image} alt="" loading="lazy" decoding="async" />
                  <strong>{character.name}</strong>
                  <small>{character.anime}</small>
                  <span className="home-character-open">Abrir ficha <ArrowUpRight size={14} /></span>
                </a>
              ))}
            </div>
          </section>
          <section className="section-shell home-journal">
            <div className="section-heading reveal">
              <div><span className="eyebrow">MEOW JOURNAL / ATUALIZAÇÕES</span><h2>Do universo<span>.</span></h2></div>
              <a className="text-link" href="?view=journal">Todas as novidades <ArrowUpRight size={16} /></a>
            </div>
            <div className="journal-preview-grid">
              {journalPosts.slice(0, 2).map(post => (
                <button className={`journal-preview glass-panel ${post.cover} reveal`} key={post.title} onClick={() => setSelectedPost(post)}>
                  <small>{post.type} · {post.date}</small><strong>{post.title}</strong><span>Ler mais <ArrowUpRight size={15} /></span>
                </button>
              ))}
            </div>
          </section>
        </>}

        {/* Gallery: category filters, favorites, and the image lightbox. */}
        {currentView === "galeria" && <section className="section-shell content-section" id="galeria">
          <div className="section-heading">
            <div><span className="eyebrow">02 / VISUAL ARCHIVE</span><h2>Galeria<span>.</span></h2></div>
            <p>Uma coleção visual para organizar cosplays e momentos publicados.</p>
          </div>
          <div className="filter-row" role="group" aria-label="Filtrar galeria">
            {filters.map(item => <button key={item} className={filter === item ? "filter active" : "filter"} onClick={() => setFilter(item)}>{item}</button>)}
          </div>
          <div className="gallery-grid gallery-mosaic">
            {visibleGallery.map(item => (
              <div className="gallery-item reveal" key={item.id}>
                <PhotoCard item={item} onOpen={setSelected} />
                <button className={favoriteIds.includes(item.id) ? "favorite-toggle is-favorite" : "favorite-toggle"} onClick={() => toggleFavorite(item.id)} aria-label={favoriteIds.includes(item.id) ? `Remover ${item.title} dos favoritos` : `Favoritar ${item.title}`}>
                  <Heart size={16} fill={favoriteIds.includes(item.id) ? "currentColor" : "none"} />
                </button>
              </div>
            ))}
          </div>
          <p className="section-footnote">Favoritos ficam salvos neste dispositivo. Use somente imagens próprias ou autorizadas.</p>
        </section>}

        {/* Character archive supports anime filters and shareable individual profiles. */}
        {currentView === "personagens" && <section className="section-shell content-section character-archive" id="personagens">
          {selectedCharacter ? (
            <article className="character-detail">
              <a className="text-link" href="?view=personagens">← Todas as fichas</a>
              <div className="character-detail-grid">
                <img src={selectedCharacter.image} alt={`Cosplay de ${selectedCharacter.name}`} />
                <div>
                  <span className="eyebrow">{selectedCharacter.anime.toUpperCase()} / COSPLAY</span>
                  <h1>{selectedCharacter.name}<span>.</span></h1>
                  <p>{selectedCharacter.role}. Personagem de <strong>{selectedCharacter.anime}</strong>.</p>
                  <a className="button button-primary" href={`?view=galeria&foto=${selectedCharacter.galleryId}`}>Ver fotos na galeria <ArrowUpRight size={16} /></a>
                  <a className="text-link" href={TIKTOK_URL} target="_blank" rel="noreferrer">Mais referências no TikTok <ArrowUpRight size={15} /></a>
                </div>
              </div>
            </article>
          ) : (
            <>
              <div className="section-heading reveal">
                <div><span className="eyebrow">03 / CHARACTER COLLECTION</span><h2>Fichas de cosplay<span>.</span></h2></div>
                <p>Personagens identificados e suas respectivas obras de origem.</p>
              </div>
              <div className="filter-row" role="group" aria-label="Filtrar personagens por anime">
                {characterFilters.map(anime => <button key={anime} className={characterFilter === anime ? "filter active" : "filter"} onClick={() => setCharacterFilter(anime)}>{anime}</button>)}
              </div>
              <div className="character-archive-grid">
                {characterCards.filter(character => characterFilter === "Todos" || character.anime === characterFilter).map((character, index) => (
                  <a className="character-archive-card reveal" key={character.slug} href={`?view=personagens&personagem=${character.slug}`}>
                    <img src={character.image} alt={`Cosplay de ${character.name}`} loading="lazy" decoding="async" />
                    <span className="character-card-top"><span>CHARACTER / 00{index + 1}</span><Star size={16} /></span>
                    <span className="character-card-copy"><strong>{character.name}</strong><small>{character.anime}</small><span>{character.role}</span></span>
                  </a>
                ))}
              </div>
            </>
          )}
        </section>}

        {/* Video cards open their original posts on TikTok. */}
        {currentView === "videos" && <section className="section-shell content-section video-section">
          <div className="section-heading">
            <div><span className="eyebrow">04 / FROM TIKTOK</span><h2>Vídeos<span>.</span></h2></div>
            <p>Veja as publicações diretamente na plataforma original.</p>
          </div>
          <div className="video-grid">
            {videoCards.map(video => (
              <article className="video-card reveal" key={video.title}>
                <button className="video-open" onClick={() => setSelectedVideo(video)} aria-label={`Assistir ${video.title}`}>
                <div className="video-thumb">
                  <img src={video.thumbnail} alt="" loading="lazy" decoding="async" />
                  <span className="video-play"><Play size={20} fill="currentColor" /></span>
                  <span className="video-duration">{video.duration}</span>
                </div>
                <span className="video-card-copy"><small>{video.label}</small><strong>{video.title}</strong><span>Assistir no site <Play size={14} /></span></span>
                </button>
                <div className="video-card-actions">
                  <button className={favoriteVideos.includes(video.title) ? "video-favorite is-favorite" : "video-favorite"} onClick={() => toggleVideoFavorite(video.title)} aria-label={favoriteVideos.includes(video.title) ? `Remover ${video.title} dos favoritos` : `Favoritar ${video.title}`}>
                    <Heart size={15} fill={favoriteVideos.includes(video.title) ? "currentColor" : "none"} />
                  </button>
                  <a href={video.url} target="_blank" rel="noreferrer">TikTok original <ArrowUpRight size={14} /></a>
                </div>
              </article>
            ))}
          </div>
          {favoriteVideos.length > 0 && <p className="section-footnote">Seus favoritos ficam salvos neste dispositivo: {favoriteVideos.join(", ")}.</p>}
        </section>}

        {/* Behind-the-scenes information, generated wallpapers, and exclusive-content notice. */}
        {currentView === "bastidores" && <section className="section-shell behind-section">
          <div className="section-heading reveal">
            <div><span className="eyebrow">04 / BEHIND THE COSPLAY</span><h2>Bastidores<span>.</span></h2></div>
            <p>Do primeiro esboço ao resultado final: detalhes da preparação de cada cosplay.</p>
          </div>
          <div className="behind-grid">
            {[
              ["01", "Referências", "Pesquisa de poses, cores e detalhes do personagem."],
              ["02", "Figurino", "Seleção, ajustes e montagem dos acessórios."],
              ["03", "Maquiagem", "Testes de maquiagem, cabelo e expressão."],
              ["04", "Produção", "Fotos, iluminação, poses e momentos espontâneos."]
            ].map(([number, title, text]) => (
              <article className="behind-card reveal" key={number}>
                <span>{number}</span><ImageIcon size={26} /><h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
          <section className="wallpaper-section">
            <div className="section-heading reveal">
              <div><span className="eyebrow">DIGITAL GOODS</span><h2>Wallpapers<span>.</span></h2></div>
              <p>Baixe fundos digitais originais do MEOW.UNIVERSE.</p>
            </div>
            <div className="wallpaper-grid">
              {wallpaperColors.map((wallpaper, index) => (
                <article className={`wallpaper-card wallpaper-${index + 1} reveal`} key={wallpaper.name}>
                  <div className="wallpaper-art"><span>✦</span><small>MEOW.UNIVERSE</small></div>
                  <div><strong>{wallpaper.name}</strong><a href={makeWallpaper(wallpaper.colors)} download={`meow-universe-${index + 1}.svg`}>Baixar wallpaper <Download size={15} /></a></div>
                </article>
              ))}
            </div>
          </section>
          <section className="exclusive-banner glass-panel reveal">
            <LockKeyhole size={22} />
            <div><strong>Arquivo exclusivo</strong><p>Área reservada para conteúdos especiais. Novidades serão anunciadas no Journal.</p></div>
            <a className="text-link" href="?view=journal">Acompanhar <ArrowUpRight size={15} /></a>
          </section>
        </section>}

        {/* Journal filters locally curated posts and opens each article in a dialog. */}
        {currentView === "journal" && <section className="section-shell journal-section">
          <div className="section-heading reveal">
            <div><span className="eyebrow">06 / MEOW JOURNAL</span><h2>Novidades<span>.</span></h2></div>
            <p>Projetos, eventos e atualizações do universo MEOW.</p>
          </div>
          <div className="journal-filters" role="group" aria-label="Filtrar novidades">
            {journalCategories.map(category => (
              <button className={journalCategory === category ? "filter active" : "filter"} onClick={() => setJournalCategory(category)} key={category}>{category}</button>
            ))}
          </div>
          <div className="journal-list">
            {visibleJournalPosts.map(post => (
              <article className={`journal-card reveal ${post.cover}`} key={post.title}>
                <div className="journal-cover" aria-hidden="true"><span>✦</span></div>
                <div className="journal-meta"><span>{post.date}</span><small>{post.type}</small></div>
                <div className="journal-content"><h3>{post.title}</h3><p>{post.text}</p><button className="text-link" onClick={() => setSelectedPost(post)}>Ler mais <ArrowUpRight size={16} /></button></div>
              </article>
            ))}
          </div>
        </section>}

        {/* Community page: messages, fan art submissions, poll, and approved art. */}
        {currentView === "comunidade" && <section className="section-shell community-section">
          <div className="section-heading reveal">
            <div><span className="eyebrow">07 / COMMUNITY</span><h2>Participe<span>.</span></h2></div>
            <p>Deixe uma mensagem, escolha seu cosplay favorito e faça parte do universo.</p>
          </div>
          <div className="community-grid">
            <form className="community-panel chat-panel reveal" onSubmit={submitCommunityMessage}>
              <div className="chat-header">
                <span className="chat-profile-avatar" aria-hidden="true">M</span>
                <div className="chat-profile-details">
                  <strong>Chat da Meow</strong>
                  <span>Conversa pública</span>
                </div>
                <span className="chat-room-badge">CHAT ABERTO</span>
              </div>
              <div className="chat-history" role="log" aria-live="polite" aria-label="Mensagens da comunidade">
                {messages.length ? messages.slice().reverse().map(message => {
                  const isOwnMessage = communityName.trim().toLocaleLowerCase() === message.author.toLocaleLowerCase();
                  return (
                    <article className={`chat-message${isOwnMessage ? " chat-message-own" : ""}`} key={message.id}>
                      {!isOwnMessage && <span className="chat-message-avatar" aria-hidden="true">{message.author.charAt(0).toUpperCase()}</span>}
                      <div className="chat-bubble">
                        <div className="chat-message-meta">
                          <strong>{isOwnMessage ? "Você" : message.author}</strong>
                          <time dateTime={message.created_at}>{new Date(message.created_at).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</time>
                        </div>
                        <p>{message.text}</p>
                      </div>
                      {isOwnMessage && <span className="chat-message-avatar chat-message-avatar-own" aria-hidden="true">{message.author.charAt(0).toUpperCase()}</span>}
                    </article>
                  );
                }) : (
                  <div className="chat-empty-state">
                    <span aria-hidden="true">✦</span>
                    <strong>A conversa começa aqui</strong>
                    <p>Envie uma mensagem para participar do chat da comunidade.</p>
                  </div>
                )}
              </div>
              <div className="chat-composer">
                <input className="form-trap" name="website" value={communityWebsite} onChange={event => setCommunityWebsite(event.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <input
                  className="chat-name-input"
                  value={communityName}
                  onChange={event => setCommunityName(event.target.value)}
                  placeholder="Seu nome no chat"
                  maxLength={30}
                  aria-label="Seu nome no chat"
                  required
                />
                <div className="chat-compose-row">
                  <textarea
                    className="chat-message-input"
                    value={communityMessage}
                    onChange={event => setCommunityMessage(event.target.value)}
                    placeholder="Escreva uma mensagem..."
                    maxLength={180}
                    aria-label="Mensagem para a comunidade"
                    rows={1}
                    required
                  />
                  <button className="button button-primary chat-send" type="submit" aria-label="Enviar mensagem" disabled={sendingMessage}>
                    {sendingMessage ? <LoaderCircle className="loading-icon" size={18} /> : <Send size={18} />}
                  </button>
                </div>
                <div className="chat-composer-footer">
                  <small>Mensagens visíveis para todos</small>
                  <span>{communityMessage.length}/180</span>
                </div>
                <Feedback message={communityStatus} />
              </div>
            </form>
            <div className="community-side">
              <form className="community-panel reveal" onSubmit={submitFanart}>
                <span className="panel-label">ENVIE SUA FAN ART</span>
                <input className="community-name" value={fanartName} onChange={event => setFanartName(event.target.value)} placeholder="Seu nome" maxLength={30} required />
                <input className="community-name" value={fanartCaption} onChange={event => setFanartCaption(event.target.value)} placeholder="Legenda da fan art" maxLength={160} />
                <input className="fanart-file" type="file" accept="image/jpeg,image/png,image/webp" onChange={event => setFanartFile(event.target.files?.[0] || null)} required />
                <button className="button button-primary" type="submit" disabled={sendingFanart || !fanartFile}>
                  {sendingFanart ? <><LoaderCircle className="loading-icon" size={16} /> Publicando...</> : <>Enviar para aprovação <ArrowUpRight size={16} /></>}
                </button>
                <Feedback message={fanartStatus} />
              </form>
              <form className="community-panel poll-panel reveal" onSubmit={submitVote}>
                <span className="panel-label">ENQUETE DA SEMANA</span>
                <h3>Qual cosplay você mais gosta?</h3>
                {pollOptions.map(option => (
                  <label className="poll-option" key={option}>
                    <input type="radio" name="cosplay" value={option} checked={selectedPoll === option} onChange={() => setSelectedPoll(option)} />
                    <span>{option}</span><b>{pollVotes[option]} votos</b>
                    <span className="poll-progress"><i style={{ width: `${Object.values(pollVotes).reduce((total, count) => total + count, 0) ? pollVotes[option] / Object.values(pollVotes).reduce((total, count) => total + count, 0) * 100 : 0}%` }} /></span>
                  </label>
                ))}
                <button className="button button-primary" type="submit" disabled={!selectedPoll || hasVoted || sendingVote}>
                  {sendingVote ? <><LoaderCircle className="loading-icon" size={16} /> Enviando...</> : <>{hasVoted ? "Voto registrado" : "Votar"} <Heart size={16} /></>}
                </button>
                <Feedback message={pollStatus} />
              </form>
              <section className="community-panel ranking-panel reveal">
                <span className="panel-label"><Trophy size={14} /> VOZES DA COMUNIDADE</span>
                {communityStats.ranking.length ? communityStats.ranking.map((person, index) => (
                  <div className="ranking-row" key={person.author}><span>0{index + 1}</span><strong>{person.author}</strong><small>{person.total} mensagens</small></div>
                )) : <p className="empty-message">O ranking aparece conforme a conversa acontece.</p>}
              </section>
            </div>
          </div>
          {fanarts.length > 0 && (
            <div className="fanart-gallery">
              <div className="section-heading"><div><span className="eyebrow">FAN ART APROVADA</span><h2>Arte da comunidade<span>.</span></h2></div></div>
              <div className="gallery-grid">
                {fanarts.map(fanart => (
                  <article className="fanart-card" key={fanart.id}>
                    <img src={`/api/fanarts/${fanart.id}/image`} alt={`Fan art de ${fanart.author}`} loading="lazy" />
                    <div><strong>{fanart.author}</strong><p>{fanart.caption}</p></div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>}

        {currentView === "contato" && <section className="section-shell content-section contact-section">
          <div className="section-heading reveal">
            <div><span className="eyebrow">08 / FALE COM A GENTE</span><h2>Contato<span>.</span></h2></div>
            <p>Envie uma mensagem privada para a administração do MEOW.UNIVERSE.</p>
          </div>
          <form className="contact-form glass-panel reveal" onSubmit={submitContact}>
            <input className="form-trap" name="website" value={contactWebsite} onChange={event => setContactWebsite(event.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <label>Seu nome
              <input value={contactName} onChange={event => setContactName(event.target.value)} maxLength={60} autoComplete="name" required />
            </label>
            <label>Seu e-mail
              <input type="email" value={contactEmail} onChange={event => setContactEmail(event.target.value)} maxLength={254} autoComplete="email" required />
            </label>
            <label>Mensagem
              <textarea value={contactMessage} onChange={event => setContactMessage(event.target.value)} maxLength={2000} rows={6} required />
            </label>
            <div className="contact-submit-row">
              <button className="button button-primary" type="submit" disabled={sendingContact}>
                {sendingContact ? <><LoaderCircle className="loading-icon" size={16} /> Enviando...</> : <>Enviar mensagem <Send size={16} /></>}
              </button>
              <small>Sua mensagem será privada e ficará visível somente no painel administrativo.</small>
            </div>
            <Feedback message={contactStatus} />
          </form>
        </section>}

        {/* Admin page: authenticate, review fan art, and remove content. */}
        {currentView === "admin" && <section className="section-shell admin-section">
          <div className="section-heading reveal">
            <div><span className="eyebrow">ADMIN / MODERAÇÃO</span><h2>Painel da Meow<span>.</span></h2></div>
            <p>Aprove fan arts e acompanhe o conteúdo da comunidade.</p>
          </div>
          {!adminToken ? (
            <form className="admin-login reveal" onSubmit={loginAdmin}>
              <label>Usuário<input value={adminUsername} onChange={event => setAdminUsername(event.target.value)} required /></label>
              <label>Senha<input type="password" value={adminPassword} onChange={event => setAdminPassword(event.target.value)} required /></label>
              <button className="button button-primary" type="submit">Entrar <ArrowUpRight size={16} /></button>
              <Feedback message={adminStatus} />
            </form>
          ) : (
            <div className="admin-content">
              <div className="admin-toolbar"><span>{pendingAdminFanarts} fan arts aguardando · {adminMessages.length} mensagens · {adminContacts.length} contatos</span><button onClick={() => { setAdminToken(""); localStorage.removeItem("meow-admin-token"); }}>Sair</button></div>
              <section className="admin-moderation-section">
                <h3>Fotos e fan arts</h3>
                {adminFanarts.length ? adminFanarts.map(fanart => (
                  <article className="moderation-card" key={fanart.id}>
                    <AdminFanartImage fanart={fanart} token={adminToken} />
                    <div><span className={`moderation-status status-${fanart.status}`}>{fanart.status === "pending" ? "Aguardando aprovação" : fanart.status === "approved" ? "Publicada" : "Rejeitada"}</span><strong>{fanart.author}</strong><p>{fanart.caption || "Sem legenda"}</p><small>{new Date(fanart.created_at).toLocaleString("pt-BR")}</small></div>
                    <div className="moderation-actions">
                      {fanart.status === "pending" && <>
                        <button onClick={() => moderateFanart(fanart.id, "approved")}>Aprovar</button>
                        <button onClick={() => moderateFanart(fanart.id, "rejected")}>Rejeitar</button>
                      </>}
                      <button className="delete-action" onClick={() => deleteFanart(fanart)} aria-label={`Excluir fan art de ${fanart.author}`}><Trash2 size={16} /> Excluir</button>
                    </div>
                  </article>
                )) : <p className="empty-message">Nenhuma foto ou fan art enviada.</p>}
              </section>
              <section className="admin-comments-section">
                <h3>Comentários da comunidade</h3>
                {adminMessages.length ? adminMessages.map(message => (
                  <article className="admin-message-card" key={message.id}>
                    <div><strong>{message.author}</strong><small>{new Date(message.created_at).toLocaleString("pt-BR")}</small><p>{message.text}</p></div>
                    <button className="delete-action" onClick={() => deleteCommunityMessage(message)} aria-label={`Excluir comentário de ${message.author}`}><Trash2 size={16} /><span>Excluir</span></button>
                  </article>
                )) : <p className="empty-message">Nenhum comentário para moderar.</p>}
              </section>
              <section className="admin-comments-section">
                <h3>Mensagens de contato</h3>
                {adminContacts.length ? adminContacts.map(contact => (
                  <article className="admin-message-card" key={contact.id}>
                    <div><strong>{contact.name}</strong><a href={`mailto:${encodeURIComponent(contact.email)}`}>{contact.email}</a><small>{new Date(contact.created_at).toLocaleString("pt-BR")}</small><p>{contact.message}</p></div>
                    <button className="delete-action" onClick={() => deleteContact(contact)} aria-label={`Excluir mensagem de ${contact.name}`}><Trash2 size={16} /><span>Excluir</span></button>
                  </article>
                )) : <p className="empty-message">Nenhuma mensagem de contato recebida.</p>}
              </section>
              <Feedback message={adminStatus} />
            </div>
          )}
        </section>}

        {/* Donation form accepts a suggested amount or any positive custom amount. */}
        {currentView === "doar" && <section className="donation-section" id="doar">
          <div className="section-shell donation-grid">
            <div className="donation-copy">
              <span className="eyebrow">06 / APOIE O PRÓXIMO COSPLAY</span>
              <h2>Ajude a criar<br /><em>um novo universo.</em></h2>
              <p>Seu apoio ajuda a realizar o próximo cosplay, incluindo materiais, acessórios e detalhes da caracterização.</p>
              <div className="donation-note"><Heart size={16} /> Qualquer valor faz diferença.</div>
            </div>

            <form className="donation-card" onSubmit={handleDonation}>
              <div className="donation-card-heading">
                <span>FAÇA SUA DOAÇÃO</span>
                <Sparkles size={18} />
              </div>
              <p>Escolha um valor ou digite qualquer quantia.</p>
              <div className="donation-presets" aria-label="Valores sugeridos">
                {donationPresets.map(value => (
                  <button
                    type="button"
                    key={value}
                    className={Number(donationAmount) === value ? "preset active" : "preset"}
                    onClick={() => {
                      setDonationAmount(String(value));
                      setDonationMessage("");
                    }}
                  >
                    R$ {value}
                  </button>
                ))}
              </div>
              <label className="amount-field" htmlFor="donation-amount">
                <span>Outro valor</span>
                <div><b>R$</b><input
                  id="donation-amount"
                  name="amount"
                  type="text"
                  inputMode="decimal"
                  placeholder="0,00"
                  value={donationAmount}
                  onChange={event => {
                    setDonationAmount(event.target.value);
                    setDonationMessage("");
                  }}
                  aria-describedby="donation-message"
                /></div>
              </label>
              <button className="button button-primary donation-submit" type="submit">
                Enviar doação <ArrowUpRight size={17} />
              </button>
              <p className="donation-message" id="donation-message" role="status">{donationMessage}</p>
              <small>Pagamento seguro · Você pode doar qualquer valor</small>
            </form>
          </div>
        </section>}

        {/* Project disclaimer and creator/community credits. */}
        {currentView === "sobre" && <section className="about-section" id="sobre">
          <div className="section-shell about-grid">
            <div><span className="eyebrow">05 / ABOUT THIS PROJECT</span><h2>Feito por fãs,<br /><em>com respeito.</em></h2></div>
            <div className="about-text">
              <p>MEOW UNIVERSE é um projeto independente de fã, criado para celebrar e organizar referências ao conteúdo público de <strong>@miumiu__cat</strong>.</p>
              <p>Este site não é oficial, não representa a criadora e não possui vínculo com ela. Todo conteúdo de terceiros deve permanecer creditado e ser utilizado com autorização.</p>
              <div className="about-signature"><Heart size={15} /> UM PROJETO DE FÃ</div>
            </div>
          </div>
        </section>}

        {currentView === "creditos" && <section className="section-shell credits-section" id="creditos">
          <div className="section-heading reveal">
            <div><span className="eyebrow">07 / CREDITOS</span><h2>Quem faz<br /><em>o universo.</em></h2></div>
            <p>Um espaço para reconhecer pessoas, referências e colaboradores do projeto.</p>
          </div>
          <div className="credits-grid">
            <article className="credit-card reveal"><span>01</span><strong>Criação & cosplay</strong><p>Meow — personagem principal, criação e apresentação.</p></article>
            <article className="credit-card reveal"><span>02</span><strong>Conteúdo público</strong><p>Vídeos e imagens publicados com os respectivos créditos de origem.</p></article>
            <article className="credit-card reveal"><span>03</span><strong>Comunidade</strong><p>Fãs que acompanham, compartilham e ajudam a manter o universo vivo.</p></article>
          </div>
        </section>}
      </main>

      {/* Footer links remain visible on every page. */}
      <footer id="creditos">
        <div className="section-shell footer-main">
          <a className="brand footer-brand" href="?view=inicio"><span className="brand-mark">✦</span><span>MEOW<span className="brand-accent">.UNIVERSE</span></span></a>
          <p>Um universo de fã dedicado a Meow.</p>
          <div className="footer-links">
            <a className="footer-social" href={TIKTOK_URL} target="_blank" rel="noreferrer">TikTok @miumiu__cat <ArrowUpRight size={16} /></a>
            <a href="?view=contato">Contato <ArrowUpRight size={14} /></a>
            <a href="?view=doar">Apoiar cosplay <Heart size={14} /></a>
          </div>
        </div>
        <div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} MEOW UNIVERSE</span><span>FAN-MADE WEBSITE · NÃO OFICIAL</span><a href="?view=inicio">VOLTAR AO INÍCIO ↑</a></div>
      </footer>

      {/* Modal layers are rendered outside <main> so they cover the full viewport. */}
      {selected && (
        <div className="modal-backdrop" role="presentation" onClick={() => setSelected(null)}>
          <div className="modal-card lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Fechar"><X /></button>
            <button className="lightbox-nav lightbox-prev" onClick={() => moveLightbox(-1)} aria-label="Imagem anterior">‹</button>
            <img src={selected.image} alt={selected.title} onError={event => { event.currentTarget.style.display = "none"; }} />
            <button className="lightbox-nav lightbox-next" onClick={() => moveLightbox(1)} aria-label="Próxima imagem">›</button>
            <div className="lightbox-caption">
              <strong>{selected.title}</strong>
              <span>{selected.category} · {selectedIndex + 1}/{visibleGallery.length}</span>
              {selected.note && <p>{selected.note}</p>}
              <small>{selected.credit || "Crédito não informado."}</small>
            </div>
          </div>
        </div>
      )}
      {selectedPost && (
        <div className="modal-backdrop" role="presentation" onClick={() => setSelectedPost(null)}>
          <article className={`journal-detail-modal ${selectedPost.cover}`} role="dialog" aria-modal="true" aria-labelledby="journal-detail-title" onClick={event => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedPost(null)} aria-label="Fechar"><X /></button>
            <span className="eyebrow">{selectedPost.type} / {selectedPost.date}</span>
            <h2 id="journal-detail-title">{selectedPost.title}</h2>
            <p>{selectedPost.detail}</p>
            <a className="text-link" href="?view=journal" onClick={() => setSelectedPost(null)}>Voltar ao Journal <ArrowUpRight size={16} /></a>
          </article>
        </div>
      )}
      {selectedVideo && (
        <div className="modal-backdrop" role="presentation" onClick={() => setSelectedVideo(null)}>
          <section className="video-modal" role="dialog" aria-modal="true" aria-labelledby="video-modal-title" onClick={event => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedVideo(null)} aria-label="Fechar vídeo"><X /></button>
            <h2 id="video-modal-title">{selectedVideo.title}</h2>
            {selectedVideoId ? (
              <div className="video-player-frame">
                <iframe
                  src={`https://www.tiktok.com/player/v1/${selectedVideoId}?music_info=1&description=1`}
                  title={`Vídeo TikTok: ${selectedVideo.title}`}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            ) : <p className="empty-message">Não foi possível carregar o player. Abra a publicação original.</p>}
            <a className="text-link" href={selectedVideo.url} target="_blank" rel="noreferrer">Abrir publicação original no TikTok <ArrowUpRight size={15} /></a>
          </section>
        </div>
      )}
      {showBackToTop && <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Voltar ao topo">↑</button>}
    </>
  );
}
