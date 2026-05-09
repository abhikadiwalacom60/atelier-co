import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";

import HomePage from "@/pages/home";
import ShopPage from "@/pages/shop";
import ProductPage from "@/pages/product";
import WishlistPage from "@/pages/wishlist";
import ComparePage from "@/pages/compare";
import RoomPlannerPage from "@/pages/room-planner";
import ShowroomsPage from "@/pages/showrooms";
import ShowroomDetailPage from "@/pages/showroom-detail";
import CollectionsPage from "@/pages/collections";
import InspirationPage from "@/pages/inspiration";
import StoryPage from "@/pages/story";
import TradePage from "@/pages/trade";
import InquiryPage from "@/pages/inquiry";
import ContactPage from "@/pages/contact";
import GiftCardsPage from "@/pages/gift-cards";
import PressPage from "@/pages/press";
import PrivacyPage from "@/pages/privacy";
import TermsPage from "@/pages/terms";
import AccessibilityPage from "@/pages/accessibility";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/shop" component={ShopPage} />
      <Route path="/shop/:state/:city" component={ShopPage} />
      <Route path="/product/:slug" component={ProductPage} />
      <Route path="/wishlist" component={WishlistPage} />
      <Route path="/compare" component={ComparePage} />
      <Route path="/room-planner" component={RoomPlannerPage} />
      <Route path="/showrooms" component={ShowroomsPage} />
      <Route path="/showrooms/:id" component={ShowroomDetailPage} />
      <Route path="/collections" component={CollectionsPage} />
      <Route path="/inspiration" component={InspirationPage} />
      <Route path="/story" component={StoryPage} />
      <Route path="/trade" component={TradePage} />
      <Route path="/inquiry" component={InquiryPage} />
      <Route path="/contact" component={ContactPage} />
      <Route path="/gift-cards" component={GiftCardsPage} />
      <Route path="/press" component={PressPage} />
      <Route path="/privacy" component={PrivacyPage} />
      <Route path="/terms" component={TermsPage} />
      <Route path="/accessibility" component={AccessibilityPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <QueryClientProvider client={queryClient}>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster richColors position="bottom-right" />
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
