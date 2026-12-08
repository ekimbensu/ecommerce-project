import { Switch, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import ShopPage from "../pages/ShopPage";
import ProductDetailPage from "../pages/ProductDetailPage";
import ContactPage from "../pages/ContactPage";
import TeamPage from "../pages/TeamPage";
import AboutPage from "../pages/AboutPage";
import SignUpPage from "../pages/SignUpPage";
import LoginPage from "../pages/LoginPage";
import CartPage from "../pages/CartPage";
import OrderPage from "../pages/OrderPage";
import OrdersPage from "../pages/OrdersPage";
import ProtectedRoute from "../components/ProtectedRoute";

export default function PageContent() {
  return (
    <Switch>
      <Route exact path="/">
        <HomePage />
      </Route>
      <Route exact path="/shop">
        <ShopPage />
      </Route>
      <Route path="/shop/:gender/:categoryName/:categoryId/:productNameSlug/:productId">
        <ProductDetailPage />
      </Route>
      <Route path="/shop/:gender/:categoryName/:categoryId">
        <ShopPage />
      </Route>
      <Route exact path="/shop/:productId">
        <ProductDetailPage />
      </Route>
      <Route path="/cart">
        <CartPage />
      </Route>
      <ProtectedRoute path="/order">
        <OrderPage />
      </ProtectedRoute>
      <ProtectedRoute path="/orders">
        <OrdersPage />
      </ProtectedRoute>
      <Route path="/contact">
        <ContactPage />
      </Route>
      <Route path="/team">
        <TeamPage />
      </Route>
      <Route path="/about">
        <AboutPage />
      </Route>
      <Route path="/signup">
        <SignUpPage />
      </Route>
      <Route path="/login">
        <LoginPage />
      </Route>
    </Switch>
  );
}