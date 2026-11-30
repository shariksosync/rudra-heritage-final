import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useNavigate, useRouter, useRouterState } from "@tanstack/react-router";
import { hydrateStore, INITIAL_STORE, RUDRA_IMAGES } from "@/data/mock-data.js";

const RudraContext = createContext(null);
const LEGACY_STORAGE_KEYS = [
  "rudra-arts-portfolio-v1",
  "rudra-arts-demo-v4",
  "rudra-arts-demo-v3",
  "rudra-arts-demo-v2",
  "rudra-arts-demo-v1",
];
const STORAGE_KEY = "rudra-arts-portfolio-v2";
const CORE_NAV_ROUTES = [
  "/",
  "/portfolio",
  "/collections",
  "/gallery",
  "/testimonials",
  "/about",
  "/contact",
];
const ROUTE_BANNER_IMAGES = {
  "/portfolio": RUDRA_IMAGES.bannerPortfolio,
  "/shop": RUDRA_IMAGES.bannerPortfolio,
  "/collections": RUDRA_IMAGES.bannerCollections,
  "/gallery": RUDRA_IMAGES.bannerGallery,
  "/testimonials": RUDRA_IMAGES.bannerTestimonials,
  "/about": RUDRA_IMAGES.galleryCrimsonThroneStudy,
  "/contact": RUDRA_IMAGES.bannerContact,
};
const prefetchedImageUrls = new Set();

function parseRouteTarget(destination) {
  const [rawTo, query = ""] = destination.split("?");
  const normalizedTo = rawTo.length > 1 && rawTo.endsWith("/") ? rawTo.slice(0, -1) : rawTo || "/";
  const search = Object.fromEntries(new URLSearchParams(query).entries());
  const options =
    Object.keys(search).length > 0 ? { to: normalizedTo, search } : { to: normalizedTo };
  return { normalizedTo, options };
}

function warmImageUrl(src) {
  if (
    typeof window === "undefined" ||
    typeof Image === "undefined" ||
    !src ||
    prefetchedImageUrls.has(src)
  )
    return;
  prefetchedImageUrls.add(src);
  const img = new Image();
  img.decoding = "async";
  img.src = src;
}

