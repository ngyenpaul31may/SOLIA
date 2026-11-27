import { useEffect } from 'react';
import { Clock, Users, X } from 'lucide-react';
import { CATALOG_BY_ID, type CookingVerb, type Product, type ProductId } from '../data/grazaData';
import { useI18n } from '../i18n/i18n';

interface RecipeModalProps {
  recipe: CookingVerb | null;
  onClose: () => void;
  onShopOil: (product: Product) => void;
}

const OIL_TO_PRODUCT_ID: Record<CookingVerb['recommendedOil'], ProductId> = {
  Drizzle: 'drizzle',
  Sizzle: 'sizzle',
  Frizzle: 'frizzle',
};

export default function RecipeModal({ recipe, onClose, onShopOil }: RecipeModalProps) {
  const { t } = useI18n();

  useEffect(() => {
    if (!recipe) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [recipe, onClose]);

  if (!recipe) return null;

  const oilProduct = CATALOG_BY_ID[OIL_TO_PRODUCT_ID[recipe.recommendedOil]];
  const translatedVerb = t(`ways.verb.${recipe.id}`);
  const translatedTitle = t(`ways.title.${recipe.id}`);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#3c422e]/50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={translatedTitle}
    >
      <div
        className="w-full max-w-[760px] max-h-[90vh] overflow-y-auto rounded-[20px] border border-[#3c422e] bg-[#fff4ec] text-[#3c422e] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="graza-badge mb-2">{t('recipe.badge', { verb: translatedVerb })}</p>
            <h2 className="font-editorial-display text-[46px] sm:text-[54px] leading-[0.95] tracking-[-0.025em]">
              {translatedTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('recipe.close')}
            className="w-9 h-9 rounded-full border border-[#3c422e] flex items-center justify-center hover:bg-[#f6e6d9] shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Dish Photo */}
        <div className="overflow-hidden rounded-[20px] bg-[#f6e6d9] mb-6">
          <img
            src={recipe.image}
            alt={recipe.imageAlt}
            className="w-full aspect-[16/9] object-cover"
          />
        </div>

        {/* Metadata Strip */}
        <div className="flex flex-wrap items-center gap-4 pb-5 mb-6 border-b border-[#3c422e]/30 text-[14px]">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {recipe.prepTime}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            {recipe.servings}
          </span>
          <span className="rounded-full border border-[#3c422e] bg-[#f6e6d9] px-3 py-1 graza-badge text-[11px]">
            {t('recipe.bestWith', { oil: recipe.recommendedOil })}
          </span>
        </div>

        <p className="text-[16px] leading-[1.55] mb-6">{recipe.description}</p>

        {/* Ingredients + Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="graza-badge text-[12px] tracking-[0.12em] mb-3">
              {t('recipe.ingredients')}
            </h3>
            <ul className="space-y-2.5 text-[15px] leading-[1.45]">
              {recipe.ingredients.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-0.5">
                    •
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="graza-badge text-[12px] tracking-[0.12em] mb-3">{t('recipe.steps')}</h3>
            <ol className="space-y-3 text-[15px] leading-[1.5]">
              {recipe.steps.map((step, idx) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full border border-[#3c422e] bg-[#f6e6d9] text-[12px] font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Shop Recommended Oil Bar */}
        {oilProduct && (
          <div className="rounded-[20px] border border-[#3c422e] bg-[#f6e6d9] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <img
                src={oilProduct.image}
                alt={oilProduct.name}
                className="w-14 h-16 rounded-[12px] object-cover bg-[#fff4ec]"
              />
              <div>
                <p className="graza-badge text-[10px]">{t('recipe.recommendedOil')}</p>
                <p className="text-[17px] font-medium">
                  {t('recipe.oilLine', { name: oilProduct.name, price: oilProduct.price })}
                </p>
                <p className="text-[13px] text-[#3c422e]/80">
                  {t(`shop.${oilProduct.id}.tagline`)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onShopOil(oilProduct);
                onClose();
              }}
              className="rounded-[10px] border border-[#3c422e] bg-[#d1e030] text-[#3c422e] px-6 py-3 text-[14px] font-bold uppercase tracking-[0.08em] hover:bg-[#3c422e] hover:text-[#fff4ec] transition-colors shrink-0 cursor-pointer"
            >
              {t('recipe.shopOil')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
