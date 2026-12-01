"use client";

import { useEffect, useMemo, useState } from "react";
import type { RentalProduct } from "@/types/product";
import { useCart } from "@/components/cart-context";
import { CartIcon, CheckIcon, EyeIcon } from "@/components/icons";
import {
  QTY_MAX,
  QTY_MIN,
  clampQty,
  formatTariff,
  sharedSizeLabel,
  stripLocationPrefix,
  type CatalogGroup,
  type CatalogVariant,
} from "@/utils/catalog-groups";

function unique<T>(values: T[]) {
  return Array.from(new Set(values));
}

function pickVariant(variants: CatalogVariant[], color: string | null, size: string | null, useLabel: string | null) {
  return (
    variants.find((variant) => {
      if (color && variant.colorName !== color) return false;
      if (size && variant.sizeLabel !== size) return false;
      if (useLabel && variant.useLabel !== useLabel) return false;
      return true;
    }) || variants[0]
  );
}

export function CatalogGroupCard({
  group,
  onOpen,
}: {
  group: CatalogGroup;
  onOpen: (product: RentalProduct) => void;
}) {
  const { addItem } = useCart();
  const colors = useMemo(
    () =>
      unique(group.variants.map((variant) => variant.colorName).filter(Boolean) as string[]).map((name) => {
        const sample = group.variants.find((variant) => variant.colorName === name);
        return { name, hex: sample?.colorHex || "#d9d3c7" };
      }),
    [group.variants]
  );
  const [color, setColor] = useState<string | null>(colors[0]?.name ?? null);
  const [size, setSize] = useState<string | null>(null);
  const [useLabel, setUseLabel] = useState<string | null>(null);
  const [splitSize, setSplitSize] = useState<string | null>(group.splitSizes?.[0] ?? null);
  const [qty, setQty] = useState(1);
  const [qtyDraft, setQtyDraft] = useState("1");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setColor(colors[0]?.name ?? null);
    setSplitSize(group.splitSizes?.[0] ?? null);
    setQty(1);
    setQtyDraft("1");
    // Réinitialise seulement quand la carte change, pas à chaque rendu parent.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [group.id]);

  const sizeOptions = useMemo(() => {
    const pool = group.variants.filter((variant) => !color || variant.colorName === color);
    return unique(pool.map((variant) => variant.sizeLabel).filter(Boolean) as string[]);
  }, [group.variants, color]);

  const useOptions = useMemo(() => {
    const pool = group.variants.filter((variant) => {
      if (color && variant.colorName !== color) return false;
      if (size && variant.sizeLabel !== size) return false;
      return true;
    });
    return unique(pool.map((variant) => variant.useLabel).filter(Boolean) as string[]);
  }, [group.variants, color, size]);

  useEffect(() => {
    setSize((current) => (current && sizeOptions.includes(current) ? current : sizeOptions[0] ?? null));
  }, [sizeOptions]);

  useEffect(() => {
    setUseLabel((current) => (current && useOptions.includes(current) ? current : useOptions[0] ?? null));
  }, [useOptions]);

  const selected = pickVariant(group.variants, color, sizeOptions.length > 1 ? size : null, useOptions.length > 1 ? useLabel : null);
  const product = selected.product;
  const tariff = formatTariff(product.price, product.unit);
  const commonSize = sharedSizeLabel(group);
  const colorLabel = selected.colorName;

  const commitQty = (raw: string) => {
    const next = clampQty(Number(raw));
    setQty(next);
    setQtyDraft(String(next));
  };

  const add = () => {
    const chosenSize = group.splitSizes ? splitSize : null;
    const baseTitle = stripLocationPrefix(product.title).replace(/\s*\(Ø\s*150\/180\s*cm\)/i, "").trim();
    const labels = [product.variant_color, chosenSize || product.variant_size, product.variant_option]
      .map((value) => (value || "").trim())
      .filter((label) => label && !baseTitle.toLowerCase().includes(label.toLowerCase()));
    const titled = labels.length ? `${baseTitle} — ${labels.join(" · ")}` : baseTitle;
    const cartProduct: RentalProduct = chosenSize
      ? { ...product, id: `${product.id}::${chosenSize}`, title: titled }
      : { ...product, title: titled };
    addItem(cartProduct, qty);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="rental-card is-visible mdecor-card catalog-variant-card">
      <div
        className="rental-card-media-wrap catalog-photo-full"
        onClick={() => onOpen(product)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onOpen(product);
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`Voir ${group.title}`}
      >
        <img
          alt={colorLabel ? `${group.title}, ${colorLabel}` : group.title}
          decoding="async"
          loading="lazy"
          src={product.public_url}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "/images/chaise_napoleon.jpg";
          }}
        />
      </div>
      <div className="rental-card-content">
        <div className="rental-card-header">
          <h3 className="rental-card-title-clickable" onClick={() => onOpen(product)}>
            {group.title}
          </h3>
          <div className="rental-card-pricing">
            <div className="rental-price-tag">
              <span className="price-amount">{tariff.amount}</span>
              {tariff.suffix && <span className="price-unit"> {tariff.suffix}</span>}
            </div>
          </div>
        </div>

        {colorLabel && <p className="variant-color-name">{colorLabel}</p>}

        {(commonSize || group.capacity || (group.splitSizes && splitSize)) && (
          <p className="variant-facts">
            {group.splitSizes && splitSize ? splitSize : commonSize}
            {group.capacity ? `${commonSize || (group.splitSizes && splitSize) ? " · " : ""}${group.capacity}` : ""}
          </p>
        )}

        {colors.length > 1 && (
          <div className="variant-swatches" role="listbox" aria-label={`Couleurs de ${group.title}`}>
            {colors.map((swatch) => (
              <button
                key={swatch.name}
                type="button"
                className={color === swatch.name ? "color-swatch is-selected" : "color-swatch"}
                style={{ background: swatch.hex }}
                aria-label={swatch.name}
                aria-pressed={color === swatch.name}
                title={swatch.name}
                onClick={() => setColor(swatch.name)}
              />
            ))}
          </div>
        )}

        {group.splitSizes && (
          <div className="variant-choices" role="group" aria-label="Diamètre">
            {group.splitSizes.map((option) => (
              <button
                key={option}
                type="button"
                className={splitSize === option ? "variant-choice is-selected" : "variant-choice"}
                onClick={() => setSplitSize(option)}
              >
                {option}
              </button>
            ))}
          </div>
        )}

        {sizeOptions.length > 1 && (
          <div className="variant-choices" role="group" aria-label="Taille">
            {sizeOptions.map((option) => (
              <button
                key={option}
                type="button"
                className={size === option ? "variant-choice is-selected" : "variant-choice"}
                onClick={() => setSize(option)}
              >
                {option}
              </button>
            ))}
          </div>
        )}

        {useOptions.length > 1 && (
          <div className="variant-choices" role="group" aria-label="Usage">
            {useOptions.map((option) => (
              <button
                key={option}
                type="button"
                className={useLabel === option ? "variant-choice is-selected" : "variant-choice"}
                onClick={() => setUseLabel(option)}
              >
                {option}
              </button>
            ))}
          </div>
        )}

        <button type="button" className="rental-card-quick-view-link" onClick={() => onOpen(product)}>
          <EyeIcon width={13} height={13} />
          <span>Voir les détails</span>
        </button>

        <div className="rental-card-order-bar">
          <div className="rental-qty-controls" aria-label={`Quantité pour ${group.title}`}>
            <button type="button" aria-label="Diminuer la quantité" onClick={() => commitQty(String(qty - 1))}>
              −
            </button>
            <input
              className="qty-input"
              inputMode="numeric"
              aria-label="Saisir la quantité"
              min={QTY_MIN}
              max={QTY_MAX}
              value={qtyDraft}
              onChange={(event) => {
                const raw = event.target.value.replace(/[^\d]/g, "");
                setQtyDraft(raw);
                if (raw) setQty(clampQty(Number(raw)));
              }}
              onBlur={() => commitQty(qtyDraft || "1")}
            />
            <button type="button" aria-label="Augmenter la quantité" onClick={() => commitQty(String(qty + 1))}>
              +
            </button>
          </div>
          <button
            type="button"
            className={`button rental-add-btn ${added ? "button-forest is-added" : "button-gold"}`}
            onClick={add}
          >
            {added ? (
              <>
                <CheckIcon width={15} height={15} />
                <span>Ajouté</span>
              </>
            ) : (
              <>
                <CartIcon width={15} height={15} />
                <span>Ajouter</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
