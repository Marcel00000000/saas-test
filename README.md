# AutoMailAI - E-commerce Email Automation

Kompletny frontend SaaS do automatyzacji komunikacji e-commerce zbudowany w Next.js (App Router) + TailwindCSS.

## 🎨 Nowy Design Landing Page

Landing page został przeprojektowany zgodnie ze stylem **New Commerce SaaS**:
- ✨ Minimalistyczne layouty jak Linear
- 🎨 Nowoczesne gradienty (Electric Blue + Bright Orange)
- ⚡ Mikroanimacje i subtelne efekty
- 🎯 Mocny akcent na CTA + FOMO
- 💎 Premium look & feel

### Implementacja
Pełna dokumentacja implementacji znajduje się w `docs/LANDING_PAGE_IMPLEMENTATION.md`

## Stos technologiczny
- Next.js 14 (App Router, SSR + Client Components)
- TypeScript + ścisłe kontrakty API
- TailwindCSS z custom kolorami i animacjami
- SWR do rewalidacji, MSW do mocków API
- Vitest + React Testing Library do testów komponentów

## Funkcjonalności

### 🎯 Landing Page (NEW!)
- **Hero** - Mocny komunikat + Dashboard Preview z animacjami
- **Problem** - Pokazuje ból ręcznej obsługi zamówień
- **Solution** - Jak działa automatyzacja (3 kroki)
- **Demo** - Interaktywne porównanie przed/po
- **Benefits** - 6 kluczowych korzyści
- **Social Proof** - Testimoniale + FOMO counter (74/100)
- **Pricing** - Early Adopter pricing (-50%)
- **FAQ** - 10 pytań z animowanym accordion
- **CTA** - Finalna sekcja z zachętą do trialu

### 📊 Dashboard
- Trial Report z metrykami oszczędzonego czasu
- Kompozytor AI do mailingu
- Logi Gmail i watcher Google Sheets
- Panel Agent Control z interfejsem Crew AI
- Raporty użycia z rekomendacją planu

### 🔐 Auth & Billing
- Logowanie/Signup z logiką trialu (14 dni / 50 maili)
- Stripe integration (placeholder)
- Settings, Admin Console

### 🎨 Komponenty
Wszystkie komponenty landing page w `components/landing/`:
- `Hero.tsx`
- `Problem.tsx`
- `Solution.tsx`
- `Demo.tsx`
- `Benefits.tsx`
- `SocialProof.tsx`
- `Pricing.tsx`
- `FAQ.tsx`
- `CTA.tsx`

Plus komponenty dodatkowe:
- `TrialReport.tsx` - Raport końca trialu
- `OnboardingWizard.tsx` - 5-krokowy wizard setupu

## Uruchamianie
```bash
npm install
npm run dev
```
Aplikacja startuje na `http://localhost:3000`

## Skrypty
- `npm run dev` – dev server Next.js
- `npm run build` / `npm run start` – build i produkcja
- `npm run lint` – ESLint (Next preset)
- `npm run typecheck` – `tsc --noEmit`
- `npm run test` – Vitest (RTL, msw)

## 🎨 Design System

### Kolory
- **Electric Blue**: `#0066FF` - główny akcent, CTA
- **Bright Orange**: `#FF6B35` - drugi akcent, gradienity
- **Grafit**: `#111111` - tekst główny
- **Biały**: `#ffffff` - tło

### Typografia
- **Font**: Inter (Bold, Semibold, Regular)
- **Headings**: 48-72px, Bold
- **Body**: 16-20px, Regular
- **Small**: 12-14px

### Animacje
- `fade-in` - pojawienie się elementu
- `slide-up` - przesunięcie w górę
- `shimmer` - efekt połysku
- `float` - pływające elementy

## Mocki API (MSW)
- Kontrakty: `POST /api/sendMail`, `GET /api/usage`, `POST /api/integrations/sheets/connect`, `POST /api/billing/subscribe`, `GET /api/logs/gmail`
- Handlery: `mocks/handlers.ts`
- Node server (Vitest): `mocks/server.ts`
- Worker do przeglądarki: `mocks/browser.ts`
- W testach MSW startuje automatycznie (patrz `tests/setup.ts`).

## Struktura katalogów
```
app/                        – trasy (marketing, auth, aplikacja)
  (marketing)/
    page.tsx               – NOWA landing page
components/
  landing/                 – NOWE komponenty landing page
    Hero.tsx
    Problem.tsx
    Solution.tsx
    Demo.tsx
    Benefits.tsx
    SocialProof.tsx
    Pricing.tsx
    FAQ.tsx
    CTA.tsx
  dashboard/              – komponenty dashboard
    TrialReport.tsx       – NOWY raport trialu
  onboarding/             – NOWY onboarding wizard
    OnboardingWizard.tsx
  layout/                 – Header, Footer (ZAKTUALIZOWANE)
contexts/                 – Auth + Toast context
hooks/                    – `useAuth`, `useSecureSWR`, `useToast`
lib/                      – API helper, i18n, mockData, constants, stripe
docs/
  LANDING_PAGE_IMPLEMENTATION.md  – NOWA dokumentacja
types/               – kontrakty API, modele domenowe
tests/               – setup Vitest + testy komponentów
```

## Testy wymagane przez spec
- `tests/LoginForm.test.tsx`
- `tests/DashboardOverview.test.tsx`
- `tests/EmailComposer.test.tsx`
- `tests/UsageReport.test.tsx`

## Środowisko
Skopiuj `.env.example` do `.env.local` i uzupełnij klucze (`NEXT_PUBLIC_API_BASE_URL`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`).
Koniecznie dodaj też adres oraz token backendu Crew (`NEXT_PUBLIC_CREW_API_BASE_URL`, `NEXT_PUBLIC_CREW_API_TOKEN`).

## Notatki produktowe
- Trial logic hardcodowana w `contexts/AuthContext.tsx` + `TrialBanner`
- Kompozytor AI (`EmailComposer`) respektuje limit (disable CTA)
- Usage chart ładowany dynamicznie (`next/dynamic`) w widoku `/dashboard/usage`
- Stripe skeleton: `BillingCard` + `lib/stripe.ts`
- I18n skeleton + copy w `lib/i18n.ts`
- Agent AI (Crew) na `/dashboard/agent-control` wymaga kluczy Gmail + Google Sheets/Excel dostarczonych przez użytkownika
