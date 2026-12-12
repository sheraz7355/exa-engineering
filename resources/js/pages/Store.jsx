import SEO from "../components/SEO";
import PageHero from "../components/shared/PageHero";
import StoreSection from "../components/store/StoreSection";
import PriceAlertBanner from "../components/store/PriceAlertBanner";

export default function Store() {
  return (
    <>
      <SEO />
      <PageHero
        title="Solar Store"
        crumb="Store"
        subtitle="Panels, inverters, and batteries from the brands we install, with live prices."
      />
      <StoreSection />
      <PriceAlertBanner />
    </>
  );
}
