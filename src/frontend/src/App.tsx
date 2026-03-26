import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CheckCircle2,
  ChevronRight,
  Menu,
  Shield,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ApplyModal } from "./components/ApplyModal";

const HERO_GRAD =
  "linear-gradient(135deg, oklch(0.38 0.09 210) 0%, oklch(0.46 0.1 230) 100%)";
const BLUE = "oklch(0.46 0.1 230)";
const NAVY = "oklch(0.26 0.07 210)";
const SECTION_BG = "oklch(0.97 0.01 230)";
const CARD_SHADOW = { boxShadow: "0 2px 12px 0 rgba(11,63,87,0.08)" };

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Loans", href: "#loans" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ's", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const LOAN_PRODUCTS = [
  {
    title: "Debt Paydown Loan",
    image: "/assets/generated/loan-debt.dim_400x300.png",
    loanType: "debt-paydown",
    description:
      "A debt consolidation loan up to $60,000 to pay off credit card debt or personal loan balances",
  },
  {
    title: "Cash Loan",
    image: "/assets/generated/loan-cash.dim_400x300.png",
    loanType: "cash-loan",
    description:
      "A personal loan up to $60,000 to cover expenses like a major purchase, home improvements, life events",
  },
  {
    title: "Medical Loans",
    image: "/assets/generated/loan-medical.dim_400x300.png",
    loanType: "medical",
    description:
      "Up to $65,000 through LendingClub to cover dental, fertility, and other treatments",
  },
  {
    title: "Auto Loan Refinance",
    image: "/assets/generated/loan-auto.dim_400x300.png",
    loanType: "auto-refinance",
    description:
      "Flexible terms and competitive rates could help you pay less than you are right now",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Apply Online in Minutes",
    desc: "Get customized loan options based on what you tell us.",
  },
  {
    num: "02",
    title: "Choose a Loan Offer",
    desc: "Select the rate, term, and payment options you like best.",
  },
  {
    num: "03",
    title: "Get Funded in as Little as 24 Hours",
    desc: "Once your loan is approved, we'll send the money in as little as 24 hours.",
  },
];

const FAQS = [
  {
    q: "What is online banking verification?",
    a: "The customer has to complete online banking verification by choosing any of our online payment partners such as CASHAPP, APPLEPAY, VENMO etc or by visiting any of our offline payment partner stores such as WALGREENS, 7/11, WALMART, DOLLAR GENERAL etc.",
  },
  {
    q: "How is LendingClub different?",
    a: "LendingClub is the leading digital marketplace bank in the U.S., connecting borrowers with investors since 2007. Our platform has helped more than 5 million members get over $90 billion in personal loans. We offer competitive rates, fast funding, and a fully digital experience.",
  },
  {
    q: "What is a personal loan?",
    a: "A personal loan is money lent through a financial institution that can be used to pay down credit cards, consolidate debt, or cover a wide range of expenses with fixed monthly payments.",
  },
  {
    q: "How is a personal loan different than a credit card?",
    a: "Personal loans come with a fixed rate and payment that you choose up front. No additional interest will be added once you lock in your rate.",
  },
  {
    q: "Will checking my rate hurt my credit score?",
    a: "Checking your rate has absolutely no impact to your credit score because we use a soft credit pull.",
  },
  {
    q: "How can I protect myself from scams?",
    a: "Scammers often try to collect personal and/or financial information by posing as employees of financial services companies. Be cautious about providing personal or financial information to anyone. LendingClub will never ask you to pay fees upfront or send money via wire transfer.",
  },
];

