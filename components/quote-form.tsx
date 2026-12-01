"use client";

import { FormEvent, Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { createClient, isSupabaseConfigured } from "@/utils/supabase/client";

const eventTypes = [
  "Mariage",
  "Fiançailles",
  "Anniversaire",
  "Baptême",
  "Baby shower",
  "Réception privée",
  "Événement d’entreprise",
  "Autre",
];

const serviceOptions = [
  "Décoration personnalisée",
  "Location de matériel",
  "Service en salle",
  "Service traiteur",
  "Le Bloom Bar",
];

const budgetRanges = [
  "Moins de 1 000 €",
  "1 000 € – 3 000 €",
  "3 000 € – 7 500 €",
  "7 500 € – 15 000 €",
  "Plus de 15 000 €",
  "Je ne sais pas encore",
];

type Values = {
  fullName: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  location: string;
  guests: string;
  budget: string;
  contactPreference: string;
  message: string;
};

type Errors = Partial<Record<keyof Values | "services" | "consent", string>>;

const initialValues: Values = {
  fullName: "",
  email: "",
  phone: "",
  eventType: "",
  eventDate: "",
  location: "",
  guests: "",
  budget: "",
  contactPreference: "email",
  message: "",
};

const fieldClass = (key: keyof Values, errors: Errors) => (errors[key] ? "field has-error" : "field");

function QuoteFormInner() {
  const searchParams = useSearchParams();
  const [values, setValues] = useState<Values>(initialValues);
  const [services, setServices] = useState<string[]>([]);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [feedback, setFeedback] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);
  const [photoNote, setPhotoNote] = useState("");

  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    if (!searchParams) return;

    const serviceParam = searchParams.get("service");
    const produitParam = searchParams.get("produit");
    const prestationParam = searchParams.get("prestation");
    const eventParam = searchParams.get("event") || searchParams.get("type");

    setServices((current) => {
      const updated = new Set(current);

      if (serviceParam) {
        const found = serviceOptions.find(
          (opt) =>
            opt.toLowerCase() === serviceParam.toLowerCase() ||
            opt.toLowerCase().includes(serviceParam.toLowerCase()) ||
            serviceParam.toLowerCase().includes(opt.toLowerCase()),
        );
        if (found) updated.add(found);
      }

      if (produitParam || (serviceParam && serviceParam.toLowerCase().includes("location"))) {
        updated.add("Location de matériel");
      }

      if (prestationParam) {
        const found = serviceOptions.find(
          (opt) =>
            opt.toLowerCase() === prestationParam.toLowerCase() ||
            opt.toLowerCase().includes(prestationParam.toLowerCase()) ||
            prestationParam.toLowerCase().includes(opt.toLowerCase()),
        );
        if (found) {
          updated.add(found);
        }
      }

      return Array.from(updated);
    });

    setValues((current) => {
      let nextMessage = current.message;
      let nextEventType = current.eventType;

      if (produitParam && !nextMessage.includes(produitParam)) {
        const note = `Demande de location pour : ${produitParam}`;
        nextMessage = nextMessage ? `${nextMessage}\n\n${note}` : note;
      }

      if (prestationParam && !nextMessage.includes(prestationParam)) {
        const note = `Prestation souhaitée : ${prestationParam}`;
        nextMessage = nextMessage ? `${nextMessage}\n\n${note}` : note;
      }

      if (eventParam && !nextEventType) {
        const match = eventTypes.find(
          (t) => t.toLowerCase() === eventParam.toLowerCase(),
        );
        if (match) nextEventType = match;
      }

      return {
        ...current,
        eventType: nextEventType,
        message: nextMessage,
      };
    });
  }, [searchParams]);

  const update = (key: keyof Values) => (value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const toggleService = (service: string) => {
    setServices((current) =>
      current.includes(service) ? current.filter((item) => item !== service) : [...current, service],
    );
    setErrors((current) => ({ ...current, services: undefined }));
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (!values.fullName.trim()) next.fullName = "Indiquez votre nom et prénom.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) next.email = "Indiquez une adresse email valide.";
    if (values.phone.replace(/[^\d+]/g, "").length < 8) next.phone = "Indiquez un numéro de téléphone joignable.";
    if (!values.eventType) next.eventType = "Sélectionnez le type d’événement.";
    if (!consent) next.consent = "Merci d’accepter d’être recontacté pour recevoir votre devis.";

    if (values.eventDate && values.eventDate < today) {
      next.eventDate = "Veuillez choisir une date future ou aujourd’hui.";
    }

    if (values.guests) {
      const guestsCount = Number(values.guests);
      if (Number.isNaN(guestsCount) || guestsCount < 1) {
        next.guests = "Le nombre d’invités doit être au minimum de 1.";
      }
    }

    return next;
  };

  const fileToJpeg = (file: File) =>
    new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("lecture"));
      reader.onload = () => {
        const image = new Image();
        image.onload = () => {
          const maxWidth = 720;
          const scale = Math.min(1, maxWidth / image.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(image.width * scale));
          canvas.height = Math.max(1, Math.round(image.height * scale));
          const context = canvas.getContext("2d");
          if (!context) {
            reject(new Error("canvas"));
            return;
          }
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.55));
        };
        image.onerror = () => reject(new Error("image"));
        image.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });

  const buildMessage = async (withImages: boolean) => {
    const base = values.message.trim();
    if (photos.length === 0) return { text: base || null, storedImages: false };
    const names = photos.map((file) => `- ${file.name} (${Math.max(1, Math.round(file.size / 1024))} Ko)`).join("\n");
    let block = `Photos d’inspiration (${photos.length}) :\n${names}`;
    let storedImages = false;
    if (withImages) {
      const encoded: string[] = [];
      for (const file of photos.slice(0, 4)) {
        try {
          encoded.push(`${file.name}|${await fileToJpeg(file)}`);
        } catch {
          encoded.push(`${file.name}|`);
        }
      }
      const imageBlock = `\n[inspiration]\n${encoded.join("\n")}\n[/inspiration]`;
      if ((base + block + imageBlock).length < 140000) {
        block += imageBlock;
        storedImages = encoded.some((line) => line.includes("data:image"));
      }
    }
    const text = base ? `${base}\n\n${block}` : block;
    return { text, storedImages };
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (honeypot) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    setFeedback("");
    if (Object.keys(nextErrors).length > 0) return;

    if (!isSupabaseConfigured) {
      setFeedback("Le formulaire n’est pas encore connecté. Écrivez-nous à contact@nguendaevent.com et nous vous répondons rapidement.");
      return;
    }

    setSending(true);
    try {
      const supabase = createClient();
      const payload = {
        full_name: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        event_type: values.eventType,
        event_date: values.eventDate || null,
        location: values.location.trim() || null,
        guests: values.guests ? Number(values.guests) : null,
        services,
        budget: values.budget || null,
        contact_preference: values.contactPreference,
      };
      let packed = await buildMessage(true);
      let { error } = await supabase.from("quote_requests").insert({
        ...payload,
        message: packed.text,
      });
      if (error && photos.length > 0) {
        packed = await buildMessage(false);
        const retry = await supabase.from("quote_requests").insert({
          ...payload,
          message: packed.text,
        });
        error = retry.error;
        packed = { ...packed, storedImages: false };
      }
      if (error) throw error;
      setPhotoNote(
        photos.length === 0
          ? ""
          : packed.storedImages
            ? "Vos photos d’inspiration sont jointes à la demande."
            : "La demande est envoyée. Les photos n’ont pas pu être stockées : leurs noms figurent dans le message."
      );
      setSent(true);
    } catch {
      setFeedback("L’envoi n’a pas abouti. Réessayez, ou écrivez-nous directement sur WhatsApp.");
    } finally {
      setSending(false);
    }
  };

  const restart = () => {
    setValues(initialValues);
    setServices([]);
    setConsent(false);
    setErrors({});
    setSent(false);
    setPhotos([]);
    setPhotoNote("");
  };

  if (sent) {
    const waText = encodeURIComponent(
      `Bonjour Nguenda Event, je viens d'envoyer une demande de devis sur votre site pour mon projet (${values.eventType || "Événement"}${values.eventDate ? ` le ${values.eventDate}` : ""}). Nom : ${values.fullName}. Pouvons-nous échanger ?`,
    );
    const waUrl = `https://wa.me/32497733204?text=${waText}`;

    return (
      <div className="quote-success" role="status">
        <p className="eyebrow gold-text">DEMANDE ENVOYÉE</p>
        <h3>Votre demande a bien été envoyée.</h3>
        <p>Merci {values.fullName.split(" ")[0]}. Nous étudions votre projet et revenons vers vous avec une proposition adaptée.</p>
        <ul className="quote-summary">
          <li><strong>Événement</strong><span>{values.eventType}</span></li>
          {values.eventDate && <li><strong>Date</strong><span>{values.eventDate}</span></li>}
          {values.location && <li><strong>Lieu</strong><span>{values.location}</span></li>}
          {values.guests && <li><strong>Invités</strong><span>{values.guests} personnes</span></li>}
          {services.length > 0 && <li><strong>Prestations</strong><span>{services.join(", ")}</span></li>}
          {photos.length > 0 && <li><strong>Photos</strong><span>{photos.map((file) => file.name).join(", ")}</span></li>}
        </ul>
        {photoNote && <p>{photoNote}</p>}
        <div className="quote-success-actions">
          <a className="button button-gold" href={waUrl} rel="noreferrer" target="_blank">
            Échanger sur WhatsApp <ArrowUpRight />
          </a>
          <button className="text-link" onClick={restart} type="button">
            Envoyer une autre demande <ArrowRight />
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="quote-form" noValidate onSubmit={submit}>
      <div className="form-grid">
        <label className={fieldClass("fullName", errors)}>
          <span>Nom &amp; prénom *</span>
          <input
            autoComplete="name"
            onChange={(event) => update("fullName")(event.target.value)}
            placeholder="Ex. Sarah Dubois"
            type="text"
            value={values.fullName}
          />
          {errors.fullName && <small>{errors.fullName}</small>}
        </label>
        <label className={fieldClass("phone", errors)}>
          <span>Téléphone *</span>
          <input
            autoComplete="tel"
            onChange={(event) => update("phone")(event.target.value)}
            placeholder="+32 470 00 00 00"
            type="tel"
            value={values.phone}
          />
          {errors.phone && <small>{errors.phone}</small>}
        </label>
        <label className={fieldClass("email", errors)}>
          <span>Email *</span>
          <input
            autoComplete="email"
            onChange={(event) => update("email")(event.target.value)}
            placeholder="vous@email.com"
            type="email"
            value={values.email}
          />
          {errors.email && <small>{errors.email}</small>}
        </label>
        <label className={fieldClass("eventType", errors)}>
          <span>Type d’événement *</span>
          <select onChange={(event) => update("eventType")(event.target.value)} value={values.eventType}>
            <option value="">Choisir…</option>
            {eventTypes.map((type) => <option key={type} value={type}>{type}</option>)}
          </select>
          {errors.eventType && <small>{errors.eventType}</small>}
        </label>
        <label className={fieldClass("eventDate", errors)}>
          <span>Date envisagée</span>
          <input
            min={today}
            onChange={(event) => update("eventDate")(event.target.value)}
            type="date"
            value={values.eventDate}
          />
          {errors.eventDate && <small>{errors.eventDate}</small>}
        </label>
        <label className={fieldClass("location", errors)}>
          <span>Lieu / ville</span>
          <input
            onChange={(event) => update("location")(event.target.value)}
            placeholder="Ex. Bruxelles, salle des fêtes"
            type="text"
            value={values.location}
          />
        </label>
        <label className={fieldClass("guests", errors)}>
          <span>Nombre d’invités</span>
          <input
            inputMode="numeric"
            min="1"
            onChange={(event) => update("guests")(event.target.value)}
            placeholder="Ex. 80"
            type="number"
            value={values.guests}
          />
          {errors.guests && <small>{errors.guests}</small>}
        </label>
        <label className={fieldClass("budget", errors)}>
          <span>Budget estimé (facultatif)</span>
          <select onChange={(event) => update("budget")(event.target.value)} value={values.budget}>
            <option value="">Choisir…</option>
            {budgetRanges.map((range) => <option key={range} value={range}>{range}</option>)}
          </select>
        </label>
      </div>

      <div className="chip-group">
        <span>Prestations souhaitées — plusieurs choix possibles</span>
        <div className="chips">
          {serviceOptions.map((service) => (
            <label className={services.includes(service) ? "chip is-checked" : "chip"} key={service}>
              <input
                checked={services.includes(service)}
                onChange={() => toggleService(service)}
                type="checkbox"
              />
              {service}
            </label>
          ))}
        </div>
      </div>

      <label className="field field-full">
        <span>Votre projet en quelques mots</span>
        <textarea
          onChange={(event) => update("message")(event.target.value)}
          placeholder="Ambiance souhaitée, couleurs, inspirations, contraintes de lieu…"
          value={values.message}
        />
      </label>

      <label className="field field-full">
        <span>Photos d’inspiration (facultatif, 4 maximum)</span>
        <input
          accept="image/*"
          multiple
          onChange={(event) => {
            const next = Array.from(event.target.files || []).slice(0, 4);
            setPhotos(next);
          }}
          type="file"
        />
        {photos.length > 0 && <small>{photos.map((file) => file.name).join(", ")}</small>}
      </label>

      <div className="chip-group">
        <span>Réponse souhaitée par</span>
        <div className="chips">
          {[["email", "Email"], ["whatsapp", "WhatsApp"], ["telephone", "Téléphone"]].map(([value, label]) => (
            <label className={values.contactPreference === value ? "chip is-checked" : "chip"} key={value}>
              <input
                checked={values.contactPreference === value}
                name="contactPreference"
                onChange={() => update("contactPreference")(value)}
                type="radio"
              />
              {label}
            </label>
          ))}
        </div>
      </div>

      <label className={errors.consent ? "consent is-error" : "consent"}>
        <input checked={consent} onChange={(event) => { setConsent(event.target.checked); setErrors((current) => ({ ...current, consent: undefined })); }} type="checkbox" />
        <span>
          J’accepte que Nguenda Event utilise ces informations pour étudier ma demande et me recontacter. *
          {errors.consent && <><br /><small>{errors.consent}</small></>}
        </span>
      </label>

      <div className="honeypot" aria-hidden="true">
        <label>Société<input onChange={(event) => setHoneypot(event.target.value)} tabIndex={-1} type="text" value={honeypot} /></label>
      </div>

      {feedback && <p className="form-feedback" role="alert">{feedback}</p>}

      <div className="quote-form-footer">
        <p className="form-note">Vos informations restent confidentielles et ne sont jamais partagées.</p>
        <button className="button button-forest" disabled={sending} type="submit">
          {sending ? "Envoi en cours…" : "Envoyer ma demande"} <ArrowUpRight />
        </button>
      </div>
    </form>
  );
}

export function QuoteForm() {
  return (
    <Suspense fallback={<div className="quote-loading" style={{ padding: "40px", textAlign: "center", color: "#a2895b" }}>Chargement du formulaire de devis…</div>}>
      <QuoteFormInner />
    </Suspense>
  );
}