export function RudraProvider({ children }) {
  const router = useRouter();
  const routerNavigate = useNavigate();
  const rawPath = useRouterState({ select: (state) => state.location.pathname });
  const path =
    rawPath && rawPath.length > 1 && rawPath.endsWith("/") ? rawPath.slice(0, -1) : rawPath || "/";
  const urlSearch = useRouterState({ select: (state) => state.location.search || {} });
  const [store, setStore] = useState(INITIAL_STORE);
  const [adminAuthenticated, setAdminAuthenticated] = useState(false);
  const [quickProduct, setQuickProduct] = useState(null);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySubject, setInquirySubject] = useState("Custom heritage commission");
  const [reviewOpen, setReviewOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [ready, setReady] = useState(false);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    if (!message) return;
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2800);
  }, []);

  useEffect(
    () => () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    },
    [],
  );

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.store && typeof parsed.store === "object") setStore(hydrateStore(parsed.store));
        if (parsed.adminAuthenticated) setAdminAuthenticated(true);
      } else {
        const legacySaved = LEGACY_STORAGE_KEYS.map((key) => window.localStorage.getItem(key)).find(
          Boolean,
        );
        if (legacySaved) {
          const parsed = JSON.parse(legacySaved);
          if (parsed.adminAuthenticated) setAdminAuthenticated(true);
        }
      }
    } catch {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // The portfolio remains usable when browser storage is unavailable.
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ store, adminAuthenticated }));
    } catch {
      // The demo remains usable if browser storage is unavailable or full.
    }
  }, [store, adminAuthenticated, ready]);

  const prefetchRoute = useCallback(
    (destination) => {
      if (
        typeof destination !== "string" ||
        !destination.trim() ||
        /^https?:\/\//i.test(destination)
      )
        return;
      const { normalizedTo, options } = parseRouteTarget(destination);
      if (typeof router.preloadRoute === "function") {
        void router.preloadRoute(options).catch(() => {});
      }
      const bannerSrc = ROUTE_BANNER_IMAGES[normalizedTo];
      if (bannerSrc) warmImageUrl(bannerSrc);
    },
    [router],
  );

  useEffect(() => {
    if (!ready || typeof window === "undefined") return undefined;
    const warmCoreDestinations = () => {
      for (const routePath of CORE_NAV_ROUTES) {
        if (routePath !== path) prefetchRoute(routePath);
      }
    };
    if (typeof window.requestIdleCallback === "function") {
      const idleId = window.requestIdleCallback(warmCoreDestinations, { timeout: 1200 });
      return () => window.cancelIdleCallback(idleId);
    }
    const timerId = window.setTimeout(warmCoreDestinations, 450);
    return () => window.clearTimeout(timerId);
    // Warm top-level navbar/footer routes and banners once after initial hydration.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const navigate = useCallback(
    (destination) => {
      if (typeof destination !== "string" || !destination.trim()) return;
      if (/^https?:\/\//i.test(destination)) {
        if (typeof window !== "undefined") window.location.assign(destination);
        return;
      }
      const { options } = parseRouteTarget(destination);
      void routerNavigate(options);
      setMobileMenuOpen(false);
      setSearchOpen(false);
      setQuickProduct(null);
      setLightboxItem(null);
      setInquiryOpen(false);
      setReviewOpen(false);
      if (typeof window !== "undefined") {
        try {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        } catch {
          window.scrollTo(0, 0);
        }
      }
    },
    [routerNavigate],
  );

  const updateStore = useCallback((updater) => {
    setStore((current) =>
      typeof updater === "function" ? updater(current) : { ...current, ...updater },
    );
  }, []);

  const openInquiry = useCallback((subject = "Custom heritage commission") => {
    setInquirySubject(subject || "Custom heritage commission");
    setQuickProduct(null);
    setLightboxItem(null);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setReviewOpen(false);
    setInquiryOpen(true);
  }, []);

  const openReview = useCallback(() => {
    setQuickProduct(null);
    setLightboxItem(null);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setInquiryOpen(false);
    setReviewOpen(true);
  }, []);

  const addInquiry = useCallback(
    (fields) => {
      const inquiry = {
        id: `inq-${Date.now()}`,
        name: fields.name,
        phone: fields.phone,
        email: fields.email,
        subject: fields.subject || "General enquiry",
        message: fields.message,
        date: new Date().toISOString().slice(0, 10),
        status: "New",
      };
      updateStore((current) => ({ ...current, inquiries: [inquiry, ...current.inquiries] }));
      showToast("Enquiry received — our Kolhapur studio will respond soon.");
      return inquiry;
    },
    [updateStore, showToast],
  );

  const addTestimonial = useCallback(
    (fields) => {
      const parsedRating = Number(fields.rating);
      const cleanRating = Number.isFinite(parsedRating)
        ? Math.min(5, Math.max(1, Math.round(parsedRating)))
        : 5;
      const review = {
        id: `review-${Date.now()}`,
        name: String(fields.name || "").trim(),
        product: String(fields.product || "").trim() || "Custom Heritage Creation",
        rating: cleanRating,
        approved: false,
        text: String(fields.text || "").trim(),
        date: new Date().toISOString().slice(0, 10),
      };
      updateStore((current) => ({ ...current, testimonials: [review, ...current.testimonials] }));
      showToast("Review submitted — pending studio approval.");
      return review;
    },
    [updateStore, showToast],
  );

  const value = useMemo(
    () => ({
      path,
      urlSearch,
      ready,
      store,
      updateStore,
      toast,
      setToast,
      showToast,
      adminAuthenticated,
      setAdminAuthenticated,
      quickProduct,
      setQuickProduct,
      lightboxItem,
      setLightboxItem,
      inquiryOpen,
      setInquiryOpen,
      inquirySubject,
      setInquirySubject,
      openInquiry,
      reviewOpen,
      setReviewOpen,
      openReview,
      searchOpen,
      setSearchOpen,
      mobileMenuOpen,
      setMobileMenuOpen,
      navigate,
      prefetchRoute,
      addInquiry,
      addTestimonial,
    }),
    [
      path,
      urlSearch,
      ready,
      store,
      updateStore,
      toast,
      showToast,
      adminAuthenticated,
      quickProduct,
      lightboxItem,
      inquiryOpen,
      inquirySubject,
      openInquiry,
      reviewOpen,
      openReview,
      searchOpen,
      mobileMenuOpen,
      navigate,
      prefetchRoute,
      addInquiry,
      addTestimonial,
    ],
  );

  return <RudraContext.Provider value={value}>{children}</RudraContext.Provider>;
}

export function useRudra() {
  const context = useContext(RudraContext);
  if (!context) throw new Error("useRudra must be used inside RudraProvider");
  return context;
}
