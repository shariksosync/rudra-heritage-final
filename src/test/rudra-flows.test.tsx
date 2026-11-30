import { RouterProvider } from "@tanstack/react-router";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import {
  ADMIN_EMAIL,
  ADMIN_PASSWORD,
  INITIAL_STORE,
  hydrateStore,
  matchesAdminCredentials,
} from "@/data/mock-data.js";
import { getRouter } from "@/router";

async function renderRoute(path = "/") {
  window.history.pushState({}, "", path);
  const router = getRouter();
  await router.load();
  const utils = render(<RouterProvider router={router} />);
  return { ...utils, router };
}

describe("Rudra portfolio & studio workflows", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    window.localStorage.clear();
  });

  it("matches admin credentials case-insensitively on email with trimmed whitespace", () => {
    expect(matchesAdminCredentials(ADMIN_EMAIL.toUpperCase(), ADMIN_PASSWORD)).toBe(true);
    expect(matchesAdminCredentials(`  ${ADMIN_EMAIL}  `, ADMIN_PASSWORD)).toBe(true);
    expect(matchesAdminCredentials(ADMIN_EMAIL, "wrong-password")).toBe(false);
  });

  it("navigates portfolio showcase and detail view without any e-commerce pricing or cart UI", async () => {
    await renderRoute("/");

    const heroCta = await screen.findByRole("button", { name: /Explore Portfolio/i });
    fireEvent.click(heroCta);

    expect(
      await screen.findByRole("heading", { name: /Handcrafted portfolio/i }),
    ).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(/Search by title, material, or theme/i);
    fireEvent.change(searchInput, { target: { value: "Shivaji" } });

    const viewWorkButtons = screen.getAllByText(/View work/i);
    expect(viewWorkButtons.length).toBeGreaterThan(0);

    cleanup();
    await renderRoute("/work/shivaji-royal-bronze");
    expect(await screen.findByText(/Work specifications/i)).toBeInTheDocument();

    expect(screen.queryByText(/₹/)).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /add to cart/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /buy now/i })).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /shopping cart|wishlist/i }),
    ).not.toBeInTheDocument();
  }, 20000);

  it("opens InquiryModal with pre-filled creation subject and submits an enquiry", async () => {
    await renderRoute("/portfolio");
    expect(
      await screen.findByRole("heading", { name: /Handcrafted portfolio/i }),
    ).toBeInTheDocument();

    const enquireButtons = screen.getAllByRole("button", { name: /^Enquire$/i });
    const firstEnquire = enquireButtons[0];
    if (!firstEnquire) {
      throw new Error("Expected at least one Enquire button on the portfolio page");
    }
    fireEvent.click(firstEnquire);

    const dialog = await screen.findByRole("dialog");
    expect(
      within(dialog).getByRole("heading", { name: /Tell us about your vision/i }),
    ).toBeInTheDocument();

    const subjectInput = within(dialog).getByLabelText(/Subject \/ Creation/i) as HTMLInputElement;
    expect(subjectInput.value.trim().length).toBeGreaterThan(0);

    const textboxes = within(dialog).getAllByRole("textbox");
    for (const box of textboxes) {
      const el = box as HTMLInputElement | HTMLTextAreaElement;
      if (!el.value) {
        const inputType = el.getAttribute("type");
        if (inputType === "email") {
          fireEvent.change(el, { target: { value: "patron@heritage.in" } });
        } else if (inputType === "tel") {
          fireEvent.change(el, { target: { value: "+91 98765 43210" } });
        } else {
          fireEvent.change(el, {
            target: { value: "Rohan Deshmukh - Kolhapur commission inquiry" },
          });
        }
      }
    }

    fireEvent.click(within(dialog).getByRole("button", { name: /Send enquiry/i }));
    expect(await screen.findByText(/Thank you for reaching out\./i)).toBeInTheDocument();
  }, 20000);

  it("renders Testimonials page with Write a review button, Heritage Gallery lightbox, and updated social channels", async () => {
    await renderRoute("/testimonials");
    expect(await screen.findByRole("heading", { name: /^Testimonials$/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Write a review/i })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Request a custom commission/i }),
    ).toBeInTheDocument();

    cleanup();
    await renderRoute("/");
    expect(screen.getByRole("button", { name: /Write a review/i })).toBeInTheDocument();

    const instagramLinks = await screen.findAllByRole("link", { name: /instagram/i });
    expect(
      instagramLinks.some(
        (link) => link.getAttribute("href") === "https://www.instagram.com/rudra_arts.kolhapur/",
      ),
    ).toBe(true);

    const whatsappLinks = screen.getAllByRole("link", { name: /whatsapp/i });
    expect(
      whatsappLinks.some((link) => (link.getAttribute("href") || "").includes("918400456555")),
    ).toBe(true);

    const phoneLinks = screen.getAllByRole("link", { name: /call|phone|8400456555/i });
    expect(
      phoneLinks.some((link) => (link.getAttribute("href") || "").includes("8400456555")),
    ).toBe(true);

    const maharajTile = screen.getByRole("button", { name: /The Maharaj Collection/i });
    fireEvent.click(maharajTile);

    const lightbox = await screen.findByRole("dialog");
    expect(
      within(lightbox).getByRole("button", { name: /Enquire about a similar piece/i }),
    ).toBeInTheDocument();
    expect(
      within(lightbox).getByRole("button", { name: /Explore portfolio/i }),
    ).toBeInTheDocument();
  }, 20000);

  it("protects admin dashboard, signs in via demo auto-fill, excludes Orders/Customers, and adds a gallery item", async () => {
    await renderRoute("/admin/dashboard");

    const autoFillBtn = await screen.findByRole("button", {
      name: /Auto-fill demo credentials/i,
    });
    expect(screen.getByText(/Studio access/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Welcome back/i })).toBeInTheDocument();

    const emailInput = screen.getByLabelText(/Email/i);
    const passInput = screen.getByLabelText(/Password/i);
    fireEvent.change(emailInput, { target: { value: ADMIN_EMAIL } });
    fireEvent.change(passInput, { target: { value: "invalid" } });
    fireEvent.click(screen.getByRole("button", { name: /Sign in/i }));
    expect(await screen.findByRole("alert")).toBeInTheDocument();

    fireEvent.click(autoFillBtn);
    fireEvent.click(screen.getByRole("button", { name: /Sign in/i }));

    expect(await screen.findByRole("heading", { name: /Studio overview/i })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /^Orders$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^Orders$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /^Customers$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /^Customers$/i })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Collapse sidebar/i }));
    expect(screen.getByRole("button", { name: /Expand sidebar/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Expand sidebar/i }));
    expect(screen.getByRole("button", { name: /Collapse sidebar/i })).toBeInTheDocument();

    const homepageLinks = screen.getAllByRole("link", { name: /^Homepage$/i });
    const firstHomepage = homepageLinks[0];
    if (!firstHomepage) {
      throw new Error("Expected Homepage navigation link in admin sidebar");
    }
    fireEvent.click(firstHomepage);
    fireEvent.click(await screen.findByRole("button", { name: /Add gallery item/i }));

    const saveGalleryBtn = await screen.findByRole("button", { name: /Save gallery item/i });
    const galleryForm = saveGalleryBtn.closest("form");
    if (!galleryForm) {
      throw new Error("Expected Save gallery item button to be inside a form");
    }

    const titleInput = within(galleryForm).getByLabelText(/Title/i);
    fireEvent.change(titleInput, { target: { value: "Panhala Fort Diorama" } });

    const formInputs = galleryForm.querySelectorAll("input, textarea");
    formInputs.forEach((node) => {
      const input = node as HTMLInputElement | HTMLTextAreaElement;
      if (input === titleInput || input.value.trim()) return;
      const hint = `${input.getAttribute("placeholder") || ""} ${input.closest("label")?.textContent || ""}`;
      if (/image|url|src/i.test(hint)) {
        fireEvent.change(input, { target: { value: "/images/fort-miniature.jpg" } });
      } else {
        fireEvent.change(input, { target: { value: "Fort Models" } });
      }
    });

    fireEvent.submit(galleryForm);

    await waitFor(() => {
      expect(screen.getByText(/Panhala Fort Diorama/i)).toBeInTheDocument();
    });
  }, 20000);

  it("submits patron reviews as Pending from homepage & testimonials and publishes after Admin approval", async () => {
    await renderRoute("/");

    fireEvent.click(await screen.findByRole("button", { name: /Write a review/i }));
    const reviewDialog = await screen.findByRole("dialog");
    expect(
      within(reviewDialog).getByRole("heading", { name: /Share your review/i }),
    ).toBeInTheDocument();

    fireEvent.click(within(reviewDialog).getByRole("button", { name: /Rate 4 out of 5 stars/i }));
    fireEvent.change(within(reviewDialog).getByLabelText(/Your name/i), {
      target: { value: "Siddharth Bhosale" },
    });
    fireEvent.change(within(reviewDialog).getByLabelText(/Creation \/ Commission/i), {
      target: { value: "Raigad Durbar Replica" },
    });
    fireEvent.change(within(reviewDialog).getByLabelText(/Your review/i), {
      target: { value: "Superb Kolhapur artistry and balanced patina finish." },
    });
    fireEvent.click(within(reviewDialog).getByRole("button", { name: /Submit review/i }));

    expect(
      await within(reviewDialog).findByText(/Thank you for sharing your review\./i),
    ).toBeInTheDocument();
    expect(within(reviewDialog).getByText(/pending studio approval/i)).toBeInTheDocument();

    fireEvent.click(within(reviewDialog).getByRole("button", { name: /^Close$/i }));
    expect(screen.queryByText(/Siddharth Bhosale/i)).not.toBeInTheDocument();

    cleanup();
    await renderRoute("/testimonials");
    expect(await screen.findByRole("button", { name: /Write a review/i })).toBeInTheDocument();
    expect(screen.queryByText(/Siddharth Bhosale/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Write a review/i }));
    expect(await screen.findByRole("heading", { name: /Share your review/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Close review modal/i }));

    cleanup();
    await renderRoute("/admin/login");
    fireEvent.click(await screen.findByRole("button", { name: /Auto-fill demo credentials/i }));
    fireEvent.click(screen.getByRole("button", { name: /Sign in/i }));

    expect(await screen.findByText(/1 pending approval/i)).toBeInTheDocument();
    const adminTestimonialsLinks = screen.getAllByRole("link", { name: /^Testimonials/i });
    const firstTestimonialsLink = adminTestimonialsLinks[0];
    if (!firstTestimonialsLink) {
      throw new Error("Expected Testimonials navigation link in admin sidebar");
    }
    fireEvent.click(firstTestimonialsLink);

    const patronHeading = await screen.findByText(/Siddharth Bhosale/i);
    const reviewRow = patronHeading.closest("article");
    if (!reviewRow) {
      throw new Error("Expected pending testimonial row in AdminTestimonials");
    }
    expect(within(reviewRow).getByText(/Pending/i)).toBeInTheDocument();
    fireEvent.click(within(reviewRow).getByRole("button", { name: /^Approve$/i }));

    await waitFor(() => {
      expect(within(reviewRow).getByRole("button", { name: /^Unapprove$/i })).toBeInTheDocument();
    });

    cleanup();
    await renderRoute("/");
    expect(await screen.findByText(/Siddharth Bhosale/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Superb Kolhapur artistry and balanced patina finish\./i),
    ).toBeInTheDocument();

    const fourStarBlock = screen.getByLabelText(/4 out of 5 stars/i);
    const svgs = fourStarBlock.querySelectorAll("svg");
    expect(svgs).toHaveLength(5);
    expect(fourStarBlock.querySelectorAll('svg[fill="currentColor"]')).toHaveLength(4);
    expect(fourStarBlock.querySelectorAll('svg[fill="none"]')).toHaveLength(1);
    expect(within(fourStarBlock).getByText(/4\.0/i)).toBeInTheDocument();
  }, 20000);

  it("renders redesigned About page with sticky mission cards and interactive studio carousel", async () => {
    await renderRoute("/about");
    expect(await screen.findByRole("heading", { name: /About Rudra Arts/i })).toBeInTheDocument();
    expect(
      screen.queryByText(/Every creation at Rudra Arts And Handicrafts reflects a deep respect/i),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Our Mission/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Our Vision/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Craft Integrity/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /View studio slide 2/i }));
    expect(screen.getByText(/Kolhapur Patina Finishing Desk/i)).toBeInTheDocument();
  }, 20000);

  it("places newly added Handcrafted Frames & studio plates on top and enforces 39 unique images", () => {
    expect(INITIAL_STORE.products).toHaveLength(17);
    expect(INITIAL_STORE.categories).toHaveLength(6);
    expect(INITIAL_STORE.gallery).toHaveLength(8);

    expect(INITIAL_STORE.products[0]?.id).toBe("maratha-armoury-shadowbox-frame");
    expect(INITIAL_STORE.products[1]?.id).toBe("gilded-jharokha-maharaj-frame");
    expect(INITIAL_STORE.products[2]?.id).toBe("rajyabhishek-sapphire-gold-frame");
    expect(INITIAL_STORE.gallery[0]?.id).toBe("gallery-crimson-throne");
    expect(INITIAL_STORE.gallery[1]?.id).toBe("gallery-master-artisan");

    const hp = INITIAL_STORE["homepage"] as { storyImage: string; sectionOrder: string[] };
    const headers = INITIAL_STORE["pageHeaders"] as Record<string, string>;
    const adminLoginImg = String(INITIAL_STORE["adminLogin"] || "");
    const usedUrls = [
      INITIAL_STORE.banner.image,
      ...Object.values(headers),
      adminLoginImg,
      hp.storyImage,
      ...INITIAL_STORE.categories.map((c) => c.image),
      ...INITIAL_STORE.gallery.map((g) => g.image),
      ...INITIAL_STORE.products.map((p) => p.image),
    ];

    expect(adminLoginImg).toBe("/images/admin-login.jpg");
    expect(usedUrls).toHaveLength(39);
    expect(new Set(usedUrls).size).toBe(39);
    expect(hp.sectionOrder[0]).toBe("frames");
    expect(hp.sectionOrder).not.toContain("bestsellers");
    expect(hp.sectionOrder).toContain("signature");

    const migrated = hydrateStore({
      orders: [{ id: "ord-1" }],
      customers: [{ id: "cus-1" }],
      homepage: { sectionOrder: ["categories", "bestsellers"] },
    });
    expect("orders" in migrated).toBe(false);
    expect("customers" in migrated).toBe(false);
    expect((migrated["homepage"] as { sectionOrder: string[] }).sectionOrder).toContain(
      "signature",
    );
    expect((migrated["homepage"] as { sectionOrder: string[] }).sectionOrder).toContain("frames");
  });
});