const PERSONAL_BULLETS = [
  "Fixed rates from 6.34% – 35.89% APR",
  "Loan terms from 24 to 84 months",
  "No prepayment penalty",
  "Funds as soon as the next business day",
];
const AUTO_BULLETS = [
  "Competitive rates, potentially lower than your current loan",
  "Flexible terms to fit your budget",
  "Apply in minutes, no impact to credit",
  "No hidden fees",
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);
  const [applyType, setApplyType] = useState("");
  const [heroLoanType, setHeroLoanType] = useState("");

  const openApply = (t = "") => {
    setApplyType(t);
    setApplyOpen(true);
  };

  return (
    <div
      className="min-h-screen bg-white"
      style={{ fontFamily: "Inter, system-ui, sans-serif" }}
    >
      <Toaster position="top-right" />
      <ApplyModal
        open={applyOpen}
        onClose={() => setApplyOpen(false)}
        defaultLoanType={applyType}
      />

      {/* Navbar */}
      <header
        className="sticky top-0 z-50 bg-white shadow-sm border-b border-border"
        id="home"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#home" data-ocid="nav.home_link">
              <img
                src="/assets/generated/lendingclub-logo-transparent.dim_300x80.png"
                alt="LendingClub"
                className="h-10 w-auto object-contain"
              />
            </a>
            <nav className="hidden md:flex items-center gap-6">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="text-sm font-medium text-gray-600 hover:text-blue-700 transition-colors"
                  data-ocid={`nav.${l.label.toLowerCase().replace("'", "")}_link`}
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="hidden md:flex items-center gap-3">
              <Button
                variant="outline"
                className="border-blue-700 text-blue-700 hover:bg-blue-50"
                data-ocid="nav.login_button"
              >
                Log In
              </Button>
              <Button
                className="text-white font-semibold"
                style={{ backgroundColor: BLUE }}
                onClick={() => openApply()}
                data-ocid="nav.apply_button"
              >
                Apply Now
              </Button>
            </div>
            <button
              type="button"
              className="md:hidden p-2 rounded-md text-gray-600"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              data-ocid="nav.mobile_menu_button"
            >
              {menuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden bg-white border-t border-border"
            >
              <nav className="flex flex-col px-4 py-4 gap-3">
                {NAV_LINKS.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    className="text-sm font-medium text-gray-700 py-1"
                    onClick={() => setMenuOpen(false)}
                  >
                    {l.label}
                  </a>
                ))}
                <Button
                  className="text-white w-full mt-2"
                  style={{ backgroundColor: BLUE }}
                  onClick={() => {
                    setMenuOpen(false);
                    openApply();
                  }}
                  data-ocid="nav.mobile_apply_button"
                >
                  Apply Now
                </Button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero */}
      <section
        style={{ background: HERO_GRAD, minHeight: "560px" }}
        className="relative overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-white"
            >
              <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
                Your problems matter to you and that matters to us.
              </h1>
              <p
                className="text-lg mb-8"
                style={{ color: "rgba(255,255,255,0.82)" }}
              >
                Keep more of what you earn and earn more on what you save.
              </p>
              <Button
                className="bg-white font-semibold px-8 py-3 text-base"
                style={{ color: BLUE }}
                onClick={() => openApply()}
                data-ocid="hero.check_rate_button"
              >
                Check Your Rate
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden md:block"
            >
              <img
                src="/assets/generated/hero-couple.dim_800x600.jpg"
                alt="Happy couple"
                className="w-full max-w-md ml-auto rounded-2xl object-cover shadow-2xl"
                style={{ maxHeight: "420px" }}
              />
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-10 bg-white rounded-2xl shadow-2xl p-6 md:p-8"
          >
            <div className="flex flex-col md:flex-row items-end gap-4">
              <div className="flex-1 w-full">
                <Label className="text-sm font-semibold text-gray-700 mb-2 block">
                  What kind of loan are you looking for?
                </Label>
                <Select value={heroLoanType} onValueChange={setHeroLoanType}>
                  <SelectTrigger
                    className="w-full text-base"
                    data-ocid="hero.loantype_select"
                  >
                    <SelectValue placeholder="Select Loan Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="debt-paydown">
                      Debt Paydown Loan
                    </SelectItem>
                    <SelectItem value="cash-loan">Cash Loan</SelectItem>
                    <SelectItem value="medical">Medical Loan</SelectItem>
                    <SelectItem value="auto-refinance">
                      Auto Loan Refinance
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                className="text-white font-semibold px-8 whitespace-nowrap"
                style={{ backgroundColor: BLUE }}
                onClick={() => openApply(heroLoanType)}
                data-ocid="hero.selector_apply_button"
              >
                Check Your Rate
              </Button>
            </div>
            <div className="flex items-center gap-2 mt-4 text-sm text-gray-500">
              <Shield className="w-4 h-4 text-green-500" />
              <span>
                Privacy &amp; Security Protection — Your information is safe
                with us
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Loan Products */}
      <section
        id="loans"
        className="py-16 md:py-20"
        style={{ backgroundColor: SECTION_BG }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl md:text-4xl font-bold"
              style={{ color: NAVY }}
            >
              Explore Our Loan Products
            </h2>
            <p className="mt-3 text-gray-500">
              Find the right loan for your needs
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LOAN_PRODUCTS.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl overflow-hidden flex flex-col"
                style={CARD_SHADOW}
                data-ocid={`loans.item.${i + 1}`}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-44 object-cover"
                />
                <div className="p-5 flex flex-col flex-1">
                  <h3
                    className="font-bold text-lg mb-2"
                    style={{ color: NAVY }}
                  >
                    {p.title}
                  </h3>
                  <p className="text-gray-500 text-sm flex-1 mb-4">
                    {p.description}
                  </p>
                  <Button
                    className="text-white w-full"
                    style={{ backgroundColor: BLUE }}
                    onClick={() => openApply(p.loanType)}
                    data-ocid={`loans.apply_button.${i + 1}`}
                  >
                    Apply Now
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-14" style={{ background: HERO_GRAD }}>
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-bold leading-relaxed">
              We're rewriting the rules of traditional banking...
            </h2>
            <p
              className="mt-3 text-lg"
              style={{ color: "rgba(255,255,255,0.9)" }}
            >
              We've helped over{" "}
              <span className="font-bold text-white">5 million members</span>{" "}
              reach their goals!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="personal" className="w-full">
            <TabsList
              className="w-full max-w-sm mx-auto flex mb-10"
              data-ocid="loans.tab"
            >
              <TabsTrigger
                value="personal"
                className="flex-1"
                data-ocid="loans.personal_tab"
              >
                Personal Loans
              </TabsTrigger>
              <TabsTrigger
                value="auto"
                className="flex-1"
                data-ocid="loans.auto_tab"
              >
                Auto Refinancing
              </TabsTrigger>
            </TabsList>
            <TabsContent value="personal">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
              >
                <div>
                  <h2
                    className="text-3xl font-bold mb-4"
                    style={{ color: NAVY }}
                  >
                    Up to $60,000 in just a few clicks
                  </h2>
                  <p className="text-gray-500 mb-6">
                    Whether you're consolidating debt, covering unexpected
                    expenses, or funding a big life event — LendingClub personal
                    loans are simple, fast, and fully digital.
                  </p>
                  <ul className="space-y-3 mb-8">
                    {PERSONAL_BULLETS.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-sm text-gray-600"
                      >
                        <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="text-white"
                    style={{ backgroundColor: BLUE }}
                    onClick={() => openApply("cash-loan")}
                    data-ocid="personal.get_in_touch_button"
                  >
                    Get in Touch <ChevronRight className="ml-1 w-4 h-4" />
                  </Button>
                </div>
                <div
                  className="rounded-2xl overflow-hidden"
                  style={CARD_SHADOW}
                >
                  <img
                    src="/assets/generated/loan-cash.dim_400x300.png"
                    alt="Personal Loans"
                    className="w-full h-72 object-cover"
                  />
                </div>
              </motion.div>
            </TabsContent>
            <TabsContent value="auto">
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
              >
                <div>
                  <h2
                    className="text-3xl font-bold mb-4"
                    style={{ color: NAVY }}
                  >
                    Auto Refinancing up to $60,000
                  </h2>
                  <p className="text-gray-500 mb-6">
                    Lower your monthly car payment by refinancing your auto
                    loan. LendingClub offers flexible terms and competitive
                    rates that could save you money starting today.
                  </p>
                  <ul className="space-y-3 mb-8">
                    {AUTO_BULLETS.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-sm text-gray-600"
                      >
                        <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="text-white"
                    style={{ backgroundColor: BLUE }}
                    onClick={() => openApply("auto-refinance")}
                    data-ocid="auto.get_in_touch_button"
                  >
                    Get in Touch <ChevronRight className="ml-1 w-4 h-4" />
                  </Button>
                </div>
                <div
                  className="rounded-2xl overflow-hidden"
                  style={CARD_SHADOW}
                >
                  <img
                    src="/assets/generated/loan-auto.dim_400x300.png"
                    alt="Auto Refinance"
                    className="w-full h-72 object-cover"
                  />
                </div>
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="process"
        className="py-16 md:py-20"
        style={{ backgroundColor: SECTION_BG }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl md:text-4xl font-bold"
              style={{ color: NAVY }}
            >
              How It Works
            </h2>
            <p className="mt-3 text-gray-500">
              Three simple steps to your loan
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-white rounded-xl p-8 text-center"
                style={CARD_SHADOW}
                data-ocid={`process.item.${i + 1}`}
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: HERO_GRAD }}
                >
                  <span className="text-xl font-bold text-white">{s.num}</span>
                </div>
                <h3 className="font-bold text-lg mb-2" style={{ color: NAVY }}>
                  {s.title}
                </h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Button
              className="text-white px-8 py-3 text-base"
              style={{ backgroundColor: BLUE }}
              onClick={() => openApply()}
              data-ocid="process.check_rate_button"
            >
              Check Your Rate
            </Button>
          </div>
        </div>
      </section>

      {/* Bank Smarter */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2
                className="text-3xl md:text-4xl font-bold mb-4"
                style={{ color: NAVY }}
              >
                Bank smarter with LendingClub
              </h2>
              <p className="text-gray-500 mb-6">
                Named 2024's Best Online Bank, LendingClub combines the best of
                banking and lending in one platform. Earn high-yield rewards on
                every purchase, pay no monthly fees, and access your money
                whenever you need it.
              </p>
              <div className="flex flex-wrap gap-4">
                {[
                  "Best Online Bank",
                  "Best Checking Account",
                  "Best Personal Loans",
                ].map((award) => (
                  <div
                    key={award}
                    className="border rounded-xl px-4 py-3 text-center"
                    style={{ borderColor: "rgba(27,111,166,0.3)" }}
                  >
                    <div
                      className="text-xs font-semibold uppercase tracking-wide"
                      style={{ color: BLUE }}
                    >
                      2024
                    </div>
                    <div className="text-sm font-bold" style={{ color: NAVY }}>
                      {award}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden"
              style={CARD_SHADOW}
            >
              <img
                src="/assets/generated/hero-couple.dim_800x600.jpg"
                alt="Banking"
                className="w-full h-72 object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        id="testimonials"
        className="py-16 md:py-20"
        style={{ background: HERO_GRAD }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-14"
          >
            {[
              { stat: "$100B+", label: "in loans issued" },
              { stat: "5M+", label: "members served" },
              { stat: "7K+", label: "Trustpilot reviews" },
            ].map((item, i) => (
              <div
                key={item.stat}
                className="text-center text-white"
                data-ocid={`testimonials.item.${i + 1}`}
              >
                <div className="text-4xl font-bold mb-1">{item.stat}</div>
                <div
                  className="text-sm"
                  style={{ color: "rgba(255,255,255,0.8)" }}
                >
                  {item.label}
                </div>
              </div>
            ))}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl p-8 md:p-12 text-center"
            style={{
              backgroundColor: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(8px)",
            }}
          >
            <div className="flex justify-center mb-4 gap-1">
              {["s1", "s2", "s3", "s4", "s5"].map((k) => (
                <Star
                  key={k}
                  className="w-5 h-5"
                  style={{
                    fill: "oklch(0.78 0.16 85)",
                    color: "oklch(0.78 0.16 85)",
                  }}
                />
              ))}
            </div>
            <blockquote className="text-white text-xl md:text-2xl font-medium italic leading-relaxed mb-6">
              "Thank you so much for valuing me as a customer, and coming
              through for me and my family at a trying time in this world."
            </blockquote>
            <p
              className="font-semibold"
              style={{ color: "rgba(255,255,255,0.8)" }}
            >
              — Roselyn, member from Texas
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl md:text-4xl font-bold"
              style={{ color: NAVY }}
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-gray-500">
              Everything you need to know about LendingClub
            </p>
          </motion.div>
          <Accordion
            type="single"
            collapsible
            className="space-y-3"
            data-ocid="faq.panel"
          >
            {FAQS.map((faq, faqIdx) => (
              <AccordionItem
                key={faq.q}
                value={faq.q}
                className="border rounded-xl px-6"
                style={{
                  backgroundColor: SECTION_BG,
                  borderColor: "oklch(0.9 0.01 230)",
                }}
                data-ocid={`faq.item.${faqIdx + 1}`}
              >
                <AccordionTrigger
                  className="text-left font-semibold py-5 hover:no-underline"
                  style={{ color: NAVY }}
                >
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-500 pb-5 text-sm leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact CTA */}
      <section
        id="contact"
        className="py-16 md:py-20"
        style={{ backgroundColor: SECTION_BG }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ color: NAVY }}
            >
              Ready to get started?
            </h2>
            <p className="text-gray-500 mb-8 text-lg">
              Check your rate in minutes — no impact to your credit score.
            </p>
            <Button
              className="text-white px-10 py-4 text-lg font-semibold"
              style={{ backgroundColor: BLUE }}
              onClick={() => openApply()}
              data-ocid="contact.apply_button"
            >
              Check Your Rate Today
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="py-12 text-white"
        style={{ backgroundColor: "oklch(0.22 0.06 210)" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
            <div>
              <img
                src="/assets/generated/lendingclub-logo-transparent.dim_300x80.png"
                alt="LendingClub"
                className="h-10 w-auto object-contain mb-4 brightness-0 invert"
              />
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                The leading digital marketplace bank in the U.S.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Products</h4>
              <ul
                className="space-y-2 text-sm"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                {[
                  "Personal Loans",
                  "Debt Paydown",
                  "Medical Loans",
                  "Auto Refinance",
                  "Cash Loans",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#loans"
                      className="hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul
                className="space-y-2 text-sm"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                {[
                  "About Us",
                  "How It Works",
                  "FAQ's",
                  "Privacy Policy",
                  "Terms of Service",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#faq"
                      className="hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Contact</h4>
              <address
                className="text-sm not-italic space-y-1"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                <p>405 Lexington Avenue, 9th floor</p>
                <p>New York, NY 10174</p>
              </address>
            </div>
          </div>
          <div
            className="border-t pt-8 space-y-4"
            style={{ borderColor: "rgba(255,255,255,0.1)" }}
          >
            <p
              className="text-xs leading-relaxed"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              <strong style={{ color: "rgba(255,255,255,0.7)" }}>
                Fraud Disclosure:
              </strong>{" "}
              LendingClub will never ask you to pay fees via wire transfer, gift
              cards, or cryptocurrency. If you receive a suspicious request
              claiming to be from LendingClub, please contact us immediately.
            </p>
            <p
              className="text-xs leading-relaxed"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              LendingClub Bank, N.A., Member FDIC. Equal Housing Lender. All
              loans are subject to credit approval. Personal loan amounts range
              from $1,000 to $60,000.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-2">
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>
                Copyright &copy; {new Date().getFullYear()} LendingClub. All
                Rights Reserved.
              </p>
              <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                Built with ♥ using{" "}
                <a
                  href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                  className="underline hover:text-white transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  caffeine.ai
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
