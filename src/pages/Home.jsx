import AboutContent from "../components/aboutcompo/AboutContent";
import ContactContent from "../components/contactcompo/ContactContent";
import ExtraContent from "../components/ExtraContent";
import HomeContent from "../components/homecompo/HomeContent";
import OrderContent from "../components/Ordercompo/OrderContent";
import PricingContent from "../components/pricingcompo/PricingContent";
import ServiceContent from "../components/servicecompo/ServiceContent";

export default function Home() {
  return (
    <>
      <HomeContent />
      <ExtraContent />
      <AboutContent />
      <ServiceContent />
      <PricingContent />
      <OrderContent />
      <ContactContent />
    </>
  );
}
